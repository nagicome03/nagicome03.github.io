import type { CSSProperties, ReactNode } from 'react'

interface Props {
  tone?: string
  src?: string
  alt?: string
  caption?: ReactNode
  /** Rotation in degrees, gives the "pinned on the desk" feel. */
  tilt?: number
  clip?: boolean
  placeholder?: string
  className?: string
}

export function Clip() {
  return (
    <svg className="clip" viewBox="0 0 24 64" aria-hidden="true">
      <path
        d="M8 20V8a4 4 0 0 1 8 0v40a7 7 0 0 1-14 0V14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Polaroid({ tone = '#888', src, alt = '', caption, tilt = 0, clip, placeholder, className = '' }: Props) {
  return (
    <figure className={`polaroid ${className}`} style={{ '--tilt': `${tilt}deg` } as CSSProperties}>
      {clip && <Clip />}
      <div className={`polaroid__photo ${src ? 'has-img' : ''}`} style={src ? undefined : { backgroundColor: tone }}>
        {src ? <img src={src} alt={alt} loading="lazy" /> : <span>{placeholder ?? 'imagen'}</span>}
      </div>
      {caption && <figcaption className="polaroid__caption">{caption}</figcaption>}
    </figure>
  )
}
