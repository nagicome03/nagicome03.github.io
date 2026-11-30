interface Props {
  items: string[]
  reverse?: boolean
}

// Infinite typographic ribbon. The list is rendered twice so the loop has no seam.
export default function Marquee({ items, reverse }: Props) {
  const row = (hidden: boolean) => (
    <span className="marquee__row" aria-hidden={hidden}>
      {items.map((t) => (
        <span key={t} className="marquee__item">
          {t}
          <svg className="marquee__star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </span>
  )

  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
