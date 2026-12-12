'use client'

import { startTransition, useActionState, useEffect, useRef, useState } from 'react'

import { type BookingRequestState, requestBooking } from '@/actions/booking-request'
import { useI18n } from '@/i18n/client'
import { fmt as fill } from '@/i18n/config'
import { type AvailabilityRules, bookingWindow, isDateBookable } from '@/lib/booking-dates'
import { track } from '@/lib/consent'
import { pulse } from '@/lib/pulse'
import { formatDate } from '@/lib/utils'

import { Calendar } from './Calendar'

type Pkg = { id: string; name: string; hours?: number | null; popular?: boolean | null }
type Props = {
  services: Array<{ slug: string; otherSlug?: string; title: string; packages: Pkg[] }>
  rules: AvailabilityRules
}

/** No prices, no payment: a flexible booking request (date optional, email and phone required). */
export function BookingForm({ services, rules: builtRules }: Props) {
  const [state, action, pending] = useActionState<BookingRequestState, FormData>(requestBooking, { ok: false, message: '' })
  const { lang, t, href } = useI18n()
  // Defaults = what was submitted, so a server-side error never clears the visitor's details.
  const v = (field: string) => state.values?.[field] ?? ''
  const invalid = (field: string) => ({
    'aria-invalid': Boolean(state.errors?.[field]),
    'aria-describedby': state.errors?.[field] ? `b-${field}-error` : undefined,
  })
  const [serviceSlug, setServiceSlug] = useState('')
  const service = services.find((s) => s.slug === serviceSlug)
  const [pkgId, setPkgId] = useState('')
  const [date, setDate] = useState<string | null>(null)
  // Only meaningful once a date is picked; with no date the request is flexible anyway.
  const [flexible, setFlexible] = useState(false)
  const [rules, setRules] = useState(builtRules)
  const [linkedMonth, setLinkedMonth] = useState('')
  // The page is pre-built, so the link's choices (?service=, ?package=, ?date=) and today's date are
  // only known here, right after loading.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const today = { ...builtRules, ...bookingWindow(builtRules.minNoticeDays, builtRules.bookingWindowDays) }
    const wanted = query.get('service')
    const linked = wanted ? services.find((s) => s.slug === wanted || s.otherSlug === wanted) : undefined
    const wantedPackage = query.get('package')
    const linkedPackage = linked?.packages.find((p) => p.id === wantedPackage || p.name === wantedPackage)
    const linkedDate = query.get('date')
    /* eslint-disable react-hooks/set-state-in-effect -- once, on load */
    setRules(today)
    if (linked) setServiceSlug(linked.slug)
    if (linkedPackage) setPkgId(linkedPackage.id)
    if (linkedDate && isDateBookable(today, linkedDate)) {
      setDate(linkedDate)
      setLinkedMonth(linkedDate.slice(0, 7))
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const startedAtRef = useRef<HTMLInputElement>(null)
  const detailsTracked = useRef(false)
  const successRef = useRef<HTMLDivElement>(null)
  // Filled after hydration (the spam check needs the time the visitor first saw the form).
  const firstSeenAt = useRef(0)
  useEffect(() => {
    firstSeenAt.current ||= Date.now()
    if (startedAtRef.current) startedAtRef.current.value = String(firstSeenAt.current)
    if (state.ok && !state.spam) {
      track('generate_lead', { label: 'booking_request', service: serviceSlug || 'other' })
      successRef.current?.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])
  useEffect(() => pulse('booking_start'), [])
  const chooseDate = (iso: string) => {
    setDate(iso)
    pulse('booking_step', { label: 'date' })
  }
  const pkg = service?.packages.find((p) => p.id === pkgId)
  const err = (f: string) => state.errors?.[f] && <p id={`b-${f}-error`} className="mt-1 text-xs text-accent">{state.errors[f]}</p>

  if (state.ok) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="card mx-auto max-w-2xl p-8 text-center outline-none sm:p-12">
        <p className="text-4xl" aria-hidden>✓</p>
        <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{t.book.successRequest}</h2>
        <p className="mt-4 text-muted">{state.message}</p>
        <a href={href('/book')} className="btn-ghost mt-8">{t.book.successAgain}</a>
      </div>
    )
  }

  return (
    <form
      // Submitted by hand rather than with action={...}: React's automatic reset after a failed attempt
      // would silently put the package radios back to "Not sure yet" while the page still shows the choice.
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => action(data))
      }}
      className="grid gap-8 lg:grid-cols-[1.4fr_1fr]"
    >
      <input type="hidden" name="lang" value={lang} />
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>{t.inquiry.honeypot}<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="space-y-8">
        <fieldset className="card p-4 sm:p-6">
          <legend className="sr-only">{t.book.servicePackage}</legend>
          <label htmlFor="b-service" className="label">{t.book.step1}</label>
          <select
            id="b-service"
            name="service"
            className="input"
            value={serviceSlug}
            onChange={(e) => {
              const next = services.find((s) => s.slug === e.target.value)
              setServiceSlug(e.target.value)
              setPkgId(next?.packages.find((p) => p.popular)?.id ?? '')
            }}
          >
            <option value="">{t.book.somethingElse}</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.title}</option>
            ))}
          </select>
          {service && service.packages.length > 0 && (
            <>
              <p className="label mt-6">{t.book.step2}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[{ id: '', name: t.book.notSure, hours: null }, ...service.packages].map((p) => (
                  <label
                    key={p.id || 'none'}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${p.id === pkgId ? 'border-accent bg-accent/10' : 'border-line hover:border-fg/40'}`}
                  >
                    <input type="radio" name="packageId" value={p.id} checked={p.id === pkgId} onChange={() => setPkgId(p.id)} className="sr-only" />
                    <span className="font-semibold">{p.name}</span>
                    {p.hours ? <span className="shrink-0 text-xs text-muted">{fill(t.common.hours, { hours: p.hours })}</span> : null}
                  </label>
                ))}
              </div>
            </>
          )}
        </fieldset>

        <div className="card p-4 sm:p-6">
          <p className="label">{t.book.step3}</p>
          <p className="mb-4 text-sm text-muted">{t.book.dateHint}</p>
          <input type="hidden" name="date" value={date ?? ''} />
          {/* key: opens on the month of the link's date, or of today's first free day. */}
          <Calendar key={`${rules.minDate}-${linkedMonth}`} value={date} onChange={chooseDate} {...rules} />
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="flexible"
                checked={flexible || !date}
                disabled={!date}
                onChange={(e) => setFlexible(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              {t.book.flexible}
            </label>
            {date && (
              <button type="button" onClick={() => setDate(null)} className="text-sm text-muted underline hover:text-fg">
                {t.book.clearDate}
              </button>
            )}
          </div>
        </div>

        <fieldset
          className="card grid gap-4 p-4 sm:grid-cols-2 sm:p-6"
          onFocus={() => {
            if (detailsTracked.current) return
            detailsTracked.current = true
            pulse('booking_step', { label: 'details' })
          }}
        >
          <legend className="sr-only">{t.book.details}</legend>
          <p className="label sm:col-span-2">{t.book.step4}</p>
          <div>
            <label htmlFor="b-name" className="label">{t.book.name}</label>
            <input id="b-name" name="name" required autoComplete="name" defaultValue={v('name')} className="input" {...invalid('name')} />
            {err('name')}
          </div>
          <div>
            <label htmlFor="b-email" className="label">{t.book.email}</label>
            <input id="b-email" name="email" type="email" required autoComplete="email" defaultValue={v('email')} className="input" {...invalid('email')} />
            {err('email')}
          </div>
          <div>
            <label htmlFor="b-phone" className="label">{t.book.phone}</label>
            <input id="b-phone" name="phone" type="tel" required minLength={6} autoComplete="tel" defaultValue={v('phone')} className="input" {...invalid('phone')} />
            {err('phone')}
          </div>
          <div>
            <label htmlFor="b-location" className="label">{t.book.venue}</label>
            <input id="b-location" name="location" defaultValue={v('location')} className="input" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="b-budget" className="label">{t.inquiry.budget}</label>
            <input id="b-budget" name="budget" maxLength={60} defaultValue={v('budget')} placeholder={t.inquiry.budgetPlaceholder} className="input" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="b-notes" className="label">{t.book.notes}</label>
            <textarea id="b-notes" name="notes" rows={4} defaultValue={v('notes')} placeholder={t.book.notesPlaceholder} className="input" />
          </div>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-4 sm:p-6">
          <p className="label">{t.book.summary}</p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-3"><dt className="shrink-0 text-muted">{t.book.service}</dt><dd className="min-w-0 text-right">{service?.title ?? t.book.somethingElse}</dd></div>
            {pkg && <div className="flex justify-between gap-3"><dt className="shrink-0 text-muted">{t.book.package}</dt><dd className="min-w-0 text-right">{pkg.name}</dd></div>}
            <div className="flex justify-between gap-3">
              <dt className="shrink-0 text-muted">{t.book.date}</dt>
              <dd className="min-w-0 text-right">
                {date ? `${formatDate(`${date}T12:00:00Z`, lang)}${flexible ? ` (${t.book.flexibleShort})` : ''}` : t.book.flexibleShort}
              </dd>
            </div>
          </dl>
          <label className="mt-6 flex gap-3 text-xs text-muted">
            <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]" />
            <span>
              {t.book.terms.split('{link}')[0]}
              <a href={href('/privacy')} className="underline">{t.book.privacy}</a>
              {t.book.terms.split('{link}')[1]}
            </span>
          </label>
          {err('terms')}
          <button type="submit" disabled={pending} className="btn-primary mt-6 w-full">
            {pending ? t.book.redirecting : t.book.request}
          </button>
          {state.message && <p role="alert" className="mt-3 text-sm text-accent">{state.message}</p>}
        </div>
      </aside>
    </form>
  )
}
