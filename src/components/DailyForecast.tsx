import React from 'react';
import { DailyForecast as DailyForecastType } from '../types/weather';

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

const DropletsIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
  </svg>
);

const WindIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

interface DailyForecastProps {
  daily: DailyForecastType[];
}

const getWeatherIcon = (condition: string) => {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes('rain')) return <CloudRainIcon className="h-8 w-8" />;
  if (lowerCondition.includes('snow')) return <CloudSnowIcon className="h-8 w-8" />;
  if (lowerCondition.includes('cloud')) return <CloudIcon className="h-8 w-8" />;
  return <SunIcon className="h-8 w-8" />;
};

const DailyForecast: React.FC<DailyForecastProps> = ({ daily }) => {
  return (
    <div className="weather-card rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">7-Day Forecast</h3>
      <div className="space-y-3">
        {daily.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between text-white p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-[200px]">
              <div className="text-white/80">
                {getWeatherIcon(day.condition)}
              </div>
              <div>
                <div className="font-medium">{day.date}</div>
                <div className="text-sm text-white/70">{day.condition}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-white/70">
                <DropletsIcon className="h-4 w-4" />
                <span>{day.precipitation}%</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <WindIcon className="h-4 w-4" />
                <span>{day.windSpeed} km/h</span>
              </div>
              <div className="flex items-center gap-4 font-medium">
                <span className="text-white/70">{day.low}°</span>
                <span>{day.high}°</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;
