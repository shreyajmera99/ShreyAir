import { useEffect, useRef } from 'react'
import { links, tickerItems } from '../data'
import { useReducedMotion } from '../hooks'
import { Plane, PlanePath } from './icons'
import { Reveal } from './Reveal'

export function Header() {
  return (
    <header className="site-header container">
      <a href="#top" className="brand">
        <span className="brand__mark" aria-hidden="true">
          <span className="brand__plane">
            <Plane size={20} heading={45} />
          </span>
        </span>
        <span>
          SHREY <span className="brand__air">AIR</span>
        </span>
      </a>
      <nav aria-label="Main" className="site-nav hide-m">
        <a href="#departures">DEPARTURES</a>
        <a href="#baggage">BAGGAGE</a>
        <a href="#lounge">LOUNGE</a>
        <a href="#passport">PASSPORT</a>
        <a href="#final">GATE</a>
      </nav>
      <a href="#final" className="btn btn--ink btn--sm">
        Check in →
      </a>
    </header>
  )
}

export function Ticker() {
  const items = [...tickerItems, ...tickerItems]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="belt ticker__track">
        {items.map((t, i) => (
          <span key={i} lang={/[\u0900-\u097F]/.test(t) ? 'hi' : undefined}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export function FlightMap() {
  const svg = useRef<SVGSVGElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = svg.current
    if (!el) return
    if (reduced) el.pauseAnimations()
    else el.unpauseAnimations()
  }, [reduced])

  return (
    <section className="container section">
      <div className="g2 g2--center">
        <Reveal>
          <div className="mono">FLIGHT MAP</div>
          <h2 className="display display--md">
            BOM ⇄ AMD,
            <br />
            and back home.
          </h2>
          <p className="lede muted">
            Took off in Mumbai, spent 1 year 5 months in Gandhinagar (promoted from trainee to developer), then flew back home for
            eClinicalWorks and Sparkt.
          </p>
        </Reveal>
        <Reveal className="card map-card" delay={0.15}>
          <svg ref={svg} viewBox="0 0 560 320" width="100%" role="img" aria-label="Route between Mumbai and Gandhinagar with a plane looping between them">
            <path id="loop" className="march" d="M140 250 C 200 90, 340 50, 420 80 C 380 160, 260 260, 140 250" fill="none" stroke="var(--sky)" strokeWidth="2.5" strokeDasharray="7 9" />
            <circle cx="140" cy="250" r="22" fill="var(--sky)" opacity="0.18" />
            <circle cx="140" cy="250" r="9" fill="var(--sky)" />
            <circle cx="420" cy="80" r="22" fill="var(--acc)" opacity="0.3" />
            <circle cx="420" cy="80" r="9" fill="var(--ink)" />
            <text x="140" y="296" textAnchor="middle" className="map-code">BOM</text>
            <text x="140" y="314" textAnchor="middle" className="map-sub">MUMBAI · HOME BASE</text>
            <text x="420" y="50" textAnchor="middle" className="map-code">AMD</text>
            <text x="420" y="122" textAnchor="middle" className="map-sub">GANDHINAGAR · 2 ROLES</text>
            <g>
              <PlanePath fill="var(--ink)" transform="translate(-14 -14) scale(1.2) rotate(90 12 12)" />
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href="#loop" />
              </animateMotion>
            </g>
          </svg>
        </Reveal>
      </div>
    </section>
  )
}

export function FinalCall() {
  return (
    <section id="final" className="container section final-wrap">
      <Reveal className="final">
        <div className="final__top mono">
          <span className="blink">● FINAL CALL · GATE G1</span>
          <span>PASSENGER: YOU</span>
        </div>
        <h2 className="final__title">Your next project is now boarding.</h2>
        <div className="final__ctas">
          {links.emails.map((email) => (
            <a key={email} className="btn btn--dark" href={`mailto:${email}`}>
              {email}
            </a>
          ))}
          <a className="btn btn--card" href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
        <div className="lights" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
      </Reveal>
      <footer className="site-footer mono">
        <span>© 2026 Shrey Ajmera · BOM</span>
        <span>Shrey Air – No turbulence, just ambition!</span>
      </footer>
    </section>
  )
}
