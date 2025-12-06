import { useState, useRef, useEffect } from 'react';
import { Menu, User, Settings, LogOut, Bell, HelpCircle } from 'lucide-react';

export default function Header({ onToggleSidebar }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-md px-4 py-3 lg:px-6 lg:py-4 transition-all duration-300">
      <div className="flex items-center gap-3">
        <button
          className="inline-flex rounded-lg border border-gray-200 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 active:scale-95"
          onClick={onToggleSidebar}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
            HyperAir
          </h1>
          <p className="hidden sm:block text-sm text-gray-500">
            Air Quality Monitoring System
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 active:scale-95">
          <Bell className="h-5 w-5 text-gray-600" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold cursor-pointer hover:scale-110 transition-transform duration-300 active:scale-95"
          >
            J
          </button>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden animate-slideDown">
              {/* User Info Section */}
              <div className="p-4 border-b border-gray-100 bg-gradient-to-br from-blue-50 to-purple-50">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold">
                    J
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Jo</p>
                    <p className="text-sm text-gray-500 truncate max-w-[200px]">
                      phaphonpbl.jo@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-gray-700">
                  <User className="h-5 w-5" />
                  <span className="text-sm font-medium">My Profile</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-gray-700">
                  <Settings className="h-5 w-5" />
                  <span className="text-sm font-medium">Settings</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-gray-700">
                  <Bell className="h-5 w-5" />
                  <span className="text-sm font-medium">Notifications</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-gray-700">
                  <HelpCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">Help & Support</span>
                </button>
              </div>

              {/* Logout Section */}
              <div className="border-t border-gray-100 py-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors duration-200 text-red-600">
                  <LogOut className="h-5 w-5" />
                  <span className="text-sm font-medium">Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
      `}</style>
    </header>
  );
}
