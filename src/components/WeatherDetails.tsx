import React from 'react';
import { CurrentWeather as CurrentWeatherType } from '../types/weather';

// Simple SVG icon components
const SunriseIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18m-9-9v18" />
  </svg>
);

const SunsetIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18m-9-9v18" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const EyeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const GaugeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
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

const ThermometerSunIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

interface WeatherDetailsProps {
  current: CurrentWeatherType;
}

const WeatherDetails: React.FC<WeatherDetailsProps> = ({ current }) => {
  const details = [
    {
      icon: <SunriseIcon className="h-5 w-5" />,
      label: 'Sunrise',
      value: current.sunrise,
    },
    {
      icon: <SunsetIcon className="h-5 w-5" />,
      label: 'Sunset',
      value: current.sunset,
    },
    {
      icon: <EyeIcon className="h-5 w-5" />,
      label: 'Visibility',
      value: `${current.visibility} km`,
    },
    {
      icon: <GaugeIcon className="h-5 w-5" />,
      label: 'Pressure',
      value: `${current.pressure} hPa`,
    },
    {
      icon: <WindIcon className="h-5 w-5" />,
      label: 'Wind Speed',
      value: `${current.windSpeed} km/h`,
    },
    {
      icon: <DropletsIcon className="h-5 w-5" />,
      label: 'Humidity',
      value: `${current.humidity}%`,
    },
    {
      icon: <ThermometerSunIcon className="h-5 w-5" />,
      label: 'UV Index',
      value: current.uvIndex.toString(),
    },
  ];

  return (
    <div className="weather-card rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Weather Details</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {details.map((detail, index) => (
          <div
            key={index}
            className="text-center text-white p-4 rounded-lg bg-white/5"
          >
            <div className="flex justify-center mb-2 text-white/80">
              {detail.icon}
            </div>
            <div className="text-sm text-white/60 mb-1">{detail.label}</div>
            <div className="font-semibold">{detail.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;
