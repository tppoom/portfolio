'use client'
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { ScrollTrigger } from '@/lib/gsap'
import SkyLayer from './SkyLayer'
import FarBuildings from './FarBuildings'
import MidBuildings from './MidBuildings'
import ForegroundBuildings from './ForegroundBuildings'
import Ground from './Ground'
import Character from './Character'
import Rain from './Rain'
import { BUILDINGS, CITY_SCROLL_VH, BUILDING_THRESHOLDS } from '@/lib/cityConfig'

interface CitySceneProps {
  onEnterSection: (index: number) => void
  scrollProxyRef: React.RefObject<HTMLDivElement>
}

// Total city canvas width in SVG units (6 buildings × 800px + padding)
const CANVAS_WIDTH = 5200
const VIEWPORT_WIDTH = 800  // SVG viewBox width

export default function CityScene({ onEnterSection, scrollProxyRef }: CitySceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const farRef = useRef<SVGGElement>(null)
  const midRef = useRef<SVGGElement>(null)
  const fgRef = useRef<SVGGElement>(null)
  const [activeBuilding, setActiveBuilding] = useState(-1)
  const [scrollProgress, setScrollProgress] = useState(0)

  useGSAP(() => {
    if (!scrollProxyRef.current) return

    // Max pan distance: CANVAS_WIDTH - VIEWPORT_WIDTH
    const maxPan = CANVAS_WIDTH - VIEWPORT_WIDTH

    const st = ScrollTrigger.create({
      trigger: scrollProxyRef.current,
      start: 'top top',
      end: `+=${CITY_SCROLL_VH * window.innerHeight / 100}`,
      scrub: 0.8,
      onUpdate: (self) => {
        const p = self.progress
        setScrollProgress(p)

        // Pan layers at different speeds
        if (farRef.current) {
          gsap.set(farRef.current, { x: -p * maxPan * 0.2 })
        }
        if (midRef.current) {
          gsap.set(midRef.current, { x: -p * maxPan * 0.5 })
        }
        if (fgRef.current) {
          gsap.set(fgRef.current, { x: -p * maxPan })
        }

        // Determine which building we're approaching
        const segment = p * BUILDINGS.length
        const buildingIndex = Math.floor(segment)
        const buildingLocalProgress = segment - buildingIndex
        // Approaching when we're in the first 50% of a segment
        if (buildingLocalProgress < 0.5) {
          setActiveBuilding(buildingIndex < BUILDINGS.length ? buildingIndex : -1)
        } else {
          setActiveBuilding(-1)
        }
      },
    })

    // Building entry triggers
    BUILDING_THRESHOLDS.forEach((threshold, i) => {
      ScrollTrigger.create({
        trigger: scrollProxyRef.current!,
        start: `top+=${threshold * CITY_SCROLL_VH * window.innerHeight / 100} top`,
        end: `top+=${(threshold + 0.01) * CITY_SCROLL_VH * window.innerHeight / 100} top`,
        onEnter: () => onEnterSection(i),
      })
    })

    return () => {
      st.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, { scope: sceneRef, dependencies: [] })

  return (
    <div
      ref={sceneRef}
      className="fixed inset-0 w-screen h-screen overflow-hidden"
      style={{ background: '#06030c' }}
    >
      <svg
        viewBox={`0 0 ${VIEWPORT_WIDTH} 400`}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <SkyLayer />
        <g ref={farRef}><FarBuildings /></g>
        <g ref={midRef}><MidBuildings /></g>
        <Ground />
        <g ref={fgRef}>
          <ForegroundBuildings activeBuilding={activeBuilding} progress={scrollProgress} />
        </g>
        <Character />
        <Rain />
      </svg>
    </div>
  )
}
