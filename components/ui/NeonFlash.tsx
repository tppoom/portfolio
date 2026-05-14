'use client'
import { useEffect, useRef, useState } from 'react'
import NeonBorder from './NeonBorder'
import ScanlineOverlay from './ScanlineOverlay'

interface NeonFlashProps {
  active: boolean
  accentColor: string
  onExit: () => void
  children: React.ReactNode
}

export default function NeonFlash({ active, accentColor, onExit, children }: NeonFlashProps) {
  const [visible, setVisible] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)
  const [flash, setFlash] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Entry sequence
  useEffect(() => {
    if (active) {
      setFlash(true)
      setTimeout(() => setFlash(false), 80)
      setTimeout(() => setVisible(true), 40)
      setTimeout(() => setContentVisible(true), 200)
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    } else {
      setContentVisible(false)
      setTimeout(() => setVisible(false), 300)
      document.body.style.overflow = ''
    }
  }, [active])

  // Reset inner scroll on open
  useEffect(() => {
    if (visible && scrollRef.current) {
      scrollRef.current.scrollTop = 0
    }
  }, [visible])

  if (!visible && !flash) return null

  return (
    <>
      {/* Flash burst */}
      {flash && (
        <div
          className="fixed inset-0 z-50 pointer-events-none"
          style={{ background: accentColor, opacity: 0.35 }}
        />
      )}

      {/* Full-screen overlay */}
      {visible && (
        <div className="fixed inset-0 z-40 flex flex-col" style={{ background: '#06030c' }}>
          <ScanlineOverlay />
          <NeonBorder active={contentVisible} color={accentColor} secondaryColor="#a855f7" size={48} />

          {/* Scrollable content */}
          <div
            ref={scrollRef}
            className="relative z-10 flex-1 overflow-y-auto no-scrollbar"
            style={{
              opacity: contentVisible ? 1 : 0,
              transform: contentVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
            }}
          >
            {children}

            {/* Exit trigger at bottom */}
            <div className="flex justify-center pb-16 pt-8">
              <button
                onClick={onExit}
                className="font-mono text-sm tracking-widest px-6 py-3 border transition-all hover:bg-white/5"
                style={{ borderColor: `${accentColor}66`, color: `${accentColor}cc` }}
              >
                CONTINUE →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
