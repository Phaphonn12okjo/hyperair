import Sparkline from './Sparkline';

export default function MetricCard({ label, value, unit, footer, spark, Icon }) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:border-gray-300 cursor-pointer">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium text-gray-500">{label}</div>
        {Icon && (
          <div className="p-2 rounded-lg bg-gray-50 text-gray-600 group-hover:bg-gray-100 group-hover:scale-110 transition-all duration-300">
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="mt-1 flex items-baseline gap-1">
        <div className="text-3xl font-bold text-gray-900 transition-all duration-300">
          {value ?? "—"}
        </div>
        {unit && <div className="text-base text-gray-500">{unit}</div>}
      </div>
      {spark && (
        <div className="mt-3 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkline points={spark} />
        </div>
      )}
      {footer && <div className="mt-3 text-xs text-gray-500">{footer}</div>}
    </div>
  );
}