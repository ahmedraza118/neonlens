import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'

import { CollaborationsBoard } from './CollaborationsBoard'

/** Admin → Collaborations: who to contact, what to send, who answered and who agreed. */
export async function CollaborationsView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, visibleEntities, permissions, locale } = initPageResult
  if (!req.user) redirect('/admin/login')
  const query = Object.fromEntries(Object.entries(searchParams ?? {}).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v])) as Record<string, string>
  const { docs } = await req.payload.find({ collection: 'collaborators', limit: 2000, depth: 0, pagination: false, sort: ['priority', 'name'], overrideAccess: false, user: req.user })

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      permissions={permissions}
      searchParams={searchParams}
      user={req.user}
      visibleEntities={visibleEntities}
    >
      <Gutter className="growth collab">
        <CollaborationsBoard key={query.kind === 'studio' ? 'studio' : 'freelancer'} initial={docs} query={query} />
      </Gutter>
    </DefaultTemplate>
  )
}
