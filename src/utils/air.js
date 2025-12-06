export function pmToStatus(pm25) {
  if (pm25 == null) return "Unknown";
  if (pm25 <= 12) return "Good";
  if (pm25 <= 35.4) return "Moderate";
  if (pm25 <= 55.4) return "Unhealthy (SG)";
  if (pm25 <= 150.4) return "Unhealthy";
  if (pm25 <= 250.4) return "Very Unhealthy";
  return "Hazardous";
}

export function statusStyle(status) {
  const base = "px-3 py-1 rounded-full text-sm font-medium border transition-all duration-300";
  switch (status) {
    case "Good":
      return `${base} bg-emerald-50 text-emerald-700 border-emerald-200`;
    case "Moderate":
      return `${base} bg-amber-50 text-amber-700 border-amber-200`;
    case "Unhealthy (SG)":
      return `${base} bg-orange-50 text-orange-700 border-orange-200`;
    case "Unhealthy":
      return `${base} bg-red-50 text-red-700 border-red-200`;
    case "Very Unhealthy":
      return `${base} bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200`;
    case "Hazardous":
      return `${base} bg-rose-50 text-rose-700 border-rose-200`;
    default:
      return `${base} bg-gray-50 text-gray-700 border-gray-200`;
  }
}