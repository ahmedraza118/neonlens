import { type NextRequest, NextResponse } from 'next/server'

import { defaultLocale, isLocale, isTranslatedInternalSegment, LOCALE_COOKIE, parsePublicPath, withLocale } from '@/i18n/config'
import { filteredPath } from '@/lib/filtered-pages'

/**
 * Language routing. Pages live under app/(frontend)/[lang] with English folder names:
 *  - /en/...          → English, served as is
 *  - /servicii/...    → Romanian (main language): rewritten internally to /ro/services/...
 *  - /ro/...          → redirected to the Romanian URL without prefix (one address per page)
 *  - ?service=, ?role= → the pre-built page of that filter (src/lib/filtered-pages.ts)
 *  - /services/...    → old English URLs (before Romanian became the main language): → /en/services/...
 * Visitors who picked English (cookie) are sent to /en/... when they arrive on a Romanian URL from
 * outside the site. Clicks inside the site are left alone: the visitor is choosing that page, and a
 * cookie that is not updated yet (the switcher before JavaScript has loaded) must not undo the choice.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  // One URL per page: /SERVICII or /Servicii → /servicii (all our URLs are lowercase).
  if (pathname !== pathname.toLowerCase()) {
    const url = req.nextUrl.clone()
    url.pathname = pathname.toLowerCase()
    return NextResponse.redirect(url, 308)
  }
  const first = pathname.split('/')[1] ?? ''
  const redirect = (to: string) => {
    const url = req.nextUrl.clone()
    url.pathname = to
    return NextResponse.redirect(url, 308)
  }

  if (isLocale(first) && first !== defaultLocale) {
    const path = pathname.slice(first.length + 1) || '/'
    const target = filteredPath(path, req.nextUrl.searchParams)
    if (target === path) return NextResponse.next()
    const url = req.nextUrl.clone()
    url.pathname = `/${first}${target}`
    return NextResponse.rewrite(url)
  }
  if (first === defaultLocale) return redirect(withLocale(pathname.slice(defaultLocale.length + 1) || '/', defaultLocale))
  if (isTranslatedInternalSegment(first)) return redirect(`/en${pathname}`)

  const { path } = parsePublicPath(pathname)
  const preferred = req.cookies.get(LOCALE_COOKIE)?.value
  const internalNavigation = req.headers.get('sec-fetch-site') === 'same-origin'
  if (isLocale(preferred) && preferred !== defaultLocale && !internalNavigation) {
    const url = req.nextUrl.clone()
    url.pathname = withLocale(path, preferred)
    return NextResponse.redirect(url, 307)
  }

  const url = req.nextUrl.clone()
  const target = filteredPath(path, req.nextUrl.searchParams)
  url.pathname = `/${defaultLocale}${target === '/' ? '' : target}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Skip the CMS, its API (uploads must not pass through here), Next internals and root-level files
  // (including the IndexNow key file, see scripts/indexnow.mjs).
  matcher: ['/((?!api|admin|_next|og|webhooks|sitemap.xml|robots.txt|manifest.webmanifest|icon.svg|apple-icon.png|brand/|favicon.ico|llms.txt|bd45f9b41649ca35b7baa07d1512d526.txt).*)'],
}
