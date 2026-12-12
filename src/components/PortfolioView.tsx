import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProjectCard } from '@/components/Cards'
import { Gallery, GroupedGallery } from '@/components/Gallery'
import { InquirySection } from '@/components/InquirySection'
import { SectionHeading } from '@/components/SectionHeading'
import { fmt } from '@/i18n/config'
import { localeFromParams } from '@/i18n/server'
import { VIDEO_FILTER } from '@/lib/filtered-pages'
import { groupGalleryItems } from '@/lib/gallery'
import { getContentPresence, getGalleryItems, getProjects, getService, getServices, getSettings, populated } from '@/lib/queries'
import { buildMetadata } from '@/lib/seo'
import { cn } from '@/lib/utils'
import type { Service } from '@/payload-types'

/** `filter`: a service slug (in either language) or VIDEO_FILTER; undefined shows everything. */
type Props = { params: Promise<{ lang: string }>; filter?: string }

export async function portfolioMetadata({ params, filter }: Props): Promise<Metadata> {
  const { lang, t } = await localeFromParams(params)
  const [settings, presence] = await Promise.all([getSettings(), getContentPresence()])
  return buildMetadata({
    title: t.portfolio.metaTitle,
    description: fmt(t.portfolio.metaDescription, { name: settings.businessName }),
    path: '/portfolio',
    lang,
    // Filtered views are variations of the same page; keep them out of the index.
    noIndexFollow: Boolean(filter) || !presence.portfolio,
  })
}

/**
 * The portfolio is the one place to see the work: a gallery split into sections (one per service,
 * plus Video), then the full project stories. New visitors pick a category instead of scrolling
 * one long mixed wall of photos.
 */
export async function PortfolioView({ params, filter }: Props) {
  const { lang, t, href } = await localeFromParams(params)
  const videoOnly = filter === VIDEO_FILTER
  const [services, allItems, allProjects] = await Promise.all([getServices(), getGalleryItems(lang), getProjects()])
  // The slug in the URL may be the other language's, after using the language switcher.
  const active = filter && !videoOnly ? await getService(filter) : null
  if (filter && !videoOnly && !active) redirect(href('/portfolio'))

  const projectService = (p: (typeof allProjects)[number]) => populated<Service>(p.service)?.id ?? p.service
  // Only sections that have something to show: an empty tab would be a dead end.
  const sections = services.filter((s) => allItems.some((i) => i.section === s.slug) || allProjects.some((p) => projectService(p) === s.id))
  const hasVideo = allItems.some((i) => i.kind === 'video')

  const items = videoOnly ? allItems.filter((i) => i.kind === 'video') : active ? allItems.filter((i) => i.section === active.slug) : allItems
  const projects = videoOnly ? [] : active ? allProjects.filter((p) => projectService(p) === active.id) : allProjects

  const tab = (isActive: boolean) =>
    cn(
      'shrink-0 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors',
      isActive ? 'border-accent bg-accent text-white' : 'border-line bg-surface text-muted hover:border-accent/50 hover:text-fg',
    )

  return (
    <>
      <section className="container-x pt-12 pb-20">
        <Breadcrumbs items={[{ name: t.nav.portfolio, path: '/portfolio' }]} />
        <div className="mt-8">
          <SectionHeading as="h1" eyebrow={t.portfolio.eyebrow} title={t.portfolio.title}>
            {t.portfolio.intro}
          </SectionHeading>
        </div>

        {(sections.length > 1 || hasVideo) && (
          <nav aria-label={t.gallery.sections} className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <Link href={href('/portfolio')} scroll={false} aria-current={!active && !videoOnly ? 'page' : undefined} className={tab(!active && !videoOnly)}>
              {t.gallery.all}
            </Link>
            {sections.map((s) => (
              <Link
                key={s.id}
                href={href(`/portfolio?service=${s.slug}`)}
                scroll={false}
                aria-current={active?.id === s.id ? 'page' : undefined}
                className={tab(active?.id === s.id)}
              >
                {s.title}
              </Link>
            ))}
            {hasVideo && (
              <Link href={href('/portfolio?type=video')} scroll={false} aria-current={videoOnly ? 'page' : undefined} className={tab(videoOnly)}>
                {t.gallery.video}
              </Link>
            )}
          </nav>
        )}

        {items.length > 0 && (
          <>
            <p className="mb-4 text-sm text-muted">{items.length === 1 ? t.gallery.countOne : fmt(t.gallery.count, { n: items.length })}</p>
            {/* key: switching tabs starts the new section from its first photos. A picked service is
                shown in its titled sections; "All" and "Video" stay one grid. */}
            {active ? (
              <GroupedGallery
                key={active.id}
                groups={groupGalleryItems(items, Object.fromEntries((active.gallerySections ?? []).map((g) => [g.title?.trim() ?? '', g.description])))}
                initial={12}
                headingLevel="h2"
              />
            ) : (
              <Gallery key={`all-${videoOnly}`} items={items} initial={16} />
            )}
          </>
        )}

        {items.length === 0 && projects.length === 0 && <p className="text-muted">{t.portfolio.empty}</p>}
      </section>

      {projects.length > 0 && (
        <section className="border-t border-line bg-surface-2/50 py-20">
          <div className="container-x">
            <SectionHeading eyebrow={t.portfolio.storiesEyebrow} title={t.portfolio.storiesTitle} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} priority={items.length === 0 && i < 3} />
              ))}
            </div>
          </div>
        </section>
      )}
      <InquirySection defaultService={active?.title} />
    </>
  )
}
