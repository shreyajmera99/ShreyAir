import { useState } from 'react'
import type { CSSProperties } from 'react'
import shreyPhoto from '../assets/shrey.jpg'
import { stamps } from '../data'
import { useOnEnter } from '../hooks'
import { Plane } from './icons'

/**
 * A navy passport booklet. It opens by itself when scrolled into view (and on tap),
 * then the certification and education stamps thump onto the visa page.
 * The cover uses a plane-and-globe crest rather than the State Emblem of India,
 * whose use is restricted by law.
 */
export function Passport() {
  const [open, setOpen] = useState(false)
  const ref = useOnEnter<HTMLDivElement>(() => setOpen(true), 0.45)

  return (
    <section id="passport" className="container section">
      <div className="section-head">
        <h2 className="display">PASSPORT CONTROL</h2>
        <span className="mono">Certifications &amp; education · tap the passport to {open ? 'close' : 'open'} it</span>
      </div>

      <div ref={ref} className={`pp-scene ${open ? 'is-open' : ''}`}>
        <button
          type="button"
          className="pp-book"
          aria-expanded={open}
          aria-label={open ? 'Close passport' : 'Open passport'}
          onClick={() => setOpen((v) => !v)}
        >
          {/* Visa page, under the cover */}
          <span className="pp-page pp-page--visa">
            <span className="pp-page__head">
              <span>VISAS</span>
              <span lang="hi">वीज़ा</span>
              <span>07</span>
            </span>
            <span className="pp-stamps">
              {stamps.map((s, i) => (
                <span
                  key={s.title + s.sub}
                  className={`pp-stamp pp-stamp--${s.shape}`}
                  style={{ '--r': `${s.rotate}deg`, '--sd': `${i * 0.16}s`, color: s.color, borderColor: s.color } as CSSProperties}
                >
                  <span className="pp-stamp__top">{s.top}</span>
                  <span className="pp-stamp__title">{s.title}</span>
                  <span className="pp-stamp__sub">{s.sub}</span>
                </span>
              ))}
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
                <Plane size={46} heading={0} />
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
              <span className="pp-holder">
                <img src={shreyPhoto} alt="" width={88} height={112} />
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
            </span>
          </span>
        </button>
      </div>
    </section>
  )
}
