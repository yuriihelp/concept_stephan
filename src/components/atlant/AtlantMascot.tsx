interface AtlantMascotProps {
  level: number;
  size?: number;
}

/** Friendly stone giant holding up a small globe — grows a brighter aura as the level rises, never a sadder pose on a bad day. */
export const AtlantMascot = ({ level, size = 160 }: AtlantMascotProps) => {
  const tier = level >= 18 ? 3 : level >= 8 ? 2 : level >= 3 ? 1 : 0;
  const auraOpacity = [0.15, 0.28, 0.42, 0.6][tier];
  const auraRadius = [58, 66, 74, 84][tier];
  const globeGlow = tier >= 2;

  return (
    <div className="relative flex items-center justify-center animate-float" style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" width={size} height={size} className="drop-shadow-xl">
        <defs>
          <radialGradient id="aura" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#f7c56a" stopOpacity={auraOpacity} />
            <stop offset="100%" stopColor="#f7c56a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7d84cf" />
            <stop offset="100%" stopColor="#373d8c" />
          </linearGradient>
          <linearGradient id="globe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdecc8" />
            <stop offset="100%" stopColor="#e87842" />
          </linearGradient>
        </defs>

        <circle cx="100" cy="90" r={auraRadius} fill="url(#aura)" />

        {tier >= 3 &&
          Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const x1 = 100 + Math.cos(angle) * 70;
            const y1 = 70 + Math.sin(angle) * 70;
            const x2 = 100 + Math.cos(angle) * 82;
            const y2 = 70 + Math.sin(angle) * 82;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f9c25c" strokeWidth="3" strokeLinecap="round" opacity="0.7" />;
          })}

        {/* legs */}
        <path d="M78 190 L82 140 L100 140 L100 190 Z" fill="url(#body)" />
        <path d="M122 190 L118 140 L100 140 L100 190 Z" fill="url(#body)" opacity="0.9" />

        {/* body */}
        <path d="M62 140 C60 105 68 82 100 78 C132 82 140 105 138 140 Z" fill="url(#body)" />

        {/* arms raised to hold the globe */}
        <path d="M70 118 C55 105 50 80 60 55" stroke="url(#body)" strokeWidth="16" strokeLinecap="round" fill="none" />
        <path d="M130 118 C145 105 150 80 140 55" stroke="url(#body)" strokeWidth="16" strokeLinecap="round" fill="none" />

        {/* face */}
        <circle cx="88" cy="98" r="4.5" fill="#0d102b" />
        <circle cx="112" cy="98" r="4.5" fill="#0d102b" />
        <path d="M90 112 Q100 120 110 112" stroke="#0d102b" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* globe held aloft */}
        <circle cx="100" cy="42" r="24" fill="url(#globe)" className={globeGlow ? 'animate-glow' : ''} />
        <path d="M80 38 Q100 30 120 38" stroke="#c85a2e" strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M80 48 Q100 56 120 48" stroke="#c85a2e" strokeWidth="2" fill="none" opacity="0.5" />
      </svg>
    </div>
  );
};
