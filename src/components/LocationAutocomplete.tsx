import React, { useState, useEffect, useRef } from 'react';
import { forwardGeocoding, GeocodingResult } from '../services/geocodingService';
import { searchCitiesDataset } from '../data/indianCitiesDataset';

// Simple SVG icon components
const SearchIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

interface LocationAutocompleteProps {
  onLocationSelect: (location: string) => void;
  placeholder?: string;
}

const LocationAutocomplete: React.FC<LocationAutocompleteProps> = ({ 
  onLocationSelect, 
  placeholder = "Search Indian cities..." 
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current && 
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current && 
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const debounceTimer = setTimeout(async () => {
      setIsLoading(true);
      try {
        // Use comprehensive Indian cities dataset for search
        const searchResults = searchCitiesDataset(query);
        
        const geocodingResults = searchResults.map(city => ({
          latitude: city.latitude,
          longitude: city.longitude,
          label: `${city.city}, ${city.state}, India`,
          name: city.city,
          type: city.type,
          confidence: 1,
          region: city.state,
          region_code: city.stateCode,
          country: 'India',
          country_code: 'IN',
          map_url: `http://map.positionstack.com/${city.latitude},${city.longitude}`
        }));
        
        setSuggestions(geocodingResults);
        setShowSuggestions(geocodingResults.length > 0);
      } catch (error) {
        console.error('Autocomplete error:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsLoading(true);
      try {
        const locationData = await forwardGeocoding(query);
        onLocationSelect(locationData.label || locationData.name);
        setQuery('');
        setShowSuggestions(false);
      } catch (error) {
        console.error('Location search error:', error);
        onLocationSelect(query);
        setQuery('');
        setShowSuggestions(false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSuggestionClick = (suggestion: GeocodingResult) => {
    setQuery(suggestion.label || suggestion.name);
    setShowSuggestions(false);
    onLocationSelect(suggestion.label || suggestion.name);
  };

  return (
    <div className="relative max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <div className="absolute left-3 pl-1 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder={placeholder}
            className="w-full pl-10 pr-12 py-3 bg-white/10 backdrop-blur-md text-white placeholder-blue-200/70 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all"
            disabled={isLoading}
          />
          {isLoading && (
            <div className="absolute right-3 flex items-center pointer-events-none">
              <div className="w-4 h-4 border-2 border-blue-200/30 border-t-blue-400 rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl max-h-60 overflow-y-auto z-50"
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors flex items-center gap-3 group"
            >
              <MapPinIcon />
              <div className="flex-1">
                <div className="text-white font-medium">{suggestion.name}</div>
                <div className="text-blue-200/70 text-sm">{suggestion.label}</div>
              </div>
            </button>
          ))}
        </div>
      )}

          </div>
  );
};

export default LocationAutocomplete;
