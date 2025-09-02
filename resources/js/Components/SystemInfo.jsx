import React from 'react';

const SystemInfo = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Sistema Cliente</h3>
      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-sm text-gray-600">
        <div className="flex items-center">
          <span className="font-medium">Viendo:</span>
          <span className="ml-1">1 - 12 de 12</span>
        </div>
        <div className="flex items-center">
          <select className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="100">100</option>
            <option value="50">50</option>
            <option value="25">25</option>
          </select>
          <span className="ml-1">por página</span>
        </div>
      </div>
    </div>
  );
};

export default SystemInfo;
