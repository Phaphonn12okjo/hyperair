export default function Settings() {
  return (
    <div className="p-4 sm:p-6 space-y-6 animate-fadeIn flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">Settings</h1>
        
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-all duration-300">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Notification Preferences</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900 transition-all duration-300" defaultChecked />
                <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">Email alerts for poor air quality</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900 transition-all duration-300" />
                <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">Push notifications</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900 transition-all duration-300" defaultChecked />
                <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">Daily summary reports</span>
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-all duration-300">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Display Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Temperature Unit</label>
                <select className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300">
                  <option>Celsius (°C)</option>
                  <option>Fahrenheit (°F)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Refresh Interval</label>
                <select className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300">
                  <option>Every 3 seconds</option>
                  <option>Every 5 seconds</option>
                  <option>Every 10 seconds</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}