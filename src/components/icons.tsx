import type { CSSProperties } from 'react'

const PLANE_PATH =
  'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z'

interface PlaneProps {
  size?: number
  /** Degrees. 90 points the nose to the right. */
  heading?: number
  className?: string
  style?: CSSProperties
}

export function Plane({ size = 24, heading = 90, className, style }: PlaneProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ transform: `rotate(${heading}deg)`, ...style }}
    >
      <path d={PLANE_PATH} />
    </svg>
  )
}

export function PlanePath(props: { transform?: string; fill?: string }) {
  return <path d={PLANE_PATH} {...props} />
}
