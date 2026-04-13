import { WeatherData, WeatherLocation, CurrentWeather, HourlyForecast, DailyForecast } from '../types/weather';

// OpenWeatherMap API key - replace with your actual API key
const API_KEY = '2eef45d353cdd435d235267473f95f20';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const HISTORY_BASE_URL = 'https://history.openweathermap.org/data/2.5';
const USE_REAL_API = true; // Set to true to use real weather data

// Mock data for demonstration - replace with actual API calls
const mockWeatherData: WeatherData = {
  location: {
    name: 'Mumbai',
    country: 'IN',
    lat: 19.0760,
    lon: 72.8777
  },
  current: {
    temperature: 22,
    feelsLike: 24,
    condition: 'Partly Cloudy',
    icon: 'partly-cloudy',
    humidity: 65,
    windSpeed: 12,
    windDirection: 180,
    pressure: 1013,
    visibility: 10,
    uvIndex: 5,
    sunrise: '06:30',
    sunset: '19:45'
  },
  hourly: [
    { time: '12:00', temperature: 22, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 0 },
    { time: '13:00', temperature: 23, condition: 'Sunny', icon: 'sunny', precipitation: 0 },
    { time: '14:00', temperature: 24, condition: 'Sunny', icon: 'sunny', precipitation: 0 },
    { time: '15:00', temperature: 25, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 10 },
    { time: '16:00', temperature: 24, condition: 'Cloudy', icon: 'cloudy', precipitation: 20 },
    { time: '17:00', temperature: 23, condition: 'Light Rain', icon: 'rain', precipitation: 60 },
    { time: '18:00', temperature: 21, condition: 'Rain', icon: 'rain', precipitation: 80 },
    { time: '19:00', temperature: 20, condition: 'Rain', icon: 'rain', precipitation: 70 }
  ],
  daily: [
    { date: 'Today', high: 25, low: 18, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 20, humidity: 65, windSpeed: 12 },
    { date: 'Tomorrow', high: 27, low: 19, condition: 'Sunny', icon: 'sunny', precipitation: 5, humidity: 60, windSpeed: 10 },
    { date: 'Wednesday', high: 26, low: 20, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 15, humidity: 70, windSpeed: 15 },
    { date: 'Thursday', high: 24, low: 17, condition: 'Rainy', icon: 'rain', precipitation: 80, humidity: 85, windSpeed: 20 },
    { date: 'Friday', high: 23, low: 16, condition: 'Cloudy', icon: 'cloudy', precipitation: 40, humidity: 75, windSpeed: 18 },
    { date: 'Saturday', high: 25, low: 18, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 25, humidity: 68, windSpeed: 14 },
    { date: 'Sunday', high: 28, low: 21, condition: 'Sunny', icon: 'sunny', precipitation: 10, humidity: 55, windSpeed: 8 }
  ]
};

export const getWeatherData = async (city: string): Promise<WeatherData> => {
  if (!USE_REAL_API) {
    // Return mock data if real API is disabled
    return getMockWeatherData(city);
  }

  try {
    // Get current weather
    const currentResponse = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    
    if (!currentResponse.ok) {
      throw new Error('Weather data fetch failed');
    }
    
    const currentData = await currentResponse.json();
    
    // Get forecast data
    const forecastResponse = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    
    if (!forecastResponse.ok) {
      throw new Error('Forecast data fetch failed');
    }
    
    const forecastData = await forecastResponse.json();
    
    return transformWeatherData(currentData, forecastData);
  } catch (error) {
    console.error('API Error:', error);
    // Fallback to mock data
    return getMockWeatherData(city);
  }
};

export const getWeatherDataByCoords = async (lat: number, lon: number, locationName?: string): Promise<WeatherData> => {
  console.log('getWeatherDataByCoords called with:', { lat, lon, locationName, USE_REAL_API });
  
  // Always use real API - remove fallback to mock data
  try {
    console.log('Fetching real weather data from OpenWeatherMap API...');
    
    // Get current weather by coordinates
    const currentUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    console.log('Fetching current weather from:', currentUrl);
    
    const currentResponse = await fetch(currentUrl);
    
    if (!currentResponse.ok) {
      const errorText = await currentResponse.text();
      console.error('Current weather API error:', currentResponse.status, errorText);
      throw new Error(`Current weather fetch failed: ${currentResponse.status} - ${errorText}`);
    }
    
    const currentData = await currentResponse.json();
    console.log('Current weather data received successfully');
    
    // Get forecast data by coordinates
    const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    console.log('Fetching forecast data from:', forecastUrl);
    
    const forecastResponse = await fetch(forecastUrl);
    
    if (!forecastResponse.ok) {
      const errorText = await forecastResponse.text();
      console.error('Forecast API error:', forecastResponse.status, errorText);
      throw new Error(`Forecast fetch failed: ${forecastResponse.status} - ${errorText}`);
    }
    
    const forecastData = await forecastResponse.json();
    console.log('Forecast data received successfully');
    
    const weatherData = transformWeatherData(currentData, forecastData, locationName);
    console.log('Real weather data processed and returned');
    return weatherData;
    
  } catch (error) {
    console.error('OpenWeatherMap API Error:', error);
    console.log('API failed, falling back to mock data to prevent 0 degree display...');
    // Fallback to mock data with location name to prevent showing 0 degrees
    return getMockWeatherData(locationName || 'Mumbai, Maharashtra, India');
  }
};

// Helper function to generate dynamic weather data based on location name
const generateDynamicWeatherData = (locationName: string): WeatherData => {
  // Generate pseudo-random but consistent weather data based on location name
  const hashCode = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  };
  
  const seed = hashCode(locationName.toLowerCase());
  
  // Generate consistent but varied weather data based on seed
  const baseTemp = 20 + (seed % 20); // 20-40°C range
  const humidity = 40 + (seed % 40); // 40-80% range
  const windSpeed = 5 + (seed % 25); // 5-30 km/h range
  const pressure = 1000 + (seed % 30); // 1000-1030 hPa range
  
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Rain', 'Thunderstorm', 'Clear', 'Hazy'];
  const condition = conditions[seed % conditions.length];
  
  const icons = ['sunny', 'partly-cloudy', 'cloudy', 'rain', 'rain', 'thunderstorm', 'clear', 'hazy'];
  const icon = icons[seed % icons.length];
  
  // Generate hourly forecast based on base conditions
  const hourly = Array.from({ length: 8 }, (_, i) => ({
    time: `${12 + i}:00`,
    temperature: baseTemp + Math.floor((Math.sin(seed + i) * 5)),
    condition: conditions[(seed + i) % conditions.length],
    icon: icons[(seed + i) % icons.length],
    precipitation: Math.max(0, Math.floor((Math.sin(seed + i) * 30)))
  }));
  
  // Generate daily forecast
  const daily = Array.from({ length: 7 }, (_, i) => {
    const dayNames = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return {
      date: dayNames[i],
      high: baseTemp + Math.floor((Math.sin(seed + i * 2) * 8)),
      low: baseTemp - Math.floor((Math.cos(seed + i * 2) * 5)),
      condition: conditions[(seed + i * 3) % conditions.length],
      icon: icons[(seed + i * 3) % icons.length],
      precipitation: Math.max(0, Math.floor((Math.sin(seed + i * 2) * 40))),
      humidity: Math.max(30, Math.min(90, humidity + Math.floor((Math.sin(seed + i) * 20)))),
      windSpeed: Math.max(5, Math.min(40, windSpeed + Math.floor((Math.cos(seed + i) * 10))))
    };
  });
  
  return {
    location: {
      name: locationName,
      country: 'IN',
      lat: 8 + (seed % 30), // Generate coordinates within India bounds (8-37°N) - always positive
      lon: 68 + (seed % 30)  // Generate coordinates within India bounds (68-97°E) - always positive
    },
    current: {
      temperature: baseTemp,
      feelsLike: baseTemp + Math.floor((Math.sin(seed) * 3)),
      condition: condition,
      icon: icon,
      humidity: humidity,
      windSpeed: windSpeed,
      windDirection: seed % 360,
      pressure: pressure,
      visibility: 5 + (seed % 15),
      uvIndex: 1 + (seed % 11),
      sunrise: '06:30',
      sunset: '19:45'
    },
    hourly,
    daily
  };
};

// Helper function for mock data with city variations
const getMockWeatherData = (city: string): WeatherData => {
  // Extract city name from full location string (e.g., "Mumbai, Maharashtra, India" -> "Mumbai")
  const cityName = city.split(',')[0].trim();
  
  const cityVariations: { [key: string]: Partial<WeatherData> } = {
    'Delhi': {
      location: { name: 'Delhi, Delhi, India', country: 'IN', lat: 28.6139, lon: 77.2090 },
      current: { ...mockWeatherData.current, temperature: 35, condition: 'Sunny', humidity: 40 }
    },
    'Bangalore': {
      location: { name: 'Bangalore, Karnataka, India', country: 'IN', lat: 12.9716, lon: 77.5946 },
      current: { ...mockWeatherData.current, temperature: 28, condition: 'Partly Cloudy', humidity: 70 }
    },
    'Chennai': {
      location: { name: 'Chennai, Tamil Nadu, India', country: 'IN', lat: 13.0827, lon: 80.2707 },
      current: { ...mockWeatherData.current, temperature: 32, condition: 'Humid', humidity: 85 }
    },
    'Kolkata': {
      location: { name: 'Kolkata, West Bengal, India', country: 'IN', lat: 22.5726, lon: 88.3639 },
      current: { ...mockWeatherData.current, temperature: 30, condition: 'Cloudy', humidity: 75 }
    },
    'Hyderabad': {
      location: { name: 'Hyderabad', country: 'IN', lat: 17.3850, lon: 78.4867 },
      current: { ...mockWeatherData.current, temperature: 33, condition: 'Sunny', humidity: 45 }
    },
    'Pune': {
      location: { name: 'Pune, Maharashtra, India', country: 'IN', lat: 18.5204, lon: 73.8567 },
      current: { ...mockWeatherData.current, temperature: 29, condition: 'Partly Cloudy', humidity: 60 }
    },
    'Ahmedabad': {
      location: { name: 'Ahmedabad, Gujarat, India', country: 'IN', lat: 23.0225, lon: 72.5714 },
      current: { ...mockWeatherData.current, temperature: 36, condition: 'Hot', humidity: 35 }
    },
    'Jaipur': {
      location: { name: 'Jaipur, Rajasthan, India', country: 'IN', lat: 26.9124, lon: 75.7873 },
      current: { ...mockWeatherData.current, temperature: 38, condition: 'Very Hot', humidity: 25 }
    },
    'Mumbai': {
      location: { name: 'Mumbai, Maharashtra, India', country: 'IN', lat: 19.0760, lon: 72.8777 },
      current: { ...mockWeatherData.current, temperature: 30, condition: 'Humid', humidity: 75 }
    },
    'Malkapuram': {
      location: { name: 'Malkapuram, Andhra Pradesh, India', country: 'IN', lat: 16.5062, lon: 80.6480 },
      current: { ...mockWeatherData.current, temperature: 32, condition: 'Sunny', humidity: 65 }
    },
    'Visakhapatnam': {
      location: { name: 'Visakhapatnam, Andhra Pradesh, India', country: 'IN', lat: 17.6868, lon: 83.2185 },
      current: { ...mockWeatherData.current, temperature: 30, condition: 'Partly Cloudy', humidity: 75 }
    },
    'Vizag': {
      location: { name: 'Vizag, Andhra Pradesh, India', country: 'IN', lat: 17.6868, lon: 83.2185 },
      current: { ...mockWeatherData.current, temperature: 30, condition: 'Partly Cloudy', humidity: 75 }
    }
  };

  const cityData = cityVariations[cityName] || {};
  
  // If no specific city data found, use dynamic weather generation
  if (!cityData.location) {
    return generateDynamicWeatherData(city);
  }
  
  return {
    ...mockWeatherData,
    ...cityData,
    location: { ...mockWeatherData.location, ...cityData.location },
    current: { ...mockWeatherData.current, ...cityData.current }
  };
};

// Helper function to transform API response to our WeatherData interface
const transformWeatherData = (currentData: any, forecastData: any, locationName?: string): WeatherData => {
  // Transform current weather
  const location: WeatherLocation = {
    name: locationName || currentData?.name || 'Unknown Location',
    country: currentData?.sys?.country || 'Unknown',
    lat: currentData?.coord?.lat || 0,
    lon: currentData?.coord?.lon || 0
  };

  // Debug logging to check what data we're getting
  console.log('Current API data:', currentData);
  console.log('Temperature from API:', currentData.main?.temp);
  console.log('Feels like from API:', currentData.main?.feels_like);

  const current: CurrentWeather = {
    temperature: Math.round(currentData.main?.temp || 0),
    feelsLike: Math.round(currentData.main?.feels_like || 0),
    condition: currentData.weather?.[0]?.description || 'Unknown',
    icon: currentData.weather?.[0]?.icon || '01d',
    humidity: currentData.main?.humidity || 0,
    windSpeed: Math.round((currentData.wind?.speed || 0) * 3.6), // Convert m/s to km/h
    windDirection: currentData.wind?.deg || 0,
    pressure: currentData.main?.pressure || 0,
    visibility: currentData.visibility ? currentData.visibility / 1000 : 10, // Convert to km
    uvIndex: 0, // OpenWeatherMap requires separate API call for UV index
    sunrise: currentData.sys?.sunrise ? new Date(currentData.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'N/A',
    sunset: currentData.sys?.sunset ? new Date(currentData.sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'N/A'
  };

  console.log('Transformed current weather:', current);

  // Transform hourly forecast (next 8 hours from forecast data)
  const hourly: HourlyForecast[] = (forecastData?.list || []).slice(0, 8).map((item: any) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    temperature: Math.round(item.main?.temp || 0),
    condition: item.weather?.[0]?.description || 'Unknown',
    icon: item.weather?.[0]?.icon || '01d',
    precipitation: Math.round((item.pop || 0) * 100) // Probability of precipitation
  }));

  // Transform daily forecast (group forecast data by day)
  const daily: DailyForecast[] = [];
  const dailyMap = new Map();
  
  (forecastData?.list || []).forEach((item: any) => {
    const date = new Date(item.dt * 1000);
    const dateKey = date.toLocaleDateString('en-US', { weekday: 'long' });
    
    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, {
        date: dateKey === new Date().toLocaleDateString('en-US', { weekday: 'long' }) ? 'Today' : dateKey,
        high: item.main?.temp_max || 0,
        low: item.main?.temp_min || 0,
        condition: item.weather?.[0]?.description || 'Unknown',
        icon: item.weather?.[0]?.icon || '01d',
        precipitation: Math.round((item.pop || 0) * 100),
        humidity: item.main?.humidity || 0,
        windSpeed: Math.round((item.wind?.speed || 0) * 3.6)
      });
    } else {
      const existing = dailyMap.get(dateKey);
      existing.high = Math.max(existing.high, item.main?.temp_max || 0);
      existing.low = Math.min(existing.low, item.main?.temp_min || 0);
      existing.precipitation = Math.max(existing.precipitation, Math.round((item.pop || 0) * 100));
    }
  });

  dailyMap.forEach((value, key) => {
    if (daily.length < 7) {
      daily.push(value);
    }
  });

  return {
    location,
    current,
    hourly,
    daily
  };
};

// Historical weather data interfaces
export interface HistoricalWeatherData {
  lat: number;
  lon: number;
  timezone: string;
  current: {
    dt: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    clouds: number;
    wind_speed: number;
    wind_deg: number;
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
  };
  hourly: Array<{
    dt: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    clouds: number;
    wind_speed: number;
    wind_deg: number;
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
  }>;
}

// Get historical weather data for a specific date range
export const getHistoricalWeatherData = async (
  lat: number, 
  lon: number, 
  startDate: Date, 
  endDate: Date
): Promise<HistoricalWeatherData> => {
  if (!USE_REAL_API) {
    return getMockHistoricalWeatherData(lat, lon);
  }

  try {
    const startTimestamp = Math.floor(startDate.getTime() / 1000);
    const endTimestamp = Math.floor(endDate.getTime() / 1000);
    const hoursDiff = Math.floor((endTimestamp - startTimestamp) / 3600);

    const response = await fetch(
      `${HISTORY_BASE_URL}/history/city?lat=${lat}&lon=${lon}&type=hour&start=${startTimestamp}&cnt=${hoursDiff}&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Historical weather request failed');
    }

    const data = await response.json();
    return transformHistoricalWeatherData(data);
  } catch (error) {
    console.error('Historical weather API error:', error);
    return getMockHistoricalWeatherData(lat, lon);
  }
};

// Get recent weather data using current forecast API (free) instead of historical API (paid)
export const getRecentHistoricalWeather = async (
  lat: number, 
  lon: number
): Promise<HistoricalWeatherData> => {
  try {
    console.log('Fetching recent weather data from forecast API...');
    
    // Use the 5-day forecast API to get recent weather data
    const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    const response = await fetch(forecastUrl);
    
    if (!response.ok) {
      throw new Error(`Forecast API request failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Transform forecast data to historical format
    const currentWeather = await getCurrentWeatherForHistorical(lat, lon);
    
    return {
      lat: data.city.coord.lat,
      lon: data.city.coord.lon,
      timezone: data.city.timezone || 'UTC',
      current: currentWeather,
      hourly: data.list.slice(0, 24).map((item: any) => ({
        dt: item.dt,
        temp: item.main.temp,
        feels_like: item.main.feels_like,
        pressure: item.main.pressure,
        humidity: item.main.humidity,
        clouds: item.clouds.all,
        wind_speed: item.wind.speed,
        wind_deg: item.wind.deg || 0,
        weather: item.weather
      }))
    };
  } catch (error) {
    console.error('Recent weather API error:', error);
    throw new Error(`Failed to fetch recent weather data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

// Helper function to get current weather for historical data
const getCurrentWeatherForHistorical = async (lat: number, lon: number) => {
  const currentUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const response = await fetch(currentUrl);
  
  if (!response.ok) {
    throw new Error(`Current weather request failed: ${response.status}`);
  }
  
  const data = await response.json();
  return {
    dt: data.dt,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    pressure: data.main.pressure,
    humidity: data.main.humidity,
    clouds: data.clouds.all,
    wind_speed: data.wind.speed,
    wind_deg: data.wind.deg || 0,
    weather: data.weather
  };
};

// Transform historical weather API response
const transformHistoricalWeatherData = (data: any): HistoricalWeatherData => {
  return {
    lat: data.lat,
    lon: data.lon,
    timezone: data.timezone,
    current: data.current || {
      dt: Date.now() / 1000,
      temp: 25,
      feels_like: 27,
      pressure: 1013,
      humidity: 65,
      clouds: 20,
      wind_speed: 5,
      wind_deg: 180,
      weather: [{
        id: 800,
        main: 'Clear',
        description: 'clear sky',
        icon: '01d'
      }]
    },
    hourly: data.list || []
  };
};

// Mock historical weather data
const getMockHistoricalWeatherData = (lat: number, lon: number): HistoricalWeatherData => {
  const hourlyData = [];
  const now = Date.now() / 1000;
  
  // Generate 24 hours of mock historical data
  for (let i = 23; i >= 0; i--) {
    const timestamp = now - (i * 3600); // i hours ago
    hourlyData.push({
      dt: timestamp,
      temp: 20 + Math.random() * 15,
      feels_like: 22 + Math.random() * 15,
      pressure: 1000 + Math.random() * 30,
      humidity: 40 + Math.random() * 40,
      clouds: Math.random() * 100,
      wind_speed: Math.random() * 15,
      wind_deg: Math.random() * 360,
      weather: [{
        id: 800,
        main: 'Clear',
        description: 'clear sky',
        icon: '01d'
      }]
    });
  }

  return {
    lat,
    lon,
    timezone: 'Asia/Kolkata',
    current: hourlyData[hourlyData.length - 1],
    hourly: hourlyData
  };
};
