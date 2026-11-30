import type { HTMLAttributes } from 'react'

interface Props extends HTMLAttributes<HTMLElement> {
  html: string
  as?: 'span' | 'p'
  'data-reveal'?: boolean | string
}

// Renders our own translation strings that contain simple markup like <em>.
// Only use it with static strings from src/i18n or src/data, never with user input.
export default function Rich({ html, as: Tag = 'span', ...rest }: Props) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />
}
