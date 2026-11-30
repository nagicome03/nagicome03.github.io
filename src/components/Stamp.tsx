import type { CSSProperties } from 'react'

interface Props {
  children: string
  tilt?: number
  className?: string
  /** Thump the stamp onto the page after this many ms. */
  animateDelay?: number
}

export default function Stamp({ children, tilt = -8, className = '', animateDelay }: Props) {
  const animated = animateDelay !== undefined
  const style = { '--r': `${tilt}deg`, '--sd': `${animateDelay ?? 0}ms` } as CSSProperties
  return (
    <span className={`stamp ${animated ? 'stamp--animated' : ''} ${className}`} style={style}>
      {children}
    </span>
  )
}
