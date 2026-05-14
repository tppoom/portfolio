# Portfolio Website — Design Spec
**Date:** 2026-05-11  
**Owner:** Thanapoom Polamuangdee  
**Stack:** Next.js 14 + React 18 + TypeScript + GSAP + Tailwind CSS

---

## Overview

A single-page personal portfolio built as a scroll-driven cyberpunk city experience. The user scrolls through a neon rain-soaked city at night; a hooded silhouette character (with a laptop under their arm) walks left-to-right as the city pans past. Six neon-lit buildings each represent a portfolio section. Walking into a building triggers a full-screen neon flash transition into that section's content. After reading, the user exits back into the city and continues to the next building.

---

## Architecture

### Single Page Structure

`app/page.tsx` — one URL, no routing. Three sequential zones:

1. **City Scene** — full-viewport, scroll-pinned (~600vh scroll canvas)
2. **Section Takeovers** — 6 full-screen content overlays, one per building
3. **Footer** — minimal, integrated into city world aesthetic

### File Structure

```
app/
  page.tsx
  layout.tsx
components/
  CityScene/
    CityScene.tsx       ← root scene, mounts GSAP ScrollTrigger
    Character.tsx       ← hooded silhouette SVG, vertical bob animation
    Buildings.tsx       ← 6 foreground buildings with neon signs
    Rain.tsx            ← animated rain streaks
  sections/
    About.tsx
    Experience.tsx
    Education.tsx
    Projects.tsx
    Skills.tsx
    Contact.tsx
  ui/
    NeonFlash.tsx       ← entry/exit transition overlay
    NeonBorder.tsx      ← animated corner bracket component
    Tag.tsx             ← pill/chip for skills/tech stacks
```

### Tech Stack

| Concern | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Scroll engine | GSAP + ScrollTrigger |
| Styling | Tailwind CSS |
| Scene | SVG (inline, no canvas/WebGL) |
| Fonts | Geist Mono (monospace labels) + Inter (body) |

---

## City Scene

### Scroll Mechanics

- GSAP `ScrollTrigger.pin()` pins the scene viewport while 600vh of scroll canvas scrolls behind it
- Scroll progress (0→1) maps to a horizontal camera offset via `gsap.to()` on a `<g transform>` — city moves right, character stays fixed at ~35% from left
- Character only animates vertically (subtle 3px bob, looped)

### Depth Layers (parallax)

| Layer | Speed | Content |
|---|---|---|
| Sky | fixed | Deep purple-black gradient, stars, smog haze, faint moon |
| Far buildings | 0.2× | Tiny dark silhouettes, barely-lit windows |
| Mid buildings | 0.5× | Medium blocks, ambient colored neon |
| Foreground buildings | 1× | 6 large detailed facades — the interactive buildings |
| Ground / street | 1× | Dark asphalt, neon puddle reflections |
| Rain | looped | Angled streaks, intensity increases near each building |
| Character | fixed x | Hooded silhouette, laptop under arm, vertical bob |

### The 6 Buildings

Each building occupies ~80vh of scroll distance.

| # | Section | Neon Color | Sign |
|---|---|---|---|
| 1 | About | Pink `#f472b6` | `> ABOUT.EXE` |
| 2 | Experience | Purple `#a855f7` | `> WORK.LOG` |
| 3 | Education | Blue `#38bdf8` | `> SCHOOL.DB` |
| 4 | Projects | Green `#4ade80` | `> PROJECTS/` |
| 5 | Skills | Amber `#fbbf24` | `> SKILLS.SH` |
| 6 | Contact | Rose `#fb7185` | `> CONTACT.ME` |

**Per-building scroll behavior:**
- 0–40vh of building range: character approaches, building neon brightens progressively
- At 40vh: entry trigger fires → neon flash takeover
- User scrolls through section content
- On section exit: flash out, city resumes, character walks to next building

---

## Neon Flash Transition

Triggered by GSAP `onEnter` callback at each building's 40vh threshold.

**Entry sequence (~600ms total):**
1. Full-screen white-pink flash burst (20ms, opacity spike then instant fade)
2. Four neon corner brackets animate from corners inward along edges (200ms)
   - Top-left / bottom-right: `#f472b6` (section accent color)
   - Top-right / bottom-left: `#a855f7` (secondary accent)
3. Section content slides up 20px + fades in (400ms, ease-out)

**Exit sequence:** When user scrolls past the bottom of the section content, a sentinel `ScrollTrigger` fires the reverse — content fades out, brackets retract, city fades back in. A "scroll to continue →" hint appears at section bottom when user is near the end.

**`NeonFlash.tsx` props:**
```ts
interface NeonFlashProps {
  active: boolean
  accentColor: string
  children: React.ReactNode
  onExit: () => void
}
```

---

## Section Content

All sections share:
- Background: `#06030c`
- Monospace section label (e.g. `// ABOUT`) in section accent color, top-left
- Subtle CRT scanline texture overlay (CSS repeating-linear-gradient, 2% opacity)
- Max content width: 900px, centered

### About
- Two-column layout
- Left: `tp.jpg` photo, neon pink border glow (`box-shadow`)
- Right: Name ("Thanapoom Polamuangdee"), title ("Full-Stack Developer · CS Student"), 2-line bio from resume, three stat chips: `GPA 3.94` · `TOEIC 800` · `Graduating Dec 2026`
- Thammasat University badge at bottom

### Experience
- Vertical timeline with glowing purple stroke
- One entry: Alumni Association Website (Full-Stack Development) · Freelance · Jan 2025 – Apr 2025
- Each entry: neon dot on timeline, role tag, date range, bullet description

### Education
- Thammasat University (Rangsit Campus) — large card
- GPA 3.94 displayed prominently
- Degree: Bachelor of Science (Computer Science), Expected Dec 2026
- Coursework grid: 8 courses as neon-bordered chips
- TOEIC 800 badge

### Projects
- 2×3 card grid (6 projects)
- Each card: project name, role badge, date range, 1-line description, tech stack tags (color-coded by type)
- Hover: card lifts 4px, neon border glow activates
- Projects:
  1. Web-Based POS System (Next.js & MongoDB) · May–Dec 2024
  2. University Petition Submission System (Node.js & Spring Boot) · Aug–Nov 2024
  3. Online Rental Platform (Database Design) · Feb–May 2025
  4. Alumni Association Website · Jan–Apr 2025
  5. AI-Powered Product Recommendation Chatbot (RAG & Vector Search) · Aug–Nov 2025
  6. Shared Todo & Reminder Mobile App (Flutter & ASP.NET Core) · Nov–Dec 2025

### Skills
- 5 category rows
- Each skill as a pill tag, subtle category color tint
- Categories: Programming Languages · Backend · Frontend/Mobile · Databases · Cloud & Tools

### Contact
- Centered layout
- Name, email (glowing link), phone number
- GitHub + LinkedIn icon links (neon colored) — URLs not in resume, use placeholder `#` until provided
- Minimal — matches resume data

---

## Visual Identity

| Token | Value |
|---|---|
| Background | `#06030c` |
| City sky | `#050209` → `#0a0514` |
| Primary neon | `#f472b6` (pink) |
| Secondary neon | `#a855f7` (purple) |
| Accent blue | `#38bdf8` |
| Accent green | `#4ade80` |
| Accent amber | `#fbbf24` |
| Text primary | `#ffffff` |
| Text secondary | `rgba(255,255,255,0.45)` |
| Monospace font | Geist Mono |
| Body font | Inter |

---

## Performance Notes

- SVG scene (not canvas/WebGL) — lightweight, crisp at all DPIs
- GSAP ScrollTrigger uses `requestAnimationFrame` internally — no layout thrash
- Images: only `tp.jpg` (optimize via `next/image`)
- Rain: CSS animation on `<line>` elements, not JS-driven
- No third-party analytics, no heavy dependencies beyond GSAP + Tailwind

---

## Content Source

All portfolio data sourced from `Software Development.pdf`:
- **Name:** Thanapoom Polamuangdee
- **Location:** Ladprao, Bangkok
- **Phone:** 095-589-2490
- **Email:** thanapoom.polamuangdee@gmail.com
- **Photo:** `tp.jpg`
