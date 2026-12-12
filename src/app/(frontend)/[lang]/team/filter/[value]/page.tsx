import { teamMetadata, TeamView } from '@/components/TeamView'

export const revalidate = 86400

type Props = { params: Promise<{ lang: string; value: string }> }

/** Built on the first visit and then kept, like any other page. Visitors arrive here through the proxy. */
export const generateStaticParams = () => []

export async function generateMetadata({ params }: Props) {
  return teamMetadata({ params, filter: (await params).value })
}

export default async function FilteredTeamPage({ params }: Props) {
  return <TeamView params={params} filter={(await params).value} />
}
