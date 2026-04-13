// Google Maps URL parser and location extractor
export interface GoogleMapsLocation {
  name: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  placeId?: string;
  address?: string;
  type: 'country' | 'state' | 'city' | 'locality';
}

export interface ParsedGoogleMapsURL {
  location: GoogleMapsLocation;
  zoom: number;
  mapData: string;
}

// Parse Google Maps URL to extract location information
export const parseGoogleMapsURL = (url: string): ParsedGoogleMapsURL | null => {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    const searchParams = urlObj.searchParams;

    // Extract location from pathname
    const pathMatch = pathname.match(/\/place\/([^\/]+)/);
    if (!pathMatch) return null;

    const locationName = decodeURIComponent(pathMatch[1]);
    
    // Extract coordinates from @lat,lng,zoom format
    const coordMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+),(\d+)m/);
    if (!coordMatch) return null;

    const lat = parseFloat(coordMatch[1]);
    const lng = parseFloat(coordMatch[2]);
    const zoom = parseInt(coordMatch[3]);

    // Extract map data
    const dataMatch = url.match(/data=([^&]+)/);
    const mapData = dataMatch ? decodeURIComponent(dataMatch[1]) : '';

    // Extract place ID from URL parameters
    const placeMatch = url.match(/1s([^!]+)/);
    const placeId = placeMatch ? placeMatch[1] : undefined;

    return {
      location: {
        name: locationName,
        coordinates: { lat, lng },
        placeId,
        type: determineLocationType(locationName, zoom)
      },
      zoom,
      mapData
    };
  } catch (error) {
    console.error('Error parsing Google Maps URL:', error);
    return null;
  }
};

// Determine location type based on name and zoom level
const determineLocationType = (name: string, zoom: number): 'country' | 'state' | 'city' | 'locality' => {
  if (name.toLowerCase().includes('india')) return 'country';
  if (zoom <= 6) return 'country';
  if (zoom <= 10) return 'state';
  if (zoom <= 14) return 'city';
  return 'locality';
};

// Extract coordinates from Google Maps URL
export const extractCoordinatesFromURL = (url: string): { lat: number; lng: number } | null => {
  const coordMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+),/);
  if (!coordMatch) return null;

  return {
    lat: parseFloat(coordMatch[1]),
    lng: parseFloat(coordMatch[2])
  };
};

// Enhanced Indian locations database based on Google Maps data
export const comprehensiveIndianLocations: GoogleMapsLocation[] = [
  // Major metropolitan areas
  { name: 'Mumbai, Maharashtra, India', coordinates: { lat: 19.0760, lng: 72.8777 }, type: 'city' },
  { name: 'Delhi, Delhi, India', coordinates: { lat: 28.6139, lng: 77.2090 }, type: 'city' },
  { name: 'Bangalore, Karnataka, India', coordinates: { lat: 12.9716, lng: 77.5946 }, type: 'city' },
  { name: 'Chennai, Tamil Nadu, India', coordinates: { lat: 13.0827, lng: 80.2707 }, type: 'city' },
  { name: 'Kolkata, West Bengal, India', coordinates: { lat: 22.5726, lng: 88.3639 }, type: 'city' },
  { name: 'Hyderabad, Telangana, India', coordinates: { lat: 17.3850, lng: 78.4867 }, type: 'city' },
  { name: 'Pune, Maharashtra, India', coordinates: { lat: 18.5204, lng: 73.8567 }, type: 'city' },
  { name: 'Ahmedabad, Gujarat, India', coordinates: { lat: 23.0225, lng: 72.5714 }, type: 'city' },
  { name: 'Jaipur, Rajasthan, India', coordinates: { lat: 26.9124, lng: 75.7873 }, type: 'city' },
  { name: 'Lucknow, Uttar Pradesh, India', coordinates: { lat: 26.8467, lng: 80.9462 }, type: 'city' },
  
  // State capitals and major cities
  { name: 'Bhopal, Madhya Pradesh, India', coordinates: { lat: 23.2599, lng: 77.4126 }, type: 'city' },
  { name: 'Chandigarh, Chandigarh, India', coordinates: { lat: 30.7333, lng: 76.7794 }, type: 'city' },
  { name: 'Dehradun, Uttarakhand, India', coordinates: { lat: 30.3165, lng: 78.0322 }, type: 'city' },
  { name: 'Gandhinagar, Gujarat, India', coordinates: { lat: 23.2156, lng: 76.6369 }, type: 'city' },
  { name: 'Gangtok, Sikkim, India', coordinates: { lat: 27.3368, lng: 88.6065 }, type: 'city' },
  { name: 'Imphal, Manipur, India', coordinates: { lat: 24.8170, lng: 93.9368 }, type: 'city' },
  { name: 'Itanagar, Arunachal Pradesh, India', coordinates: { lat: 27.0844, lng: 93.6053 }, type: 'city' },
  { name: 'Kohima, Nagaland, India', coordinates: { lat: 25.6701, lng: 94.1078 }, type: 'city' },
  { name: 'Shimla, Himachal Pradesh, India', coordinates: { lat: 31.1048, lng: 77.1734 }, type: 'city' },
  { name: 'Srinagar, Jammu & Kashmir, India', coordinates: { lat: 34.0837, lng: 74.7973 }, type: 'city' },
  { name: 'Trivandrum, Kerala, India', coordinates: { lat: 8.5241, lng: 76.9366 }, type: 'city' },
  
  // Major tier 2 cities
  { name: 'Nagpur, Maharashtra, India', coordinates: { lat: 21.1458, lng: 79.0882 }, type: 'city' },
  { name: 'Indore, Madhya Pradesh, India', coordinates: { lat: 22.7196, lng: 75.8577 }, type: 'city' },
  { name: 'Thane, Maharashtra, India', coordinates: { lat: 19.2183, lng: 72.9781 }, type: 'city' },
  { name: 'Bhopal, Madhya Pradesh, India', coordinates: { lat: 23.2599, lng: 77.4126 }, type: 'city' },
  { name: 'Visakhapatnam, Andhra Pradesh, India', coordinates: { lat: 17.6868, lng: 83.2185 }, type: 'city' },
  { name: 'Pimpri-Chinchwad, Maharashtra, India', coordinates: { lat: 18.6298, lng: 73.7997 }, type: 'city' },
  { name: 'Patna, Bihar, India', coordinates: { lat: 25.5941, lng: 85.1376 }, type: 'city' },
  { name: 'Vadodara, Gujarat, India', coordinates: { lat: 22.3072, lng: 73.1812 }, type: 'city' },
  { name: 'Ghaziabad, Uttar Pradesh, India', coordinates: { lat: 28.6692, lng: 77.4538 }, type: 'city' },
  { name: 'Ludhiana, Punjab, India', coordinates: { lat: 30.9010, lng: 75.8573 }, type: 'city' },
  { name: 'Agra, Uttar Pradesh, India', coordinates: { lat: 27.1767, lng: 78.0081 }, type: 'city' },
  { name: 'Nashik, Maharashtra, India', coordinates: { lat: 19.9975, lng: 73.7898 }, type: 'city' },
  { name: 'Faridabad, Haryana, India', coordinates: { lat: 28.4089, lng: 77.3178 }, type: 'city' },
  { name: 'Meerut, Uttar Pradesh, India', coordinates: { lat: 28.9841, lng: 77.7064 }, type: 'city' },
  { name: 'Rajkot, Gujarat, India', coordinates: { lat: 22.3039, lng: 70.8022 }, type: 'city' },
  { name: 'Kalyan-Dombivali, Maharashtra, India', coordinates: { lat: 19.2403, lng: 73.1305 }, type: 'city' },
  { name: 'Vasai-Virar, Maharashtra, India', coordinates: { lat: 19.4912, lng: 72.8395 }, type: 'city' },
  { name: 'Varanasi, Uttar Pradesh, India', coordinates: { lat: 25.3176, lng: 82.9739 }, type: 'city' },
  { name: 'Srinagar, Jammu & Kashmir, India', coordinates: { lat: 34.0837, lng: 74.7973 }, type: 'city' },
  { name: 'Dhanbad, Jharkhand, India', coordinates: { lat: 23.7957, lng: 86.4304 }, type: 'city' },
  { name: 'Jodhpur, Rajasthan, India', coordinates: { lat: 26.2389, lng: 73.0243 }, type: 'city' },
  { name: 'Kochi, Kerala, India', coordinates: { lat: 9.9674, lng: 76.2455 }, type: 'city' },
  { name: 'Coimbatore, Tamil Nadu, India', coordinates: { lat: 11.0168, lng: 76.9558 }, type: 'city' },
  { name: 'Kota, Rajasthan, India', coordinates: { lat: 25.2138, lng: 75.8648 }, type: 'city' },
  { name: 'Guwahati, Assam, India', coordinates: { lat: 26.1445, lng: 91.7362 }, type: 'city' },
  { name: 'Goa, India', coordinates: { lat: 15.2993, lng: 74.1240 }, type: 'state' },
  { name: 'Jammu, Jammu & Kashmir, India', coordinates: { lat: 32.7266, lng: 74.8570 }, type: 'city' },
  { name: 'Allahabad, Uttar Pradesh, India', coordinates: { lat: 25.4358, lng: 81.8463 }, type: 'city' },
  { name: 'Amritsar, Punjab, India', coordinates: { lat: 31.6340, lng: 74.8723 }, type: 'city' },
  { name: 'Vijayawada, Andhra Pradesh, India', coordinates: { lat: 16.5062, lng: 80.6480 }, type: 'city' },
  { name: 'Madurai, Tamil Nadu, India', coordinates: { lat: 9.9252, lng: 78.1198 }, type: 'city' },
  { name: 'Raipur, Chhattisgarh, India', coordinates: { lat: 21.2514, lng: 81.6296 }, type: 'city' },
  { name: 'Ranchi, Jharkhand, India', coordinates: { lat: 23.3441, lng: 85.3096 }, type: 'city' },
  { name: 'Kalyan, Maharashtra, India', coordinates: { lat: 19.2403, lng: 73.1305 }, type: 'city' },
  { name: 'Cuttack, Odisha, India', coordinates: { lat: 20.4625, lng: 85.8830 }, type: 'city' },
  { name: 'Warangal, Telangana, India', coordinates: { lat: 17.9689, lng: 79.5941 }, type: 'city' },
  { name: 'Gurgaon, Haryana, India', coordinates: { lat: 28.4595, lng: 77.0266 }, type: 'city' },
  { name: 'Hubli-Dharwad, Karnataka, India', coordinates: { lat: 15.4299, lng: 75.0580 }, type: 'city' },
  { name: 'Mysore, Karnataka, India', coordinates: { lat: 12.2958, lng: 76.6394 }, type: 'city' },
  { name: 'Tiruchirappalli, Tamil Nadu, India', coordinates: { lat: 10.7905, lng: 78.7047 }, type: 'city' },
  { name: 'Jalandhar, Punjab, India', coordinates: { lat: 31.3260, lng: 75.5764 }, type: 'city' },
  { name: 'Bhubaneswar, Odisha, India', coordinates: { lat: 20.2961, lng: 85.8245 }, type: 'city' },
  { name: 'Salem, Tamil Nadu, India', coordinates: { lat: 11.6645, lng: 78.1460 }, type: 'city' },
  { name: 'Mira-Bhayandar, Maharashtra, India', coordinates: { lat: 19.2992, lng: 72.8499 }, type: 'city' },
  { name: 'Thiruvananthapuram, Kerala, India', coordinates: { lat: 8.5241, lng: 76.9366 }, type: 'city' },
  { name: 'Bhiwandi, Maharashtra, India', coordinates: { lat: 19.3020, lng: 73.0436 }, type: 'city' },
  { name: 'Saharanpur, Uttar Pradesh, India', coordinates: { lat: 30.0175, lng: 77.5487 }, type: 'city' },
  { name: 'Gorakhpur, Uttar Pradesh, India', coordinates: { lat: 26.7587, lng: 83.3696 }, type: 'city' },
  { name: 'Guntur, Andhra Pradesh, India', coordinates: { lat: 16.3067, lng: 80.4365 }, type: 'city' },
  { name: 'Bhilai, Chhattisgarh, India', coordinates: { lat: 21.2145, lng: 81.4141 }, type: 'city' },
  { name: 'Bikaner, Rajasthan, India', coordinates: { lat: 27.6394, lng: 73.1856 }, type: 'city' },
  { name: 'Amravati, Maharashtra, India', coordinates: { lat: 20.9333, lng: 75.7533 }, type: 'city' },
  { name: 'Noida, Uttar Pradesh, India', coordinates: { lat: 28.5355, lng: 77.3910 }, type: 'city' },
  { name: 'Bhilwara, Rajasthan, India', coordinates: { lat: 25.1444, lng: 74.6362 }, type: 'city' },
  { name: 'Indore, Madhya Pradesh, India', coordinates: { lat: 22.7196, lng: 75.8577 }, type: 'city' },
  { name: 'Ajmer, Rajasthan, India', coordinates: { lat: 26.4499, lng: 74.6399 }, type: 'city' },
  { name: 'Coimbatore, Tamil Nadu, India', coordinates: { lat: 11.0168, lng: 76.9558 }, type: 'city' },
  { name: 'Vijayawada, Andhra Pradesh, India', coordinates: { lat: 16.5062, lng: 80.6480 }, type: 'city' },
  { name: 'Jabalpur, Madhya Pradesh, India', coordinates: { lat: 23.1815, lng: 79.9864 }, type: 'city' },
  { name: 'Gwalior, Madhya Pradesh, India', coordinates: { lat: 26.2124, lng: 78.1772 }, type: 'city' },
  { name: 'Jodhpur, Rajasthan, India', coordinates: { lat: 26.2389, lng: 73.0243 }, type: 'city' },
  { name: 'Madhya Pradesh, India', coordinates: { lat: 23.2599, lng: 77.4126 }, type: 'state' },
  { name: 'Tamil Nadu, India', coordinates: { lat: 11.1271, lng: 78.6569 }, type: 'state' },
  { name: 'Karnataka, India', coordinates: { lat: 15.3173, lng: 75.7139 }, type: 'state' },
  { name: 'Gujarat, India', coordinates: { lat: 22.2587, lng: 71.1924 }, type: 'state' },
  { name: 'Rajasthan, India', coordinates: { lat: 27.0238, lng: 74.2179 }, type: 'state' },
  { name: 'Punjab, India', coordinates: { lat: 31.1471, lng: 75.3412 }, type: 'state' },
  { name: 'Haryana, India', coordinates: { lat: 29.0588, lng: 76.0856 }, type: 'state' },
  { name: 'Uttar Pradesh, India', coordinates: { lat: 26.8467, lng: 80.9462 }, type: 'state' },
  { name: 'Bihar, India', coordinates: { lat: 25.5941, lng: 85.1376 }, type: 'state' },
  { name: 'West Bengal, India', coordinates: { lat: 22.9868, lng: 87.8550 }, type: 'state' },
  { name: 'Andhra Pradesh, India', coordinates: { lat: 15.9129, lng: 79.7400 }, type: 'state' },
  { name: 'Telangana, India', coordinates: { lat: 17.1232, lng: 78.6569 }, type: 'state' },
  { name: 'Madhya Pradesh, India', coordinates: { lat: 22.9734, lng: 78.6569 }, type: 'state' },
  { name: 'Kerala, India', coordinates: { lat: 10.8505, lng: 76.2711 }, type: 'state' },
  { name: 'Odisha, India', coordinates: { lat: 20.9517, lng: 85.0985 }, type: 'state' },
  { name: 'Assam, India', coordinates: { lat: 26.2006, lng: 92.9376 }, type: 'state' },
  { name: 'Jharkhand, India', coordinates: { lat: 23.6102, lng: 85.2799 }, type: 'state' },
  { name: 'Chhattisgarh, India', coordinates: { lat: 21.2787, lng: 81.8661 }, type: 'state' },
  { name: 'Uttarakhand, India', coordinates: { lat: 30.0668, lng: 79.0193 }, type: 'state' },
  { name: 'Himachal Pradesh, India', coordinates: { lat: 31.1048, lng: 77.1734 }, type: 'state' },
  { name: 'Tripura, India', coordinates: { lat: 23.9408, lng: 91.9882 }, type: 'state' },
  { name: 'Meghalaya, India', coordinates: { lat: 25.4670, lng: 91.3662 }, type: 'state' },
  { name: 'Manipur, India', coordinates: { lat: 24.6637, lng: 93.9063 }, type: 'state' },
  { name: 'Nagaland, India', coordinates: { lat: 26.1584, lng: 94.5624 }, type: 'state' },
  { name: 'Arunachal Pradesh, India', coordinates: { lat: 28.2180, lng: 95.7278 }, type: 'state' },
  { name: 'Mizoram, India', coordinates: { lat: 23.1645, lng: 92.9376 }, type: 'state' },
  { name: 'Sikkim, India', coordinates: { lat: 27.5330, lng: 88.5122 }, type: 'state' },
  { name: 'Goa, India', coordinates: { lat: 15.2993, lng: 74.1240 }, type: 'state' },
  { name: 'Delhi, India', coordinates: { lat: 28.6139, lng: 77.2090 }, type: 'state' },
  { name: 'Chandigarh, India', coordinates: { lat: 30.7333, lng: 76.7794 }, type: 'state' },
  { name: 'Puducherry, India', coordinates: { lat: 11.9318, lng: 79.8298 }, type: 'state' },
  { name: 'Lakshadweep, India', coordinates: { lat: 10.5726, lng: 72.6417 }, type: 'state' },
  { name: 'Andaman and Nicobar Islands, India', coordinates: { lat: 11.6230, lng: 92.4623 }, type: 'state' },
  { name: 'Daman and Diu, India', coordinates: { lat: 20.4283, lng: 72.8397 }, type: 'state' },
  { name: 'Dadra and Nagar Haveli, India', coordinates: { lat: 20.1809, lng: 73.0169 }, type: 'state' },
  { name: 'Jammu and Kashmir, India', coordinates: { lat: 33.6781, lng: 76.1308 }, type: 'state' },
  { name: 'Ladakh, India', coordinates: { lat: 34.1526, lng: 77.5771 }, type: 'state' }
];

// Search locations by name
export const searchGoogleMapsLocations = (query: string): GoogleMapsLocation[] => {
  const lowerQuery = query.toLowerCase();
  return comprehensiveIndianLocations.filter(location => 
    location.name.toLowerCase().includes(lowerQuery)
  ).slice(0, 10);
};

// Find nearest location to coordinates
export const findNearestLocation = (lat: number, lng: number): GoogleMapsLocation => {
  let nearest = comprehensiveIndianLocations[0];
  let minDistance = Infinity;

  comprehensiveIndianLocations.forEach(location => {
    const distance = Math.sqrt(
      Math.pow(lat - location.coordinates.lat, 2) + 
      Math.pow(lng - location.coordinates.lng, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      nearest = location;
    }
  });

  return nearest;
};
