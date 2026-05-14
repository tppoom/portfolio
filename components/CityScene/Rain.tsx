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
