import React from 'react';
import { WeatherData } from '../types/weather';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';
import DailyForecast from './DailyForecast';
import WeatherDetails from './WeatherDetails';

interface WeatherDashboardProps {
  data: WeatherData;
}

const WeatherDashboard: React.FC<WeatherDashboardProps> = ({ data }) => {
  return (
    <div className="space-y-6 animate-slide-up">
      {/* Location Header */}
      <div className="text-center text-white">
        <h2 className="text-3xl font-bold mb-2">
          {data.location.name}
        </h2>
        <p className="text-white/80">
          {data.location.lat.toFixed(2)}, {data.location.lon.toFixed(2)}
        </p>
      </div>

      {/* Current Weather */}
      <CurrentWeather current={data.current} />

      {/* Weather Details Grid */}
      <WeatherDetails current={data.current} />

      {/* Hourly Forecast */}
      <HourlyForecast hourly={data.hourly} />

      {/* 7-Day Forecast */}
      <DailyForecast daily={data.daily} />
    </div>
  );
};

export default WeatherDashboard;
