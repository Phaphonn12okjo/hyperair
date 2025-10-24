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
      <path d={d} fill="none" strokeWidth={2} stroke="#111827" opacity={0.9} />
    </svg>
  );
}
