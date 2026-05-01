// Lady of Justice SVG Component
const LadyJustice = ({ size = 80, className = '' }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Base */}
    <rect x="52" y="105" width="16" height="6" rx="3" fill="#138808" />
    <rect x="45" y="109" width="30" height="4" rx="2" fill="#FF9933" />

    {/* Robe / Body */}
    <path d="M50 65 Q48 85 46 105 L74 105 Q72 85 70 65 Z" fill="#000080" />
    <path d="M52 65 L68 65 L70 105 L50 105 Z" fill="#000070" />

    {/* Waist belt */}
    <rect x="49" y="72" width="22" height="4" rx="2" fill="#FF9933" />

    {/* Torso */}
    <rect x="51" y="48" width="18" height="20" rx="4" fill="#1a4a8a" />

    {/* Head */}
    <circle cx="60" cy="38" r="12" fill="#f5c5a0" />

    {/* Blindfold */}
    <rect x="49" y="35" width="22" height="5" rx="2.5" fill="#000080" />

    {/* Crown / Headband */}
    <path d="M50 34 Q60 28 70 34" stroke="#FF9933" strokeWidth="3" fill="none" />
    <circle cx="60" cy="28" r="3" fill="#FF9933" />
    <circle cx="53" cy="31" r="2" fill="#FF9933" />
    <circle cx="67" cy="31" r="2" fill="#FF9933" />

    {/* Hair */}
    <path d="M50 38 Q48 48 50 52" stroke="#4a3000" strokeWidth="4" strokeLinecap="round" />
    <path d="M70 38 Q72 48 70 52" stroke="#4a3000" strokeWidth="4" strokeLinecap="round" />

    {/* Left Arm holding scales */}
    <line x1="51" y1="55" x2="28" y2="45" stroke="#f5c5a0" strokeWidth="5" strokeLinecap="round" />
    <line x1="28" y1="45" x2="28" y2="35" stroke="#1a4a8a" strokeWidth="2" strokeLinecap="round" />
    {/* Scale bar */}
    <line x1="18" y1="35" x2="38" y2="35" stroke="#FF9933" strokeWidth="2" />
    <line x1="28" y1="35" x2="28" y2="27" stroke="#FF9933" strokeWidth="2" />
    {/* Scale pans */}
    <path d="M14 37 Q18 42 22 37" stroke="#FF9933" strokeWidth="1.5" fill="rgba(255,153,51,0.2)" />
    <path d="M34 37 Q38 42 42 37" stroke="#138808" strokeWidth="1.5" fill="rgba(19,136,8,0.2)" />
    <line x1="14" y1="37" x2="22" y2="37" stroke="#FF9933" strokeWidth="1" />
    <line x1="34" y1="37" x2="42" y2="37" stroke="#138808" strokeWidth="1" />
    {/* Strings */}
    <line x1="18" y1="35" x2="14" y2="37" stroke="#FF9933" strokeWidth="1" />
    <line x1="18" y1="35" x2="22" y2="37" stroke="#FF9933" strokeWidth="1" />
    <line x1="38" y1="35" x2="34" y2="37" stroke="#138808" strokeWidth="1" />
    <line x1="38" y1="35" x2="42" y2="37" stroke="#138808" strokeWidth="1" />

    {/* Right Arm holding pen */}
    <line x1="69" y1="55" x2="88" y2="48" stroke="#f5c5a0" strokeWidth="5" strokeLinecap="round" />
    {/* Pen */}
    <rect x="86" y="40" width="3" height="18" rx="1.5" transform="rotate(30 88 48)" fill="#1a4a8a" />
    <path d="M92 52 L96 60 L88 56 Z" fill="#FF9933" />
    <rect x="86" y="40" width="3" height="5" rx="1" transform="rotate(30 88 48)" fill="#FF9933" />

    {/* Decorative dots on robe */}
    <circle cx="57" cy="80" r="1.5" fill="rgba(255,153,51,0.4)" />
    <circle cx="63" cy="85" r="1.5" fill="rgba(255,153,51,0.4)" />
    <circle cx="57" cy="90" r="1.5" fill="rgba(255,153,51,0.4)" />
    <circle cx="63" cy="95" r="1.5" fill="rgba(255,153,51,0.4)" />
  </svg>
);

export default LadyJustice;
