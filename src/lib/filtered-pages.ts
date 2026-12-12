/**
 * Filtered views (/portofoliu?service=…, /echipa?role=…) have their own pre-built page, e.g.
 * /portfolio/filter/<slug>. Reading the query inside the page instead would make Vercel run it on
 * every visit, which used up the free plan's CPU time. The proxy does the mapping; visitors only
 * ever see the address with the query.
 */
export const VIDEO_FILTER = 'type-video'

/** Anything else is ignored, so made-up addresses cannot fill the cache. */
const VALUE_RE = /^[a-z0-9-]{1,80}$/

/** Internal path (English folder names) that serves `path` with this query. */
export function filteredPath(path: string, query: URLSearchParams): string {
  let value: string | null = null
  if (path === '/portfolio') value = query.get('service') || (query.get('type') === 'video' ? VIDEO_FILTER : null)
  else if (path === '/team') value = query.get('role')
  return value && VALUE_RE.test(value) ? `${path}/filter/${value}` : path
}

/** The page a pre-built filtered view belongs to: '/portfolio/filter/x' → '/portfolio'. */
export function withoutFilter(path: string): string {
  return path.replace(/^\/(portfolio|team)\/filter\/[^/]+$/, '/$1')
}
