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
