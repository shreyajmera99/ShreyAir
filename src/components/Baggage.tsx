import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { bagTags } from '../data'
import type { BagTag } from '../data'
import { useReducedMotion } from '../hooks'
import { Reveal } from './Reveal'

const N = bagTags.length
/** The belt brings in the next bag this often. */
const AUTO_MS = 7000
/** How long one belt move takes; keep in step with .claim__track's transition. */
const MOVE_MS = 900
/** Three copies of the bags, so the belt can run forever either way. */
const BELT = [...bagTags, ...bagTags, ...bagTags]

const STICKERS: Record<BagTag['tone'], string> = {
  accent: 'PRIORITY',
  card: 'FRAGILE',
  soft: 'CABIN OK',
}

function Bag({ bag, copy }: { bag: BagTag; copy: boolean }) {
  return (
    <article className={`bag bag--${bag.tone}`} aria-hidden={copy || undefined}>
      <span className="bag__handle" />
      <span className="bag__tag">
        <span className="bag__tag-air">SA</span>
        <span className="bag__tag-code">BOM</span>
        <span className="bag__tag-bars" />
      </span>
      <div className="bag__body">
        <span className="bag__sticker">{STICKERS[bag.tone]}</span>
        <strong className="bag__code">{bag.code}</strong>
        <span className="bag__name">{bag.name}</span>
        <span className="bag__items">{bag.items}</span>
      </div>
      <span className="bag__wheels">
        <i />
        <i />
      </span>
    </article>
  )
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Baggage claim: the skills ride a conveyor belt, one bag at a time. */
export function Baggage() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  // Index of the left-most bag in view. At rest it stays in the middle copy.
  const indexRef = useRef(N)
  const [index, setIndex] = useState(N)
  const [animate, setAnimate] = useState(true)
  const [moves, setMoves] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [inView, setInView] = useState(false)
  const [tabHidden, setTabHidden] = useState(() => document.hidden)
  const busy = useRef(false)
  const swipeX = useRef<number | null>(null)

  const move = useCallback(
    (step: 1 | -1) => {
      if (busy.current) return
      setDir(step)
      setMoves((m) => m + 1)
      if (reduced) {
        const next = N + ((((indexRef.current + step - N) % N) + N) % N)
        indexRef.current = next
        setIndex(next)
        return
      }
      busy.current = true
      indexRef.current += step
      setAnimate(true)
      setIndex(indexRef.current)
      window.setTimeout(() => {
        busy.current = false
        // Past either end of the middle copy: jump back to the same bag in it, unseen.
        const i = indexRef.current
        if (i >= 2 * N || i < N) {
          indexRef.current = i >= 2 * N ? i - N : i + N
          setAnimate(false)
          setIndex(indexRef.current)
        }
      }, MOVE_MS)
    },
    [reduced],
  )

  // Turn the slide back on once the unseen jump has been painted.
  useEffect(() => {
    if (animate) return
    let b = 0
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setAnimate(true))
    })
    return () => {
      cancelAnimationFrame(a)
      cancelAnimationFrame(b)
    }
  }, [animate])

  // Only run the belt while it is on screen and the tab is visible.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    const onVis = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const paused = reduced || hover || focus || !inView || tabHidden

  // Every 7 s the next bag comes round; any move restarts the count.
  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(() => move(1), AUTO_MS)
    return () => window.clearTimeout(t)
  }, [paused, moves, move])

  const onPointerDown = (e: PointerEvent) => {
    swipeX.current = e.pointerType === 'mouse' ? null : e.clientX
  }
  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return
    const dx = e.clientX - swipeX.current
    swipeX.current = null
    if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1)
  }

  const shown = (((index - N) % N) + N) % N
  const trackClass = ['claim__track', animate ? '' : 'is-instant', moves > 0 ? `is-jolt-${moves % 2}` : '']
    .filter(Boolean)
    .join(' ')

  return (
    <section
      id="baggage"
      ref={sectionRef}
      className="section baggage"
      aria-roledescription="carousel"
      aria-label="Baggage claim: skills I carry"
    >
      <Reveal className="container section-head">
        <h2 className="display">BAGGAGE CLAIM</h2>
        <span className="mono">Belt 1 · skills I carry on every flight</span>
      </Reveal>

      <div
        className="container claim-bar"
        onFocus={(e) => setFocus(e.target.matches(':focus-visible'))}
        onBlur={() => setFocus(false)}
      >
        <div className="claim-status mono">
          <span className={`claim-light ${paused ? '' : 'is-on'}`} />
          <span>{paused ? 'BELT PAUSED' : 'NEXT BAG IN 7s'}</span>
          <span className="claim-progress">
            <span key={`${moves}-${paused}`} className={paused ? '' : 'is-running'} />
          </span>
        </div>
        <div className="claim-controls">
          <button type="button" className="claim-btn" onClick={() => move(-1)} aria-label="Previous bag">
            <Arrow />
          </button>
          <span className="claim-count mono">
            {String(shown + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
          </span>
          <button type="button" className="claim-btn" onClick={() => move(1)} aria-label="Next bag">
            <Arrow flip />
          </button>
        </div>
      </div>

      <div
        className="claim"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeX.current = null)}
      >
        <div className={trackClass} style={{ '--i': index, '--dir': dir } as CSSProperties}>
          {BELT.map((bag, i) => (
            <Bag key={i} bag={bag} copy={i < N || i >= 2 * N} />
          ))}
        </div>
      </div>
      <div className="claim-frame" aria-hidden="true" />
    </section>
  )
}
