import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import shreyPhoto from '../assets/shrey.webp'
import { stamps } from '../data'
import { useOnEnter, useReducedMotion } from '../hooks'
import { Plane } from './icons'

/** The first stamp comes down once the cover has swung open. */
const STAMP_START = 1500
/** Time between stamps: move over, press, lift. */
const STAMP_STEP = 520

/** Machine-readable zone, 44 characters a line like a real passport. */
const MRZ = ['P<INDAJMERA<<SHREY'.padEnd(44, '<'), 'SA2026<<BOM<<FULLSTACK<<RISINGSTAR'.padEnd(44, '<')]

/**
 * A navy passport booklet. It opens by itself when scrolled into view (and on tap):
 * a reader scans the holder page while a rubber stamp inks each certification
 * and education stamp onto the visa page.
 * The cover uses a plane-and-globe crest rather than the State Emblem of India,
 * whose use is restricted by law.
 */
export function Passport() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [inked, setInked] = useState(0)
  const [active, setActive] = useState(-1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const ref = useOnEnter<HTMLDivElement>(() => setOpen(true), 0.45)
  const tilt = useRef<HTMLDivElement>(null)
  const stampEls = useRef<(HTMLSpanElement | null)[]>([])
  const raf = useRef(0)

  // Stamp one visa at a time once the passport is open.
  useEffect(() => {
    if (!open || reduced) return
    const timers = stamps.map((_, i) =>
      window.setTimeout(() => {
        const el = stampEls.current[i]
        if (el) setPos({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 })
        setActive(i)
        setInked(i + 1)
      }, STAMP_START + i * STAMP_STEP),
    )
    timers.push(window.setTimeout(() => setActive(-1), STAMP_START + stamps.length * STAMP_STEP + 200))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [open, reduced])

  // The booklet leans gently towards the mouse.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      tilt.current?.style.setProperty('--ty', `${x * 10}deg`)
      tilt.current?.style.setProperty('--tx', `${y * -7}deg`)
    })
  }
  const onLeave = () => {
    cancelAnimationFrame(raf.current)
    tilt.current?.style.setProperty('--ty', '0deg')
    tilt.current?.style.setProperty('--tx', '0deg')
  }

  const toggle = () => {
    if (open) {
      // Closing wipes the visa page, so the stamps come down again next time.
      setInked(0)
      setActive(-1)
    }
    setOpen(!open)
  }

  // With reduced motion every stamp is simply there.
  const shown = open && reduced ? stamps.length : inked
  const stamper = active >= 0 ? stamps[active] : null

  return (
    <section id="passport" className="container section">
      <div className="section-head">
        <h2 className="display">PASSPORT CONTROL</h2>
        <span className="mono">Certifications &amp; education · tap the passport to {open ? 'close' : 'open'} it</span>
      </div>

      <div ref={ref} className={`pp-scene ${open ? 'is-open' : ''}`} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div ref={tilt} className="pp-tilt">
          <button
            type="button"
            className="pp-book"
            aria-expanded={open}
            aria-label={open ? 'Close passport' : 'Open passport'}
            onClick={toggle}
          >
            {/* Visa page, under the cover */}
            <span className="pp-page pp-page--visa">
              <span className="pp-page__head">
                <span>VISAS</span>
                <span lang="hi">वीज़ा</span>
                <span className="pp-count">{String(shown).padStart(2, '0')}</span>
              </span>
              <span className="pp-stamps">
                {stamps.map((s, i) => (
                  <span
                    key={s.title + s.sub}
                    ref={(el) => {
                      stampEls.current[i] = el
                    }}
                    className={`pp-stamp pp-stamp--${s.shape} ${i < shown ? 'is-inked' : ''}`}
                    style={{ '--r': `${s.rotate}deg`, color: s.color, borderColor: s.color } as CSSProperties}
                  >
                    <span className="pp-stamp__top">{s.top}</span>
                    <span className="pp-stamp__title">{s.title}</span>
                    <span className="pp-stamp__sub">{s.sub}</span>
                  </span>
                ))}
              </span>
              <span
                className={`pp-stamper ${stamper ? 'is-on' : ''}`}
                style={{ '--x': `${pos.x}px`, '--y': `${pos.y}px`, color: stamper?.color } as CSSProperties}
                aria-hidden="true"
              >
                <span key={active} className="pp-stamper__body" />
              </span>
            </span>

            {/* Cover: front face is the navy cover, back face becomes the holder page */}
            <span className="pp-cover">
              <span className="pp-cover__front">
                <span className="pp-gold pp-cover__country">
                  <span lang="hi">भारत गणराज्य</span>
                  <span>REPUBLIC OF INDIA</span>
                </span>
                <span className="pp-crest" aria-hidden="true">
                  <span className="pp-globe" />
                  <span className="pp-orbit">
                    <Plane size={18} heading={90} />
                  </span>
                </span>
                <span className="pp-gold pp-cover__title">
                  <span lang="hi">पासपोर्ट</span>
                  <span>PASSPORT</span>
                </span>
                <span className="pp-chip" aria-hidden="true" />
                <span className="pp-cover__hint">TAP TO OPEN</span>
              </span>
              <span className="pp-cover__back pp-page pp-page--holder">
                <span className="pp-page__head">
                  <span>SHREY AIR</span>
                  <span>HOLDER</span>
                </span>
                <span className="pp-verified" aria-hidden="true">
                  ✓ VERIFIED
                </span>
                <span className="pp-holder">
                  <span className="pp-photo">
                    <img src={shreyPhoto} alt="" width={88} height={112} loading="lazy" decoding="async" />
                  </span>
                  <span className="pp-fields">
                    <span>
                      <small>Surname / उपनाम</small>AJMERA
                    </span>
                    <span>
                      <small>Given name / दिया गया नाम</small>SHREY
                    </span>
                    <span>
                      <small>Nationality / राष्ट्रीयता</small>INDIAN
                    </span>
                    <span>
                      <small>Home base</small>MUMBAI
                    </span>
                  </span>
                </span>
                <span className="pp-fields pp-fields--wide">
                  <span>
                    <small>Occupation</small>FULL-STACK DEVELOPER
                  </span>
                  <span>
                    <small>Status</small>★ RISING STAR
                  </span>
                </span>
                <span className="pp-sign">Shrey</span>
                <span className="pp-mrz" aria-hidden="true">
                  {MRZ.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
                <span className="pp-scan" aria-hidden="true" />
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
