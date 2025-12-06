import { useEffect, useMemo, useState } from 'react';
import { Thermometer, Droplets, Wind } from 'lucide-react';
import { MetricCard } from '../components';
import { pmToStatus, statusStyle } from '../utils/air';
import { useWebSocket } from '../hooks/useWebSocket'; // Make sure this path is correct

const WS_URL = 'ws://localhost:1880/ws/telemetry';

export default function Dashboard() {
  const { data: realtimeData } = useWebSocket(WS_URL);

  const [telemetry, setTelemetry] = useState({
    ts: Date.now(),
    temperature: 0,
    humidity: 0,
    pm25: 0,
  });

  // History for sparklines
  const [pmHist, setPmHist] = useState([]);
  const [tHist, setTHist] = useState([]);
  const [hHist, setHHist] = useState([]);
  const [readingLog, setReadingLog] = useState([]); // For the table

  const status = useMemo(() => pmToStatus(telemetry.pm25), [telemetry.pm25]);

  // Update state when WebSocket receives data
  useEffect(() => {
    if (realtimeData) {
      const newReading = {
        ts: realtimeData.ts || Date.now(),
        temperature: Number(realtimeData.temperature),
        humidity: Number(realtimeData.humidity),
        pm25: Number(realtimeData.pm25),
      };

      setTelemetry(newReading);

      // Update Sparklines (Keep last 20 points)
      setPmHist(prev => [...prev.slice(-19), newReading.pm25]);
      setTHist(prev => [...prev.slice(-19), newReading.temperature]);
      setHHist(prev => [...prev.slice(-19), newReading.humidity]);

      // Update Table (Keep last 8 rows)
      setReadingLog(prev => [newReading, ...prev].slice(0, 8));
    }
  }, [realtimeData]);

  return (
    <div className="p-4 sm:p-6 space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Recent Live Readings</h3>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-gray-500 border-b border-gray-200">
              <tr>
                <th className="py-3 pr-6 font-medium">Timestamp</th>
                <th className="py-3 pr-6 font-medium">Temperature (°C)</th>
                <th className="py-3 pr-6 font-medium">Humidity (%)</th>
                <th className="py-3 pr-6 font-medium">PM2.5 (µg/m³)</th>
                <th className="py-3 pr-6 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {readingLog.map((row, i) => (
                <tr key={i} className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                  <td className="py-3 pr-6">
                    {new Date(row.ts).toLocaleTimeString()}
                  </td>
                  <td className="py-3 pr-6 font-medium">{row.temperature}</td>
                  <td className="py-3 pr-6 font-medium">{row.humidity}</td>
                  <td className="py-3 pr-6 font-medium">{row.pm25}</td>
                  <td className="py-3 pr-6">
                    <span className={statusStyle(pmToStatus(row.pm25))}>
                      {pmToStatus(row.pm25)}
                    </span>
                  </td>
                </tr>
              ))}
              {readingLog.length === 0 && (
                <tr><td colSpan="5" className="py-4 text-center text-gray-400">Waiting for live data...</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}