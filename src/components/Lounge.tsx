import { useEffect, useRef, useState } from 'react'
import award1 from '../assets/award/award-1.webp'
import award2 from '../assets/award/award-2.webp'
import award3 from '../assets/award/award-3.webp'
import poster from '../assets/award/award-poster.webp'
import clip from '../assets/award/award.mp4'
import { useReducedMotion } from '../hooks'
import { Reveal } from './Reveal'

const PHOTOS = [award1, award2, award3]
/** The background photo changes this often. */
const SLIDE_MS = 6000
/** The clip opens on the previous winner leaving the stage; start after that. */
const CLIP_START = 2.1

/** Gold stars drifting up the lounge, like the confetti on the awards stage. */
const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 8 + ((i * 7) % 4) * 4,
  delay: -((i * 1.3) % 9),
  duration: 8 + ((i * 5) % 6),
}))

type Want = 'auto' | 'play' | 'pause'

function Icon({ name }: { name: 'play' | 'pause' }) {
  const paths = {
    play: <path d="M7 4.5v11l9-5.5z" fill="currentColor" />,
    pause: <path d="M6 4.5h3v11H6zM11 4.5h3v11h-3z" fill="currentColor" />,
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

/** Priority lounge: the Rising Star Award, with photos and the clip from the night. */
export function Lounge() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false) // load the clip only once the lounge is close
  const [visible, setVisible] = useState(false)
  const [slide, setSlide] = useState(0)
  const [want, setWant] = useState<Want>('auto')
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setNear(true)
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true)
        setVisible(e.isIntersecting)
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Cross-fade the background photos while the lounge is on screen.
  useEffect(() => {
    if (reduced || !visible) return
    const t = window.setInterval(() => setSlide((s) => (s + 1) % PHOTOS.length), SLIDE_MS)
    return () => window.clearInterval(t)
  }, [reduced, visible, slide])

  // The clip plays by itself (it has no sound track) while in view, unless paused or motion is reduced.
  useEffect(() => {
    const v = video.current
    if (!v || !near) return
    const shouldPlay = visible && (want === 'play' || (want === 'auto' && !reduced))
    if (shouldPlay) v.play().catch(() => setPlaying(false))
    else v.pause()
  }, [near, visible, want, reduced])

  const restart = () => {
    const v = video.current
    if (v) v.currentTime = CLIP_START
  }

  // Controls act on the video straight away and flip their icon at once,
  // rather than waiting a render for the effect or for the play/pause events.
  const play = (v: HTMLVideoElement) => {
    setWant('play')
    setPlaying(true)
    v.play().catch(() => setPlaying(false))
  }

  const togglePlay = () => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      play(v)
    } else {
      setWant('pause')
      setPlaying(false)
      v.pause()
    }
  }

  return (
    <section id="lounge" ref={sectionRef} className="container section">
      <Reveal className="lounge">
        <div className="lounge__bg" aria-hidden="true">
          {PHOTOS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              className={i === slide ? 'is-on' : ''}
              style={{ animationDelay: `${-i * 6}s` }}
            />
          ))}
        </div>
        <div className="lounge__veil" aria-hidden="true" />
        <div className="lounge__sparks" aria-hidden="true">
          {SPARKS.map((s, i) => (
            <i
              key={i}
              style={{ left: s.left, fontSize: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.duration}s` }}
            >
              ★
            </i>
          ))}
        </div>
        <div className="lounge__shine" aria-hidden="true" />

        <div className="lounge__main">
          <div className="lounge__top mono">
            <span>PRIORITY LOUNGE ACCESS</span>
            <span className="lounge__stars">★★★</span>
          </div>
          <div className="lounge__body">
            <p className="lounge__eyebrow mono">ON STAGE · ECLINICALWORKS</p>
            <h2 className="lounge__title">
              RISING STAR
              <br />
              AWARD
            </h2>
            <p className="lounge__sub">eClinicalWorks · Implementation Tech Specialist</p>
            <div className="lounge__dots" role="group" aria-label="Award photos">
              {PHOTOS.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={i === slide ? 'is-on' : ''}
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={i === slide}
                  onClick={() => setSlide(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        </div>

        <figure className="ife">
          <div className="ife__bezel">
            <div className="ife__screen">
              <video
                ref={video}
                src={near ? clip : undefined}
                poster={near ? poster : undefined}
                muted
                playsInline
                preload="metadata"
                aria-label="Video: Shrey receiving the Rising Star Award on stage"
                onLoadedMetadata={restart}
                onEnded={() => {
                  restart()
                  video.current?.play().catch(() => {})
                }}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
              <span className="ife__tag mono">
                <span className="ife__rec" /> REPLAY
              </span>
            </div>
            <div className="ife__controls">
              <button type="button" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
              <span className="mono">THE MOMENT · 0:14</span>
            </div>
          </div>
          <figcaption className="mono">IN-FLIGHT ENTERTAINMENT · CH 01</figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
