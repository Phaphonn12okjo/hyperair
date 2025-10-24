import Sparkline from "./Sparkline";

export default function MetricCard({ label, value, unit, footer, spark }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 flex items-baseline gap-1">
        <div className="text-3xl font-semibold text-gray-900">
          {value ?? "—"}
        </div>
        {unit && <div className="text-gray-500">{unit}</div>}
      </div>
      {spark && (
        <div className="mt-2">
          <Sparkline points={spark} />
        </div>
      )}
      {footer && <div className="mt-3 text-xs text-gray-500">{footer}</div>}
    </div>
  );
}
