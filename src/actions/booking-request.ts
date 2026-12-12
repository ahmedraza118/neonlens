'use server'

import { headers } from 'next/headers'
import { z } from 'zod'

import { toLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { createLead } from '@/lib/leads'
import { getServices } from '@/lib/queries'
import { clientIp, rateLimit } from '@/lib/request-guard'

/**
 * Booking requests from /book: no prices and no payment (clients may write their own budget). Every request is saved as a lead
 * (Leads & bookings → Inquiries, "Came through: Booking request"), the studio gets an email and
 * the client an instant confirmation. The date is optional: clients can keep it flexible.
 */
export type BookingRequestState = { ok: boolean; spam?: boolean; message: string; errors?: Partial<Record<string, string>>; values?: Record<string, string> }

const ECHO = ['name', 'email', 'phone', 'location', 'budget', 'notes']
const echo = (formData: FormData) => Object.fromEntries(ECHO.map((k) => [k, String(formData.get(k) ?? '').slice(0, 3000)]))

const schemaFor = (t: ReturnType<typeof getDictionary>) =>
  z.object({
    service: z.string().trim().max(120).optional(),
    packageId: z.string().trim().max(60).optional(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    flexible: z.literal('on').optional(),
    name: z.string(t.actions.nameShort).trim().min(2, t.actions.nameShort).max(120),
    email: z.email(t.actions.emailShort).max(200),
    phone: z.string(t.actions.phoneRequired).trim().min(6, t.actions.phoneRequired).max(40),
    location: z.string().trim().max(160).optional(),
    budget: z.string().trim().max(60).optional(),
    notes: z.string().trim().max(3000).optional(),
    terms: z.literal('on', { message: t.actions.acceptTerms }),
  })

export async function requestBooking(_prev: BookingRequestState, formData: FormData): Promise<BookingRequestState> {
  const locale = toLocale(formData.get('lang'))
  const t = getDictionary(locale)
  // Spam traps: a hidden field humans never fill, and a minimum time on the page.
  if (formData.get('company_website')) return { ok: true, spam: true, message: '' }
  const startedAt = Number(formData.get('startedAt') || 0)
  if (!startedAt || Date.now() - startedAt < 2500) return { ok: false, message: t.actions.tooQuick, values: echo(formData) }

  const raw = Object.fromEntries([...formData.entries()].filter(([k, v]) => !['lang', 'startedAt', 'company_website'].includes(k) && typeof v === 'string' && v !== ''))
  const parsed = schemaFor(t).safeParse(raw)
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message
    return { ok: false, message: t.actions.checkFields, errors, values: echo(formData) }
  }
  const data = parsed.data

  const h = await headers()
  if (!rateLimit(`booking-request:${clientIp({ headers: h })}`, 6, 60 * 60 * 1000)) {
    return { ok: false, message: t.actions.tooManyBookings, values: echo(formData) }
  }

  // Names come from the CMS, never from the browser.
  const service = data.service ? (await getServices(locale)).find((s) => s.slug === data.service) : undefined
  const pkg = service?.packages?.find((p) => p.id === data.packageId)
  const serviceLabel = service ? (pkg ? `${service.title} — ${pkg.name}` : service.title) : t.book.somethingElse
  const when = data.date ? (data.flexible ? `${data.date} (${t.book.flexibleShort})` : data.date) : t.book.flexibleShort

  await createLead(
    {
      name: data.name,
      email: data.email,
      phone: data.phone,
      service: serviceLabel,
      eventDate: data.date,
      location: data.location,
      budget: data.budget,
      message: [`${t.book.date}: ${when}`, data.notes].filter(Boolean).join('\n\n'),
      sourcePage: '/book',
      referrer: h.get('referer') ?? undefined,
      source: 'booking',
    },
    locale,
  )

  return { ok: true, message: t.book.successText }
}
