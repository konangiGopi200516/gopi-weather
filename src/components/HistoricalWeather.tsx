import React, { useState, useEffect, useCallback } from 'react';
import { getRecentHistoricalWeather, HistoricalWeatherData } from '../services/weatherService';

// Simple SVG icon components
const ClockIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TrendingUpIcon = ({ className }: { className?: string }) => (
  <svg className={`h-4 w-4 ${className || ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const TrendingDownIcon = ({ className }: { className?: string }) => (
  <svg className={`h-4 w-4 ${className || ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
  </svg>
);

interface HistoricalWeatherProps {
  lat: number;
  lon: number;
  locationName: string;
}

const HistoricalWeather: React.FC<HistoricalWeatherProps> = ({ lat, lon, locationName }) => {
  const [historicalData, setHistoricalData] = useState<HistoricalWeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const fetchHistoricalWeather = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getRecentHistoricalWeather(lat, lon);
      setHistoricalData(data);
    } catch (err) {
      setError('Failed to fetch historical weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [lat, lon]);

  useEffect(() => {
    if (lat && lon) {
      fetchHistoricalWeather();
    }
  }, [lat, lon, fetchHistoricalWeather]);

  const formatTime = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getTemperatureTrend = () => {
    if (!historicalData || historicalData.hourly.length < 2) return null;
    
    const temps = historicalData.hourly.map(h => h.temp);
    const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;
    const recent = temps.slice(-6); // Last 6 hours
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    
    if (recentAvg > avgTemp + 2) return 'up';
    if (recentAvg < avgTemp - 2) return 'down';
    return 'stable';
  };

  const getHighLow = () => {
    if (!historicalData) return { high: 0, low: 0 };
    
    const temps = historicalData.hourly.map(h => h.temp);
    return {
      high: Math.round(Math.max(...temps)),
      low: Math.round(Math.min(...temps))
    };
  };

  const trend = getTemperatureTrend();
  const { high, low } = getHighLow();

  if (loading) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 shadow-xl">
        <div className="flex items-center justify-center h-32">
          <div className="w-8 h-8 border-2 border-blue-200/30 border-t-blue-400 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 shadow-xl">
        <div className="text-center text-red-400">{error}</div>
      </div>
    );
  }

  if (!historicalData) {
    return null;
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-xl overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400/50"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ClockIcon />
            <div>
              <h3 className="text-xl font-semibold text-white">24-Hour History</h3>
              <p className="text-blue-200/70 text-sm">Last 24 hours weather for {locationName}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center gap-2 text-white">
                <span className="text-2xl font-bold">{Math.round(historicalData.current.temp)}°</span>
                {trend === 'up' && <TrendingUpIcon className="text-red-400" />}
                {trend === 'down' && <TrendingDownIcon className="text-blue-400" />}
              </div>
              <div className="text-blue-200/70 text-sm">
                H: {high}° L: {low}°
              </div>
            </div>
            <svg 
              className={`w-5 h-5 text-blue-200/70 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-white/20 p-6">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Hourly Breakdown</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-64 overflow-y-auto">
              {historicalData.hourly.slice().reverse().map((hour, index) => (
                <div
                  key={hour.dt}
                  className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="text-blue-200/70 text-xs mb-1">
                    {formatTime(hour.dt)}
                  </div>
                  <div className="text-white font-semibold text-lg">
                    {Math.round(hour.temp)}°
                  </div>
                  <div className="text-blue-200/70 text-xs">
                    {hour.weather[0].description}
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-blue-200/60 text-xs">
                    <span>Humidity: {hour.humidity}%</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-blue-200/70">Avg Humidity</div>
                  <div className="text-white font-semibold">
                    {Math.round(historicalData.hourly.reduce((sum, h) => sum + h.humidity, 0) / historicalData.hourly.length)}%
                  </div>
                </div>
                <div>
                  <div className="text-blue-200/70">Avg Wind</div>
                  <div className="text-white font-semibold">
                    {Math.round(historicalData.hourly.reduce((sum, h) => sum + h.wind_speed, 0) / historicalData.hourly.length)} km/h
                  </div>
                </div>
                <div>
                  <div className="text-blue-200/70">Pressure</div>
                  <div className="text-white font-semibold">
                    {Math.round(historicalData.current.pressure)} hPa
                  </div>
                </div>
                <div>
                  <div className="text-blue-200/70">Trend</div>
                  <div className="text-white font-semibold capitalize">
                    {trend || 'stable'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoricalWeather;
