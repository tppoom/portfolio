# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Thanapoom's cyberpunk neon city portfolio — a scroll-driven city scene where a hooded silhouette walks past 6 neon buildings, each triggering a full-screen section takeover with portfolio content.

**Architecture:** Next.js 14 single-page app. A `position:fixed` city SVG scene is driven by GSAP ScrollTrigger reading a 600vh scroll proxy div. Six buildings trigger a React `activeSection` state transition to a full-screen `NeonFlash` overlay. When the user exits a section, main scroll resumes and the city continues to the next building.

**Tech Stack:** Next.js 14, TypeScript, GSAP 3 + ScrollTrigger, `@gsap/react`, Tailwind CSS v3, inline SVG

---

## File Map

```
app/
  layout.tsx                          create — fonts (Geist Mono + Inter), metadata, viewport
  page.tsx                            create — root page: scroll proxy + CityScene + overlays
  globals.css                         create — CSS variables, scanline texture, base resets

lib/
  gsap.ts                             create — client-only GSAP + ScrollTrigger registration
  cityConfig.ts                       create — building data array, scroll thresholds, color tokens

components/
  CityScene/
    CityScene.tsx                     create — pin scene, GSAP timeline, section trigger callbacks
    SkyLayer.tsx                      create — stars, moon, gradient sky
    FarBuildings.tsx                  create — tiny distant silhouettes (parallax 0.2×)
    MidBuildings.tsx                  create — medium buildings (parallax 0.5×)
    ForegroundBuildings.tsx           create — 6 interactive neon buildings
    Ground.tsx                        create — street, puddle reflections
    Character.tsx                     create — hooded silhouette SVG, bob animation
    Rain.tsx                          create — CSS-animated rain streaks
  ui/
    NeonFlash.tsx                     create — full-screen takeover: flash + corner brackets + content
    NeonBorder.tsx                    create — animated corner bracket SVG
    Tag.tsx                           create — pill chip for skills/tech
    ScanlineOverlay.tsx               create — CRT scanline texture div
  sections/
    About.tsx                         create
    Experience.tsx                    create
    Education.tsx                     create
    Projects.tsx                      create
    Skills.tsx                        create
    Contact.tsx                       create
```

---

## Task 1: Project Scaffold

**Files:**
- Create: `package.json` (via `create-next-app`)
- Create: `tailwind.config.ts`
- Create: `tsconfig.json` (auto-generated)

- [ ] **Step 1: Scaffold Next.js app**

Run from `/Users/tppoom/Desktop/Projects/Portfolio`:
```bash
npx create-next-app@14 . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
```
Answer prompts: accept all defaults. This overwrites the empty directory.

- [ ] **Step 2: Install GSAP and @gsap/react**

```bash
npm install gsap @gsap/react
```

- [ ] **Step 3: Verify install**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 4: Remove Next.js boilerplate**

Delete:
```bash
rm -rf app/page.tsx app/globals.css public/next.svg public/vercel.svg
```

- [ ] **Step 5: Commit**

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js 14 portfolio with GSAP"
```

---

## Task 2: Global Styles & Layout

**Files:**
- Create: `app/globals.css`
- Create: `app/layout.tsx`

- [ ] **Step 1: Create `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #06030c;
  --sky-top: #050209;
  --sky-bot: #0a0514;
  --neon-pink: #f472b6;
  --neon-purple: #a855f7;
  --neon-blue: #38bdf8;
  --neon-green: #4ade80;
  --neon-amber: #fbbf24;
  --neon-rose: #fb7185;
  --text: #ffffff;
  --text-muted: rgba(255, 255, 255, 0.45);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
}

body {
  font-family: var(--font-inter), sans-serif;
  background: var(--bg);
}

/* CRT scanline utility — applied as overlay div */
.scanlines {
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0) 0px,
    rgba(0, 0, 0, 0) 2px,
    rgba(0, 0, 0, 0.04) 2px,
    rgba(0, 0, 0, 0.04) 4px
  );
  pointer-events: none;
}

/* Hide scrollbar in section overlays */
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
```

- [ ] **Step 2: Create `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Thanapoom Polamuangdee',
  description: 'Full-Stack Developer · CS Student at Thammasat University',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 3: Update `tailwind.config.ts` to expose font variables**

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      colors: {
        bg: '#06030c',
        'neon-pink': '#f472b6',
        'neon-purple': '#a855f7',
        'neon-blue': '#38bdf8',
        'neon-green': '#4ade80',
        'neon-amber': '#fbbf24',
        'neon-rose': '#fb7185',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 4: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: global styles, layout, tailwind config"
```

---

## Task 3: City Config & Types

**Files:**
- Create: `lib/cityConfig.ts`

- [ ] **Step 1: Create `lib/cityConfig.ts`**

```ts
export interface BuildingConfig {
  id: number
  section: string
  neonColor: string
  sign: string
  accentColor: string
}

export const BUILDINGS: BuildingConfig[] = [
  { id: 0, section: 'about',      neonColor: '#f472b6', sign: '> ABOUT.EXE',  accentColor: '#f472b6' },
  { id: 1, section: 'experience', neonColor: '#a855f7', sign: '> WORK.LOG',   accentColor: '#a855f7' },
  { id: 2, section: 'education',  neonColor: '#38bdf8', sign: '> SCHOOL.DB',  accentColor: '#38bdf8' },
  { id: 3, section: 'projects',   neonColor: '#4ade80', sign: '> PROJECTS/',  accentColor: '#4ade80' },
  { id: 4, section: 'skills',     neonColor: '#fbbf24', sign: '> SKILLS.SH',  accentColor: '#fbbf24' },
  { id: 5, section: 'contact',    neonColor: '#fb7185', sign: '> CONTACT.ME', accentColor: '#fb7185' },
]

// Total scroll distance for the city scene (in vh units)
export const CITY_SCROLL_VH = 600

// Each building is entered at these scroll progress values (0–1)
// Progress per building: 1/6 apart, triggered at midpoint of each segment
export const BUILDING_THRESHOLDS = BUILDINGS.map((_, i) => (i + 0.5) / BUILDINGS.length)
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add lib/cityConfig.ts
git commit -m "feat: city building config and scroll thresholds"
```

---

## Task 4: GSAP Client Setup

**Files:**
- Create: `lib/gsap.ts`

- [ ] **Step 1: Create `lib/gsap.ts`**

```ts
// Client-only — never import from server components
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

export { gsap, ScrollTrigger }
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add lib/gsap.ts
git commit -m "feat: GSAP + ScrollTrigger client setup"
```

---

## Task 5: UI Primitives — Tag, ScanlineOverlay, NeonBorder

**Files:**
- Create: `components/ui/Tag.tsx`
- Create: `components/ui/ScanlineOverlay.tsx`
- Create: `components/ui/NeonBorder.tsx`

- [ ] **Step 1: Create `components/ui/Tag.tsx`**

```tsx
interface TagProps {
  children: React.ReactNode
  color?: string   // hex color for border + text tint
  className?: string
}

export default function Tag({ children, color = '#a855f7', className = '' }: TagProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-xs font-mono border ${className}`}
      style={{ borderColor: `${color}55`, color: `${color}cc`, background: `${color}11` }}
    >
      {children}
    </span>
  )
}
```

- [ ] **Step 2: Create `components/ui/ScanlineOverlay.tsx`**

```tsx
export default function ScanlineOverlay() {
  return (
    <div
      className="scanlines pointer-events-none absolute inset-0 z-10"
      aria-hidden="true"
    />
  )
}
```

- [ ] **Step 3: Create `components/ui/NeonBorder.tsx`**

Each corner bracket is a pair of `<line>` elements that animate their `stroke-dashoffset` from hidden to visible.

```tsx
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
      const len = line.getTotalLength?.() ?? size
      line.style.strokeDasharray = `${len}`
      line.style.strokeDashoffset = active ? '0' : `${len}`
      line.style.transition = active
        ? 'stroke-dashoffset 0.2s ease-out'
        : 'stroke-dashoffset 0.15s ease-in'
    })
  }, [active, size])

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
      <line x1="calc(100% - 40)" y1={strokeWidth / 2} x2="100%" y2={strokeWidth / 2} stroke={secondaryColor} strokeWidth={strokeWidth} />
      <line x1="100%" y1={size} x2="100%" y2={strokeWidth / 2} stroke={secondaryColor} strokeWidth={strokeWidth} />
      {/* Bottom-left corner */}
      <line x1={size} y1="100%" x2={strokeWidth / 2} y2="100%" stroke={secondaryColor} strokeWidth={strokeWidth} />
      <line x1={strokeWidth / 2} y1="calc(100% - 40)" x2={strokeWidth / 2} y2="100%" stroke={secondaryColor} strokeWidth={strokeWidth} />
      {/* Bottom-right corner */}
      <line x1="calc(100% - 40)" y1="100%" x2="100%" y2="100%" stroke={color} strokeWidth={strokeWidth} />
      <line x1="100%" y1="calc(100% - 40)" x2="100%" y2="100%" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  )
}
```

Note: SVG `<line>` does not have `getTotalLength()`. Replace with `size` directly since all arms are the same length.

- [ ] **Step 4: Fix NeonBorder to not call getTotalLength**

Update the `useEffect` in `NeonBorder.tsx`:
```tsx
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
```

- [ ] **Step 5: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 6: Commit**

```bash
git add components/ui/
git commit -m "feat: Tag, ScanlineOverlay, NeonBorder UI primitives"
```

---

## Task 6: NeonFlash Transition

**Files:**
- Create: `components/ui/NeonFlash.tsx`

- [ ] **Step 1: Create `components/ui/NeonFlash.tsx`**

```tsx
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
      // Lock body scroll
      document.body.style.overflow = 'hidden'
    } else {
      setContentVisible(false)
      setTimeout(() => setVisible(false), 300)
      // Restore body scroll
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
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/ui/NeonFlash.tsx
git commit -m "feat: NeonFlash full-screen section takeover transition"
```

---

## Task 7: City Scene SVG Layers

**Files:**
- Create: `components/CityScene/SkyLayer.tsx`
- Create: `components/CityScene/FarBuildings.tsx`
- Create: `components/CityScene/MidBuildings.tsx`
- Create: `components/CityScene/Ground.tsx`

- [ ] **Step 1: Create `components/CityScene/SkyLayer.tsx`**

```tsx
export default function SkyLayer() {
  return (
    <g id="sky-layer">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020106" />
          <stop offset="55%" stopColor="#080415" />
          <stop offset="100%" stopColor="#0c0620" />
        </linearGradient>
        <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(253,230,138,0.18)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="moonFace" cx="38%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#fffde7" />
          <stop offset="100%" stopColor="#fde68a" />
        </radialGradient>
        <filter id="moonGlow">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="starGlow">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Sky background */}
      <rect x="0" y="0" width="100%" height="100%" fill="url(#skyGrad)" />

      {/* Stars */}
      {[
        [8,3],[18,12],[32,6],[48,18],[62,4],[78,14],[92,8],[110,20],[130,5],[148,16],
        [165,9],[182,22],[198,7],[215,17],[230,3],[248,13],[265,19],[280,8],[296,15],
        [312,4],[328,11],[345,20],[360,6],[378,16],[394,3],[410,19],[425,8],[440,14],
        [458,5],[472,21],[488,10],[504,17],[520,4],[536,13],[552,20],[568,7],[584,15],
        [600,3],[615,18],[630,9],[645,22],[660,6],[675,14],[690,4],[705,19],[720,11],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 1.1 : 0.7}
          fill="white"
          opacity={0.4 + (i % 5) * 0.12}
          filter={i % 4 === 0 ? 'url(#starGlow)' : undefined}
        />
      ))}

      {/* Moon halo */}
      <circle cx="640" cy="60" r="70" fill="url(#moonHalo)" />
      {/* Moon */}
      <circle cx="640" cy="60" r="24" fill="url(#moonFace)" filter="url(#moonGlow)" />
      {/* Moon shimmer on ground (drawn in Ground layer, referenced here for position) */}
    </g>
  )
}
```

- [ ] **Step 2: Create `components/CityScene/FarBuildings.tsx`**

These are the tiny background silhouettes. They move at 0.2× city speed — applied by the parent via CSS transform.

```tsx
export default function FarBuildings() {
  // 30 tiny buildings across a 2400px wide canvas (3× viewport width)
  const buildings = [
    { x: 0,   w: 28, h: 55 }, { x: 30,  w: 20, h: 42 }, { x: 52,  w: 32, h: 65 },
    { x: 86,  w: 18, h: 48 }, { x: 106, w: 25, h: 58 }, { x: 133, w: 30, h: 70 },
    { x: 165, w: 22, h: 52 }, { x: 189, w: 28, h: 62 }, { x: 219, w: 18, h: 45 },
    { x: 239, w: 35, h: 75 }, { x: 276, w: 20, h: 50 }, { x: 298, w: 28, h: 60 },
    { x: 328, w: 24, h: 55 }, { x: 354, w: 30, h: 68 }, { x: 386, w: 18, h: 44 },
    { x: 406, w: 26, h: 58 }, { x: 434, w: 22, h: 50 }, { x: 458, w: 32, h: 72 },
    { x: 492, w: 20, h: 48 }, { x: 514, w: 28, h: 62 }, { x: 544, w: 18, h: 42 },
    { x: 564, w: 30, h: 66 }, { x: 596, w: 24, h: 54 }, { x: 622, w: 20, h: 46 },
    { x: 644, w: 34, h: 70 }, { x: 680, w: 18, h: 44 }, { x: 700, w: 26, h: 58 },
    { x: 728, w: 22, h: 52 }, { x: 752, w: 30, h: 64 }, { x: 784, w: 20, h: 48 },
  ]

  return (
    <g id="far-buildings">
      {buildings.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={320 - b.h}
          width={b.w}
          height={b.h}
          fill={i % 2 === 0 ? '#080412' : '#060310'}
          opacity={0.7}
        />
      ))}
    </g>
  )
}
```

- [ ] **Step 3: Create `components/CityScene/MidBuildings.tsx`**

```tsx
export default function MidBuildings() {
  const buildings = [
    { x: 0,   w: 55, h: 90,  neon: '#a855f7' },
    { x: 58,  w: 40, h: 75,  neon: null },
    { x: 100, w: 62, h: 100, neon: '#38bdf8' },
    { x: 164, w: 45, h: 85,  neon: null },
    { x: 211, w: 58, h: 95,  neon: '#f472b6' },
    { x: 271, w: 42, h: 78,  neon: null },
    { x: 315, w: 65, h: 105, neon: '#4ade80' },
    { x: 382, w: 38, h: 72,  neon: null },
    { x: 422, w: 55, h: 90,  neon: '#fbbf24' },
    { x: 479, w: 48, h: 82,  neon: null },
    { x: 529, w: 60, h: 98,  neon: '#fb7185' },
    { x: 591, w: 40, h: 76,  neon: null },
    { x: 633, w: 55, h: 88,  neon: '#a855f7' },
    { x: 690, w: 45, h: 80,  neon: null },
    { x: 737, w: 58, h: 95,  neon: '#38bdf8' },
    { x: 797, w: 42, h: 75,  neon: null },
  ]

  return (
    <g id="mid-buildings">
      <defs>
        <filter id="midNeonGlow">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={370 - b.h} width={b.w} height={b.h} fill="#0c0818" />
          {/* Neon roof strip */}
          {b.neon && (
            <rect
              x={b.x}
              y={370 - b.h}
              width={b.w}
              height={3}
              fill={b.neon}
              opacity={0.7}
              filter="url(#midNeonGlow)"
            />
          )}
          {/* Windows */}
          {Array.from({ length: Math.floor(b.h / 16) }).map((_, row) =>
            Array.from({ length: Math.floor(b.w / 14) }).map((_, col) => (
              <rect
                key={`${row}-${col}`}
                x={b.x + 4 + col * 14}
                y={370 - b.h + 8 + row * 16}
                width={6}
                height={5}
                fill={(row + col) % 2 === 0 ? 'rgba(200,170,80,0.3)' : 'rgba(150,200,255,0.2)'}
              />
            ))
          )}
        </g>
      ))}
    </g>
  )
}
```

Note: Window lit/unlit state uses `(row * 4 + col + i) % 3 !== 0` — a deterministic formula that avoids `Math.random()` and the SSR hydration mismatch it causes in Next.js.

- [ ] **Step 4: Create `components/CityScene/Ground.tsx`**

```tsx
export default function Ground() {
  return (
    <g id="ground">
      <defs>
        <linearGradient id="streetGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d0a18" />
          <stop offset="100%" stopColor="#050308" />
        </linearGradient>
        <filter id="puddleBlur">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Street surface */}
      <rect x="0" y="370" width="100%" height="30" fill="url(#streetGrad)" />

      {/* Surface shimmer line */}
      <line x1="0" y1="370" x2="100%" y2="370" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

      {/* Neon puddle reflections */}
      <ellipse cx="160" cy="378" rx="40" ry="5" fill="rgba(168,85,247,0.15)" filter="url(#puddleBlur)" />
      <ellipse cx="380" cy="376" rx="35" ry="4" fill="rgba(56,189,248,0.12)" filter="url(#puddleBlur)" />
      <ellipse cx="580" cy="379" rx="42" ry="5" fill="rgba(244,114,182,0.14)" filter="url(#puddleBlur)" />

      {/* Street center line */}
      <line x1="0" y1="385" x2="100%" y2="385" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
    </g>
  )
}
```

- [ ] **Step 5: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 6: Commit**

```bash
git add components/CityScene/SkyLayer.tsx components/CityScene/FarBuildings.tsx components/CityScene/MidBuildings.tsx components/CityScene/Ground.tsx
git commit -m "feat: city SVG layers — sky, far/mid buildings, ground"
```

---

## Task 8: Character & Rain

**Files:**
- Create: `components/CityScene/Character.tsx`
- Create: `components/CityScene/Rain.tsx`

- [ ] **Step 1: Create `components/CityScene/Character.tsx`**

The character is a fixed-position silhouette at x=260, animated only vertically with a CSS bob. The city moves past it.

```tsx
export default function Character() {
  return (
    <>
      <style>{`
        @keyframes charBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        #character-group { animation: charBob 2.8s ease-in-out infinite; transform-box: fill-box; transform-origin: bottom center; }
      `}</style>
      <g id="character-group">
        {/* Legs */}
        <rect x="252" y="352" width="9" height="18" rx="2" fill="#0a0812" />
        <rect x="264" y="352" width="9" height="18" rx="2" fill="#080610" />
        {/* Shoes */}
        <ellipse cx="256" cy="371" rx="8" ry="3" fill="#060410" />
        <ellipse cx="268" cy="371" rx="8" ry="3" fill="#050310" />
        {/* Torso / hoodie body */}
        <path d="M248,330 Q248,318 260,315 Q272,318 272,330 L270,354 Q260,356 250,354 Z" fill="#0e0b18" />
        {/* Hood */}
        <path d="M250,328 Q248,316 260,312 Q272,316 270,328 Q266,320 260,320 Q254,320 250,328 Z" fill="#0c0a16" />
        {/* Hood shadow depth */}
        <path d="M253,326 Q252,318 260,314 Q268,318 267,326 Q264,320 260,320 Q256,320 253,326 Z" fill="#07060e" />
        {/* Laptop under arm (left side) */}
        <rect x="236" y="334" width="16" height="11" rx="1" fill="#141414" />
        <rect x="236" y="334" width="16" height="9" rx="1" fill="#0a1520" />
        {/* Laptop screen glow */}
        <rect x="236" y="334" width="16" height="9" rx="1" fill="rgba(56,189,248,0.25)" />
        {/* Screen glow ambient */}
        <ellipse cx="244" cy="340" rx="12" ry="8" fill="rgba(56,189,248,0.08)" />
        {/* Left arm holding laptop */}
        <path d="M250,334 Q242,338 238,344" stroke="#0e0b18" strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* Right arm (pocket/side) */}
        <path d="M270,334 Q274,340 272,346" stroke="#0e0b18" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
    </>
  )
}
```

- [ ] **Step 2: Create `components/CityScene/Rain.tsx`**

Rain is purely CSS-animated — no JS. 24 streaks at slightly varying angles and durations.

```tsx
const STREAKS = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 33) % 780,
  duration: 0.8 + (i % 4) * 0.2,
  delay: (i * 0.13) % 1,
  opacity: 0.06 + (i % 3) * 0.04,
  length: 12 + (i % 3) * 6,
}))

export default function Rain() {
  return (
    <>
      <style>{`
        @keyframes rainFall {
          from { transform: translateY(-30px); }
          to   { transform: translateY(420px); }
        }
      `}</style>
      <g id="rain-layer">
        {STREAKS.map((s, i) => (
          <line
            key={i}
            x1={s.x}
            y1={0}
            x2={s.x - 3}
            y2={s.length}
            stroke="rgba(180,200,255,1)"
            strokeWidth="0.8"
            opacity={s.opacity}
            style={{
              animation: `rainFall ${s.duration}s linear ${s.delay}s infinite`,
            }}
          />
        ))}
      </g>
    </>
  )
}
```

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 4: Commit**

```bash
git add components/CityScene/Character.tsx components/CityScene/Rain.tsx
git commit -m "feat: character silhouette and rain animation"
```

---

## Task 9: Foreground Buildings

**Files:**
- Create: `components/CityScene/ForegroundBuildings.tsx`

- [ ] **Step 1: Create `components/CityScene/ForegroundBuildings.tsx`**

6 large buildings spread across a 4800px canvas (6 buildings × 800px spacing). Each has a neon sign, windows, and a glow that intensifies when `activeBuilding` matches its index.

```tsx
import { BUILDINGS } from '@/lib/cityConfig'

interface ForegroundBuildingsProps {
  activeBuilding: number   // -1 = none, 0-5 = approaching that building
  progress: number         // scroll progress 0–1
}

export default function ForegroundBuildings({ activeBuilding, progress }: ForegroundBuildingsProps) {
  return (
    <g id="foreground-buildings">
      <defs>
        <filter id="fgNeonGlow">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="fgNeonGlowStrong">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {BUILDINGS.map((building, i) => {
        const bx = 120 + i * 800
        const isActive = activeBuilding === i
        const glowOpacity = isActive ? 1 : 0.45
        const color = building.neonColor

        return (
          <g key={building.id}>
            {/* Building body */}
            <rect x={bx} y={200} width={160} height={170} fill="#0f0c1e" />
            <rect x={bx + 40} y={160} width={80} height={40} fill="#0d0a1a" />

            {/* Roof neon strip */}
            <rect
              x={bx}
              y={200}
              width={160}
              height={4}
              fill={color}
              opacity={glowOpacity}
              filter={isActive ? 'url(#fgNeonGlowStrong)' : 'url(#fgNeonGlow)'}
            />

            {/* Neon sign */}
            <rect x={bx + 20} y={220} width={120} height={28} fill="#080614" rx="2" />
            <rect x={bx + 20} y={220} width={120} height={28} rx="2"
              stroke={color} strokeWidth="1.5" fill="none"
              opacity={glowOpacity}
              filter={isActive ? 'url(#fgNeonGlowStrong)' : 'url(#fgNeonGlow)'}
            />
            <text
              x={bx + 80}
              y={238}
              textAnchor="middle"
              fill={color}
              fontSize="10"
              fontFamily="monospace"
              opacity={glowOpacity}
              filter={isActive ? 'url(#fgNeonGlowStrong)' : undefined}
            >
              {building.sign}
            </text>

            {/* Window grid — 4 columns × 6 rows */}
            {Array.from({ length: 6 }, (_, row) =>
              Array.from({ length: 4 }, (_, col) => {
                const isLit = (row * 4 + col + i) % 3 !== 0
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={bx + 16 + col * 34}
                    y={258 + row * 16}
                    width={18}
                    height={10}
                    fill={(row * 4 + col) % 3 !== 0 ? 'rgba(200,170,80,0.35)' : 'rgba(0,0,0,0.5)'}
                  />
                )
              })
            )}

            {/* Ground glow / puddle under building */}
            <ellipse
              cx={bx + 80}
              cy={372}
              rx={90}
              ry={8}
              fill={color}
              opacity={isActive ? 0.18 : 0.06}
              filter="url(#fgNeonGlowStrong)"
            />

            {/* Door */}
            <rect x={bx + 65} y={342} width={30} height={28} fill="#060410" rx="1" />
            <rect x={bx + 65} y={342} width={30} height={28} rx="1"
              stroke={color} strokeWidth="1" fill="none" opacity={0.4}
            />
          </g>
        )
      })}
    </g>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/CityScene/ForegroundBuildings.tsx
git commit -m "feat: foreground buildings with neon signs and glow states"
```

---

## Task 10: CityScene — GSAP Scroll Engine

**Files:**
- Create: `components/CityScene/CityScene.tsx`

This is the most complex component. It:
1. Pins itself while a 600vh scroll proxy scrolls behind it
2. Maps scroll progress to city horizontal pan (parallax layers at different speeds)
3. Calls `onEnterSection(i)` at each building threshold

- [ ] **Step 1: Create `components/CityScene/CityScene.tsx`**

```tsx
'use client'
import { useEffect, useRef, useState } from 'react'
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
        trigger: scrollProxyRef.current,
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
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/CityScene/CityScene.tsx
git commit -m "feat: CityScene GSAP scroll engine with parallax layers"
```

---

## Task 11: About Section

**Files:**
- Create: `components/sections/About.tsx`

- [ ] **Step 1: Create `components/sections/About.tsx`**

```tsx
import Image from 'next/image'
import Tag from '@/components/ui/Tag'

const COLOR = '#f472b6'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-8 opacity-60" style={{ color: COLOR }}>
        // ABOUT
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Photo */}
        <div className="flex justify-center md:justify-start">
          <div
            className="relative w-56 h-56 rounded-lg overflow-hidden"
            style={{ boxShadow: `0 0 0 1px ${COLOR}44, 0 0 30px ${COLOR}22` }}
          >
            <Image
              src="/tp.jpg"
              alt="Thanapoom Polamuangdee"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Thanapoom Polamuangdee</h1>
          <p className="font-mono text-sm mb-4" style={{ color: COLOR }}>
            Full-Stack Developer · CS Student
          </p>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Computer Science student at Thammasat University with a strong foundation in software
            development and full-stack web engineering. Experienced in building scalable backend
            services, RESTful APIs, and production-ready web applications with cloud deployment.
          </p>

          {/* Stat chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Tag color={COLOR}>GPA 3.94</Tag>
            <Tag color={COLOR}>TOEIC 800</Tag>
            <Tag color={COLOR}>Graduating Dec 2026</Tag>
          </div>

          {/* University badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-2 rounded border font-mono text-xs"
            style={{ borderColor: `${COLOR}33`, color: 'rgba(255,255,255,0.5)' }}
          >
            <span style={{ color: COLOR }}>◆</span>
            Thammasat University (Rangsit Campus)
          </div>

          {/* Contact info */}
          <div className="mt-4 font-mono text-xs space-y-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <div>thanapoom.polamuangdee@gmail.com</div>
            <div>095-589-2490 · Ladprao, Bangkok</div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Copy photo to public directory**

```bash
cp /Users/tppoom/Desktop/Projects/Portfolio/tp.jpg public/tp.jpg
```

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 4: Commit**

```bash
git add components/sections/About.tsx public/tp.jpg
git commit -m "feat: About section"
```

---

## Task 12: Experience Section

**Files:**
- Create: `components/sections/Experience.tsx`

- [ ] **Step 1: Create `components/sections/Experience.tsx`**

```tsx
import Tag from '@/components/ui/Tag'

const COLOR = '#a855f7'

const experiences = [
  {
    title: 'Alumni Association Website (Full-Stack Development)',
    role: 'Full Stack Developer',
    type: 'Freelance',
    period: 'Jan 2025 – Apr 2025',
    bullets: [
      'Managed the complete, end-to-end development of the association\'s official website, delivering a responsive and maintainable content management platform.',
    ],
    tags: ['Full Stack', 'Freelance'],
  },
]

export default function Experience() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        // WORK.LOG
      </p>

      <h2 className="text-2xl font-bold text-white mb-10">Experience</h2>

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: `linear-gradient(180deg, ${COLOR}, ${COLOR}22)` }}
        />

        <div className="space-y-10 pl-8">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              {/* Timeline dot */}
              <div
                className="absolute -left-10 top-1 w-3 h-3 rounded-full border-2"
                style={{
                  borderColor: COLOR,
                  background: '#06030c',
                  boxShadow: `0 0 8px ${COLOR}88`,
                }}
              />

              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Tag color={COLOR}>{exp.role}</Tag>
                <Tag color="rgba(255,255,255,0.3)">{exp.type}</Tag>
              </div>

              <h3 className="text-white font-semibold mb-1">{exp.title}</h3>

              <p className="font-mono text-xs mb-3" style={{ color: `${COLOR}99` }}>
                {exp.period}
              </p>

              <ul className="space-y-1">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="text-sm flex gap-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    <span style={{ color: COLOR }}>▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/sections/Experience.tsx
git commit -m "feat: Experience section"
```

---

## Task 13: Education Section

**Files:**
- Create: `components/sections/Education.tsx`

- [ ] **Step 1: Create `components/sections/Education.tsx`**

```tsx
import Tag from '@/components/ui/Tag'

const COLOR = '#38bdf8'

const coursework = [
  'Data Structures',
  'Design and Analysis of Algorithms',
  'Object-Oriented Concepts',
  'Programming Languages and Paradigms',
  'Database Systems',
  'Software Engineering',
  'Computer Systems and Organization',
  'Net-Centric Computing',
]

export default function Education() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        // SCHOOL.DB
      </p>

      <h2 className="text-2xl font-bold text-white mb-8">Education</h2>

      {/* University card */}
      <div
        className="rounded-lg p-6 mb-8 border"
        style={{ borderColor: `${COLOR}33`, background: `${COLOR}08` }}
      >
        <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
          <div>
            <h3 className="text-white font-bold text-lg">Thammasat University</h3>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>Rangsit Campus</p>
          </div>
          <div className="text-right">
            <div
              className="text-3xl font-bold font-mono"
              style={{ color: COLOR, textShadow: `0 0 20px ${COLOR}88` }}
            >
              3.94
            </div>
            <div className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>GPA</div>
          </div>
        </div>

        <p className="text-sm mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Bachelor of Science (Computer Science)
        </p>

        <p className="font-mono text-xs" style={{ color: `${COLOR}88` }}>
          Expected Graduation: Dec 2026
        </p>

        <div className="mt-4 pt-4 border-t flex items-center gap-2" style={{ borderColor: `${COLOR}22` }}>
          <Tag color={COLOR}>TOEIC 800</Tag>
          <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.3)' }}>Issued 2025</span>
        </div>
      </div>

      {/* Coursework */}
      <div>
        <p className="font-mono text-xs tracking-widest mb-4" style={{ color: `${COLOR}66` }}>
          RELEVANT COURSEWORK
        </p>
        <div className="flex flex-wrap gap-2">
          {coursework.map((course) => (
            <Tag key={course} color={COLOR}>{course}</Tag>
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/sections/Education.tsx
git commit -m "feat: Education section"
```

---

## Task 14: Projects Section

**Files:**
- Create: `components/sections/Projects.tsx`

- [ ] **Step 1: Create `components/sections/Projects.tsx`**

```tsx
import Tag from '@/components/ui/Tag'

const COLOR = '#4ade80'

const projects = [
  {
    id: '01',
    name: 'Web-Based POS System',
    subtitle: 'Next.js & MongoDB',
    role: 'Full Stack Developer',
    period: 'May 2024 – Dec 2024',
    description: 'Robust and responsive full-stack POS with real-time order tracking and dynamic menu management.',
    tags: ['Next.js', 'MongoDB', 'React'],
  },
  {
    id: '02',
    name: 'University Petition Submission System',
    subtitle: 'Node.js & Spring Boot',
    role: 'Full Stack Developer',
    period: 'Aug 2024 – Nov 2024',
    description: 'Web-based petition system using MVC architecture with Node.js/Express frontend and Spring Boot RESTful API backend.',
    tags: ['Node.js', 'Spring Boot', 'MSSQL'],
  },
  {
    id: '03',
    name: 'Online Rental Platform',
    subtitle: 'Database Design & Optimization',
    role: 'Database Designer',
    period: 'Feb 2025 – May 2025',
    description: '3NF relational schema (13 core tables) with comprehensive ER diagrams and strategic indexing for data integrity.',
    tags: ['SQL', 'Database Design', 'PostgreSQL'],
  },
  {
    id: '04',
    name: 'Alumni Association Website',
    subtitle: 'Full-Stack Development',
    role: 'Full Stack Developer',
    period: 'Jan 2025 – Apr 2025',
    description: 'End-to-end development of the association\'s official website — responsive, maintainable content management platform.',
    tags: ['Full Stack', 'Freelance', 'CMS'],
  },
  {
    id: '05',
    name: 'AI-Powered Product Recommendation Chatbot',
    subtitle: 'RAG & Vector Search',
    role: 'Vector Search Developer',
    period: 'Aug 2025 – Nov 2025',
    description: 'Milvus-based vector search and RAG chatbot on AWS EC2, enabling semantic retrieval with E5 embeddings.',
    tags: ['Python', 'AWS', 'Milvus', 'RAG'],
  },
  {
    id: '06',
    name: 'Shared Todo & Reminder Mobile App',
    subtitle: 'Flutter & ASP.NET Core',
    role: 'Full Stack Developer',
    period: 'Nov 2025 – Dec 2025',
    description: 'Collaborative todo and reminder app with secure authentication, shared workflows, and scheduled reminders.',
    tags: ['Flutter', 'ASP.NET Core', 'Mobile'],
  },
]

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-5xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        // PROJECTS/
      </p>

      <h2 className="text-2xl font-bold text-white mb-8">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="rounded-lg p-5 border flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1"
            style={{
              borderColor: `${COLOR}22`,
              background: `${COLOR}06`,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = `${COLOR}55`
              el.style.boxShadow = `0 0 20px ${COLOR}18`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = `${COLOR}22`
              el.style.boxShadow = 'none'
            }}
          >
            <div className="font-mono text-xs" style={{ color: `${COLOR}77` }}>{p.id}</div>
            <div>
              <h3 className="text-white font-semibold text-sm leading-tight mb-0.5">{p.name}</h3>
              <p className="font-mono text-xs" style={{ color: `${COLOR}88` }}>{p.subtitle}</p>
            </div>
            <p className="text-xs leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {p.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <Tag key={t} color={COLOR}>{t}</Tag>
              ))}
            </div>
            <div className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
              {p.period}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/sections/Projects.tsx
git commit -m "feat: Projects section with 6 project cards"
```

---

## Task 15: Skills Section

**Files:**
- Create: `components/sections/Skills.tsx`

- [ ] **Step 1: Create `components/sections/Skills.tsx`**

```tsx
import Tag from '@/components/ui/Tag'

const COLOR = '#fbbf24'

const skillCategories = [
  {
    label: 'Programming Languages',
    color: '#f472b6',
    skills: ['JavaScript', 'TypeScript', 'SQL', 'Python', 'Java', 'C#', 'C', 'C++'],
  },
  {
    label: 'Software & Backend Development',
    color: '#a855f7',
    skills: ['Node.js', 'Express.js', 'Spring Boot', 'ASP.NET Core'],
  },
  {
    label: 'Frontend & Mobile Development',
    color: '#38bdf8',
    skills: ['React', 'Next.js', 'Flutter'],
  },
  {
    label: 'Databases',
    color: '#4ade80',
    skills: ['PostgreSQL', 'MySQL', 'MSSQL', 'MongoDB'],
  },
  {
    label: 'Cloud & Development Tools',
    color: '#fbbf24',
    skills: ['AWS (EC2, S3, RDS)', 'Docker', 'Git', 'Figma'],
  },
]

export default function Skills() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        // SKILLS.SH
      </p>

      <h2 className="text-2xl font-bold text-white mb-8">Skills</h2>

      <div className="space-y-6">
        {skillCategories.map((cat) => (
          <div key={cat.label}>
            <p
              className="font-mono text-xs tracking-wider mb-3 uppercase"
              style={{ color: `${cat.color}88` }}
            >
              {cat.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <Tag key={skill} color={cat.color}>{skill}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/sections/Skills.tsx
git commit -m "feat: Skills section"
```

---

## Task 16: Contact Section

**Files:**
- Create: `components/sections/Contact.tsx`

- [ ] **Step 1: Create `components/sections/Contact.tsx`**

```tsx
const COLOR = '#fb7185'

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-8 py-16 text-center">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        // CONTACT.ME
      </p>

      <h2 className="text-2xl font-bold text-white mb-2">Thanapoom Polamuangdee</h2>
      <p className="font-mono text-sm mb-10" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Full-Stack Developer · CS Student
      </p>

      <div className="space-y-3 mb-10">
        <a
          href="mailto:thanapoom.polamuangdee@gmail.com"
          className="block font-mono text-base transition-all"
          style={{ color: COLOR, textShadow: `0 0 20px ${COLOR}44` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.textShadow = `0 0 30px ${COLOR}88`
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.textShadow = `0 0 20px ${COLOR}44`
          }}
        >
          thanapoom.polamuangdee@gmail.com
        </a>
        <p className="font-mono text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
          095-589-2490
        </p>
        <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
          Ladprao, Bangkok
        </p>
      </div>

      {/* Social links — update hrefs when URLs are available */}
      <div className="flex gap-6">
        <a
          href="#"
          className="font-mono text-sm px-4 py-2 rounded border transition-all"
          style={{ borderColor: `${COLOR}44`, color: `${COLOR}bb` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${COLOR}11`
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent'
          }}
        >
          GitHub ↗
        </a>
        <a
          href="#"
          className="font-mono text-sm px-4 py-2 rounded border transition-all"
          style={{ borderColor: `${COLOR}44`, color: `${COLOR}bb` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${COLOR}11`
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent'
          }}
        >
          LinkedIn ↗
        </a>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add components/sections/Contact.tsx
git commit -m "feat: Contact section"
```

---

## Task 17: Root Page — Wire Everything Together

**Files:**
- Create: `app/page.tsx`

- [ ] **Step 1: Create `app/page.tsx`**

```tsx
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
```

- [ ] **Step 2: Verify TypeScript**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK`

- [ ] **Step 3: Run dev server and visually verify**

```bash
npm run dev
```

Open `http://localhost:3000`. Verify:
- Dark city scene renders full viewport
- Stars and moon visible in sky
- Buildings visible with neon signs
- Scrolling pans the city left-to-right
- At each ~1/6 of total scroll, a section overlay flashes in with neon border
- "CONTINUE →" button dismisses overlay and resumes city scroll
- All 6 sections readable and styled correctly

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: root page wiring city scene and section overlays"
```

---

## Task 18: Build Verification & Final Polish

**Files:**
- Modify: `next.config.ts` (if needed for image optimization)

- [ ] **Step 1: Configure next.config for local images**

```bash
cat next.config.ts
```

If `images` is not configured, update `next.config.ts`:
```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    localPatterns: [{ pathname: '/**' }],
  },
}

export default nextConfig
```

- [ ] **Step 2: Run production build**

```bash
npm run build
```
Expected: `✓ Compiled successfully` with no errors.

- [ ] **Step 3: Fix any build errors**

If TypeScript errors appear, fix them. Common issues:
- `useGSAP` import: ensure `@gsap/react` is installed — `npm install @gsap/react`
- SVG `<g ref={}>` — type must be `React.RefObject<SVGGElement>` in CityScene
- Missing `"use client"` directives on components that use hooks or browser APIs

Re-run `npm run build` after fixes.

- [ ] **Step 4: Visual smoke test**

```bash
npm run start
```

Open `http://localhost:3000`. Test:
- [ ] City scene renders full screen on load
- [ ] Scrolling moves city right (parallax visible — layers move at different speeds)
- [ ] Character silhouette visible with laptop
- [ ] Rain animated
- [ ] Buildings have neon signs
- [ ] Building neon brightens as character approaches
- [ ] Section overlay fires at each building threshold
- [ ] Flash effect visible on section enter
- [ ] Neon corner brackets animate in
- [ ] All 6 sections readable
- [ ] Photo displays in About section
- [ ] "CONTINUE →" exits overlay and resumes city
- [ ] Responsive on mobile (SVG scales correctly)

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: production build verified — portfolio complete"
```

---

## Troubleshooting Reference

**GSAP ScrollTrigger not working in Next.js:**
- Ensure all GSAP code is in `'use client'` components
- Import from `@/lib/gsap` (not directly from `gsap`) to ensure plugin registration
- Use `useGSAP` hook from `@gsap/react` for proper cleanup

**SVG not scaling correctly:**
- `preserveAspectRatio="xMidYMid slice"` fills the viewport — correct
- If buildings appear cut off horizontally, adjust `viewBox` width

**NeonFlash overlay not dismissing:**
- Check that `onExit` calls `setActiveSection(null)` in page.tsx
- Ensure `body.style.overflow` is restored in the `useEffect` cleanup

**GSAP ScrollTrigger fires multiple times:**
- Kill all ScrollTriggers in the `useGSAP` return cleanup
- Ensure `dependencies: []` in `useGSAP` to prevent re-initialization
