export default function Sparkline({ points = [], width = 140, height = 40 }) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const span = Math.max(max - min, 1e-6);
  const step = width / Math.max(points.length - 1, 1);
  const d = points
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / span) * height;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#111827" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#111827" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <path 
        d={d} 
        fill="none" 
        strokeWidth={2} 
        stroke="url(#sparkGradient)"
        className="transition-all duration-500"
      />
    </svg>
  );
}