import React, { useState } from 'react';
import { indianCities } from '../data/indianCities';

// Simple SVG icon component
const MapPinIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

interface LocationSuggestionsProps {
  onCitySelect: (city: string) => void;
}

const LocationSuggestions: React.FC<LocationSuggestionsProps> = ({ onCitySelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Get all city names from comprehensive database
  const cityNames = indianCities.map(city => city.name).sort();

  return (
    <div className="max-w-md mx-auto mt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 hover:from-blue-500/30 hover:to-cyan-500/30 backdrop-blur-md text-blue-200 rounded-xl border border-blue-400/30 hover:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all text-sm font-medium flex items-center justify-center gap-2 transform hover:scale-105"
      >
        <MapPinIcon />
        {isOpen ? 'Hide' : 'Browse'} Indian Cities ({indianCities.length} major cities)
      </button>
      
      {isOpen && (
        <div className="mt-3 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 max-h-96 overflow-y-auto shadow-xl">
          {/* Andhra Pradesh Special Section */}
          <div className="mb-4 p-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-lg border border-orange-400/30">
            <div className="text-center">
              <h4 className="text-orange-200 font-semibold text-sm mb-2">Andhra Pradesh</h4>
              <p className="text-orange-300/60 text-xs mb-3">Popular cities in Andhra Pradesh</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onCitySelect('Visakhapatnam');
                    setIsOpen(false);
                  }}
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 text-orange-200 text-sm rounded-lg border border-white/20 transition-all transform hover:scale-105"
                >
                  Visakhapatnam
                </button>
                <button
                  onClick={() => {
                    onCitySelect('Vijayawada');
                    setIsOpen(false);
                  }}
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 text-orange-200 text-sm rounded-lg border border-white/20 transition-all transform hover:scale-105"
                >
                  Vijayawada
                </button>
                <button
                  onClick={() => {
                    onCitySelect('Tirupati');
                    setIsOpen(false);
                  }}
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 text-orange-200 text-sm rounded-lg border border-white/20 transition-all transform hover:scale-105"
                >
                  Tirupati
                </button>
                <button
                  onClick={() => {
                    onCitySelect('Guntur');
                    setIsOpen(false);
                  }}
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 text-orange-200 text-sm rounded-lg border border-white/20 transition-all transform hover:scale-105"
                >
                  Guntur
                </button>
              </div>
            </div>
          </div>

          <div className="mb-3 text-center">
            <h3 className="text-blue-200 font-semibold text-sm">All Indian Cities</h3>
            <p className="text-blue-300/60 text-xs mt-1">Click any city to see weather</p>
          </div>
          
          {/* Cities Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {cityNames.map((cityName) => (
              <button
                key={cityName}
                onClick={() => {
                  onCitySelect(cityName);
                  setIsOpen(false);
                }}
                className="px-3 py-2 bg-white/5 hover:bg-blue-500/20 hover:border-blue-400/50 text-blue-200 text-sm rounded-lg border border-white/10 transition-all text-left transform hover:scale-105 hover:shadow-lg"
              >
                {cityName}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationSuggestions;
