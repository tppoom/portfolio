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
    </g>
  )
}
