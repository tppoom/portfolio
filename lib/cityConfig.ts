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
