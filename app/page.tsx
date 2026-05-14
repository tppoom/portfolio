'use client'
import { useRef, useState } from 'react'
import CityScene from '@/components/CityScene/CityScene'
import NeonFlash from '@/components/ui/NeonFlash'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'
import { BUILDINGS, CITY_SCROLL_VH } from '@/lib/cityConfig'

const SECTION_COMPONENTS = [About, Experience, Education, Projects, Skills, Contact]

export default function Page() {
  const scrollProxyRef = useRef<HTMLDivElement>(null)
  const [activeSection, setActiveSection] = useState<number | null>(null)

  function handleEnterSection(index: number) {
    setActiveSection(index)
  }

  function handleExitSection() {
    setActiveSection(null)
  }

  return (
    <>
      {/* Scroll proxy — drives GSAP ScrollTrigger */}
      <div
        ref={scrollProxyRef}
        style={{ height: `${CITY_SCROLL_VH}vh`, width: '1px', position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      {/* Fixed city scene */}
      <CityScene
        onEnterSection={handleEnterSection}
        scrollProxyRef={scrollProxyRef}
      />

      {/* Section overlays */}
      {BUILDINGS.map((building, i) => {
        const SectionComponent = SECTION_COMPONENTS[i]
        return (
          <NeonFlash
            key={building.id}
            active={activeSection === i}
            accentColor={building.accentColor}
            onExit={handleExitSection}
          >
            <SectionComponent />
          </NeonFlash>
        )
      })}
    </>
  )
}
