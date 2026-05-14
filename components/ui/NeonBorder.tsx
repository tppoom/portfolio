'use client'
import { useEffect, useRef } from 'react'

interface NeonBorderProps {
  active: boolean
  color?: string
  secondaryColor?: string
  size?: number        // length of each bracket arm in px
  strokeWidth?: number
}

export default function NeonBorder({
  active,
  color = '#f472b6',
  secondaryColor = '#a855f7',
  size = 40,
  strokeWidth = 2,
}: NeonBorderProps) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const lines = ref.current.querySelectorAll('line')
    lines.forEach((line) => {
      line.style.strokeDasharray = `${size}`
      line.style.strokeDashoffset = active ? '0' : `${size}`
      line.style.transition = active
        ? 'stroke-dashoffset 0.2s ease-out'
        : 'stroke-dashoffset 0.15s ease-in'
    })
  }, [active, size])

  // SVG calc() with units works in modern browsers; cast to satisfy TypeScript's number type
  const farEdge = `calc(100% - ${size}px)` as unknown as number

  return (
    <svg
      ref={ref}
      className="pointer-events-none absolute inset-0 w-full h-full z-20"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top-left corner */}
      <line x1={size} y1={strokeWidth / 2} x2={strokeWidth / 2} y2={strokeWidth / 2} stroke={color} strokeWidth={strokeWidth} />
      <line x1={strokeWidth / 2} y1={size} x2={strokeWidth / 2} y2={strokeWidth / 2} stroke={color} strokeWidth={strokeWidth} />
      {/* Top-right corner */}
      <line x1={farEdge} y1={strokeWidth / 2} x2={'100%' as unknown as number} y2={strokeWidth / 2} stroke={secondaryColor} strokeWidth={strokeWidth} />
      <line x1={'100%' as unknown as number} y1={size} x2={'100%' as unknown as number} y2={strokeWidth / 2} stroke={secondaryColor} strokeWidth={strokeWidth} />
      {/* Bottom-left corner */}
      <line x1={size} y1={'100%' as unknown as number} x2={strokeWidth / 2} y2={'100%' as unknown as number} stroke={secondaryColor} strokeWidth={strokeWidth} />
      <line x1={strokeWidth / 2} y1={farEdge} x2={strokeWidth / 2} y2={'100%' as unknown as number} stroke={secondaryColor} strokeWidth={strokeWidth} />
      {/* Bottom-right corner */}
      <line x1={farEdge} y1={'100%' as unknown as number} x2={'100%' as unknown as number} y2={'100%' as unknown as number} stroke={color} strokeWidth={strokeWidth} />
      <line x1={'100%' as unknown as number} y1={farEdge} x2={'100%' as unknown as number} y2={'100%' as unknown as number} stroke={color} strokeWidth={strokeWidth} />
    </svg>
  )
}
