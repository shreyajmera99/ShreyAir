import { useEffect, useMemo, useState } from 'react'
import { DEFAULT_INTRO_STYLE, INTRO_STYLES, welcomeLines } from '../data'
import type { IntroStyle } from '../data'

type Line = (typeof welcomeLines)[number]

/** Reads ?intro=<style> from the URL so each style can be previewed. */
function pickIntroStyle(): IntroStyle {
  const fromUrl = new URLSearchParams(window.location.search).get('intro')
  return (INTRO_STYLES as readonly string[]).includes(fromUrl ?? '') ? (fromUrl as IntroStyle) : DEFAULT_INTRO_STYLE
}

/** Splits text into user-perceived characters, so Devanagari letters and their marks stay together. */
function graphemes(text: string): string[] {
  if ('Segmenter' in Intl) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (s) => s.segment)
  }
  return Array.from(text)
}

/** Flip: each word flips down into place like a departures board. */
function FlipLine({ line }: { line: Line }) {
  const words = [
    ...line.lead.split(' ').map((w) => ({ w, ask: false })),
    ...line.ask.split(' ').map((w) => ({ w, ask: true })),
  ]
  return (
    <span className="hl hl--flip">
      {words.map(({ w, ask }, k) => (
        <span key={k}>
          {k > 0 && ' '}
          <span className={ask ? 'hl__word accent-dark' : 'hl__word'} style={{ animationDelay: `${k * 0.08}s` }}>
            {w}
          </span>
        </span>
      ))}
    </span>
  )
}

const TYPE_MS = 1000

/** Typewriter: the line types itself out, with a blinking cursor. */
function TypeLine({ line }: { line: Line }) {
  const lead = useMemo(() => graphemes(line.lead + ' '), [line])
  const ask = useMemo(() => graphemes(line.ask), [line])
  const total = lead.length + ask.length
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const n = Math.min(total, Math.ceil(((now - start) / TYPE_MS) * total))
      setShown(n)
      if (n < total) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [total])

  return (
    <span className="hl hl--type">
      {lead.slice(0, shown).join('')}
      <span className="accent-dark">{ask.slice(0, Math.max(0, shown - lead.length)).join('')}</span>
      <span className="hl__cursor" />
    </span>
  )
}

/** Focus and slide: the whole line arrives at once, animated by CSS. */
function WholeLine({ line, variant }: { line: Line; variant: 'focus' | 'slide' }) {
  return (
    <span className={`hl hl--${variant}`}>
      {line.lead} <span className="accent-dark">{line.ask}</span>
    </span>
  )
}

/**
 * The welcome headline. It shows `welcomeLines[step]` and replays its entrance
 * animation every time `step` changes.
 */
export function IntroHeadline({ step }: { step: number }) {
  const [variant] = useState(pickIntroStyle)
  const line = welcomeLines[step % welcomeLines.length]
  const en = welcomeLines[0]

  return (
    <>
      <h2 className="intro__title intro-in" style={{ animationDelay: '0.5s' }}>
        <span className="sr-only">
          {en.lead} {en.ask}
        </span>
        <span className="intro__stack" aria-hidden="true">
          {/* Invisible copies of every language hold the height steady, so nothing jumps when it switches. */}
          {welcomeLines.map((l) => (
            <span key={l.lang} lang={l.lang} className="intro__sizer">
              {l.lead} {l.ask}
            </span>
          ))}
          <span key={step} lang={line.lang} className="intro__live">
            {variant === 'flip' && <FlipLine line={line} />}
            {variant === 'typewriter' && <TypeLine line={line} />}
            {(variant === 'focus' || variant === 'slide') && <WholeLine line={line} variant={variant} />}
          </span>
        </span>
      </h2>

      <div className="intro__langbar intro-in" style={{ animationDelay: '0.8s' }} aria-hidden="true">
        {welcomeLines.map((l) => (
          <span key={l.lang} lang={l.lang} className={l.lang === line.lang ? 'is-on' : undefined}>
            {l.code}
          </span>
        ))}
      </div>
    </>
  )
}
