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
