import shreyPhoto from '../assets/shrey.webp'
import { links, rotatingRoles } from '../data'
import { Plane } from './icons'

const FLIGHT_PATH = 'M-40 620 C 260 600, 420 120, 760 180 S 1200 80, 1300 40'

function Letters({ word, start }: { word: string; start: number }) {
  return (
    <span aria-hidden="true" className="hero__word">
      {word.split('').map((ch, i) => (
        <span key={i} className="flip-letter" style={{ animationDelay: `calc(var(--go) + ${start + i * 0.07}s)` }}>
          {ch}
        </span>
      ))}
    </span>
  )
}

export function Hero() {
  const roles = [...rotatingRoles, rotatingRoles[0]]
  return (
    <section id="top" className="hero container">
      <div className="hero__sky" aria-hidden="true">
        <div className="cloud" style={{ top: 40, width: 160, height: 46, animationDuration: '38s' }} />
        <div className="cloud" style={{ top: 300, width: 220, height: 60, opacity: 0.75, animationDuration: '52s', animationDelay: '-20s' }} />
        <div className="cloud" style={{ top: 560, width: 130, height: 38, animationDuration: '30s', animationDelay: '-12s' }} />
        <svg className="hero__path hide-m" width="1240" height="700" viewBox="0 0 1240 700" fill="none">
          <path className="march" d={FLIGHT_PATH} stroke="var(--line)" strokeWidth="2" strokeDasharray="6 10" />
        </svg>
        <div className="hero__plane hide-m" style={{ offsetPath: `path('${FLIGHT_PATH}')` }}>
          <Plane size={40} />
        </div>
        <div className="hero__plane2">
          <Plane size={26} heading={-90} />
          <span />
        </div>
      </div>

      <div className="hero__grid">
        <div>
          <div className="pill in" style={{ animationDelay: 'var(--go)' }}>
            <span className="ping-dot" />
            TERMINAL 1 · MUMBAI (BOM)
          </div>
          <h1 className="hero__name" aria-label="Shrey Ajmera">
            <Letters word="SHREY" start={0.1} />
            <Letters word="AJMERA" start={0.5} />
          </h1>
          <div className="hero__roles in" style={{ animationDelay: 'calc(var(--go) + 0.45s)' }}>
            <span className="mono muted">NOW FLYING AS</span>
            <span className="rotator">
              <span className="rotator__track">
                {roles.map((r, i) => (
                  <span key={i} className={i % 2 ? 'sky' : ''}>
                    {r}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <p className="hero__lede in" style={{ animationDelay: 'calc(var(--go) + 0.6s)' }}>
            <strong>Now departing to Sparkt.</strong> Full-stack developer building secure, scalable products end to end.
          </p>
          <div className="hero__ctas in" style={{ animationDelay: 'calc(var(--go) + 0.75s)' }}>
            <a className="btn btn--accent" href="#departures">
              View flight history
            </a>
            <a className="btn btn--card" href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
          <div className="hero__stats in" style={{ animationDelay: 'calc(var(--go) + 0.9s)' }}>
            <div>
              <strong>3</strong>
              <span>AIRLINES FLOWN</span>
            </div>
            <div>
              <strong>3</strong>
              <span>LAYOVERS (INTERNSHIPS)</span>
            </div>
            <div>
              <strong className="sky">★ 1</strong>
              <span>RISING STAR AWARD</span>
            </div>
          </div>
        </div>

        <div className="hero__passwrap in" style={{ animationDelay: 'calc(var(--go) + 0.5s)' }}>
          <div className="radar" aria-hidden="true">
            <div className="radar__ring radar__ring--1" />
            <div className="radar__ring radar__ring--2" />
            <div className="radar__sweep" />
            <span className="radar__blip" style={{ left: 120, top: 150 }} />
            <span className="radar__blip" style={{ right: 90, bottom: 170, animationDelay: '0.5s' }} />
          </div>
          <article className="pass" aria-label="Boarding pass for Shrey Ajmera, Mumbai to Sparkt">
            <div className="pass__shine" aria-hidden="true" />
            <div className="pass__stamp" aria-hidden="true">
              BOARDED ✓
            </div>
            <header className="pass__head">
              <span>✈ SHREY AIR</span>
              <span>BOARDING PASS</span>
            </header>
            <div className="pass__body">
              <img
                src={shreyPhoto}
                alt="Shrey smiling in a white shirt and clear glasses in a sunlit café with plants and orange fringed lamps"
                width={132}
                height={172}
                fetchPriority="high"
              />
              <div className="pass__info">
                <div className="mono label">PASSENGER</div>
                <div className="pass__name">AJMERA / SHREY</div>
                <div className="pass__route">
                  <div>
                    <strong>BOM</strong>
                    <span>Mumbai</span>
                  </div>
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="var(--sky)" strokeWidth="2" strokeDasharray="3 4" aria-hidden="true">
                    <path className="march" d="M2 10h40" />
                  </svg>
                  <div className="right">
                    <strong className="sky">SPK</strong>
                    <span>Sparkt</span>
                  </div>
                </div>
              </div>
            </div>
            <dl className="pass__grid">
              <div>
                <dt>FLIGHT</dt>
                <dd>SA2026</dd>
              </div>
              <div>
                <dt>SEAT</dt>
                <dd>1A</dd>
              </div>
              <div>
                <dt>GATE</dt>
                <dd>G1</dd>
              </div>
              <div>
                <dt>CLASS</dt>
                <dd>FULL STACK</dd>
              </div>
            </dl>
            <footer className="pass__foot">
              <div className="barcode" aria-hidden="true" />
              <span className="blink ok">● ON TIME</span>
            </footer>
          </article>
        </div>
      </div>
    </section>
  )
}
