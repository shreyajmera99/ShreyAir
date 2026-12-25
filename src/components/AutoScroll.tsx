import { useEffect } from 'react'
import { prefersReducedMotion } from '../hooks'

/** Seconds of no scrolling, tapping or typing before the page moves on by itself. */
const IDLE_MS = 5000
/** A section taller than the screen is read a screen at a time, not skipped. */
const MAX_STEP = 0.85

function nextStop(): number | null {
  const y = window.scrollY
  const bottom = document.documentElement.scrollHeight - window.innerHeight
  if (y >= bottom - 4) return null
  const next = Array.from(document.querySelectorAll<HTMLElement>('main > section'), (s) => s.getBoundingClientRect().top + y).find(
    // Skip a stop that is barely below (e.g. the hero, just under the header).
    (t) => t > y + 120,
  )
  return Math.min(next ?? bottom, y + window.innerHeight * MAX_STEP, bottom)
}

/**
 * Walks the page down one section every 5 seconds. Any scroll, wheel, tap, click
 * or key from the visitor restarts the wait, so they can always scroll up and down
 * freely. Stops at the bottom; off for reduced motion.
 */
export function AutoScroll({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return
    let timer = 0
    let ownScrollUntil = 0

    const step = () => {
      const top = nextStop()
      if (top !== null && !document.hidden) {
        ownScrollUntil = performance.now() + 1500
        window.scrollTo({ top, behavior: 'smooth' })
      }
      arm()
    }
    const arm = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(step, IDLE_MS)
    }
    // Scrolls we start ourselves don't count as the visitor taking over.
    const onScroll = () => {
      if (performance.now() > ownScrollUntil) arm()
    }

    const userEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    userEvents.forEach((e) => window.addEventListener(e, arm, { passive: true }))
    window.addEventListener('scroll', onScroll, { passive: true })
    arm()
    return () => {
      window.clearTimeout(timer)
      userEvents.forEach((e) => window.removeEventListener(e, arm))
      window.removeEventListener('scroll', onScroll)
    }
  }, [enabled])

  return null
}
