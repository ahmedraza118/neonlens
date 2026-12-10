import type { Metadata } from 'next'
import Link from 'next/link'

import { Faq } from '@/components/Faq'
import { InquirySection } from '@/components/InquirySection'
import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { visitorsCopy, VISITORS_SERVICE_ID } from '@/content/visitors'
import { fmt } from '@/i18n/config'
import { localeFromParams } from '@/i18n/server'
import { serviceSchema } from '@/lib/jsonld'
import { serviceGalleryEntries } from '@/lib/gallery'
import { getServices, getSettings, populated } from '@/lib/queries'
import { buildMetadata } from '@/lib/seo'
import { formatMoney, isPlaceholderMedia } from '@/lib/utils'
import type { Media } from '@/payload-types'

export const revalidate = 3600

const PATH = '/vacation-photographer-bucharest'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await localeFromParams(params)
  const copy = visitorsCopy[lang]
  const service = (await getServices(lang)).find((s) => s.id === VISITORS_SERVICE_ID)
  return buildMetadata({
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: PATH,
    lang,
    image: service ? populated(service.heroImage) : undefined,
  })
}

/** Landing page for tourists and visitors: tourist copy around the Bucharest photoshoot packages and photos. */
export default async function VacationPhotographerPage({ params }: Props) {
  const { lang, t, href } = await localeFromParams(params)
  const copy = visitorsCopy[lang]
  const [services, settings] = await Promise.all([getServices(lang), getSettings()])
  const service = services.find((s) => s.id === VISITORS_SERVICE_ID)

  const slides: Media[] = []
  for (const m of [service?.heroImage, ...(service ? serviceGalleryEntries(service).map((e) => e.media) : [])] as Array<Media | number | null | undefined>) {
    if (m && typeof m === 'object' && m.url && m.mimeType?.startsWith('image/') && !isPlaceholderMedia(m) && !slides.some((s) => s.id === m.id)) slides.push(m)
  }
  const whatsapp = settings.whatsapp?.replace(/\D/g, '')
  const whatsappHref = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(copy.whatsappText)}` : null
  const packages = service?.packages ?? []

  return (
    <>
      <PageHero
        crumbs={[{ name: copy.crumb, path: PATH }]}
        eyebrow={copy.eyebrow}
        title={copy.h1}
        subtitle={
          <>
            {copy.lead}
            {service?.startingPrice ? (
              <span className="mt-3 block">
                {t.common.fromCap} <span className="font-semibold text-fg">{formatMoney(service.startingPrice, settings.currency, lang)}</span>
              </span>
            ) : null}
          </>
        }
        image={service?.heroImage}
        slides={slides.slice(0, 12)}
      >
        {whatsappHref && (
          <a href={whatsappHref} target="_blank" rel="noopener" className="btn-primary" data-cta="visitors_whatsapp">
            {copy.whatsappCta}
          </a>
        )}
        <Link href="#packages" className="btn-ghost">
          {copy.datesCta}
        </Link>
      </PageHero>

      <section className="container-x max-w-4xl space-y-5 py-12 text-lg leading-relaxed text-fg/85">
        {copy.intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow={copy.whyEyebrow} title={copy.whyTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {copy.why.map((w) => (
            <div key={w.title} className="card p-7">
              <h3 className="text-lg font-bold">{w.title}</h3>
              <p className="mt-2 text-sm text-muted">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow={copy.spotsEyebrow} title={copy.spotsTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.spots.map((s) => (
            <div key={s.title} className="border-l-2 border-accent pl-5">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {service && packages.length > 0 && (
        <section id="packages" className="scroll-mt-24 bg-accent-soft py-20">
          <div className="container-x">
            <SectionHeading eyebrow={copy.packagesEyebrow} title={copy.packagesTitle}>
              {copy.packagesIntro}
            </SectionHeading>
            <div className="grid gap-6 lg:grid-cols-3">
              {packages.map((p) => (
                <div key={p.id} className={`card relative flex flex-col p-8 ${p.popular ? 'border-accent ring-1 ring-accent' : ''}`}>
                  {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">{t.services.mostBooked}</span>}
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="mt-3 font-display text-4xl font-bold">{formatMoney(p.price, settings.currency, lang)}</p>
                  {p.hours && <p className="text-sm text-muted">{p.hours === 1 ? t.common.hourLong : fmt(t.common.hoursLong, { hours: p.hours })}</p>}
                  {p.description && <p className="mt-4 text-sm text-muted">{p.description}</p>}
                  <ul className="mt-6 flex-1 space-y-2 text-sm">
                    {(p.includes ?? []).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href(`/book?service=${service.slug}&package=${encodeURIComponent(p.id ?? p.name)}`)}
                    className={`mt-8 ${p.popular ? 'btn-primary' : 'btn-ghost'}`}
                    data-cta="visitors_book"
                  >
                    {t.services.bookPackage}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-20">
        <SectionHeading eyebrow={copy.stepsEyebrow} title={copy.stepsTitle} />
        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((step, i) => (
            <li key={step.title}>
              <span className="text-4xl font-bold text-accent/40">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow={copy.tipsEyebrow} title={copy.tipsTitle} />
        <div className="grid gap-6 sm:grid-cols-2">
          {copy.tips.map((tip) => (
            <div key={tip.title} className="card p-7">
              <h3 className="text-lg font-bold">{tip.title}</h3>
              <p className="mt-2 text-sm text-muted">{tip.text}</p>
            </div>
          ))}
        </div>
        {service && (
          <p className="mt-10">
            <Link href={href(`/services/${service.slug}`)} className="text-accent-2 underline underline-offset-4">
              {copy.moreLink} →
            </Link>
          </p>
        )}
      </section>

      <Faq faqs={copy.faqs} heading={copy.faqHeading} />
      <InquirySection heading={copy.inquiryHeading} defaultService={service?.title} defaultMessage={copy.inquiryMessage} />
      {service && <JsonLd data={serviceSchema(service, settings, null, lang)} />}
    </>
  )
}
