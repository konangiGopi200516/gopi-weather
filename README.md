# Weather Pro

A professional weather application built with React, TypeScript, and TailwindCSS with enterprise-grade geocoding capabilities.

## Features

- **Professional Geocoding**: Uses positionstack API for precise location services
- **Real-time weather data** with current conditions from OpenWeatherMap
- **8-hour hourly forecast** with detailed weather predictions
- **7-day weather forecast** with comprehensive outlook
- **Smart location search** with autocomplete and suggestions
- **Precise geolocation** with reverse geocoding for accurate location names
- **45+ Indian cities** with comprehensive coverage
- **Professional UI** with animations and glassmorphism effects
- **Responsive design** optimized for all devices

## Professional APIs Integration

### 1. OpenWeatherMap API
- **Purpose**: Real-time weather data and forecasts
- **Features**: Current weather, hourly forecast, daily forecast
- **Free Tier**: 1,000 calls/day, 60 calls/minute

### 2. Positionstack API
- **Purpose**: Professional geocoding and reverse geocoding
- **Features**: Forward geocoding, reverse geocoding, address validation
- **Free Tier**: 25,000 requests/month
- **Coverage**: Global with enhanced Indian city support

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Get API Keys:**

   **OpenWeatherMap API:**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key
   - Replace `YOUR_API_KEY_HERE` in `src/services/weatherService.ts`

   **Positionstack API (Optional but Recommended):**
   - Sign up at [Positionstack](https://positionstack.com/)
   - Get your free API key
   - Replace `YOUR_POSITIONSTACK_API_KEY` in `src/services/geocodingService.ts`

3. **Start the development server:**
   ```bash
   npm start
   ```

## Usage

### Search for a City
- Type a city name in the search bar and press Enter or click Search

### Use Current Location
- Click "Use my location" button to get weather for your current location
- Make sure to allow location access when prompted by your browser

### Weather Information
- **Current Weather**: Temperature, conditions, and key metrics
- **Hourly Forecast**: Next 8 hours of weather predictions
- **7-Day Forecast**: Week-long weather outlook
- **Weather Details**: Humidity, wind speed, pressure, visibility, UV index, sunrise/sunset

## API Integration

The app uses OpenWeatherMap API for real weather data:
- Current weather endpoint: `/weather`
- Forecast endpoint: `/forecast`
- Automatic fallback to mock data if API key is not configured

## Technologies Used

- React 18 with TypeScript
- TailwindCSS for styling
- OpenWeatherMap API
- Browser Geolocation API
- Custom SVG icons (no external icon dependencies)

## Development

The app is configured with:
- TypeScript with relaxed strict mode for easier development
- TailwindCSS for modern styling
- Glassmorphism effects and animations
- Responsive design patterns
