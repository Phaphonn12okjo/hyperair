import React from 'react';

export default function Reports() {
  // This is a placeholder component that you can modify later
  const mockData = [
    {
      date: '2025-10-28',
      time: '14:30',
      pm25: '12.5',
      pm10: '25.3',
      temperature: '25.6',
      humidity: '65'
    },
    // Add more mock data as needed
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Monitoring History</h1>
      
      {/* Filter Section */}
      <div className="mb-6 flex gap-4">
        <input
          type="date"
          className="rounded-lg border border-gray-300 px-4 py-2"
          placeholder="Start Date"
        />
        <select className="rounded-lg border border-gray-300 px-4 py-2">
          <option value="all">All Sensors</option>
          <option value="pm25">PM2.5</option>
          <option value="pm10">PM10</option>
          <option value="temperature">Temperature</option>
          <option value="humidity">Humidity</option>
        </select>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                PM2.5
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                PM10
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Temperature
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Humidity
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {mockData.map((record, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {record.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {record.time}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {record.pm25}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {record.pm10}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {record.temperature}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {record.humidity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}