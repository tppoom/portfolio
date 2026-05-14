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
