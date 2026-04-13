// Positionstack API for professional geocoding
import { indianCitiesDataset, searchCitiesDataset, getCityById, getNearestCity } from '../data/indianCitiesDataset';
import { comprehensiveIndianLocations, searchGoogleMapsLocations, findNearestLocation } from './googleMapsService';

const POSITIONSTACK_API_KEY = 'YOUR_POSITIONSTACK_API_KEY';
const POSITIONSTACK_BASE_URL = 'http://api.positionstack.com/v1';

export interface GeocodingResult {
  latitude: number;
  longitude: number;
  label: string;
  name: string;
  type: string;
  number?: string;
  street?: string;
  postal_code?: string;
  confidence: number;
  region: string;
  region_code: string;
  country: string;
  country_code: string;
  map_url: string;
}

export interface GeocodingResponse {
  data: {
    results: GeocodingResult[];
  };
}

// Forward geocoding - convert address/place name to coordinates
export const forwardGeocoding = async (query: string): Promise<GeocodingResult> => {
  if (POSITIONSTACK_API_KEY === 'YOUR_POSITIONSTACK_API_KEY') {
    // Fallback to mock data for demo
    return getMockGeocodingResult(query);
  }

  try {
    const response = await fetch(
      `${POSITIONSTACK_BASE_URL}/forward?access_key=${POSITIONSTACK_API_KEY}&query=${encodeURIComponent(query)}&limit=1&country=IN`
    );

    if (!response.ok) {
      throw new Error('Geocoding request failed');
    }

    const data: GeocodingResponse = await response.json();
    
    if (!data.data.results || data.data.results.length === 0) {
      throw new Error('No results found');
    }

    return data.data.results[0];
  } catch (error) {
    console.error('Geocoding error:', error);
    // Fallback to mock data
    return getMockGeocodingResult(query);
  }
};

// Reverse geocoding - convert coordinates to address
export const reverseGeocoding = async (lat: number, lon: number): Promise<GeocodingResult> => {
  if (POSITIONSTACK_API_KEY === 'YOUR_POSITIONSTACK_API_KEY') {
    // Fallback to mock data for demo
    return getMockReverseGeocodingResult(lat, lon);
  }

  try {
    const response = await fetch(
      `${POSITIONSTACK_BASE_URL}/reverse?access_key=${POSITIONSTACK_API_KEY}&query=${lat},${lon}&limit=1`
    );

    if (!response.ok) {
      throw new Error('Reverse geocoding request failed');
    }

    const data: GeocodingResponse = await response.json();
    
    if (!data.data.results || data.data.results.length === 0) {
      console.log('No API results, falling back to mock data');
      return getMockReverseGeocodingResult(lat, lon);
    }

    const result = data.data.results[0];
    console.log('Positionstack reverse geocoding result:', result);
    return result;
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    // Fallback to mock data
    return getMockReverseGeocodingResult(lat, lon);
  }
};

// Mock data for demo purposes using comprehensive Indian cities dataset
const getMockGeocodingResult = (query: string): GeocodingResult => {
  console.log('Searching for city:', query);
  
  // First try exact match in comprehensive Indian cities dataset
  const datasetResults = searchCitiesDataset(query);
  console.log('Dataset search results:', datasetResults.length, 'cities found');
  
  // Check for exact match (case-insensitive)
  const exactMatch = datasetResults.find(city => 
    city.city.toLowerCase() === query.toLowerCase().trim()
  );
  
  if (exactMatch) {
    const label = `${exactMatch.city}, ${exactMatch.state}, India`;
    console.log('Exact match found:', exactMatch);
    console.log('Generated label:', label);
    
    return {
      latitude: exactMatch.latitude,
      longitude: exactMatch.longitude,
      label: label,
      name: exactMatch.city,
      type: exactMatch.type,
      confidence: 1,
      region: exactMatch.state,
      region_code: exactMatch.stateCode,
      country: 'India',
      country_code: 'IN',
      map_url: `http://map.positionstack.com/${exactMatch.latitude},${exactMatch.longitude}`
    };
  }
  
  // If no exact match, use the first result but show the original search query
  if (datasetResults.length > 0) {
    const firstResult = datasetResults[0];
    console.log('No exact match, using first result:', firstResult);
    
    return {
      latitude: firstResult.latitude,
      longitude: firstResult.longitude,
      label: `${query}, India`, // Show exactly what user searched
      name: query, // Use the search query as the name
      type: 'location',
      confidence: 0.8,
      region: firstResult.state,
      region_code: firstResult.stateCode,
      country: 'India',
      country_code: 'IN',
      map_url: `http://map.positionstack.com/${firstResult.latitude},${firstResult.longitude}`
    };
  }

  // Fallback to Google Maps locations
  const googleMapsResults = searchGoogleMapsLocations(query);
  if (googleMapsResults.length > 0) {
    const firstResult = googleMapsResults[0];
    return {
      latitude: firstResult.coordinates.lat,
      longitude: firstResult.coordinates.lng,
      label: firstResult.name,
      name: extractCityName(firstResult.name),
      type: firstResult.type,
      confidence: 0.9,
      region: extractStateName(firstResult.name),
      region_code: '',
      country: 'India',
      country_code: 'IN',
      map_url: `http://map.positionstack.com/${firstResult.coordinates.lat},${firstResult.coordinates.lng}`
    };
  }

  // Generate unique coordinates for different search queries within India boundaries
  const hashCode = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  };
  
  const seed = hashCode(query.toLowerCase());
  const lat = 8 + (seed % 30); // Within India bounds (8-37°N) - always positive
  const lon = 68 + (seed % 30); // Within India bounds (68-97°E) - always positive
  
  return {
    latitude: lat,
    longitude: lon,
    label: `${query}, India`,
    name: query,
    type: 'location',
    confidence: 0.5,
    region: 'Unknown',
    region_code: '',
    country: 'India',
    country_code: 'IN',
    map_url: `http://map.positionstack.com/${lat},${lon}`
  };
};

// Helper function to extract city name from full location string
const extractCityName = (fullLocation: string): string => {
  const parts = fullLocation.split(',');
  return parts[0].trim();
};

// Helper function to extract state name from full location string
const extractStateName = (fullLocation: string): string => {
  const parts = fullLocation.split(',');
  return parts.length > 1 ? parts[1].trim() : '';
};

const getMockReverseGeocodingResult = (lat: number, lon: number): GeocodingResult => {
  // Check if location is in India (rough boundaries)
  const isInIndia = lat >= 8 && lat <= 37 && lon >= 68 && lon <= 97;
  
  if (isInIndia) {
    // First try to find nearest location from comprehensive Google Maps locations
    const nearestLocation = findNearestLocation(lat, lon);
    
    // Calculate distance in km
    const distance = Math.sqrt(
      Math.pow(lat - nearestLocation.coordinates.lat, 2) + 
      Math.pow(lon - nearestLocation.coordinates.lng, 2)
    ) * 111; // Rough conversion to km
    
    if (distance < 50) { // Within 50km
      return {
        latitude: lat,
        longitude: lon,
        label: nearestLocation.address || nearestLocation.name,
        name: nearestLocation.name,
        type: nearestLocation.type,
        confidence: 0.95,
        region: extractStateName(nearestLocation.address || nearestLocation.name),
        region_code: '',
        country: 'India',
        country_code: 'IN',
        map_url: `http://map.positionstack.com/${lat},${lon}`
      };
    }
    
    // Fallback to cities dataset if no nearby location found
    const nearestCity = getNearestCity(lat, lon);
    
    return {
      latitude: lat,
      longitude: lon,
      label: `${nearestCity.city}, ${nearestCity.state}, India`,
      name: nearestCity.city,
      type: nearestCity.type,
      confidence: 0.9,
      region: nearestCity.state,
      region_code: nearestCity.stateCode,
      country: 'India',
      country_code: 'IN',
      map_url: `http://map.positionstack.com/${lat},${lon}`
    };
  } else {
    // For international locations, provide generic location info
    const region = getGenericRegion(lat, lon);
    
    return {
      latitude: lat,
      longitude: lon,
      label: `Your Location (${region})`,
      name: 'Your Location',
      type: 'location',
      confidence: 0.8,
      region: region,
      region_code: '',
      country: 'Unknown',
      country_code: '',
      map_url: `http://map.positionstack.com/${lat},${lon}`
    };
  }
};

// Helper function to get generic region based on coordinates
const getGenericRegion = (lat: number, lon: number): string => {
  // Rough continental/region identification
  if (lat >= 10 && lat <= 85 && lon >= -170 && lon <= -50) return 'North America';
  if (lat >= -60 && lat <= 15 && lon >= -85 && lon <= -35) return 'South America';
  if (lat >= 35 && lat <= 70 && lon >= -10 && lon <= 40) return 'Europe';
  if (lat >= -35 && lat <= 40 && lon >= -20 && lon <= 55) return 'Africa';
  if (lat >= -10 && lat <= 80 && lon >= 60 && lon <= 180) return 'Asia';
  if (lat >= -50 && lat <= -10 && lon >= 110 && lon <= 180) return 'Oceania';
  
  return 'International';
};
