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
              Array.from({ length: 4 }, (_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={bx + 16 + col * 34}
                  y={258 + row * 16}
                  width={18}
                  height={10}
                  fill={(row * 4 + col) % 3 !== 0 ? 'rgba(200,170,80,0.35)' : 'rgba(0,0,0,0.5)'}
                />
              ))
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
