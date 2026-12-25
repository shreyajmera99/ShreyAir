import { useCallback, useState } from 'react'
import type { CSSProperties } from 'react'
import { Departures } from './components/Departures'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Passport } from './components/Passport'
import { AutoScroll } from './components/AutoScroll'
import { Baggage } from './components/Baggage'
import { Lounge } from './components/Lounge'
import { FinalCall, FlightMap, Header, Ticker } from './components/Sections'
import { prefersReducedMotion } from './hooks'

/** The Namaste welcome plays on every page load, except for visitors who ask for reduced motion. */
function shouldPlayIntro(): boolean {
  return !prefersReducedMotion()
}

export default function App() {
  const [playIntro] = useState(shouldPlayIntro)
  const [ready, setReady] = useState(!playIntro)
  const [introDone, setIntroDone] = useState(!playIntro)

  const onLift = useCallback(() => setReady(true), [])
  const onDone = useCallback(() => setIntroDone(true), [])

  return (
    <div className={`site ${ready ? 'is-ready' : 'is-waiting'}`} style={{ '--go': ready ? '0.15s' : '0s' } as CSSProperties}>
      {!introDone && <Intro onLift={onLift} onDone={onDone} />}
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Departures />
        <FlightMap />
        <Baggage />
        <Lounge />
        <Passport />
        <FinalCall />
      </main>
      <AutoScroll enabled={introDone} />
    </div>
  )
}
