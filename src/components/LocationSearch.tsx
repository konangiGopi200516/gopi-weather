import React, { useState } from 'react';

// Simple SVG icon components
const SearchIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

interface LocationSearchProps {
  onSearch: (city: string) => void;
  onGeolocation: () => void;
  currentLocation: string;
}

const LocationSearch: React.FC<LocationSearchProps> = ({ 
  onSearch, 
  onGeolocation, 
  currentLocation 
}) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
      setSearchInput('');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search Indian cities..."
            className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md text-white placeholder-blue-200/70 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all group-hover:bg-white/15"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/25 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all transform hover:scale-105"
        >
          Search
        </button>
      </form>
      
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={onGeolocation}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 backdrop-blur-md text-blue-200 rounded-full border border-white/20 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all text-sm font-medium"
        >
          <MapPinIcon />
          Use my location
        </button>
        <div className="flex items-center gap-2 px-3 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-blue-200/80 text-sm font-medium">
            {currentLocation}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LocationSearch;
