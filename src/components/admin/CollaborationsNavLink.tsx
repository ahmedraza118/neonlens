import Link from 'next/link'

export function CollaborationsNavLink() {
  return (
    <div className="collab-nav">
      <p className="growth-muted">🤝 Collaborations</p>
      <Link href="/admin/collaborations?kind=freelancer" className="growth-nav-link">Photographers & videographers</Link>
      <Link href="/admin/collaborations?kind=studio" className="growth-nav-link">Studios</Link>
    </div>
  )
}
