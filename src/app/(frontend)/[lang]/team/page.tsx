import { teamMetadata, TeamView } from '@/components/TeamView'

export const revalidate = 86400

type Props = { params: Promise<{ lang: string }> }

export const generateMetadata = ({ params }: Props) => teamMetadata({ params })

export default function TeamPage({ params }: Props) {
  return <TeamView params={params} />
}
