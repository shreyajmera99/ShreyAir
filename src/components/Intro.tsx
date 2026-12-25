import { useEffect, useState } from 'react'
import { Plane } from './icons'
import { IntroHeadline } from './IntroHeadline'

interface IntroProps {
  /** Called as the curtain starts to lift, so the page can animate in underneath. */
  onLift: () => void
  /** Called once the intro is gone. */
  onDone: () => void
}

/**
 * When the headline switches language (ms after the intro opens):
 * English → Hindi → Marathi → German → Spanish → English again.
 */
const SWITCH_AT = [2400, 4000, 5600, 7200, 8800]
const LIFT_AT = 10200
const DONE_AT = 11700

/** "Namaste! Shrey Air is ready for take-off" boarding screen. Plays on every page load. */
export function Intro({ onLift, onDone }: IntroProps) {
  const [leaving, setLeaving] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const switches = SWITCH_AT.map((at, i) => window.setTimeout(() => setStep(i + 1), at))
    const lift = window.setTimeout(() => {
      setLeaving(true)
      onLift()
    }, LIFT_AT)
    const done = window.setTimeout(onDone, DONE_AT)
    return () => {
      document.body.style.overflow = prev
      switches.forEach((t) => window.clearTimeout(t))
      window.clearTimeout(lift)
      window.clearTimeout(done)
    }
  }, [onLift, onDone])

  const skip = () => {
    setLeaving(true)
    onLift()
    window.setTimeout(onDone, 700)
  }

  return (
    <div className={`intro ${leaving ? 'intro--leaving' : ''}`} role="dialog" aria-label="Welcome to Shrey Air">
      <div className="intro__plane">
        <Plane size={80} />
      </div>

      <div className="intro__content">
        <p className="intro__line intro-in" style={{ animationDelay: '0.2s' }}>
          CABIN ANNOUNCEMENT · FLIGHT SA2026 · MUMBAI → YOUR NEXT BIG IDEA
        </p>
        <IntroHeadline step={step} />
        <div className="intro__bar intro-in" style={{ animationDelay: '0.9s' }}>
          <div className="intro__fill" />
        </div>
        <p className="intro__boarding">NOW BOARDING · ALL ROWS</p>
      </div>

      <button type="button" className="intro__skip" onClick={skip}>
        Skip intro →
      </button>
    </div>
  )
}
