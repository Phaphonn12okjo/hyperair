import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Reports() {
  const [selectedSensor, setSelectedSensor] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');

  // Mock data with more entries for better filtering demonstration
  const mockData = [
    { date: '2025-12-05', time: '14:30', pm25: '12.5', pm10: '25.3', temperature: '25.6', humidity: '65' },
    { date: '2025-12-05', time: '14:00', pm25: '11.8', pm10: '24.1', temperature: '25.4', humidity: '64' },
    { date: '2025-12-05', time: '13:30', pm25: '13.2', pm10: '26.8', temperature: '25.8', humidity: '66' },
    { date: '2025-12-04', time: '16:00', pm25: '15.3', pm10: '28.5', temperature: '26.1', humidity: '67' },
    { date: '2025-12-04', time: '15:30', pm25: '14.7', pm10: '27.2', temperature: '25.9', humidity: '65' },
    { date: '2025-12-03', time: '11:00', pm25: '10.2', pm10: '22.1', temperature: '24.8', humidity: '62' },
  ];

  // Filter data based on selected date and sensor
  const filteredData = useMemo(() => {
    let filtered = mockData;

    // Filter by date
    if (selectedDate) {
      filtered = filtered.filter(record => record.date === selectedDate);
    }

    return filtered;
  }, [selectedDate]);

  // Determine which columns to show based on selected sensor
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
      <h1 className="text-3xl font-bold text-gray-900">Monitoring History</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Date Filter */}
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300"
          placeholder="Start Date"
        />
        
        {/* Sensor Filter with Custom Dropdown Icon */}
        <div className="relative">
          <select 
            value={selectedSensor}
            onChange={(e) => setSelectedSensor(e.target.value)}
            className="appearance-none rounded-lg border border-gray-300 px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300 w-full sm:w-auto cursor-pointer"
          >
            <option value="all">All Sensors</option>
            <option value="pm25">PM2.5</option>
            <option value="pm10">PM10</option>
            <option value="temperature">Temperature</option>
            <option value="humidity">Humidity</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
        </div>

        {/* Clear Filters Button */}
        {(selectedDate || selectedSensor !== 'all') && (
          <button
            onClick={() => {
              setSelectedDate('');
              setSelectedSensor('all');
            }}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-all duration-300 text-sm font-medium"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredData.length} {filteredData.length === 1 ? 'record' : 'records'}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Time</th>
                {showColumns.pm25 && (
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">PM2.5</th>
                )}
                {showColumns.pm10 && (
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">PM10</th>
                )}
                {showColumns.temperature && (
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Temperature</th>
                )}
                {showColumns.humidity && (
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Humidity</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.length > 0 ? (
                filteredData.map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{record.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.time}</td>
                    {showColumns.pm25 && (
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.pm25}</td>
                    )}
                    {showColumns.pm10 && (
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.pm10}</td>
                    )}
                    {showColumns.temperature && (
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.temperature}°C</td>
                    )}
                    {showColumns.humidity && (
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.humidity}%</td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    No records found for the selected filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}