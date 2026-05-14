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
