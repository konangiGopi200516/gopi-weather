import React from 'react';
import { HourlyForecast as HourlyForecastType } from '../types/weather';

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

interface HourlyForecastProps {
  hourly: HourlyForecastType[];
}

const getWeatherIcon = (condition: string) => {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes('rain')) return <CloudRainIcon className="h-6 w-6" />;
  if (lowerCondition.includes('snow')) return <CloudSnowIcon className="h-6 w-6" />;
  if (lowerCondition.includes('cloud')) return <CloudIcon className="h-6 w-6" />;
  return <SunIcon className="h-6 w-6" />;
};

const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly }) => {
  return (
    <div className="weather-card rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Hourly Forecast</h3>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {hourly.map((hour, index) => (
          <div
            key={index}
            className="flex-shrink-0 text-center text-white min-w-[80px]"
          >
            <div className="text-sm text-white/70 mb-2">{hour.time}</div>
            <div className="flex justify-center mb-2 text-white/80">
              {getWeatherIcon(hour.condition)}
            </div>
            <div className="font-semibold">{hour.temperature}°</div>
            {hour.precipitation > 0 && (
              <div className="text-xs text-blue-300 mt-1">
                {hour.precipitation}%
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
