import type { Metadata } from 'next'

import { BookingForm } from '@/components/BookingForm'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Stars } from '@/components/Cards'
import { fmt, otherLocale } from '@/i18n/config'
import { localeFromParams } from '@/i18n/server'
import { getAvailabilityRules } from '@/lib/availability'
import { getServices, getSettings, getTestimonials } from '@/lib/queries'
import { buildMetadata } from '@/lib/seo'
import { whatsappHref } from '@/lib/utils'

// Pre-built: BookingForm reads ?service=, ?package= and ?date= in the browser. Changes to bookings
// or availability in the admin rebuild it at once (src/hooks/revalidate.ts).
export const revalidate = 86400

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await localeFromParams(params)
  return buildMetadata({
    title: t.book.metaTitle,
    description: t.book.metaDescription,
    path: '/book',
    lang,
  })
}

export default async function BookPage({ params }: Props) {
  const { lang, t } = await localeFromParams(params)
  const [settings, services, otherServices, rules, testimonials] = await Promise.all([
    getSettings(),
    getServices(),
    // The slug in the URL may be the other language's, after using the language switcher.
    getServices(otherLocale(lang)),
    getAvailabilityRules(),
    getTestimonials({ featured: true }),
  ])
  const review = testimonials[0]
  const whatsapp = whatsappHref(settings.whatsapp, t.book.whatsappText)
  const googleRating = settings.googleRating?.value && settings.googleRating?.count ? settings.googleRating : null
  // Every service can be requested; package names and hours only (prices are never sent to the page).
  const bookable = services.map((s) => ({
    slug: s.slug!,
    otherSlug: otherServices.find((o) => o.id === s.id)?.slug ?? undefined,
    title: s.title,
    packages: (s.packages ?? []).map((p, i) => ({ id: p.id ?? String(i), name: p.name, hours: p.hours, popular: p.popular })),
  }))

  return (
    <section className="container-x pt-12 pb-24">
      <Breadcrumbs items={[{ name: t.book.crumb, path: '/book' }]} />
      <div className="mt-8 mb-12 max-w-2xl">
        <p className="eyebrow mb-3">{t.book.eyebrow}</p>
        <h1 className="text-4xl font-bold sm:text-5xl">{t.book.title}</h1>
        <p className="mt-4 text-lg text-muted">{t.book.intro}</p>
      </div>
      <BookingForm services={bookable} rules={rules} />
      {/* Reassurance for visitors close to paying, and a way out that is not "leave the site". */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {(review || googleRating) && (
          <figure className="card p-6">
            {googleRating && (
              <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                <Stars rating={googleRating.value!} />
                {fmt(t.reviews.summary, { value: googleRating.value!, count: googleRating.count! })}
              </p>
            )}
            {review && (
              <>
                <blockquote className="text-sm leading-relaxed text-fg/85">“{review.quote}”</blockquote>
                <figcaption className="mt-3 text-xs text-muted">{review.name}{review.role ? `, ${review.role}` : ''}</figcaption>
              </>
            )}
          </figure>
        )}
        {whatsapp && (
          <div className="card p-6">
            <h2 className="text-lg font-bold">{t.book.notReady}</h2>
            <p className="mt-2 text-sm text-muted">{t.book.notReadyText}</p>
            <a href={whatsapp} target="_blank" rel="noopener" data-cta="book_whatsapp" className="btn-ghost mt-4">{t.book.askFirst}</a>
          </div>
        )}
      </div>
    </section>
  )
}
