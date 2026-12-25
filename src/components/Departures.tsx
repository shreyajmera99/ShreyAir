import { useCallback, useEffect, useRef, useState } from 'react'
import { flights } from '../data'
import type { FlightStatus } from '../data'
import { prefersReducedMotion, useOnEnter } from '../hooks'
import { Reveal } from './Reveal'

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const SETTLED = 999
const FRAMES = 40

const toneClass: Record<FlightStatus, string> = {
  inflight: 'tone-inflight',
  star: 'tone-star',
  promoted: 'tone-promoted',
  layover: 'tone-layover',
}

function flap(text: string, len: number, row: number, offset: number, frame: number) {
  return text
    .padEnd(len, ' ')
    .split('')
    .map((c, i) => {
      const settleAt = row * 3 + Math.floor(i * 0.9) + offset
      if (frame >= settleAt || c === ' ') return c
      return CHARSET[(frame * 7 + i * 13 + row * 5) % CHARSET.length]
    })
}

function Cells({ chars, className = '' }: { chars: string[]; className?: string }) {
  return (
    <span className={`flap ${className}`}>
      {chars.map((c, i) => (
        <span key={i} className="flap__cell">
          {c}
        </span>
      ))}
    </span>
  )
}

/** Split-flap departures board. Scrambles and settles every time it scrolls into view. */
export function Departures() {
  const [frame, setFrame] = useState(SETTLED)
  const timer = useRef<number | undefined>(undefined)

  const run = useCallback(() => {
    if (prefersReducedMotion()) return
    window.clearInterval(timer.current)
    let f = 0
    setFrame(0)
    timer.current = window.setInterval(() => {
      f += 1
      if (f > FRAMES) {
        window.clearInterval(timer.current)
        setFrame(SETTLED)
      } else {
        setFrame(f)
      }
    }, 55)
  }, [])

  useEffect(() => () => window.clearInterval(timer.current), [])
  const ref = useOnEnter<HTMLElement>(run, 0.35)

  return (
    <section id="departures" ref={ref} className="departures">
      <div className="container">
        <Reveal className="section-head">
          <h2 className="display accent-dark">DEPARTURES</h2>
          <span className="mono dmuted">Career flight history · 2019 → now</span>
        </Reveal>
        <div className="board-scroll">
          <div className="board" role="table" aria-label="Career history">
            <div className="board__row board__row--head" role="row">
              <span role="columnheader">YEAR</span>
              <span role="columnheader">FLIGHT</span>
              <span role="columnheader">AIRLINE</span>
              <span role="columnheader">ROLE</span>
              <span role="columnheader">STATUS</span>
            </div>
            {flights.map((f, row) => (
              <div className="board__row" role="row" key={f.flight}>
                <span role="cell" className="board__year">
                  {f.year}
                </span>
                <span role="cell" className="accent-dark">
                  {f.flight}
                </span>
                <span role="cell" aria-label={f.airline}>
                  <Cells chars={flap(f.airline, 14, row, 4, frame)} />
                </span>
                <span role="cell" className="board__role">
                  {f.role}
                </span>
                <span role="cell" aria-label={f.status}>
                  <Cells chars={flap(f.status, 13, row, 10, frame)} className={toneClass[f.tone]} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
