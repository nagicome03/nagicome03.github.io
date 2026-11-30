import { useEffect, useRef } from 'react'

const HOVERABLE = 'a, button, summary, [role="tab"], label, .sheet'

// A wine-red dot that replaces the mouse pointer, like the dot in the Ncm. logo.
// It grows into a ring over links and buttons. Only on devices with a real mouse.
export default function CursorDot() {
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = dot.current
    if (!el || !window.matchMedia('(pointer: fine)').matches) return

    document.documentElement.classList.add('has-cursor-dot')
    let x = -100
    let y = -100
    let frame = 0

    // Shake detection: several quick left/right reversals in a short window
    // make the dot grow 3x for a moment, so it's easy to find (like macOS).
    let lastX = 0
    let dirX = 0
    let flips: number[] = []
    let shakeTimer = 0

    const render = () => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frame = 0
    }
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY

      const dx = x - lastX
      lastX = x
      if (Math.abs(dx) > 12) {
        const dir = Math.sign(dx)
        if (dir !== dirX) {
          const now = performance.now()
          flips = flips.filter((t) => now - t < 450)
          flips.push(now)
          dirX = dir
          if (flips.length >= 4) {
            el.classList.add('is-shake')
            window.clearTimeout(shakeTimer)
            shakeTimer = window.setTimeout(() => el.classList.remove('is-shake'), 900)
          }
        }
      }

      el.classList.add('is-visible')
      el.classList.toggle('is-hover', !!(e.target as Element).closest?.(HOVERABLE))
      // On the dark footer the wine dot would disappear, so it turns cream there.
      el.classList.toggle('is-dark', !!(e.target as Element).closest?.('.site-footer'))
      if (!frame) frame = requestAnimationFrame(render)
    }
    const onDown = () => el.classList.add('is-down')
    const onUp = () => el.classList.remove('is-down')
    const onLeave = () => el.classList.remove('is-visible')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      document.documentElement.classList.remove('has-cursor-dot')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
      window.clearTimeout(shakeTimer)
    }
  }, [])

  return (
    <div ref={dot} className="cursor-dot" aria-hidden="true">
      <span />
    </div>
  )
}
