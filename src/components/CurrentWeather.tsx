import React from 'react';
import { CurrentWeather as CurrentWeatherType } from '../types/weather';

// Simple SVG icon components
const CloudIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
  </svg>
);

const SunIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const CloudRainIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l0 2M12 20l0 2M17 20l0 2" />
  </svg>
);

const CloudSnowIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 19v2m0-4v2m0-4v2m10 0v2m0-4v2m0-4v2" />
  </svg>
);

const WindIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const DropletsIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
  </svg>
);

const EyeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const ThermometerIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

interface CurrentWeatherProps {
  current: CurrentWeatherType;
}

const getWeatherIcon = (condition: string) => {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes('rain')) return <CloudRainIcon className="h-16 w-16" />;
  if (lowerCondition.includes('snow')) return <CloudSnowIcon className="h-16 w-16" />;
  if (lowerCondition.includes('cloud')) return <CloudIcon className="h-16 w-16" />;
  return <SunIcon className="h-16 w-16" />;
};

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ current }) => {
  return (
    <div className="weather-card rounded-2xl p-8 text-white text-center">
      <div className="flex justify-center mb-4">
        {getWeatherIcon(current.condition)}
      </div>
      
      <div className="text-6xl font-bold mb-2">
        {current.temperature}°C
      </div>
      
      <div className="text-xl mb-6 text-white/80">
        {current.condition}
      </div>
      
      <div className="text-sm text-white/60 mb-4">
        Feels like {current.feelsLike}°C
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div className="flex items-center justify-center gap-2">
          <WindIcon className="h-4 w-4 text-white/60" />
          <span>{current.windSpeed} km/h</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <DropletsIcon className="h-4 w-4 text-white/60" />
          <span>{current.humidity}%</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <EyeIcon className="h-4 w-4 text-white/60" />
          <span>{current.visibility} km</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <ThermometerIcon className="h-4 w-4 text-white/60" />
          <span>{current.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
