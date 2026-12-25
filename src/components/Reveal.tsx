import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  style?: CSSProperties
  id?: string
}

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ children, className = '', delay = 0, style, id }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15)
  return (
    <div
      ref={ref}
      id={id}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  )
}
