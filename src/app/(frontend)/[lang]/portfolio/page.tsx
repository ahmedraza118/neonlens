import { portfolioMetadata, PortfolioView } from '@/components/PortfolioView'

export const revalidate = 86400

type Props = { params: Promise<{ lang: string }> }

export const generateMetadata = ({ params }: Props) => portfolioMetadata({ params })

export default function PortfolioPage({ params }: Props) {
  return <PortfolioView params={params} />
}
