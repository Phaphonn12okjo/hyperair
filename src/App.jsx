import { useEffect, useMemo, useState } from 'react';
import { Header, Sidebar, MetricCard } from './components';
import { pmToStatus } from './utils/air';
import { Thermometer, Droplets, Wind } from 'lucide-react';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // State (replace with your real-time API data)
  const [telemetry, setTelemetry] = useState({
    ts: Date.now(),
    temperature: 26.8,
    humidity: 62.3,
    pm25: 18.4,
  });

  // History buffers for sparklines
  const [pmHist, setPmHist] = useState([16, 18, 17, 19, 18, 17, 18, 21, 20]);
  const [tHist, setTHist] = useState([26.3, 26.4, 26.5, 26.7, 26.6, 26.9, 26.8, 26.8, 26.9]);
  const [hHist, setHHist] = useState([61, 61.5, 62, 62.2, 62.4, 62.1, 62.3, 62.5, 62.3]);

  const status = useMemo(() => pmToStatus(telemetry.pm25), [telemetry.pm25]);

  // Demo updater (remove when wired to API)
  useEffect(() => {
    const id = setInterval(() => {
      setTelemetry((prev) => {
        const n = {
          ts: Date.now(),
          temperature: +(prev.temperature + (Math.random() - 0.5) * 0.2).toFixed(1),
          humidity: +(prev.humidity + (Math.random() - 0.5) * 0.4).toFixed(1),
          pm25: +(prev.pm25 + (Math.random() - 0.5) * 2).toFixed(1),
        };
        setPmHist((h) => [...h.slice(-39), n.pm25]);
        setTHist((h) => [...h.slice(-39), n.temperature]);
        setHHist((h) => [...h.slice(-39), n.humidity]);
        return n;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-screen w-full bg-gray-50 text-gray-900">
      <div className="flex h-full">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header status={status} onToggleSidebar={() => setSidebarOpen(true)} />

          {/* MAIN: Monitoring only (responsive) */}
          <main className="grid flex-1 grid-cols-1 gap-6 p-4 sm:p-6 xl:grid-cols-12">
            {/* Summary cards */}
            <div className="xl:col-span-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <MetricCard
                label="Temperature"
                value={telemetry.temperature}
                unit="°C"
                spark={tHist}
                footer={`Updated ${new Date(telemetry.ts).toLocaleTimeString()}`}
                Icon={Thermometer}
              />
              <MetricCard
                label="Humidity"
                value={telemetry.humidity}
                unit="%"
                spark={hHist}
                footer={`Updated ${new Date(telemetry.ts).toLocaleTimeString()}`}
                Icon={Droplets}
              />
              <MetricCard
                label="PM 2.5"
                value={telemetry.pm25}
                unit="µg/m³"
                spark={pmHist}
                footer={`Air Status: ${status}`}
                Icon={Wind}
              />
            </div>

            {/* Table */}
            <div className="xl:col-span-12">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Readings</h3>
                  <button className="w-full sm:w-auto rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm hover:bg-gray-50">
                    Export CSV
                  </button>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="text-gray-500">
                      <tr>
                        <th className="py-2 pr-6">Timestamp</th>
                        <th className="py-2 pr-6">Temperature (°C)</th>
                        <th className="py-2 pr-6">Humidity (%)</th>
                        <th className="py-2 pr-6">PM2.5 (µg/m³)</th>
                        <th className="py-2 pr-6">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-800">
                      {[...Array(8)].map((_, i) => (
                        <tr key={i} className="border-t border-gray-100">
                          <td className="py-2 pr-6">
                            {new Date(telemetry.ts - i * 15000).toLocaleTimeString()}
                          </td>
                          <td className="py-2 pr-6">
                            {(telemetry.temperature + (i % 3 - 1) * 0.1).toFixed(1)}
                          </td>
                          <td className="py-2 pr-6">
                            {(telemetry.humidity + (i % 3 - 1) * 0.3).toFixed(1)}
                          </td>
                          <td className="py-2 pr-6">
                            {(telemetry.pm25 + (i % 3 - 1) * 1.1).toFixed(1)}
                          </td>
                          <td className="py-2 pr-6">
                            <span className="px-3 py-1 rounded-full text-sm font-medium border bg-gray-50 text-gray-700 border-gray-200">
                              {status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
