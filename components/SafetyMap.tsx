import React, { useState } from 'react';
import type { SafetyHotspot } from '../types';
import { kenyanTownsData } from '../data/kenyanTowns';
import { MapPinIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

const SafetyMap: React.FC = () => {
  const [hotspots, setHotspots] = useState<SafetyHotspot[]>(kenyanTownsData);
  const [selectedHotspot, setSelectedHotspot] = useState<SafetyHotspot | null>(null);

  const handleReport = () => {
    alert("This feature is for demonstration. In a real app, this would allow you to report a new unsafe area.");
  };

  const getRiskColor = (level: number) => {
    switch (level) {
      case 1: return 'text-green-500';
      case 2: return 'text-yellow-500';
      case 3: return 'text-orange-500';
      case 4: return 'text-red-500';
      case 5: return 'text-red-700';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">GBV Hotspots Map (Kenya)</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Simulated data showing reported GBV risk levels in towns across all 47 counties.</p>
      </div>

      <div className="relative w-full h-[500px] bg-green-100 dark:bg-gray-900 border-4 border-green-200 dark:border-gray-700 rounded-lg overflow-hidden">
        {hotspots.map((spot) => (
          <div
            key={spot.id}
            className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer group"
            style={{ top: `${spot.lat}%`, left: `${spot.lng}%` }}
            onClick={() => setSelectedHotspot(spot)}
          >
            <MapPinIcon className={`w-6 h-6 transition-transform group-hover:scale-125 ${getRiskColor(spot.riskLevel)}`} />
            <span className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
              {spot.town}
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button 
          onClick={handleReport}
          className="bg-yellow-500 text-white font-bold py-2 px-4 rounded-lg flex items-center space-x-2 hover:bg-yellow-600 transition-colors"
        >
          <ExclamationTriangleIcon className="w-5 h-5" />
          <span>Report Unsafe Area</span>
        </button>
      </div>

      {selectedHotspot && (
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md animate-fade-in ring-1 ring-gray-200 dark:ring-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">{selectedHotspot.town}, {selectedHotspot.county}</h3>
              <p className={`font-semibold ${getRiskColor(selectedHotspot.riskLevel)}`}>Risk Level: {selectedHotspot.riskLevel}/5</p>
              <p className="text-gray-600 dark:text-gray-300 mt-1">{selectedHotspot.description}</p>
            </div>
            <button onClick={() => setSelectedHotspot(null)} className="text-sm text-blue-500 hover:underline">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SafetyMap;