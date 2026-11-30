import type { CSSProperties } from 'react'

interface Props {
  text: string
  className?: string
  /** Delay before the first letter, in ms. */
  delay?: number
  /** Time between letters, in ms. */
  stagger?: number
}

// Splits text into letters that rise in one by one. Words stay together so lines
// still wrap between words. Screen readers read the hidden plain copy instead.
export default function SplitText({ text, className = '', delay = 0, stagger = 45 }: Props) {
  let n = 0
  const words = text.split(' ')
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="split__word">
            {[...word].map((ch, i) => (
              <span key={i} className="split__char" style={{ '--d': `${delay + n++ * stagger}ms` } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </span>
  )
}
