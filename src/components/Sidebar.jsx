import { Home, Users, BarChart3, Settings, X } from 'lucide-react';

export default function Sidebar({ activePage, open = false, onClose, onNavigate }) {
  const items = [
    { name: "Dashboard", icon: Home },
    { name: "Reports", icon: BarChart3 },
    { name: "About Us", icon: Users },
    { name: "Settings", icon: Settings },
  ];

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
          const isActive = it.name === activePage;
          return (
            <button
              key={it.name}
              onClick={() => {
                onNavigate(it.name);
                onClose();
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-gray-900 text-white shadow-lg scale-[1.02]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 active:scale-95"
              }`}
            >
              <Icon className={`h-5 w-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} strokeWidth={2} />
              <span>{it.name}</span>
            </button>
          );
        })}
      </nav>

    </>
  );

  return (
    <div className={`fixed inset-0 z-40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`absolute inset-y-0 left-0 w-72 bg-white shadow-2xl border-r border-gray-200 flex flex-col transform transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={onClose}
          className="ml-auto m-3 rounded-lg border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50 hover:rotate-90 transition-all duration-300 active:scale-90"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
        {Nav}
      </div>
    </div>
  );
}