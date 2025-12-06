import { useState, useMemo, useEffect } from 'react';
import { ChevronDown, RefreshCw } from 'lucide-react';

export default function Reports() {
  const [selectedSensor, setSelectedSensor] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from Node-RED
  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:1880/api/history');
      const data = await res.json();
      setHistoryData(data);
    } catch (err) {
      console.error("Failed to fetch reports:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Filter data logic
  const filteredData = useMemo(() => {
    let filtered = historyData;
    if (selectedDate) {
      filtered = filtered.filter(record => record.date === selectedDate);
    }
    return filtered;
  }, [selectedDate, historyData]);

  // Determine columns to show
  const showColumns = useMemo(() => {
    return {
      pm25: selectedSensor === 'all' || selectedSensor === 'pm25',
      pm10: selectedSensor === 'all' || selectedSensor === 'pm10',
      temperature: selectedSensor === 'all' || selectedSensor === 'temperature',
      humidity: selectedSensor === 'all' || selectedSensor === 'humidity',
    };
  }, [selectedSensor]);

  return (
    <div className="p-4 sm:p-6 space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Monitoring History</h1>
        <button onClick={fetchHistory} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
          <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2"
        />
        
        <div className="relative">
          <select 
            value={selectedSensor}
            onChange={(e) => setSelectedSensor(e.target.value)}
            className="appearance-none rounded-lg border border-gray-300 px-4 py-2 pr-10 w-full sm:w-auto"
          >
            <option value="all">All Sensors</option>
            <option value="pm25">PM2.5</option>
            <option value="pm10">PM10</option>
            <option value="temperature">Temperature</option>
            <option value="humidity">Humidity</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      <div className="text-sm text-gray-600">
        Showing {filteredData.length} records (Updates every 20 mins)
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Time</th>
                {showColumns.pm25 && <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">PM2.5</th>}
                {showColumns.pm10 && <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">PM10</th>}
                {showColumns.temperature && <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Temp</th>}
                {showColumns.humidity && <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Humidity</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{record.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.time}</td>
                  {showColumns.pm25 && <td className="px-6 py-4 text-sm text-gray-900">{record.pm25}</td>}
                  {showColumns.pm10 && <td className="px-6 py-4 text-sm text-gray-900">{record.pm10}</td>}
                  {showColumns.temperature && <td className="px-6 py-4 text-sm text-gray-900">{record.temperature}°C</td>}
                  {showColumns.humidity && <td className="px-6 py-4 text-sm text-gray-900">{record.humidity}%</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}