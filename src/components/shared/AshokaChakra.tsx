// Ashoka Chakra SVG Component
const AshokaChakra = ({ size = 60, className = '' }: { size?: number; className?: string }) => {
  const spokes = Array.from({ length: 24 }, (_, i) => i);
  const cx = 50, cy = 50, outerR = 45, innerR = 8, spokeTip = 40;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={outerR} stroke="#0047AB" strokeWidth="3" />
      <circle cx={cx} cy={cy} r={outerR - 4} stroke="#0047AB" strokeWidth="1" />
      {/* Inner hub */}
      <circle cx={cx} cy={cy} r={innerR} fill="#0047AB" />
      <circle cx={cx} cy={cy} r={innerR - 3} fill="white" />
      {/* Spokes */}
      {spokes.map((i) => {
        const angle = (i * 360) / 24;
        const rad = (angle * Math.PI) / 180;
        const x1 = cx + innerR * Math.cos(rad);
        const y1 = cy + innerR * Math.sin(rad);
        const x2 = cx + spokeTip * Math.cos(rad);
        const y2 = cy + spokeTip * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#0047AB"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

export default AshokaChakra;
