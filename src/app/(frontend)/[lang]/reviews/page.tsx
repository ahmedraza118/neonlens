import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Stars, TestimonialCard } from '@/components/Cards'
import { InquirySection } from '@/components/InquirySection'
import { fmt } from '@/i18n/config'
import { localeFromParams } from '@/i18n/server'
import { aggregateRating, getContentPresence, getSettings, getTestimonials } from '@/lib/queries'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 86400

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await localeFromParams(params)
  const [settings, presence] = await Promise.all([getSettings(), getContentPresence()])
  return buildMetadata({
    title: t.reviews.metaTitle,
    description: fmt(t.reviews.metaDescription, { name: settings.businessName }),
    path: '/reviews',
    lang,
    noIndexFollow: !presence.reviews,
  })
}

export default async function ReviewsPage({ params }: Props) {
  const { t, href } = await localeFromParams(params)
  const [settings, testimonials] = await Promise.all([getSettings(), getTestimonials()])
  const rating =
    settings.googleRating?.value && settings.googleRating.count
      ? { value: settings.googleRating.value, count: settings.googleRating.count }
      : aggregateRating(testimonials)
  return (
    <>
      <section className="container-x pt-12 pb-20">
        <Breadcrumbs items={[{ name: t.reviews.eyebrow, path: '/reviews' }]} />
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">{t.reviews.eyebrow}</p>
            <h1 className="text-4xl font-bold sm:text-5xl">{t.reviews.title}</h1>
            {rating && (
              <p className="mt-4 flex items-center gap-3 text-lg">
                <Stars rating={rating.value} />
                <span>{fmt(t.reviews.summary, { value: rating.value, count: rating.count })}</span>
              </p>
            )}
          </div>
          {settings.googleReviewUrl && (
            <a href={settings.googleReviewUrl} target="_blank" rel="noopener" className="btn-primary">
              {t.reviews.leave}
            </a>
          )}
        </div>
        {testimonials.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        ) : (
          <div className="mt-12 max-w-2xl rounded-2xl border border-line p-8 sm:p-10">
            <h2 className="text-2xl font-bold">{t.reviews.emptyTitle}</h2>
            <p className="mt-3 text-muted">{t.reviews.emptyBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {settings.googleReviewUrl && (
                <a href={settings.googleReviewUrl} target="_blank" rel="noopener" className="btn-primary">
                  {t.reviews.leave}
                </a>
              )}
              <Link href={href('/contact')} className={settings.googleReviewUrl ? 'btn-ghost' : 'btn-primary'}>
                {t.reviews.emptyContact}
              </Link>
            </div>
          </div>
        )}
      </section>
      <InquirySection />
    </>
  )
}
