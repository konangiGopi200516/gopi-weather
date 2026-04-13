import React, { useState, useEffect, useCallback } from 'react';
import WeatherDashboard from './components/WeatherDashboard';
import LocationAutocomplete from './components/LocationAutocomplete';
import LocationSuggestions from './components/LocationSuggestions';
import HistoricalWeather from './components/HistoricalWeather';
import SearchHistory from './components/SearchHistory';
import { WeatherData } from './types/weather';
import { getWeatherDataByCoords } from './services/weatherService';
import { forwardGeocoding, reverseGeocoding } from './services/geocodingService';

interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: Date;
  displayName: string;
}

const App: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [location, setLocation] = useState<string>('Mumbai');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);

  const addToSearchHistory = useCallback((query: string, displayName: string) => {
    const newItem: SearchHistoryItem = {
      id: Date.now().toString(),
      query: query.trim(),
      timestamp: new Date(),
      displayName: displayName
    };
    
    setSearchHistory(prev => {
      const now = new Date();
      const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      
      // Remove duplicates and keep only searches from last 24 hours
      const filtered = prev.filter(item => {
        const isDuplicate = item.query.toLowerCase() !== query.toLowerCase();
        const isWithin24Hours = item.timestamp >= twentyFourHoursAgo;
        return isDuplicate && isWithin24Hours;
      });
      
      // Add new item at the beginning
      return [newItem, ...filtered].slice(0, 50); // Keep max 50 items
    });
  }, []);

  const fetchWeatherData = useCallback(async (city: string) => {
    setLoading(true);
    setError('');
    try {
      const locationData = await forwardGeocoding(city);
      const weatherData = await getWeatherDataByCoords(locationData.latitude, locationData.longitude, locationData.label);
      setWeatherData(weatherData);
      const displayLocation = locationData.label || locationData.name || city;
      const finalLocation = locationData.type === 'location' ? city : displayLocation;
      setLocation(finalLocation);
      addToSearchHistory(city, finalLocation);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [addToSearchHistory]);

  useEffect(() => {
    fetchWeatherData(location);
  }, [location, fetchWeatherData]);

  const handleHistoryItemClick = (query: string) => {
    setLocation(query);
  };

  const handleLocationSearch = (city: string) => {
    setLocation(city);
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError('');
    
    console.log('Requesting geolocation...');
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        console.log('Got coordinates:', { latitude, longitude });
        
        try {
          // First get precise location name using reverse geocoding
          const locationData = await reverseGeocoding(latitude, longitude);
          console.log('Reverse geocoding result:', locationData);
          
          // Then get weather data using coordinates with location name
          const weatherData = await getWeatherDataByCoords(latitude, longitude, locationData.label);
          setWeatherData(weatherData);
          
          // Use the exact detected location name from reverse geocoding
          const exactLocation = locationData.label || locationData.name || 'Your Location';
          console.log('Setting location to:', exactLocation);
          setLocation(exactLocation);
          
          // Add to search history for consistency
          addToSearchHistory('Current Location', exactLocation);
        } catch (err) {
          console.error('Weather fetch error:', err);
          setError('Failed to fetch weather data for your location. Please try searching manually.');
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error('Geolocation error:', err);
        let errorMessage = 'Unable to retrieve your location.';
        
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permissions.';
            break;
          case err.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case err.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage = 'Unknown geolocation error occurred.';
            break;
        }
        
        setError(errorMessage);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-cyan-200">
              WeatherNow
            </h1>
          </div>
          <p className="text-blue-200/80 text-lg mb-8">Real-time weather for Indian cities</p>
          <LocationAutocomplete 
            onLocationSelect={handleLocationSearch}
          />
          
          {/* Geolocation Button */}
          <div className="flex justify-center mt-4">
            <button
              onClick={handleGeolocation}
              className="px-6 py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 backdrop-blur-md text-green-200 rounded-xl border border-green-400/30 hover:border-green-400/50 focus:outline-none focus:ring-2 focus:ring-green-400/50 transition-all text-sm font-medium flex items-center gap-2 transform hover:scale-105"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Use My Location
            </button>
          </div>
        </header>

        <main>
          {loading && (
            <div className="flex flex-col justify-center items-center h-64">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200/30 border-t-blue-400 rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-cyan-400 rounded-full animate-spin delay-150"></div>
              </div>
              <p className="mt-4 text-blue-200/80 text-lg font-medium">Fetching weather data...</p>
            </div>
          )}

          {error && (
            <div className="max-w-md mx-auto">
              <div className="bg-red-500/10 backdrop-blur-md border border-red-500/30 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-red-400 font-semibold mb-2">Weather Error</h3>
                <p className="text-red-200/80 text-sm">{error}</p>
                <button 
                  onClick={() => setError('')}
                  className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg border border-red-500/30 transition-all text-sm"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {weatherData && !loading && !error && (
            <>
              <WeatherDashboard data={weatherData} />
              <div className="mt-8">
                <HistoricalWeather 
                  lat={weatherData.location.lat} 
                  lon={weatherData.location.lon} 
                  locationName={weatherData.location.name}
                />
              </div>
            </>
          )}
          
          <SearchHistory 
            history={searchHistory} 
            onHistoryItemClick={handleHistoryItemClick}
          />
          
          <LocationSuggestions onCitySelect={handleLocationSearch} />
        </main>
      </div>
    </div>
  );
};

export default App;
