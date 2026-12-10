/**
 * The Lumenza mark: a camera shaped like an L (the grip is the upright, the lens sits in the foot,
 * the gold bar is the flash). Master files and exports live in /brand; keep this in sync with
 * brand/lumenza-icon.svg. The body takes the current text colour.
 */
export function LogoMark({ className, flash = '#e0a93b' }: { className?: string; flash?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className} focusable="false">
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M8 10a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v22h20a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6zM36 37a9 9 0 1 0 0 18a9 9 0 1 0 0-18z"
      />
      <circle cx="36" cy="46" r="5" fill="currentColor" />
      <circle cx="38" cy="44" r="1.6" fill={flash} />
      <rect x="13" y="10" width="12" height="5" rx="2.5" fill={flash} />
    </svg>
  )
}
