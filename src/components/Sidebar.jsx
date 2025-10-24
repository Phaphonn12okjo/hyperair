// src/components/Sidebar.jsx
import { Home, RadioReceiver, BarChart3, Settings, X } from "lucide-react";

export default function Sidebar({
  active = "Dashboard",
  open = false,
  onClose = () => {},
}) {
  // Nav items with Lucide components
  const items = [
    { name: "Dashboard", icon: Home },
    { name: "Devices", icon: RadioReceiver },
    { name: "Reports", icon: BarChart3 },
    { name: "Settings", icon: Settings },
  ];

  // Shared nav content
  const Nav = (
    <>
      <div className="px-5 pt-6 pb-4">
        <div className="text-2xl font-black tracking-tight text-gray-900">
          HyperAir
        </div>
        <div className="text-xs text-gray-500">Air Quality & Environment</div>
      </div>

      <nav className="mt-2 grid gap-1 px-2">
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = it.name === active;
          return (
            <button
              key={it.name}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Icon className="h-5 w-5 text-gray-600" strokeWidth={2} />
              <span>{it.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto p-4 text-xs text-gray-500">Light mode • v1.0</div>
    </>
  );

  return (
    <>
      {/* Drawer (all screen sizes) */}
      {open && (
        <div className="fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl border-r border-gray-200 flex flex-col">
            <button
              onClick={onClose}
              className="ml-auto m-3 rounded-lg border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            {Nav}
          </div>
        </div>
      )}
    </>
  );
}
