import { statusStyle } from "../utils/air";
import { Menu } from "lucide-react";

export default function Header({ status, onToggleSidebar = () => {} }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 lg:px-6 lg:py-4">
      <div className="flex items-center gap-3">
        {/* Burger on mobile */}
        <button
          className="inline-flex rounded-lg border border-gray-200 bg-white p-2 text-gray-700 hover:bg-gray-50"
          onClick={onToggleSidebar}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">
            Dashboard
          </h1>
          <p className="hidden sm:block text-sm text-gray-500">
            Live monitoring of PM2.5, temperature & humidity
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={statusStyle(status)}>{status}</span>
      </div>
    </header>
  );
}
