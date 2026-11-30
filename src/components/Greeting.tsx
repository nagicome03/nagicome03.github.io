import { useEffect, useState } from 'react'

const words = ['Hola :D/', 'Salut :D/', 'Hello :D/']

// Cycles through greetings in Catalan, French and English.
export default function Greeting() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), 2200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="greeting">
      <span className="sr-only">{words[0]}</span>
      <span key={i} className="greeting__word" aria-hidden="true">
        {words[i]}
      </span>
    </span>
  )
}
