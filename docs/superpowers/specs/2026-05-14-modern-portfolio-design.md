# Modern Portfolio — Design Spec
**Date:** 2026-05-14
**Owner:** Thanapoom Polamuangdee
**Stack:** Next.js 14 + React 18 + TypeScript + Tailwind CSS

---

## Overview

A single-page personal portfolio with a modern, formal aesthetic. Dark mode by default with a light mode toggle. Smooth scroll with fade + slide-up reveal animations as sections enter the viewport. Indigo accent color (`#6366f1`). No complex scene or game mechanics — clean typography, space, and motion.

---

## Architecture

### Single Page Structure

`app/page.tsx` — one URL, no routing. Sections flow top to bottom:

1. **Nav** — sticky, always visible
2. **Hero** — full viewport, text only
3. **About** — photo + bio
4. **Experience** — timeline
5. **Education** — university card
6. **Projects** — card grid
7. **Skills** — grouped pill tags
8. **Contact** — centered links
9. **Footer** — minimal

### File Structure

```
app/
  page.tsx                    ← root page, all sections composed here
  layout.tsx                  ← fonts, metadata, theme-init script
  globals.css                 ← CSS variables (dark/light), base resets, animations

components/
  Nav.tsx                     ← sticky nav, dark/light toggle, smooth-scroll links
  Hero.tsx                    ← full-viewport hero, staggered load animation
  About.tsx                   ← photo + bio columns
  Experience.tsx              ← vertical timeline
  Education.tsx               ← university card
  Projects.tsx                ← 3-column card grid
  Skills.tsx                  ← category pill groups
  Contact.tsx                 ← centered email + social links
  Footer.tsx                  ← minimal bottom bar
  ui/
    Tag.tsx                   ← pill chip for skills/tech
    SectionLabel.tsx          ← small indigo uppercase section label
    RevealWrapper.tsx         ← IntersectionObserver fade-up animation wrapper
```

### Tech Stack

| Concern | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Animations | CSS transitions + IntersectionObserver (no GSAP, no Framer Motion) |
| Fonts | Inter (body) + Geist Mono or JetBrains Mono (labels/code) |
| Theme | CSS variables, `data-theme` attribute on `<html>`, localStorage |
| Image | `next/image` for `tp.jpg` |

---

## Theme System

### CSS Variables

```css
:root {
  /* Dark mode (default) */
  --bg: #0a0a0a;
  --surface: #111111;
  --surface-2: #1a1a1a;
  --border: rgba(255, 255, 255, 0.08);
  --text: #ffffff;
  --text-muted: rgba(255, 255, 255, 0.4);
  --text-subtle: rgba(255, 255, 255, 0.2);
  --accent: #6366f1;
  --accent-muted: rgba(99, 102, 241, 0.15);
  --accent-border: rgba(99, 102, 241, 0.3);
}

[data-theme="light"] {
  --bg: #ffffff;
  --surface: #f5f5f5;
  --surface-2: #ebebeb;
  --border: rgba(0, 0, 0, 0.08);
  --text: #0a0a0a;
  --text-muted: rgba(0, 0, 0, 0.45);
  --text-subtle: rgba(0, 0, 0, 0.25);
  --accent: #6366f1;
  --accent-muted: rgba(99, 102, 241, 0.1);
  --accent-border: rgba(99, 102, 241, 0.25);
}
```

### Theme Toggle

- Default: dark mode
- Toggle button in nav (sun icon in dark mode, moon icon in light mode)
- On click: toggle `data-theme="light"` on `<html>`, save to `localStorage`
- No flash on reload: inline `<script>` in `<head>` reads `localStorage` and sets attribute before first paint

---

## Navigation

- Sticky top bar, `position: sticky; top: 0; z-index: 50`
- Background: `var(--bg)` with `backdrop-filter: blur(12px)` and subtle bottom border
- Left: "TP" monogram in bold, links to top
- Right: section links (About, Experience, Projects, Skills, Contact) + theme toggle icon
- Active section highlighted with indigo underline — tracked via IntersectionObserver
- Links use smooth scroll (`scroll-behavior: smooth` on `html`)
- On mobile: collapse links to a hamburger menu

---

## Hero Section

Full viewport height (`min-h-screen`). Content vertically centered. Max width 900px, centered.

### Layout

```
[small indigo label]  FULL-STACK DEVELOPER · CS STUDENT
[huge bold text]      Thanapoom
[huge muted text]     Polamuangdee
[one-line bio]        CS student at Thammasat · Building scalable apps with Next.js, Spring Boot & AWS
[two buttons]         [View Work ↓]  [Contact]
```

### Animation

Staggered fade-in on page load (not scroll-triggered — fires immediately):
- Each element starts at `opacity: 0; transform: translateY(16px)`
- Animates to `opacity: 1; transform: translateY(0)` with 0.5s ease-out
- Delays: label 0ms, first name 100ms, last name 200ms, bio 350ms, buttons 500ms

### Typography

- Label: `font-mono text-xs tracking-widest` in `var(--accent)`
- Name: `text-7xl md:text-8xl font-bold tracking-tight leading-none`
- First name: `var(--text)`
- Last name: `var(--text-muted)`
- Bio: `text-base` in `var(--text-muted)`, max-width 480px
- Buttons: "View Work ↓" — indigo filled pill; "Contact" — outline pill

### Scroll hint

Animated down-arrow at the very bottom of the hero, fades out once user scrolls past 100px.

---

## Scroll Reveal Animation

**`RevealWrapper` component:** Wraps any content. Uses `IntersectionObserver` with `threshold: 0.15`. When the element enters the viewport, adds a CSS class that transitions from hidden to visible.

```css
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

**Grid stagger:** For card grids (Projects), each card gets an additional `transition-delay` of `i * 80ms` so they cascade in left-to-right.

**Once only:** `observer.unobserve(el)` after first trigger — no re-hiding on scroll up.

---

## Section Layout

All sections share:
- Max width: `max-w-5xl mx-auto px-6 md:px-12`
- Vertical padding: `py-24`
- Section label at top: `SectionLabel` component — small monospace, indigo, uppercase, letter-spaced
- `<h2>` section title below label

### About

Two-column layout on desktop, stacked on mobile.

**Left column (photo):**
- `tp.jpg` via `next/image`, fill mode inside a `rounded-2xl overflow-hidden` container
- Size: 280×320px on desktop
- Border: `1px solid var(--accent-border)`
- Glow: `box-shadow: 0 0 0 1px var(--accent-border), 0 0 40px var(--accent-muted)`

**Right column (info):**
- Name: `Thanapoom Polamuangdee` in `text-2xl font-bold`
- Role: `Full-Stack Developer · CS Student` in accent color, monospace
- Bio: 2–3 sentences from resume
- Stat chips (Tag component): `GPA 3.94` · `TOEIC 800` · `Graduating Dec 2026`
- University badge: indigo diamond + "Thammasat University (Rangsit Campus)"
- Contact info: email + phone + location in muted monospace

### Experience

Vertical timeline.

- Left edge: vertical line in `var(--accent)` fading to transparent at bottom
- Each entry: indigo dot on the line, then role tag + type tag, title, date, bullets
- One entry: Alumni Association Website · Full-Stack Developer · Freelance · Jan–Apr 2025

### Education

Single large card (`background: var(--surface); border: 1px solid var(--border); border-radius: 16px`).

- University name + campus
- GPA `3.94` displayed large in accent color with subtle glow
- Degree + expected graduation
- TOEIC 800 tag
- Coursework grid: 8 course chips

### Projects

Responsive card grid: 1 col mobile → 2 col tablet → 3 col desktop.

Each card:
- `background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 20px`
- Project number (01–06) in small muted mono
- Project name + subtitle
- One-line description
- Tech tags (Tag component)
- Date range in muted text
- Hover: `translateY(-4px)` + border brightens to `var(--accent-border)` + soft indigo `box-shadow`

6 projects from resume (same as current implementation).

### Skills

5 category rows. Each row: category label (muted mono, uppercase) + flex-wrap of Tag chips.

Categories and colors:
- Programming Languages → indigo
- Backend → indigo (slightly lighter)
- Frontend & Mobile → indigo
- Databases → indigo
- Cloud & Tools → indigo

All tags use the same indigo palette (different from the cyberpunk multi-color approach) — consistent with the single-accent design.

### Contact

Centered layout. Max width 480px.

- Name in `text-2xl font-bold`
- Role subtitle in muted mono
- Email as styled link: `color: var(--accent)`, hover underline + glow
- Phone + location in muted text
- GitHub + LinkedIn as pill outline buttons with indigo hover fill
- Both hrefs use `#` placeholder until user provides URLs

---

## Footer

Minimal bottom bar. Left: copyright. Right: "Built with Next.js". Muted text, border-top.

---

## Visual Identity

| Token | Value |
|---|---|
| Background (dark) | `#0a0a0a` |
| Background (light) | `#ffffff` |
| Accent | `#6366f1` (indigo) |
| Font body | Inter |
| Font mono | JetBrains Mono |
| Border radius cards | `12px` |
| Border radius pills | `9999px` |
| Transition duration | `0.5s ease` |

---

## Removing the Cyberpunk Implementation

The existing implementation (GSAP, city scene, NeonFlash, buildings, rain, character) is completely removed. Keep:
- `package.json` (remove `gsap`, `@gsap/react`)
- `tailwind.config.ts` (update with new tokens)
- `app/layout.tsx` (update fonts + metadata + theme-init script)
- `app/globals.css` (replace with new CSS variables)
- `public/tp.jpg`
- `lib/cityConfig.ts` → **delete**
- `lib/gsap.ts` → **delete**
- All `components/CityScene/*` → **delete**
- All old `components/ui/*` (NeonFlash, NeonBorder, ScanlineOverlay, Tag) → **replace** with new versions
- Old `components/sections/*` → **replace** with new implementations

---

## Content Source

All data from `Software Development.pdf`:
- **Name:** Thanapoom Polamuangdee
- **Role:** Full-Stack Developer · CS Student
- **Location:** Ladprao, Bangkok
- **Phone:** 095-589-2490
- **Email:** thanapoom.polamuangdee@gmail.com
- **University:** Thammasat University (Rangsit Campus), BS CS, GPA 3.94, Expected Dec 2026
- **TOEIC:** 800
- **Photo:** `public/tp.jpg`
- **GitHub/LinkedIn:** placeholder `#` — user to provide
