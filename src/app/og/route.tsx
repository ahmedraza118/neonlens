import { ImageResponse } from 'next/og'

// Lumenza mark (same as brand/lumenza-icon.svg), inlined so the image needs no file read.
const MARK = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill-rule="evenodd" fill="#0f766e" d="M8 10a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v22h20a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6zM36 37a9 9 0 1 0 0 18a9 9 0 1 0 0-18z"/><circle cx="36" cy="46" r="5" fill="#0f766e"/><circle cx="38" cy="44" r="1.6" fill="#e0a93b"/><rect x="13" y="10" width="12" height="5" rx="2.5" fill="#e0a93b"/></svg>')}`

/** Branded 1200×630 social card for pages without their own photo: /og?title=…&eyebrow=… */
export function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const title = (searchParams.get('title') ?? 'Lumenza').slice(0, 120)
  const eyebrow = (searchParams.get('eyebrow') ?? 'Photography & Film').slice(0, 80)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 80,
          background: 'linear-gradient(135deg, #fbfaf7 0%, #e4f3ef 100%)',
          color: '#1d1d1f',
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 600, color: '#0f766e' }}>{eyebrow}</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginTop: 20, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
          <img src={MARK} width={52} height={52} alt="" />
          <div style={{ fontSize: 34, fontWeight: 700, color: '#1d1d1f' }}>Lumenza</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  )
}
