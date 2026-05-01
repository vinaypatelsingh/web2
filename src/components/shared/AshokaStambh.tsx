// Ashoka Stambh (National Emblem) SVG Component
const AshokaStambh = ({ size = 80, className = '' }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Base */}
    <rect x="30" y="100" width="60" height="8" rx="4" fill="#FF9933" />
    <rect x="25" y="106" width="70" height="5" rx="2.5" fill="#138808" />

    {/* Pillar */}
    <rect x="54" y="55" width="12" height="48" rx="3" fill="url(#pillarGrad)" />

    {/* Capital */}
    <rect x="42" y="48" width="36" height="10" rx="3" fill="#FF9933" />

    {/* Chakra on Capital */}
    <circle cx="60" cy="43" r="8" fill="none" stroke="#0047AB" strokeWidth="1.5" />
    <circle cx="60" cy="43" r="2" fill="#0047AB" />
    {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map((i) => (
      <line
        key={i}
        x1="60"
        y1="43"
        x2={60 + 6 * Math.cos((i * 360) / 24 * Math.PI / 180)}
        y2={43 + 6 * Math.sin((i * 360) / 24 * Math.PI / 180)}
        stroke="#0047AB"
        strokeWidth="0.8"
      />
    ))}

    {/* Lions */}
    {/* Left Lion */}
    <ellipse cx="44" cy="35" rx="10" ry="7" fill="#FF9933" />
    <circle cx="40" cy="28" r="7" fill="#FF9933" />
    <circle cx="38" cy="26" r="3" fill="#cc7700" />
    <ellipse cx="40" cy="30" rx="2" ry="1.5" fill="#cc7700" />
    <line x1="34" y1="33" x2="30" y2="38" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="36" y1="36" x2="33" y2="42" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M38 39 Q36 44 40 46 Q44 48 46 44" stroke="#FF9933" strokeWidth="2" fill="#FF9933" />

    {/* Center Lion (facing forward) */}
    <ellipse cx="60" cy="33" rx="9" ry="7" fill="#FF9933" />
    <circle cx="60" cy="26" r="7" fill="#FF9933" />
    <circle cx="60" cy="24" r="3" fill="#cc7700" />
    <ellipse cx="60" cy="28" rx="2" ry="1.5" fill="#cc7700" />
    <ellipse cx="58" cy="22" r="1" fill="#1a1a1a" />
    <ellipse cx="62" cy="22" r="1" fill="#1a1a1a" />
    <path d="M57 25 Q60 27 63 25" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />

    {/* Right Lion */}
    <ellipse cx="76" cy="35" rx="10" ry="7" fill="#FF9933" />
    <circle cx="80" cy="28" r="7" fill="#FF9933" />
    <circle cx="82" cy="26" r="3" fill="#cc7700" />
    <ellipse cx="80" cy="30" rx="2" ry="1.5" fill="#cc7700" />
    <line x1="86" y1="33" x2="90" y2="38" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="84" y1="36" x2="87" y2="42" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M82 39 Q84 44 80 46 Q76 48 74 44" stroke="#FF9933" strokeWidth="2" fill="#FF9933" />

    {/* Decorative dots on capital */}
    {[0,1,2,3,4].map((i) => (
      <circle key={i} cx={44 + i * 8} cy="53" r="1.5" fill="#138808" />
    ))}

    <defs>
      <linearGradient id="pillarGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#e8c080" />
        <stop offset="50%" stopColor="#ffd700" />
        <stop offset="100%" stopColor="#e8c080" />
      </linearGradient>
    </defs>
  </svg>
);

export default AshokaStambh;
