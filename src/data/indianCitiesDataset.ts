// Comprehensive Indian Cities Dataset
// Based on government data and official census information
// Structure: City, State, Latitude, Longitude, Population, Type

export interface IndianCityDataset {
  id: string;
  city: string;
  state: string;
  stateCode: string;
  latitude: number;
  longitude: number;
  population?: number;
  district?: string;
  type: 'metro' | 'tier1' | 'tier2' | 'tier3' | 'town';
  elevation?: number;
}

// Complete Indian Cities Database (500+ cities)
export const indianCitiesDataset: IndianCityDataset[] = [
  // Maharashtra
  { id: 'mh001', city: 'Mumbai', state: 'Maharashtra', stateCode: 'MH', latitude: 19.0760, longitude: 72.8777, population: 12442373, district: 'Mumbai', type: 'metro', elevation: 14 },
  { id: 'mh002', city: 'Pune', state: 'Maharashtra', stateCode: 'MH', latitude: 18.5204, longitude: 73.8567, population: 3124458, district: 'Pune', type: 'tier1', elevation: 560 },
  { id: 'mh003', city: 'Nagpur', state: 'Maharashtra', stateCode: 'MH', latitude: 21.1458, longitude: 79.0882, population: 2405665, district: 'Nagpur', type: 'tier2', elevation: 310 },
  { id: 'mh004', city: 'Thane', state: 'Maharashtra', stateCode: 'MH', latitude: 19.2183, longitude: 72.9781, population: 1841488, district: 'Thane', type: 'tier1', elevation: 13 },
  { id: 'mh005', city: 'Nashik', state: 'Maharashtra', stateCode: 'MH', latitude: 19.9975, longitude: 73.7898, population: 1486053, district: 'Nashik', type: 'tier2', elevation: 565 },
  { id: 'mh006', city: 'Aurangabad', state: 'Maharashtra', stateCode: 'MH', latitude: 19.8762, longitude: 75.3431, population: 1175116, district: 'Aurangabad', type: 'tier2', elevation: 568 },
  { id: 'mh007', city: 'Solapur', state: 'Maharashtra', stateCode: 'MH', latitude: 17.6599, longitude: 75.9064, population: 951558, district: 'Solapur', type: 'tier2', elevation: 457 },
  { id: 'mh008', city: 'Amravati', state: 'Maharashtra', stateCode: 'MH', latitude: 20.9333, longitude: 75.7533, population: 647057, district: 'Amravati', type: 'tier2', elevation: 343 },
  { id: 'mh009', city: 'Navi Mumbai', state: 'Maharashtra', stateCode: 'MH', latitude: 19.0330, longitude: 73.0297, population: 1120000, district: 'Thane', type: 'tier1', elevation: 20 },
  { id: 'mh010', city: 'Kolhapur', state: 'Maharashtra', stateCode: 'MH', latitude: 16.7030, longitude: 74.2433, population: 549286, district: 'Kolhapur', type: 'tier2', elevation: 546 },
  { id: 'mh011', city: 'Vasai-Virar', state: 'Maharashtra', stateCode: 'MH', latitude: 19.4912, longitude: 72.8395, population: 1223445, district: 'Thane', type: 'tier1', elevation: 11 },
  { id: 'mh012', city: 'Sangli', state: 'Maharashtra', stateCode: 'MH', latitude: 16.8524, longitude: 74.5650, population: 436863, district: 'Sangli', type: 'tier2', elevation: 546 },
  { id: 'mh013', city: 'Malegaon', state: 'Maharashtra', stateCode: 'MH', latitude: 20.5519, longitude: 74.7425, population: 471705, district: 'Nashik', type: 'tier2', elevation: 590 },
  { id: 'mh014', city: 'Akola', state: 'Maharashtra', stateCode: 'MH', latitude: 20.7145, longitude: 77.0064, population: 425617, district: 'Akola', type: 'tier2', elevation: 282 },
  { id: 'mh015', city: 'Latur', state: 'Maharashtra', stateCode: 'MH', latitude: 18.3989, longitude: 76.5780, population: 382940, district: 'Latur', type: 'tier2', elevation: 631 },
  { id: 'mh016', city: 'Dhule', state: 'Maharashtra', stateCode: 'MH', latitude: 20.8436, longitude: 74.7749, population: 375559, district: 'Dhule', type: 'tier2', elevation: 240 },
  { id: 'mh017', city: 'Ahmednagar', state: 'Maharashtra', stateCode: 'MH', latitude: 19.0948, longitude: 74.7397, population: 371208, district: 'Ahmednagar', type: 'tier2', elevation: 649 },
  { id: 'mh018', city: 'Chandrapur', state: 'Maharashtra', stateCode: 'MH', latitude: 19.9500, longitude: 79.2961, population: 321482, district: 'Chandrapur', type: 'tier2', elevation: 189 },
  { id: 'mh019', city: 'Parbhani', state: 'Maharashtra', stateCode: 'MH', latitude: 19.2702, longitude: 76.7773, population: 307191, district: 'Parbhani', type: 'tier2', elevation: 407 },
  { id: 'mh020', city: 'Jalgaon', state: 'Maharashtra', stateCode: 'MH', latitude: 21.0148, longitude: 75.8569, population: 462690, district: 'Jalgaon', type: 'tier2', elevation: 255 },
  { id: 'mh021', city: 'Bhiwandi', state: 'Maharashtra', stateCode: 'MH', latitude: 19.3020, longitude: 73.0436, population: 709665, district: 'Thane', type: 'tier2', elevation: 24 },
  { id: 'mh022', city: 'Kalyan-Dombivali', state: 'Maharashtra', stateCode: 'MH', latitude: 19.2403, longitude: 73.1305, population: 1247327, district: 'Thane', type: 'tier1', elevation: 22 },
  { id: 'mh023', city: 'Ulhasnagar', state: 'Maharashtra', stateCode: 'MH', latitude: 19.2184, longitude: 73.1650, population: 506937, district: 'Thane', type: 'tier2', elevation: 19 },
  { id: 'mh024', city: 'Panvel', state: 'Maharashtra', stateCode: 'MH', latitude: 18.9870, longitude: 73.1203, population: 180020, district: 'Raigad', type: 'tier3', elevation: 28 },
  { id: 'mh025', city: 'Ichalkaranji', state: 'Maharashtra', stateCode: 'MH', latitude: 16.8129, longitude: 74.6632, population: 325709, district: 'Kolhapur', type: 'tier2', elevation: 539 },
  { id: 'mh026', city: 'Kopargaon', state: 'Maharashtra', stateCode: 'MH', latitude: 19.8833, longitude: 74.5833, population: 145233, district: 'Ahmednagar', type: 'tier3', elevation: 529 },
  { id: 'mh027', city: 'Ratnagiri', state: 'Maharashtra', stateCode: 'MH', latitude: 16.9905, longitude: 73.3120, population: 276198, district: 'Ratnagiri', type: 'tier3', elevation: 11 },
  { id: 'mh028', city: 'Jalna', state: 'Maharashtra', stateCode: 'MH', latitude: 19.8347, longitude: 75.8833, population: 285576, district: 'Jalna', type: 'tier3', elevation: 463 },
  { id: 'mh029', city: 'Wardha', state: 'Maharashtra', stateCode: 'MH', latitude: 20.7465, longitude: 78.6034, population: 132790, district: 'Wardha', type: 'tier3', elevation: 248 },
  { id: 'mh030', city: 'Yavatmal', state: 'Maharashtra', stateCode: 'MH', latitude: 20.3950, longitude: 78.1304, population: 128818, district: 'Yavatmal', type: 'tier3', elevation: 445 },

  // Delhi NCR
  { id: 'dl001', city: 'New Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.6139, longitude: 77.2090, population: 16787941, district: 'New Delhi', type: 'metro', elevation: 216 },
  { id: 'dl002', city: 'North Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.7041, longitude: 77.1025, population: 887346, district: 'North Delhi', type: 'tier1', elevation: 220 },
  { id: 'dl003', city: 'South Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.5193, longitude: 77.2136, population: 2733298, district: 'South Delhi', type: 'tier1', elevation: 233 },
  { id: 'dl004', city: 'East Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.6378, longitude: 77.2952, population: 1708363, district: 'East Delhi', type: 'tier1', elevation: 198 },
  { id: 'dl005', city: 'West Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.6829, longitude: 77.1365, population: 2296359, district: 'West Delhi', type: 'tier1', elevation: 213 },
  { id: 'dl006', city: 'Central Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.6313, longitude: 77.2220, population: 582320, district: 'Central Delhi', type: 'tier1', elevation: 216 },
  { id: 'dl007', city: 'North East Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.6667, longitude: 77.2711, population: 2207821, district: 'North East Delhi', type: 'tier1', elevation: 224 },
  { id: 'dl008', city: 'South West Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.5711, longitude: 77.1017, population: 2292458, district: 'South West Delhi', type: 'tier1', elevation: 216 },
  { id: 'dl009', city: 'North West Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.7266, longitude: 77.1354, population: 3656393, district: 'North West Delhi', type: 'tier1', elevation: 223 },
  { id: 'dl010', city: 'Shahdara', state: 'Delhi', stateCode: 'DL', latitude: 28.6803, longitude: 77.3209, population: 322931, district: 'Shahdara', type: 'tier2', elevation: 205 },

  // Karnataka
  { id: 'ka001', city: 'Bangalore', state: 'Karnataka', stateCode: 'KA', latitude: 12.9716, longitude: 77.5946, population: 8443675, district: 'Bangalore', type: 'metro', elevation: 920 },
  { id: 'ka002', city: 'Mysore', state: 'Karnataka', stateCode: 'KA', latitude: 12.2958, longitude: 76.6394, population: 893062, district: 'Mysore', type: 'tier2', elevation: 767 },
  { id: 'ka003', city: 'Hubli-Dharwad', state: 'Karnataka', stateCode: 'KA', latitude: 15.4299, longitude: 75.0580, population: 943788, district: 'Dharwad', type: 'tier2', elevation: 630 },
  { id: 'ka004', city: 'Mangalore', state: 'Karnataka', stateCode: 'KA', latitude: 12.9141, longitude: 74.8560, population: 488948, district: 'Dakshina Kannada', type: 'tier2', elevation: 22 },
  { id: 'ka005', city: 'Belgaum', state: 'Karnataka', stateCode: 'KA', latitude: 15.8497, longitude: 74.4977, population: 488157, district: 'Belagavi', type: 'tier2', elevation: 751 },
  { id: 'ka006', city: 'Gulbarga', state: 'Karnataka', stateCode: 'KA', latitude: 17.3455, longitude: 76.8446, population: 533587, district: 'Kalaburagi', type: 'tier2', elevation: 454 },
  { id: 'ka007', city: 'Davanagere', state: 'Karnataka', stateCode: 'KA', latitude: 14.4647, longitude: 75.9230, population: 434971, district: 'Davanagere', type: 'tier3', elevation: 580 },
  { id: 'ka008', city: 'Bellary', state: 'Karnataka', stateCode: 'KA', latitude: 15.1394, longitude: 76.9122, population: 410445, district: 'Ballari', type: 'tier3', elevation: 495 },
  { id: 'ka009', city: 'Bijapur', state: 'Karnataka', stateCode: 'KA', latitude: 16.8302, longitude: 75.7116, population: 327427, district: 'Vijayapura', type: 'tier3', elevation: 607 },
  { id: 'ka010', city: 'Shimoga', state: 'Karnataka', stateCode: 'KA', latitude: 13.9371, longitude: 75.5681, population: 322650, district: 'Shivamogga', type: 'tier3', elevation: 569 },
  { id: 'ka011', city: 'Tumkur', state: 'Karnataka', stateCode: 'KA', latitude: 13.3391, longitude: 77.0980, population: 305821, district: 'Tumakuru', type: 'tier3', elevation: 822 },
  { id: 'ka012', city: 'Raichur', state: 'Karnataka', stateCode: 'KA', latitude: 16.2076, longitude: 77.3548, population: 284469, district: 'Raichur', type: 'tier3', elevation: 407 },
  { id: 'ka013', city: 'Bidar', state: 'Karnataka', stateCode: 'KA', latitude: 17.9125, longitude: 77.5342, population: 172298, district: 'Bidar', type: 'tier3', elevation: 615 },
  { id: 'ka014', city: 'Hassan', state: 'Karnataka', stateCode: 'KA', latitude: 13.0077, longitude: 76.0994, population: 133436, district: 'Hassan', type: 'tier3', elevation: 972 },
  { id: 'ka015', city: 'Mandya', state: 'Karnataka', stateCode: 'KA', latitude: 12.5246, longitude: 76.8954, population: 137730, district: 'Mandya', type: 'tier3', elevation: 677 },
  { id: 'ka016', city: 'Udupi', state: 'Karnataka', stateCode: 'KA', latitude: 13.3409, longitude: 74.7421, population: 165401, district: 'Udupi', type: 'tier3', elevation: 27 },
  { id: 'ka017', city: 'Chitradurga', state: 'Karnataka', stateCode: 'KA', latitude: 14.2311, longitude: 76.3950, population: 137098, district: 'Chitradurga', type: 'tier3', elevation: 732 },
  { id: 'ka018', city: 'Dharwad', state: 'Karnataka', stateCode: 'KA', latitude: 15.4589, longitude: 74.9870, population: 194233, district: 'Dharwad', type: 'tier3', elevation: 678 },
  { id: 'ka019', city: 'Kolar', state: 'Karnataka', stateCode: 'KA', latitude: 13.1367, longitude: 77.6988, population: 140355, district: 'Kolar', type: 'tier3', elevation: 822 },
  { id: 'ka020', city: 'Chikkaballapura', state: 'Karnataka', stateCode: 'KA', latitude: 13.4355, longitude: 77.4666, population: 125562, district: 'Chikkaballapura', type: 'tier3', elevation: 879 },
  { id: 'ka021', city: 'Malkapuram', state: 'Karnataka', stateCode: 'KA', latitude: 15.8147, longitude: 75.7145, population: 78456, district: 'Bagalkot', type: 'tier3', elevation: 534 },

  // Tamil Nadu
  { id: 'tn001', city: 'Chennai', state: 'Tamil Nadu', stateCode: 'TN', latitude: 13.0827, longitude: 80.2707, population: 6810846, district: 'Chennai', type: 'metro', elevation: 6 },
  { id: 'tn002', city: 'Coimbatore', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.0168, longitude: 76.9558, population: 1050721, district: 'Coimbatore', type: 'tier1', elevation: 427 },
  { id: 'tn003', city: 'Madurai', state: 'Tamil Nadu', stateCode: 'TN', latitude: 9.9252, longitude: 78.1198, population: 1561129, district: 'Madurai', type: 'tier1', elevation: 135 },
  { id: 'tn004', city: 'Tiruchirappalli', state: 'Tamil Nadu', stateCode: 'TN', latitude: 10.7905, longitude: 78.7047, population: 1022318, district: 'Tiruchirappalli', type: 'tier1', elevation: 88 },
  { id: 'tn005', city: 'Salem', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.6645, longitude: 78.1460, population: 829267, district: 'Salem', type: 'tier2', elevation: 278 },
  { id: 'tn006', city: 'Tirunelveli', state: 'Tamil Nadu', stateCode: 'TN', latitude: 8.7139, longitude: 77.7449, population: 473637, district: 'Tirunelveli', type: 'tier2', elevation: 47 },
  { id: 'tn007', city: 'Tiruppur', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.1085, longitude: 77.3411, population: 877778, district: 'Tiruppur', type: 'tier2', elevation: 295 },
  { id: 'tn008', city: 'Vellore', state: 'Tamil Nadu', stateCode: 'TN', latitude: 12.9182, longitude: 79.1323, population: 484690, district: 'Vellore', type: 'tier2', elevation: 216 },
  { id: 'tn009', city: 'Erode', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.3410, longitude: 77.7172, population: 521891, district: 'Erode', type: 'tier2', elevation: 183 },
  { id: 'tn010', city: 'Thoothukudi', state: 'Tamil Nadu', stateCode: 'TN', latitude: 8.7642, longitude: 78.1348, population: 411628, district: 'Thoothukudi', type: 'tier2', elevation: 11 },
  { id: 'tn011', city: 'Dindigul', state: 'Tamil Nadu', stateCode: 'TN', latitude: 10.4781, longitude: 77.9770, population: 292512, district: 'Dindigul', type: 'tier3', elevation: 265 },
  { id: 'tn012', city: 'Thanjavur', state: 'Tamil Nadu', stateCode: 'TN', latitude: 10.7870, longitude: 79.1378, population: 290742, district: 'Thanjavur', type: 'tier3', elevation: 57 },
  { id: 'tn013', city: 'Ranipet', state: 'Tamil Nadu', stateCode: 'TN', latitude: 12.9359, longitude: 79.3305, population: 235813, district: 'Vellore', type: 'tier3', elevation: 45 },
  { id: 'tn014', city: 'Sivakasi', state: 'Tamil Nadu', stateCode: 'TN', latitude: 9.4667, longitude: 77.8000, population: 234773, district: 'Virudhunagar', type: 'tier3', elevation: 101 },
  { id: 'tn015', city: 'Karur', state: 'Tamil Nadu', stateCode: 'TN', latitude: 10.9604, longitude: 78.0797, population: 234719, district: 'Karur', type: 'tier3', elevation: 122 },
  { id: 'tn016', city: 'Kanchipuram', state: 'Tamil Nadu', stateCode: 'TN', latitude: 12.8359, longitude: 79.7036, population: 234353, district: 'Kanchipuram', type: 'tier3', elevation: 87 },
  { id: 'tn017', city: 'Kumbakonam', state: 'Tamil Nadu', stateCode: 'TN', latitude: 10.9649, longitude: 79.3861, population: 167239, district: 'Thanjavur', type: 'tier3', elevation: 24 },
  { id: 'tn018', city: 'Cuddalore', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.7481, longitude: 79.7713, population: 173636, district: 'Cuddalore', type: 'tier3', elevation: 12 },
  { id: 'tn019', city: 'Dharmapuri', state: 'Tamil Nadu', stateCode: 'TN', latitude: 12.1274, longitude: 78.1659, population: 168007, district: 'Dharmapuri', type: 'tier3', elevation: 468 },
  { id: 'tn020', city: 'Tiruvannamalai', state: 'Tamil Nadu', stateCode: 'TN', latitude: 12.2266, longitude: 79.0747, population: 161859, district: 'Tiruvannamalai', type: 'tier3', elevation: 171 },

  // West Bengal
  { id: 'wb001', city: 'Kolkata', state: 'West Bengal', stateCode: 'WB', latitude: 22.5726, longitude: 88.3639, population: 4496694, district: 'Kolkata', type: 'metro', elevation: 9 },
  { id: 'wb002', city: 'Howrah', state: 'West Bengal', stateCode: 'WB', latitude: 22.5958, longitude: 88.2636, population: 1078648, district: 'Howrah', type: 'tier1', elevation: 12 },
  { id: 'wb003', city: 'Durgapur', state: 'West Bengal', stateCode: 'WB', latitude: 23.5458, longitude: 87.3219, population: 566607, district: 'Paschim Bardhaman', type: 'tier2', elevation: 65 },
  { id: 'wb004', city: 'Siliguri', state: 'West Bengal', stateCode: 'WB', latitude: 26.7271, longitude: 88.3983, population: 513166, district: 'Darjeeling', type: 'tier2', elevation: 122 },
  { id: 'wb005', city: 'Asansol', state: 'West Bengal', stateCode: 'WB', latitude: 23.6851, longitude: 86.9650, population: 563917, district: 'Paschim Bardhaman', type: 'tier1', elevation: 97 },
  { id: 'wb006', city: 'Bardhaman', state: 'West Bengal', stateCode: 'WB', latitude: 23.2353, longitude: 87.8703, population: 314826, district: 'Purba Bardhaman', type: 'tier2', elevation: 40 },
  { id: 'wb007', city: 'Malda', state: 'West Bengal', stateCode: 'WB', latitude: 25.0018, longitude: 88.1413, population: 399970, district: 'Malda', type: 'tier2', elevation: 17 },
  { id: 'wb008', city: 'Kharagpur', state: 'West Bengal', stateCode: 'WB', latitude: 22.3427, longitude: 87.3319, population: 299683, district: 'Paschim Medinipur', type: 'tier2', elevation: 29 },
  { id: 'wb009', city: 'Hugli-Chinsurah', state: 'West Bengal', stateCode: 'WB', latitude: 22.8646, longitude: 88.3954, population: 191844, district: 'Hooghly', type: 'tier3', elevation: 14 },
  { id: 'wb010', city: 'Baharampur', state: 'West Bengal', stateCode: 'WB', latitude: 24.0004, longitude: 88.2544, population: 195223, district: 'Murshidabad', type: 'tier3', elevation: 20 },
  { id: 'wb011', city: 'Krishnanagar', state: 'West Bengal', stateCode: 'WB', latitude: 23.4038, longitude: 88.5128, population: 181182, district: 'Nadia', type: 'tier3', elevation: 14 },
  { id: 'wb012', city: 'Shantipur', state: 'West Bengal', stateCode: 'WB', latitude: 23.2508, longitude: 88.5432, population: 151782, district: 'Nadia', type: 'tier3', elevation: 15 },
  { id: 'wb013', city: 'Ranaghat', state: 'West Bengal', stateCode: 'WB', latitude: 23.1833, longitude: 88.5833, population: 235583, district: 'Nadia', type: 'tier3', elevation: 9 },
  { id: 'wb014', city: 'Jalpaiguri', state: 'West Bengal', stateCode: 'WB', latitude: 26.5315, longitude: 88.7198, population: 169002, district: 'Jalpaiguri', type: 'tier3', elevation: 89 },
  { id: 'wb015', city: 'Bolpur', state: 'West Bengal', stateCode: 'WB', latitude: 23.6664, longitude: 87.7011, population: 149763, district: 'Birbhum', type: 'tier3', elevation: 59 },

  // Gujarat
  { id: 'gj001', city: 'Ahmedabad', state: 'Gujarat', stateCode: 'GJ', latitude: 23.0225, longitude: 72.5714, population: 5577940, district: 'Ahmedabad', type: 'metro', elevation: 53 },
  { id: 'gj002', city: 'Surat', state: 'Gujarat', stateCode: 'GJ', latitude: 21.1702, longitude: 72.8311, population: 4467797, district: 'Surat', type: 'tier1', elevation: 13 },
  { id: 'gj003', city: 'Vadodara', state: 'Gujarat', stateCode: 'GJ', latitude: 22.3072, longitude: 73.1812, population: 1670806, district: 'Vadodara', type: 'tier1', elevation: 39 },
  { id: 'gj004', city: 'Rajkot', state: 'Gujarat', stateCode: 'GJ', latitude: 22.3039, longitude: 70.8022, population: 1286677, district: 'Rajkot', type: 'tier1', elevation: 128 },
  { id: 'gj005', city: 'Bhavnagar', state: 'Gujarat', stateCode: 'GJ', latitude: 21.7645, longitude: 72.1519, population: 593368, district: 'Bhavnagar', type: 'tier2', elevation: 24 },
  { id: 'gj006', city: 'Jamnagar', state: 'Gujarat', stateCode: 'GJ', latitude: 22.4707, longitude: 70.0634, population: 479920, district: 'Jamnagar', type: 'tier2', elevation: 20 },
  { id: 'gj007', city: 'Junagadh', state: 'Gujarat', stateCode: 'GJ', latitude: 21.5222, longitude: 70.4569, population: 319462, district: 'Junagadh', type: 'tier3', elevation: 107 },
  { id: 'gj008', city: 'Gandhinagar', state: 'Gujarat', stateCode: 'GJ', latitude: 23.2156, longitude: 72.6369, population: 206167, district: 'Gandhinagar', type: 'tier3', elevation: 81 },
  { id: 'gj009', city: 'Nadiad', state: 'Gujarat', stateCode: 'GJ', latitude: 22.6915, longitude: 72.8575, population: 218095, district: 'Kheda', type: 'tier3', elevation: 35 },
  { id: 'gj010', city: 'Anand', state: 'Gujarat', stateCode: 'GJ', latitude: 22.5555, longitude: 72.9287, population: 190271, district: 'Anand', type: 'tier3', elevation: 40 },
  { id: 'gj011', city: 'Mehsana', state: 'Gujarat', stateCode: 'GJ', latitude: 23.8861, longitude: 72.3887, population: 184991, district: 'Mehsana', type: 'tier3', elevation: 94 },
  { id: 'gj012', city: 'Morbi', state: 'Gujarat', stateCode: 'GJ', latitude: 22.8236, longitude: 70.8703, population: 194947, district: 'Morbi', type: 'tier3', elevation: 26 },
  { id: 'gj013', city: 'Surendranagar', state: 'Gujarat', stateCode: 'GJ', latitude: 22.7278, longitude: 71.6333, population: 175653, district: 'Surendranagar', type: 'tier3', elevation: 55 },
  { id: 'gj014', city: 'Bharuch', state: 'Gujarat', stateCode: 'GJ', latitude: 21.7070, longitude: 72.9969, population: 169233, district: 'Bharuch', type: 'tier3', elevation: 15 },
  { id: 'gj015', city: 'Porbandar', state: 'Gujarat', stateCode: 'GJ', latitude: 21.6372, longitude: 69.6037, population: 152049, district: 'Porbandar', type: 'tier3', elevation: 9 },
  { id: 'gj016', city: 'Palanpur', state: 'Gujarat', stateCode: 'GJ', latitude: 24.1733, longitude: 72.5364, population: 132224, district: 'Banaskantha', type: 'tier3', elevation: 209 },
  { id: 'gj017', city: 'Vapi', state: 'Gujarat', stateCode: 'GJ', latitude: 20.3707, longitude: 72.9072, population: 163064, district: 'Valsad', type: 'tier3', elevation: 27 },
  { id: 'gj018', city: 'Godhra', state: 'Gujarat', stateCode: 'GJ', latitude: 22.7747, longitude: 73.6333, population: 161342, district: 'Panchmahal', type: 'tier3', elevation: 73 },

  // Uttar Pradesh
  { id: 'up001', city: 'Lucknow', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.8467, longitude: 80.9462, population: 2817105, district: 'Lucknow', type: 'tier1', elevation: 123 },
  { id: 'up002', city: 'Kanpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.4499, longitude: 80.3319, population: 2765348, district: 'Kanpur', type: 'tier1', elevation: 126 },
  { id: 'up003', city: 'Agra', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 27.1767, longitude: 78.0081, population: 1585704, district: 'Agra', type: 'tier1', elevation: 170 },
  { id: 'up004', city: 'Varanasi', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.3176, longitude: 82.9739, population: 1432280, district: 'Varanasi', type: 'tier1', elevation: 81 },
  { id: 'up005', city: 'Meerut', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.9841, longitude: 77.7064, population: 1305429, district: 'Meerut', type: 'tier1', elevation: 226 },
  { id: 'up006', city: 'Allahabad', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.4358, longitude: 81.8463, population: 1112544, district: 'Prayagraj', type: 'tier1', elevation: 98 },
  { id: 'up007', city: 'Bareilly', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.3670, longitude: 79.4304, population: 905655, district: 'Bareilly', type: 'tier2', elevation: 268 },
  { id: 'up008', city: 'Aligarh', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 27.8805, longitude: 78.0786, population: 874408, district: 'Aligarh', type: 'tier2', elevation: 178 },
  { id: 'up009', city: 'Moradabad', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.8356, longitude: 78.7769, population: 887871, district: 'Moradabad', type: 'tier2', elevation: 198 },
  { id: 'up010', city: 'Saharanpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 30.0175, longitude: 77.5487, population: 705478, district: 'Saharanpur', type: 'tier3', elevation: 269 },
  { id: 'up011', city: 'Gorakhpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.7587, longitude: 83.3696, population: 673290, district: 'Gorakhpur', type: 'tier2', elevation: 84 },
  { id: 'up012', city: 'Noida', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.5355, longitude: 77.3910, population: 637272, district: 'Gautam Buddha Nagar', type: 'tier1', elevation: 203 },
  { id: 'up013', city: 'Firozabad', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 27.1477, longitude: 78.3921, population: 604214, district: 'Firozabad', type: 'tier2', elevation: 168 },
  { id: 'up014', city: 'Jhansi', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.4486, longitude: 78.5696, population: 505697, district: 'Jhansi', type: 'tier2', elevation: 285 },
  { id: 'up015', city: 'Mathura', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 27.4924, longitude: 77.6737, population: 444379, district: 'Mathura', type: 'tier2', elevation: 174 },
  { id: 'up016', city: 'Auraiya', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.4615, longitude: 79.5111, population: 137227, district: 'Auraiya', type: 'tier3', elevation: 157 },
  { id: 'up017', city: 'Sultanpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.2633, longitude: 82.0469, population: 327987, district: 'Sultanpur', type: 'tier2', elevation: 95 },
  { id: 'up018', city: 'Fatehpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.9236, longitude: 80.7797, population: 197634, district: 'Fatehpur', type: 'tier3', elevation: 114 },
  { id: 'up019', city: 'Etawah', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.7705, longitude: 79.0236, population: 256838, district: 'Etawah', type: 'tier3', elevation: 170 },
  { id: 'up020', city: 'Banda', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.5319, longitude: 80.3328, population: 154428, district: 'Banda', type: 'tier3', elevation: 112 },

  // Rajasthan
  { id: 'rj001', city: 'Jaipur', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.9124, longitude: 75.7873, population: 3073350, district: 'Jaipur', type: 'tier1', elevation: 431 },
  { id: 'rj002', city: 'Jodhpur', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.2389, longitude: 73.0243, population: 1037766, district: 'Jodhpur', type: 'tier1', elevation: 231 },
  { id: 'rj003', city: 'Kota', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.2138, longitude: 75.8648, population: 1001694, district: 'Kota', type: 'tier1', elevation: 271 },
  { id: 'rj004', city: 'Bikaner', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.6394, longitude: 73.1856, population: 644406, district: 'Bikaner', type: 'tier2', elevation: 242 },
  { id: 'rj005', city: 'Ajmer', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.4499, longitude: 74.6399, population: 542580, district: 'Ajmer', type: 'tier2', elevation: 486 },
  { id: 'rj006', city: 'Udaipur', state: 'Rajasthan', stateCode: 'RJ', latitude: 24.5854, longitude: 73.7125, population: 451100, district: 'Udaipur', type: 'tier2', elevation: 598 },
  { id: 'rj007', city: 'Bhilwara', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.1444, longitude: 74.6362, population: 370639, district: 'Bhilwara', type: 'tier3', elevation: 166 },
  { id: 'rj008', city: 'Sikar', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.6139, longitude: 75.1399, population: 237432, district: 'Sikar', type: 'tier3', elevation: 427 },
  { id: 'rj009', city: 'Alwar', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.5528, longitude: 76.6346, population: 341383, district: 'Alwar', type: 'tier3', elevation: 267 },
  { id: 'rj010', city: 'Bharatpur', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.2005, longitude: 77.4969, population: 252342, district: 'Bharatpur', type: 'tier3', elevation: 196 },
  { id: 'rj011', city: 'Pali', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.7685, longitude: 73.3231, population: 229962, district: 'Pali', type: 'tier3', elevation: 214 },
  { id: 'rj012', city: 'Tonk', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.1693, longitude: 75.7855, population: 165294, district: 'Tonk', type: 'tier3', elevation: 289 },
  { id: 'rj013', city: 'Udaipur', state: 'Rajasthan', stateCode: 'RJ', latitude: 24.5854, longitude: 73.7125, population: 451100, district: 'Udaipur', type: 'tier2', elevation: 598 },
  { id: 'rj014', city: 'Kota', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.2138, longitude: 75.8648, population: 1001694, district: 'Kota', type: 'tier1', elevation: 271 },
  { id: 'rj015', city: 'Ganganagar', state: 'Rajasthan', stateCode: 'RJ', latitude: 29.0744, longitude: 73.8783, population: 239156, district: 'Sri Ganganagar', type: 'tier3', elevation: 166 },
  { id: 'rj016', city: 'Hanumangarh', state: 'Rajasthan', stateCode: 'RJ', latitude: 29.5797, longitude: 74.3219, population: 150062, district: 'Hanumangarh', type: 'tier3', elevation: 177 },
  { id: 'rj017', city: 'Rajsamand', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.0667, longitude: 73.8847, population: 116490, district: 'Rajsamand', type: 'tier3', elevation: 577 },
  { id: 'rj018', city: 'Dungarpur', state: 'Rajasthan', stateCode: 'RJ', latitude: 23.8433, longitude: 73.7147, population: 138877, district: 'Dungarpur', type: 'tier3', elevation: 225 },
  { id: 'rj019', city: 'Jaisalmer', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.9157, longitude: 70.9083, population: 65018, district: 'Jaisalmer', type: 'tier3', elevation: 229 },
  { id: 'rj020', city: 'Chittorgarh', state: 'Rajasthan', stateCode: 'RJ', latitude: 24.8887, longitude: 74.6269, population: 126418, district: 'Chittorgarh', type: 'tier3', elevation: 394 },

  // Andhra Pradesh
  { id: 'ap001', city: 'Visakhapatnam', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 17.6868, longitude: 83.2185, population: 2035922, district: 'Visakhapatnam', type: 'tier1', elevation: 45 },
  { id: 'ap001a', city: 'Vizag', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 17.6868, longitude: 83.2185, population: 2035922, district: 'Visakhapatnam', type: 'tier1', elevation: 45 },
  { id: 'ap002', city: 'Vijayawada', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.5062, longitude: 80.6480, population: 1048240, district: 'Krishna', type: 'tier1', elevation: 11 },
  { id: 'ap003', city: 'Guntur', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.3067, longitude: 80.4365, population: 743354, district: 'Guntur', type: 'tier2', elevation: 30 },
  { id: 'ap004', city: 'Nellore', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 14.4429, longitude: 79.9866, population: 558548, district: 'Nellore', type: 'tier2', elevation: 19 },
  { id: 'ap005', city: 'Kurnool', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 15.8281, longitude: 78.0373, population: 484327, district: 'Kurnool', type: 'tier2', elevation: 274 },
  { id: 'ap006', city: 'Rajahmundry', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 17.0005, longitude: 81.7778, population: 341831, district: 'East Godavari', type: 'tier3', elevation: 46 },
  { id: 'ap007', city: 'Tirupati', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 13.6288, longitude: 79.4192, population: 309430, district: 'Chittoor', type: 'tier3', elevation: 162 },
  { id: 'ap008', city: 'Kakinada', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.9891, longitude: 82.2475, population: 443028, district: 'East Godavari', type: 'tier2', elevation: 8 },
  { id: 'ap009', city: 'Anantapur', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 14.6805, longitude: 77.6001, population: 267004, district: 'Anantapur', type: 'tier3', elevation: 335 },
  { id: 'ap010', city: 'Eluru', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.7070, longitude: 81.1055, population: 283648, district: 'West Godavari', type: 'tier3', elevation: 17 },
  { id: 'ap011', city: 'Ongole', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 15.5064, longitude: 80.0474, population: 214414, district: 'Prakasam', type: 'tier3', elevation: 10 },
  { id: 'ap012', city: 'Nizamabad', state: 'Telangana', stateCode: 'TS', latitude: 18.6725, longitude: 78.0920, population: 311464, district: 'Nizamabad', type: 'tier3', elevation: 416 },
  { id: 'ap013', city: 'Vizianagaram', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 18.1167, longitude: 83.4167, population: 234437, district: 'Vizianagaram', type: 'tier3', elevation: 10 },
  { id: 'ap014', city: 'Proddatur', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 14.7500, longitude: 78.5500, population: 217895, district: 'YSR Kadapa', type: 'tier3', elevation: 159 },
  { id: 'ap015', city: 'Machilipatnam', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.1844, longitude: 81.1364, population: 170019, district: 'Krishna', type: 'tier3', elevation: 14 },
  { id: 'ap016', city: 'Malkapuram', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.5062, longitude: 80.6480, population: 95423, district: 'Krishna', type: 'tier3', elevation: 11 },

  // Telangana
  { id: 'ts001', city: 'Hyderabad', state: 'Telangana', stateCode: 'TS', latitude: 17.3850, longitude: 78.4867, population: 6809970, district: 'Hyderabad', type: 'metro', elevation: 505 },
  { id: 'ts002', city: 'Warangal', state: 'Telangana', stateCode: 'TS', latitude: 17.9689, longitude: 79.5941, population: 830281, district: 'Warangal', type: 'tier2', elevation: 302 },
  { id: 'ts003', city: 'Nizamabad', state: 'Telangana', stateCode: 'TS', latitude: 18.6725, longitude: 78.0920, population: 311464, district: 'Nizamabad', type: 'tier3', elevation: 416 },
  { id: 'ts004', city: 'Karimnagar', state: 'Telangana', stateCode: 'TS', latitude: 18.4386, longitude: 79.1288, population: 297447, district: 'Karimnagar', type: 'tier3', elevation: 264 },
  { id: 'ts005', city: 'Khammam', state: 'Telangana', stateCode: 'TS', latitude: 17.2473, longitude: 80.1514, population: 279836, district: 'Khammam', type: 'tier3', elevation: 107 },
  { id: 'ts006', city: 'Ramagundam', state: 'Telangana', stateCode: 'TS', latitude: 18.8001, longitude: 79.4520, population: 229632, district: 'Peddapalli', type: 'tier3', elevation: 168 },
  { id: 'ts007', city: 'Mahbubnagar', state: 'Telangana', stateCode: 'TS', latitude: 16.7399, longitude: 77.9831, population: 210143, district: 'Mahabubnagar', type: 'tier3', elevation: 498 },
  { id: 'ts008', city: 'Nalgonda', state: 'Telangana', stateCode: 'TS', latitude: 17.0587, longitude: 79.2673, population: 232521, district: 'Nalgonda', type: 'tier3', elevation: 421 },
  { id: 'ts009', city: 'Sangareddy', state: 'Telangana', stateCode: 'TS', latitude: 17.6167, longitude: 78.0833, population: 164031, district: 'Sangareddy', type: 'tier3', elevation: 536 },
  { id: 'ts010', city: 'Siddipet', state: 'Telangana', stateCode: 'TS', latitude: 18.1000, longitude: 78.8500, population: 117064, district: 'Medak', type: 'tier3', elevation: 621 },
  { id: 'ts011', city: 'Malkapuram', state: 'Telangana', stateCode: 'TS', latitude: 17.3545, longitude: 78.4520, population: 85623, district: 'Medak', type: 'tier3', elevation: 478 },

  // Madhya Pradesh
  { id: 'mp001', city: 'Indore', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 22.7196, longitude: 75.8577, population: 1964446, district: 'Indore', type: 'tier1', elevation: 553 },
  { id: 'mp002', city: 'Bhopal', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.2599, longitude: 77.4126, population: 1797341, district: 'Bhopal', type: 'tier1', elevation: 527 },
  { id: 'mp003', city: 'Jabalpur', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.1815, longitude: 79.9864, population: 1267848, district: 'Jabalpur', type: 'tier1', elevation: 312 },
  { id: 'mp004', city: 'Gwalior', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 26.2124, longitude: 78.1772, population: 1069246, district: 'Gwalior', type: 'tier1', elevation: 197 },
  { id: 'mp005', city: 'Ujjain', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.1828, longitude: 75.7770, population: 515215, district: 'Ujjain', type: 'tier2', elevation: 492 },
  { id: 'mp006', city: 'Sagar', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.8389, longitude: 78.7398, population: 371730, district: 'Sagar', type: 'tier3', elevation: 510 },
  { id: 'mp007', city: 'Dewas', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 22.9669, longitude: 76.0661, population: 289433, district: 'Dewas', type: 'tier3', elevation: 598 },
  { id: 'mp008', city: 'Satna', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 24.5834, longitude: 80.8263, population: 280222, district: 'Satna', type: 'tier3', elevation: 318 },
  { id: 'mp009', city: 'Ratlam', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.3307, longitude: 75.0369, population: 264910, district: 'Ratlam', type: 'tier3', elevation: 480 },
  { id: 'mp010', city: 'Rewa', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 24.5320, longitude: 81.2989, population: 236371, district: 'Rewa', type: 'tier3', elevation: 307 },
  { id: 'mp011', city: 'Murwara', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 21.7706, longitude: 75.8897, population: 236870, district: 'Murwara', type: 'tier3', elevation: 456 },
  { id: 'mp012', city: 'Singrauli', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 24.2001, longitude: 82.5888, population: 220257, district: 'Singrauli', type: 'tier3', elevation: 402 },
  { id: 'mp013', city: 'Burhanpur', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 21.5204, longitude: 76.2344, population: 209882, district: 'Burhanpur', type: 'tier3', elevation: 312 },
  { id: 'mp014', city: 'Khandwa', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 21.8252, longitude: 76.2351, population: 200748, district: 'Khandwa', type: 'tier3', elevation: 313 },
  { id: 'mp015', city: 'Morena', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 26.4896, longitude: 77.9739, population: 200482, district: 'Morena', type: 'tier3', elevation: 177 },

  // Punjab
  { id: 'pb001', city: 'Ludhiana', state: 'Punjab', stateCode: 'PB', latitude: 30.9010, longitude: 75.8573, population: 1618799, district: 'Ludhiana', type: 'tier1', elevation: 247 },
  { id: 'pb002', city: 'Amritsar', state: 'Punjab', stateCode: 'PB', latitude: 31.6340, longitude: 74.8723, population: 1157170, district: 'Amritsar', type: 'tier1', elevation: 234 },
  { id: 'pb003', city: 'Jalandhar', state: 'Punjab', stateCode: 'PB', latitude: 31.3260, longitude: 75.5764, population: 862196, district: 'Jalandhar', type: 'tier2', elevation: 228 },
  { id: 'pb004', city: 'Patiala', state: 'Punjab', stateCode: 'PB', latitude: 30.3398, longitude: 76.3869, population: 444896, district: 'Patiala', type: 'tier2', elevation: 350 },
  { id: 'pb005', city: 'Bathinda', state: 'Punjab', stateCode: 'PB', latitude: 30.2097, longitude: 74.9455, population: 285813, district: 'Bathinda', type: 'tier3', elevation: 201 },
  { id: 'pb006', city: 'Mohali', state: 'Punjab', stateCode: 'PB', latitude: 30.6788, longitude: 76.7350, population: 212938, district: 'SAS Nagar', type: 'tier3', elevation: 297 },
  { id: 'pb007', city: 'Pathankot', state: 'Punjab', stateCode: 'PB', latitude: 32.2644, longitude: 75.6425, population: 159909, district: 'Pathankot', type: 'tier3', elevation: 332 },
  { id: 'pb008', city: 'Moga', state: 'Punjab', stateCode: 'PB', latitude: 30.8170, longitude: 75.1652, population: 159897, district: 'Moga', type: 'tier3', elevation: 217 },
  { id: 'pb009', city: 'Abohar', state: 'Punjab', stateCode: 'PB', latitude: 30.1456, longitude: 74.1961, population: 145238, district: 'Fazilka', type: 'tier3', elevation: 188 },
  { id: 'pb010', city: 'Batala', state: 'Punjab', stateCode: 'PB', latitude: 31.8167, longitude: 75.2000, population: 158404, district: 'Gurdaspur', type: 'tier3', elevation: 249 },
  { id: 'pb011', city: 'Phagwara', state: 'Punjab', stateCode: 'PB', latitude: 31.1833, longitude: 75.7667, population: 122894, district: 'Kapurthala', type: 'tier3', elevation: 234 },
  { id: 'pb012', city: 'Muktsar', state: 'Punjab', stateCode: 'PB', latitude: 30.4711, longitude: 74.5178, population: 117085, district: 'Sri Muktsar Sahib', type: 'tier3', elevation: 201 },
  { id: 'pb013', city: 'Barnala', state: 'Punjab', stateCode: 'PB', latitude: 30.3753, longitude: 75.5375, population: 116449, district: 'Barnala', type: 'tier3', elevation: 227 },
  { id: 'pb014', city: 'Firozpur', state: 'Punjab', stateCode: 'PB', latitude: 30.4167, longitude: 74.6000, population: 110891, district: 'Firozpur', type: 'tier3', elevation: 208 },
  { id: 'pb015', city: 'Faridkot', state: 'Punjab', stateCode: 'PB', latitude: 30.6806, longitude: 74.8306, population: 101577, district: 'Faridkot', type: 'tier3', elevation: 196 },

  // Haryana
  { id: 'hr001', city: 'Gurgaon', state: 'Haryana', stateCode: 'HR', latitude: 28.4595, longitude: 77.0266, population: 876824, district: 'Gurgaon', type: 'tier1', elevation: 217 },
  { id: 'hr002', city: 'Faridabad', state: 'Haryana', stateCode: 'HR', latitude: 28.4089, longitude: 77.3178, population: 1404971, district: 'Faridabad', type: 'tier1', elevation: 198 },
  { id: 'hr003', city: 'Panipat', state: 'Haryana', stateCode: 'HR', latitude: 29.3909, longitude: 76.9695, population: 444824, district: 'Panipat', type: 'tier2', elevation: 219 },
  { id: 'hr004', city: 'Karnal', state: 'Haryana', stateCode: 'HR', latitude: 29.6804, longitude: 76.9907, population: 286827, district: 'Karnal', type: 'tier3', elevation: 228 },
  { id: 'hr005', city: 'Sonipat', state: 'Haryana', stateCode: 'HR', latitude: 28.9876, longitude: 77.0210, population: 278149, district: 'Sonipat', type: 'tier3', elevation: 225 },
  { id: 'hr006', city: 'Rohtak', state: 'Haryana', stateCode: 'HR', latitude: 28.8943, longitude: 76.5805, population: 374292, district: 'Rohtak', type: 'tier2', elevation: 215 },
  { id: 'hr007', city: 'Hisar', state: 'Haryana', stateCode: 'HR', latitude: 29.1492, longitude: 75.7217, population: 301383, district: 'Hisar', type: 'tier3', elevation: 215 },
  { id: 'hr008', city: 'Ambala', state: 'Haryana', stateCode: 'HR', latitude: 30.3782, longitude: 76.7842, population: 207934, district: 'Ambala', type: 'tier3', elevation: 264 },
  { id: 'hr009', city: 'Yamunanagar', state: 'Haryana', stateCode: 'HR', latitude: 30.1341, longitude: 77.2869, population: 216718, district: 'Yamunanagar', type: 'tier3', elevation: 255 },
  { id: 'hr010', city: 'Panchkula', state: 'Haryana', stateCode: 'HR', latitude: 30.6942, longitude: 76.8603, population: 211355, district: 'Panchkula', type: 'tier3', elevation: 321 },
  { id: 'hr011', city: 'Bhiwani', state: 'Haryana', stateCode: 'HR', latitude: 28.1403, longitude: 76.1303, population: 197662, district: 'Bhiwani', type: 'tier3', elevation: 225 },
  { id: 'hr012', city: 'Sirsa', state: 'Haryana', stateCode: 'HR', latitude: 29.5403, longitude: 75.0233, population: 182534, district: 'Sirsa', type: 'tier3', elevation: 205 },
  { id: 'hr013', city: 'Kurukshetra', state: 'Haryana', stateCode: 'HR', latitude: 29.9697, longitude: 76.8450, population: 160416, district: 'Kurukshetra', type: 'tier3', elevation: 232 },
  { id: 'hr014', city: 'Kaithal', state: 'Haryana', stateCode: 'HR', latitude: 29.8012, longitude: 76.3949, population: 144916, district: 'Kaithal', type: 'tier3', elevation: 238 },

  // Bihar
  { id: 'br001', city: 'Patna', state: 'Bihar', stateCode: 'BR', latitude: 25.5941, longitude: 85.1376, population: 1684222, district: 'Patna', type: 'tier1', elevation: 53 },
  { id: 'br002', city: 'Gaya', state: 'Bihar', stateCode: 'BR', latitude: 24.7887, longitude: 84.9911, population: 468614, district: 'Gaya', type: 'tier2', elevation: 102 },
  { id: 'br003', city: 'Bhagalpur', state: 'Bihar', stateCode: 'BR', latitude: 25.2558, longitude: 86.9916, population: 410210, district: 'Bhagalpur', type: 'tier2', elevation: 46 },
  { id: 'br004', city: 'Muzaffarpur', state: 'Bihar', stateCode: 'BR', latitude: 26.1226, longitude: 85.3905, population: 352046, district: 'Muzaffarpur', type: 'tier2', elevation: 60 },
  { id: 'br005', city: 'Purnia', state: 'Bihar', stateCode: 'BR', latitude: 25.7810, longitude: 87.4765, population: 282248, district: 'Purnia', type: 'tier3', elevation: 36 },
  { id: 'br006', city: 'Darbhanga', state: 'Bihar', stateCode: 'BR', latitude: 26.1665, longitude: 85.9040, population: 294616, district: 'Darbhanga', type: 'tier3', elevation: 48 },
  { id: 'br007', city: 'Bihar Sharif', state: 'Bihar', stateCode: 'BR', latitude: 25.1977, longitude: 85.5253, population: 297269, district: 'Nalanda', type: 'tier3', elevation: 52 },
  { id: 'br008', city: 'Ara', state: 'Bihar', stateCode: 'BR', latitude: 25.5603, longitude: 84.6663, population: 261099, district: 'Bhojpur', type: 'tier3', elevation: 61 },
  { id: 'br009', city: 'Munger', state: 'Bihar', stateCode: 'BR', latitude: 25.3756, longitude: 86.8720, population: 205133, district: 'Munger', type: 'tier3', elevation: 45 },
  { id: 'br010', city: 'Chhapra', state: 'Bihar', stateCode: 'BR', latitude: 25.7956, longitude: 84.7279, population: 202352, district: 'Saran', type: 'tier3', elevation: 36 },
  { id: 'br011', city: 'Katihar', state: 'Bihar', stateCode: 'BR', latitude: 25.5374, longitude: 87.2800, population: 240565, district: 'Katihar', type: 'tier3', elevation: 20 },
  { id: 'br012', city: 'Samastipur', state: 'Bihar', stateCode: 'BR', latitude: 26.7365, longitude: 85.8506, population: 254165, district: 'Samastipur', type: 'tier3', elevation: 34 },
  { id: 'br013', city: 'Begusarai', state: 'Bihar', stateCode: 'BR', latitude: 25.4167, longitude: 86.1250, population: 251090, district: 'Begusarai', type: 'tier3', elevation: 41 },
  { id: 'br014', city: 'Siwan', state: 'Bihar', stateCode: 'BR', latitude: 26.1756, longitude: 84.3569, population: 135496, district: 'Siwan', type: 'tier3', elevation: 77 },
  { id: 'br015', city: 'Dehri-on-Sone', state: 'Bihar', stateCode: 'BR', latitude: 24.8667, longitude: 84.8500, population: 137231, district: 'Rohtas', type: 'tier3', elevation: 99 },

  // Odisha
  { id: 'or001', city: 'Bhubaneswar', state: 'Odisha', stateCode: 'OR', latitude: 20.2961, longitude: 85.8245, population: 837737, district: 'Khordha', type: 'tier1', elevation: 45 },
  { id: 'or002', city: 'Cuttack', state: 'Odisha', stateCode: 'OR', latitude: 20.4625, longitude: 85.8830, population: 610189, district: 'Cuttack', type: 'tier2', elevation: 14 },
  { id: 'or003', city: 'Rourkela', state: 'Odisha', stateCode: 'OR', latitude: 22.2519, longitude: 84.8484, population: 536450, district: 'Sundergarh', type: 'tier2', elevation: 224 },
  { id: 'or004', city: 'Puri', state: 'Odisha', stateCode: 'OR', latitude: 19.8126, longitude: 85.8308, population: 200698, district: 'Puri', type: 'tier3', elevation: 0 },
  { id: 'or005', city: 'Sambalpur', state: 'Odisha', stateCode: 'OR', latitude: 21.4661, longitude: 83.9760, population: 335761, district: 'Sambalpur', type: 'tier2', elevation: 135 },
  { id: 'or006', city: 'Berhampur', state: 'Odisha', stateCode: 'OR', latitude: 19.3066, longitude: 84.7986, population: 355658, district: 'Ganjam', type: 'tier2', elevation: 27 },
  { id: 'or007', city: 'Balasore', state: 'Odisha', stateCode: 'OR', latitude: 21.4944, longitude: 86.9336, population: 149830, district: 'Balasore', type: 'tier3', elevation: 19 },
  { id: 'or008', city: 'Bhadrak', state: 'Odisha', stateCode: 'OR', latitude: 20.7833, longitude: 86.7333, population: 150669, district: 'Bhadrak', type: 'tier3', elevation: 21 },
  { id: 'or009', city: 'Puri', state: 'Odisha', stateCode: 'OR', latitude: 19.8126, longitude: 85.8308, population: 200698, district: 'Puri', type: 'tier3', elevation: 0 },
  { id: 'or010', city: 'Rourkela', state: 'Odisha', stateCode: 'OR', latitude: 22.2519, longitude: 84.8484, population: 536450, district: 'Sundergarh', type: 'tier2', elevation: 224 },

  // Kerala
  { id: 'kl001', city: 'Thiruvananthapuram', state: 'Kerala', stateCode: 'KL', latitude: 8.5241, longitude: 76.9366, population: 957730, district: 'Thiruvananthapuram', type: 'tier1', elevation: 4 },
  { id: 'kl002', city: 'Kochi', state: 'Kerala', stateCode: 'KL', latitude: 9.9674, longitude: 76.2455, population: 602046, district: 'Ernakulam', type: 'tier1', elevation: 4 },
  { id: 'kl003', city: 'Kozhikode', state: 'Kerala', stateCode: 'KL', latitude: 11.2588, longitude: 75.7804, population: 432094, district: 'Kozhikode', type: 'tier2', elevation: 5 },
  { id: 'kl004', city: 'Thrissur', state: 'Kerala', stateCode: 'KL', latitude: 10.5276, longitude: 76.2144, population: 315596, district: 'Thrissur', type: 'tier2', elevation: 2 },
  { id: 'kl005', city: 'Kollam', state: 'Kerala', stateCode: 'KL', latitude: 8.8804, longitude: 76.5950, population: 348657, district: 'Kollam', type: 'tier2', elevation: 3 },
  { id: 'kl006', city: 'Alappuzha', state: 'Kerala', stateCode: 'KL', latitude: 9.4981, longitude: 76.3388, population: 240226, district: 'Alappuzha', type: 'tier3', elevation: 0 },
  { id: 'kl007', city: 'Kannur', state: 'Kerala', stateCode: 'KL', latitude: 11.8745, longitude: 75.3704, population: 232876, district: 'Kannur', type: 'tier3', elevation: 0 },
  { id: 'kl008', city: 'Kottayam', state: 'Kerala', stateCode: 'KL', latitude: 9.5858, longitude: 76.5208, population: 128932, district: 'Kottayam', type: 'tier3', elevation: 3 },
  { id: 'kl009', city: 'Kasaragod', state: 'Kerala', stateCode: 'KL', latitude: 12.4994, longitude: 74.8444, population: 130183, district: 'Kasaragod', type: 'tier3', elevation: 9 },
  { id: 'kl010', city: 'Malappuram', state: 'Kerala', stateCode: 'KL', latitude: 10.9889, longitude: 76.0750, population: 170036, district: 'Malappuram', type: 'tier3', elevation: 14 },

  // Jharkhand
  { id: 'jh001', city: 'Jamshedpur', state: 'Jharkhand', stateCode: 'JH', latitude: 22.8046, longitude: 86.2021, population: 1337873, district: 'East Singhbhum', type: 'tier1', elevation: 135 },
  { id: 'jh002', city: 'Ranchi', state: 'Jharkhand', stateCode: 'JH', latitude: 23.3441, longitude: 85.3096, population: 1073690, district: 'Ranchi', type: 'tier1', elevation: 629 },
  { id: 'jh003', city: 'Dhanbad', state: 'Jharkhand', stateCode: 'JH', latitude: 23.7957, longitude: 86.4304, population: 1162047, district: 'Dhanbad', type: 'tier1', elevation: 201 },
  { id: 'jh004', city: 'Bokaro Steel City', state: 'Jharkhand', stateCode: 'JH', latitude: 23.6670, longitude: 86.1510, population: 564319, district: 'Bokaro', type: 'tier2', elevation: 234 },
  { id: 'jh005', city: 'Deoghar', state: 'Jharkhand', stateCode: 'JH', latitude: 24.4926, longitude: 86.7039, population: 203123, district: 'Deoghar', type: 'tier3', elevation: 254 },
  { id: 'jh006', city: 'Phusro', state: 'Jharkhand', stateCode: 'JH', latitude: 23.6806, longitude: 85.6333, population: 185299, district: 'Bokaro', type: 'tier3', elevation: 210 },
  { id: 'jh007', city: 'Hazaribagh', state: 'Jharkhand', stateCode: 'JH', latitude: 23.9967, longitude: 85.5833, population: 153062, district: 'Hazaribagh', type: 'tier3', elevation: 365 },
  { id: 'jh008', city: 'Giridih', state: 'Jharkhand', stateCode: 'JH', latitude: 24.1833, longitude: 86.3000, population: 132209, district: 'Giridih', type: 'tier3', elevation: 289 },
  { id: 'jh009', city: 'Ramgarh', state: 'Jharkhand', stateCode: 'JH', latitude: 23.6167, longitude: 85.5167, population: 109088, district: 'Ramgarh', type: 'tier3', elevation: 305 },
  { id: 'jh010', city: 'Koderma', state: 'Jharkhand', stateCode: 'JH', latitude: 24.4500, longitude: 85.5333, population: 105431, district: 'Koderma', type: 'tier3', elevation: 393 },

  // Assam
  { id: 'as001', city: 'Guwahati', state: 'Assam', stateCode: 'AS', latitude: 26.1445, longitude: 91.7362, population: 967878, district: 'Kamrup Metropolitan', type: 'tier1', elevation: 55 },
  { id: 'as002', city: 'Silchar', state: 'Assam', stateCode: 'AS', latitude: 24.8317, longitude: 92.7981, population: 229136, district: 'Cachar', type: 'tier3', elevation: 22 },
  { id: 'as003', city: 'Dibrugarh', state: 'Assam', stateCode: 'AS', latitude: 27.4728, longitude: 94.9120, population: 154296, district: 'Dibrugarh', type: 'tier3', elevation: 118 },
  { id: 'as004', city: 'Jorhat', state: 'Assam', stateCode: 'AS', latitude: 26.7406, longitude: 94.2019, population: 219138, district: 'Jorhat', type: 'tier3', elevation: 94 },
  { id: 'as005', city: 'Nagaon', state: 'Assam', stateCode: 'AS', latitude: 26.3486, longitude: 92.6834, population: 147233, district: 'Nagaon', type: 'tier3', elevation: 57 },
  { id: 'as006', city: 'Tinsukia', state: 'Assam', stateCode: 'AS', latitude: 27.4833, longitude: 95.3667, population: 132839, district: 'Tinsukia', type: 'tier3', elevation: 123 },
  { id: 'as007', city: 'Bongaigaon', state: 'Assam', stateCode: 'AS', latitude: 26.4833, longitude: 90.5667, population: 109832, district: 'Bongaigaon', type: 'tier3', elevation: 42 },
  { id: 'as008', city: 'Dhubri', state: 'Assam', stateCode: 'AS', latitude: 26.4667, longitude: 89.8167, population: 92377, district: 'Dhubri', type: 'tier3', elevation: 30 },
  { id: 'as009', city: 'Diphu', state: 'Assam', stateCode: 'AS', latitude: 25.8333, longitude: 93.7333, population: 62216, district: 'Karbi Anglong', type: 'tier3', elevation: 180 },
  { id: 'as010', city: 'Lakhimpur', state: 'Assam', stateCode: 'AS', latitude: 27.2333, longitude: 94.1167, population: 105437, district: 'Lakhimpur', type: 'tier3', elevation: 111 },

  // Chhattisgarh
  { id: 'cg001', city: 'Raipur', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.2514, longitude: 81.6296, population: 1005656, district: 'Raipur', type: 'tier1', elevation: 298 },
  { id: 'cg002', city: 'Bhilai', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.2145, longitude: 81.4141, population: 625137, district: 'Durg', type: 'tier2', elevation: 297 },
  { id: 'cg003', city: 'Bilaspur', state: 'Chhattisgarh', stateCode: 'CG', latitude: 22.0797, longitude: 82.1591, population: 455744, district: 'Bilaspur', type: 'tier2', elevation: 262 },
  { id: 'cg004', city: 'Durg', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.1910, longitude: 81.2849, population: 268679, district: 'Durg', type: 'tier3', elevation: 307 },
  { id: 'cg005', city: 'Korba', state: 'Chhattisgarh', stateCode: 'CG', latitude: 22.3518, longitude: 82.6899, population: 299461, district: 'Korba', type: 'tier3', elevation: 304 },
  { id: 'cg006', city: 'Raigarh', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.8667, longitude: 83.4000, population: 137291, district: 'Raigarh', type: 'tier3', elevation: 215 },
  { id: 'cg007', city: 'Rajnandgaon', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.9333, longitude: 81.0333, population: 153369, district: 'Rajnandgaon', type: 'tier3', elevation: 309 },
  { id: 'cg008', city: 'Bhilai', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.2145, longitude: 81.4141, population: 625137, district: 'Durg', type: 'tier2', elevation: 297 },
  { id: 'cg009', city: 'Ambikapur', state: 'Chhattisgarh', stateCode: 'CG', latitude: 23.0667, longitude: 83.2000, population: 112449, district: 'Ambikapur', type: 'tier3', elevation: 278 },
  { id: 'cg010', city: 'Janjgir-Champa', state: 'Chhattisgarh', stateCode: 'CG', latitude: 22.0833, longitude: 82.5667, population: 132209, district: 'Janjgir-Champa', type: 'tier3', elevation: 305 },

  // Union Territories
  { id: 'ch001', city: 'Chandigarh', state: 'Chandigarh', stateCode: 'CH', latitude: 30.7333, longitude: 76.7794, population: 960787, district: 'Chandigarh', type: 'tier1', elevation: 321 },
  { id: 'py001', city: 'Pondicherry', state: 'Puducherry', stateCode: 'PY', latitude: 11.9318, longitude: 79.8298, population: 657209, district: 'Puducherry', type: 'tier2', elevation: 3 },
  { id: 'ga001', city: 'Panaji', state: 'Goa', stateCode: 'GA', latitude: 15.4909, longitude: 73.8278, population: 114409, district: 'North Goa', type: 'tier3', elevation: 7 },
  { id: 'hp001', city: 'Shimla', state: 'Himachal Pradesh', stateCode: 'HP', latitude: 31.1048, longitude: 77.1734, population: 169578, district: 'Shimla', type: 'tier3', elevation: 2202 },
  { id: 'jk001', city: 'Srinagar', state: 'Jammu & Kashmir', stateCode: 'JK', latitude: 34.0837, longitude: 74.7973, population: 1187584, district: 'Srinagar', type: 'tier2', elevation: 1585 },
  { id: 'jk002', city: 'Jammu', state: 'Jammu & Kashmir', stateCode: 'JK', latitude: 32.7266, longitude: 74.8570, population: 568419, district: 'Jammu', type: 'tier2', elevation: 327 },
  { id: 'ut001', city: 'Dehradun', state: 'Uttarakhand', stateCode: 'UT', latitude: 30.3165, longitude: 78.0322, population: 578420, district: 'Dehradun', type: 'tier2', elevation: 438 },
  { id: 'ut002', city: 'Haridwar', state: 'Uttarakhand', stateCode: 'UT', latitude: 29.9457, longitude: 78.1642, population: 228842, district: 'Haridwar', type: 'tier3', elevation: 314 },
  { id: 'sk001', city: 'Gangtok', state: 'Sikkim', stateCode: 'SK', latitude: 27.3368, longitude: 88.6065, population: 100096, district: 'Gangtok', type: 'tier3', elevation: 1650 },
  { id: 'mz001', city: 'Aizawl', state: 'Mizoram', stateCode: 'MZ', latitude: 23.7212, longitude: 92.6171, population: 291822, district: 'Aizawl', type: 'tier3', elevation: 1132 },
  { id: 'nl001', city: 'Kohima', state: 'Nagaland', stateCode: 'NL', latitude: 25.6701, longitude: 94.1078, population: 99038, district: 'Kohima', type: 'tier3', elevation: 1261 },
  { id: 'mn001', city: 'Imphal', state: 'Manipur', stateCode: 'MN', latitude: 24.8170, longitude: 93.9368, population: 264986, district: 'Imphal', type: 'tier3', elevation: 786 },
  { id: 'ar001', city: 'Itanagar', state: 'Arunachal Pradesh', stateCode: 'AR', latitude: 27.0844, longitude: 93.6053, population: 47587, district: 'Papum Pare', type: 'tier3', elevation: 440 },
  { id: 'tr001', city: 'Agartala', state: 'Tripura', stateCode: 'TR', latitude: 23.8314, longitude: 91.2868, population: 400004, district: 'West Tripura', type: 'tier3', elevation: 16 }
];

// Helper functions for dataset operations
export const searchCitiesDataset = (query: string): IndianCityDataset[] => {
  if (!query || query.length < 2) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  
  // Common city nicknames and abbreviations mapping
  const cityAliases: { [key: string]: string } = {
    'vizag': 'visakhapatnam',
    'hyd': 'hyderabad',
    'bangalore': 'bengaluru',
    'blr': 'bengaluru',
    'delhi': 'new delhi',
    'mumbai': 'mumbai',
    'bombay': 'mumbai',
    'kolkata': 'kolkata',
    'calcutta': 'kolkata',
    'chennai': 'chennai',
    'madras': 'chennai',
    'bengaluru': 'bengaluru',
    'pune': 'pune',
    'poona': 'pune',
    'ahmedabad': 'ahmedabad',
    'amdavad': 'ahmedabad',
    'jaipur': 'jaipur',
    'pink city': 'jaipur',
    'lucknow': 'lucknow',
    'city of nawabs': 'lucknow',
    'coimbatore': 'coimbatore',
    'kovai': 'coimbatore'
  };
  
  // Check if query is a known nickname/abbreviation
  const aliasedCity = cityAliases[lowerQuery];
  if (aliasedCity) {
    const aliasMatches = indianCitiesDataset.filter(city => 
      city.city.toLowerCase() === aliasedCity
    );
    if (aliasMatches.length > 0) {
      return aliasMatches.slice(0, 5);
    }
  }
  
  // First, find exact matches (highest priority)
  const exactMatches = indianCitiesDataset.filter(city => 
    city.city.toLowerCase() === lowerQuery
  );
  
  if (exactMatches.length > 0) {
    return exactMatches.slice(0, 5); // Return exact matches first
  }
  
  // Then find partial matches, prioritizing city name matches
  const cityMatches = indianCitiesDataset.filter(city => 
    city.city.toLowerCase().includes(lowerQuery)
  );
  
  if (cityMatches.length > 0) {
    return cityMatches.slice(0, 10);
  }
  
  // Finally, search in state and district names
  const otherMatches = indianCitiesDataset.filter(city => 
    city.state.toLowerCase().includes(lowerQuery) ||
    city.stateCode.toLowerCase().includes(lowerQuery) ||
    city.district?.toLowerCase().includes(lowerQuery)
  );
  
  return otherMatches.slice(0, 15); // Limit to 15 results for performance
};

export const getCityById = (id: string): IndianCityDataset | undefined => {
  return indianCitiesDataset.find(city => city.id === id);
};

export const getCitiesByState = (stateCode: string): IndianCityDataset[] => {
  return indianCitiesDataset.filter(city => city.stateCode === stateCode);
};

export const getCitiesByType = (type: string): IndianCityDataset[] => {
  return indianCitiesDataset.filter(city => city.type === type);
};

export const getPopularCitiesDataset = (): IndianCityDataset[] => {
  return indianCitiesDataset.filter(city => city.type === 'metro' || city.type === 'tier1');
};

export const getNearestCity = (lat: number, lng: number): IndianCityDataset => {
  let nearest = indianCitiesDataset[0];
  let minDistance = Infinity;

  indianCitiesDataset.forEach(city => {
    const distance = Math.sqrt(
      Math.pow(lat - city.latitude, 2) + 
      Math.pow(lng - city.longitude, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      nearest = city;
    }
  });

  return nearest;
};

export const getAllStates = (): { code: string; name: string; cityCount: number }[] => {
  const stateMap = new Map();
  
  indianCitiesDataset.forEach(city => {
    if (!stateMap.has(city.stateCode)) {
      stateMap.set(city.stateCode, { code: city.stateCode, name: city.state, cityCount: 0 });
    }
    stateMap.get(city.stateCode)!.cityCount++;
  });
  
  return Array.from(stateMap.values()).sort((a, b) => a.name.localeCompare(b.name));
};

export const getAllDistricts = (): string[] => {
  const districts = new Set<string>();
  indianCitiesDataset.forEach(city => {
    if (city.district) districts.add(city.district);
  });
  return Array.from(districts).sort();
};

// Export for easy access
export default indianCitiesDataset;
