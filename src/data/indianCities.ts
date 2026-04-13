// Comprehensive database of all Indian cities organized by states
export interface IndianCity {
  name: string;
  state: string;
  stateCode: string;
  latitude: number;
  longitude: number;
  population?: number;
  type: 'metro' | 'tier1' | 'tier2' | 'tier3';
}

export const indianCities: IndianCity[] = [
  // Maharashtra
  { name: 'Mumbai', state: 'Maharashtra', stateCode: 'MH', latitude: 19.0760, longitude: 72.8777, population: 12442373, type: 'metro' },
  { name: 'Pune', state: 'Maharashtra', stateCode: 'MH', latitude: 18.5204, longitude: 73.8567, population: 3124458, type: 'tier1' },
  { name: 'Nagpur', state: 'Maharashtra', stateCode: 'MH', latitude: 21.1458, longitude: 79.0882, population: 2405665, type: 'tier2' },
  { name: 'Thane', state: 'Maharashtra', stateCode: 'MH', latitude: 19.2183, longitude: 72.9781, population: 1841488, type: 'tier1' },
  { name: 'Nashik', state: 'Maharashtra', stateCode: 'MH', latitude: 19.9975, longitude: 73.7898, population: 1486053, type: 'tier2' },
  { name: 'Aurangabad', state: 'Maharashtra', stateCode: 'MH', latitude: 19.8762, longitude: 75.3431, population: 1175116, type: 'tier2' },
  { name: 'Solapur', state: 'Maharashtra', stateCode: 'MH', latitude: 17.6599, longitude: 75.9064, population: 951558, type: 'tier2' },
  { name: 'Amravati', state: 'Maharashtra', stateCode: 'MH', latitude: 20.9333, longitude: 77.7533, population: 647057, type: 'tier2' },
  { name: 'Navi Mumbai', state: 'Maharashtra', stateCode: 'MH', latitude: 19.0330, longitude: 73.0297, population: 1120000, type: 'tier1' },
  { name: 'Kolhapur', state: 'Maharashtra', stateCode: 'MH', latitude: 16.7030, longitude: 74.2433, population: 549286, type: 'tier2' },

  // Delhi NCR
  { name: 'New Delhi', state: 'Delhi', stateCode: 'DL', latitude: 28.6139, longitude: 77.2090, population: 16787941, type: 'metro' },
  { name: 'Gurgaon', state: 'Haryana', stateCode: 'HR', latitude: 28.4595, longitude: 77.0266, population: 876824, type: 'tier1' },
  { name: 'Noida', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.5355, longitude: 77.3910, population: 637272, type: 'tier1' },
  { name: 'Faridabad', state: 'Haryana', stateCode: 'HR', latitude: 28.4089, longitude: 77.3178, population: 1404971, type: 'tier1' },
  { name: 'Ghaziabad', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.6692, longitude: 77.4538, population: 2375820, type: 'tier1' },

  // Karnataka
  { name: 'Bangalore', state: 'Karnataka', stateCode: 'KA', latitude: 12.9716, longitude: 77.5946, population: 8443675, type: 'metro' },
  { name: 'Mysore', state: 'Karnataka', stateCode: 'KA', latitude: 12.2958, longitude: 76.6394, population: 893062, type: 'tier2' },
  { name: 'Hubli-Dharwad', state: 'Karnataka', stateCode: 'KA', latitude: 15.4299, longitude: 75.0580, population: 943788, type: 'tier2' },
  { name: 'Mangalore', state: 'Karnataka', stateCode: 'KA', latitude: 12.9141, longitude: 74.8560, population: 488948, type: 'tier2' },
  { name: 'Belgaum', state: 'Karnataka', stateCode: 'KA', latitude: 15.8497, longitude: 74.4977, population: 488157, type: 'tier2' },
  { name: 'Gulbarga', state: 'Karnataka', stateCode: 'KA', latitude: 17.3455, longitude: 76.8446, population: 533587, type: 'tier2' },
  { name: 'Davanagere', state: 'Karnataka', stateCode: 'KA', latitude: 14.4647, longitude: 75.9230, population: 434971, type: 'tier3' },
  { name: 'Bellary', state: 'Karnataka', stateCode: 'KA', latitude: 15.1394, longitude: 76.9122, population: 410445, type: 'tier3' },
  { name: 'Bijapur', state: 'Karnataka', stateCode: 'KA', latitude: 16.8302, longitude: 75.7116, population: 327427, type: 'tier3' },
  { name: 'Shimoga', state: 'Karnataka', stateCode: 'KA', latitude: 13.9371, longitude: 75.5681, population: 322650, type: 'tier3' },

  // Tamil Nadu
  { name: 'Chennai', state: 'Tamil Nadu', stateCode: 'TN', latitude: 13.0827, longitude: 80.2707, population: 6810846, type: 'metro' },
  { name: 'Coimbatore', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.0168, longitude: 76.9558, population: 1050721, type: 'tier1' },
  { name: 'Madurai', state: 'Tamil Nadu', stateCode: 'TN', latitude: 9.9252, longitude: 78.1198, population: 1561129, type: 'tier2' },
  { name: 'Tiruchirappalli', state: 'Tamil Nadu', stateCode: 'TN', latitude: 10.7905, longitude: 78.7047, population: 1022318, type: 'tier2' },
  { name: 'Salem', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.6645, longitude: 78.1460, population: 829267, type: 'tier2' },
  { name: 'Tirunelveli', state: 'Tamil Nadu', stateCode: 'TN', latitude: 8.7139, longitude: 77.7449, population: 473637, type: 'tier3' },
  { name: 'Tiruppur', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.1085, longitude: 77.3411, population: 877778, type: 'tier2' },
  { name: 'Vellore', state: 'Tamil Nadu', stateCode: 'TN', latitude: 12.9182, longitude: 79.1323, population: 484690, type: 'tier3' },
  { name: 'Erode', state: 'Tamil Nadu', stateCode: 'TN', latitude: 11.3410, longitude: 77.7172, population: 521891, type: 'tier3' },
  { name: 'Thoothukudi', state: 'Tamil Nadu', stateCode: 'TN', latitude: 8.7642, longitude: 78.1348, population: 411628, type: 'tier3' },

  // West Bengal
  { name: 'Kolkata', state: 'West Bengal', stateCode: 'WB', latitude: 22.5726, longitude: 88.3639, population: 4496694, type: 'metro' },
  { name: 'Howrah', state: 'West Bengal', stateCode: 'WB', latitude: 22.5958, longitude: 88.2636, population: 1078648, type: 'tier1' },
  { name: 'Durgapur', state: 'West Bengal', stateCode: 'WB', latitude: 23.5458, longitude: 87.3219, population: 566607, type: 'tier2' },
  { name: 'Siliguri', state: 'West Bengal', stateCode: 'WB', latitude: 26.7271, longitude: 88.3983, population: 513166, type: 'tier2' },
  { name: 'Asansol', state: 'West Bengal', stateCode: 'WB', latitude: 23.6851, longitude: 86.9650, population: 563917, type: 'tier2' },
  { name: 'Bardhaman', state: 'West Bengal', stateCode: 'WB', latitude: 23.2353, longitude: 87.8703, population: 314826, type: 'tier3' },
  { name: 'Malda', state: 'West Bengal', stateCode: 'WB', latitude: 25.0018, longitude: 88.1413, population: 399970, type: 'tier3' },
  { name: 'Kharagpur', state: 'West Bengal', stateCode: 'WB', latitude: 22.3427, longitude: 87.3319, population: 299683, type: 'tier3' },

  // Gujarat
  { name: 'Ahmedabad', state: 'Gujarat', stateCode: 'GJ', latitude: 23.0225, longitude: 72.5714, population: 5577940, type: 'metro' },
  { name: 'Surat', state: 'Gujarat', stateCode: 'GJ', latitude: 21.1702, longitude: 72.8311, population: 4467797, type: 'tier1' },
  { name: 'Vadodara', state: 'Gujarat', stateCode: 'GJ', latitude: 22.3072, longitude: 73.1812, population: 1670806, type: 'tier1' },
  { name: 'Rajkot', state: 'Gujarat', stateCode: 'GJ', latitude: 22.3039, longitude: 70.8022, population: 1286677, type: 'tier1' },
  { name: 'Bhavnagar', state: 'Gujarat', stateCode: 'GJ', latitude: 21.7645, longitude: 72.1519, population: 593368, type: 'tier2' },
  { name: 'Jamnagar', state: 'Gujarat', stateCode: 'GJ', latitude: 22.4707, longitude: 70.0634, population: 479920, type: 'tier2' },
  { name: 'Junagadh', state: 'Gujarat', stateCode: 'GJ', latitude: 21.5222, longitude: 70.4569, population: 319462, type: 'tier3' },
  { name: 'Gandhinagar', state: 'Gujarat', stateCode: 'GJ', latitude: 23.2156, longitude: 72.6369, population: 206167, type: 'tier3' },
  { name: 'Nadiad', state: 'Gujarat', stateCode: 'GJ', latitude: 22.6915, longitude: 72.8575, population: 218095, type: 'tier3' },
  { name: 'Anand', state: 'Gujarat', stateCode: 'GJ', latitude: 22.5555, longitude: 72.9287, population: 190271, type: 'tier3' },

  // Uttar Pradesh
  { name: 'Lucknow', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.8467, longitude: 80.9462, population: 2817105, type: 'tier1' },
  { name: 'Kanpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 26.4499, longitude: 80.3319, population: 2765348, type: 'tier1' },
  { name: 'Agra', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 27.1767, longitude: 78.0081, population: 1585704, type: 'tier1' },
  { name: 'Varanasi', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.3176, longitude: 82.9739, population: 1432280, type: 'tier1' },
  { name: 'Meerut', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.9841, longitude: 77.7064, population: 1305429, type: 'tier1' },
  { name: 'Allahabad', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 25.4358, longitude: 81.8463, population: 1112544, type: 'tier1' },
  { name: 'Bareilly', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.3670, longitude: 79.4304, population: 905655, type: 'tier2' },
  { name: 'Aligarh', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 27.8805, longitude: 78.0786, population: 874408, type: 'tier2' },
  { name: 'Moradabad', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 28.8356, longitude: 78.7769, population: 887871, type: 'tier2' },
  { name: 'Saharanpur', state: 'Uttar Pradesh', stateCode: 'UP', latitude: 30.0175, longitude: 77.5487, population: 705478, type: 'tier3' },

  // Rajasthan
  { name: 'Jaipur', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.9124, longitude: 75.7873, population: 3073350, type: 'tier1' },
  { name: 'Jodhpur', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.2389, longitude: 73.0243, population: 1037766, type: 'tier2' },
  { name: 'Kota', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.2138, longitude: 75.8648, population: 1001694, type: 'tier2' },
  { name: 'Bikaner', state: 'Rajasthan', stateCode: 'RJ', latitude: 28.0229, longitude: 73.3119, population: 644406, type: 'tier2' },
  { name: 'Ajmer', state: 'Rajasthan', stateCode: 'RJ', latitude: 26.4499, longitude: 74.6399, population: 542580, type: 'tier2' },
  { name: 'Udaipur', state: 'Rajasthan', stateCode: 'RJ', latitude: 24.5854, longitude: 73.7125, population: 451100, type: 'tier2' },
  { name: 'Bhilwara', state: 'Rajasthan', stateCode: 'RJ', latitude: 25.1444, longitude: 74.6362, population: 370639, type: 'tier3' },
  { name: 'Sikar', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.6139, longitude: 75.1399, population: 237432, type: 'tier3' },
  { name: 'Alwar', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.5528, longitude: 76.6346, population: 341383, type: 'tier3' },
  { name: 'Bharatpur', state: 'Rajasthan', stateCode: 'RJ', latitude: 27.2005, longitude: 77.4969, population: 252342, type: 'tier3' },

  // Andhra Pradesh
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 17.6868, longitude: 83.2185, population: 2035922, type: 'tier1' },
  { name: 'Vijayawada', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.5062, longitude: 80.6480, population: 1048240, type: 'tier1' },
  { name: 'Guntur', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.3067, longitude: 80.4365, population: 743354, type: 'tier2' },
  { name: 'Nellore', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 14.4429, longitude: 79.9866, population: 558548, type: 'tier2' },
  { name: 'Kurnool', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 15.8281, longitude: 78.0373, population: 484327, type: 'tier2' },
  { name: 'Rajahmundry', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 17.0005, longitude: 81.7778, population: 341831, type: 'tier3' },
  { name: 'Tirupati', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 13.6288, longitude: 79.4192, population: 309430, type: 'tier3' },
  { name: 'Kakinada', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.9891, longitude: 82.2475, population: 443028, type: 'tier3' },
  { name: 'Anantapur', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 14.6805, longitude: 77.6001, population: 267004, type: 'tier3' },
  { name: 'Eluru', state: 'Andhra Pradesh', stateCode: 'AP', latitude: 16.7070, longitude: 81.1055, population: 283648, type: 'tier3' },

  // Telangana
  { name: 'Hyderabad', state: 'Telangana', stateCode: 'TS', latitude: 17.3850, longitude: 78.4867, population: 6809970, type: 'metro' },
  { name: 'Warangal', state: 'Telangana', stateCode: 'TS', latitude: 17.9689, longitude: 79.5941, population: 830281, type: 'tier2' },
  { name: 'Nizamabad', state: 'Telangana', stateCode: 'TS', latitude: 18.6725, longitude: 78.0920, population: 311464, type: 'tier3' },
  { name: 'Karimnagar', state: 'Telangana', stateCode: 'TS', latitude: 18.4386, longitude: 79.1288, population: 297447, type: 'tier3' },
  { name: 'Khammam', state: 'Telangana', stateCode: 'TS', latitude: 17.2473, longitude: 80.1514, population: 279836, type: 'tier3' },
  { name: 'Ramagundam', state: 'Telangana', stateCode: 'TS', latitude: 18.8001, longitude: 79.4520, population: 229632, type: 'tier3' },
  { name: 'Mahbubnagar', state: 'Telangana', stateCode: 'TS', latitude: 16.7399, longitude: 77.9831, population: 210143, type: 'tier3' },

  // Madhya Pradesh
  { name: 'Indore', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 22.7196, longitude: 75.8577, population: 1964446, type: 'tier1' },
  { name: 'Bhopal', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.2599, longitude: 77.4126, population: 1797341, type: 'tier1' },
  { name: 'Jabalpur', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.1815, longitude: 79.9864, population: 1267848, type: 'tier1' },
  { name: 'Gwalior', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 26.2124, longitude: 78.1772, population: 1069246, type: 'tier1' },
  { name: 'Ujjain', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.1828, longitude: 75.7770, population: 515215, type: 'tier2' },
  { name: 'Sagar', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.8389, longitude: 78.7398, population: 371730, type: 'tier3' },
  { name: 'Dewas', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 22.9669, longitude: 76.0661, population: 289433, type: 'tier3' },
  { name: 'Satna', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 24.5834, longitude: 80.8263, population: 280222, type: 'tier3' },
  { name: 'Ratlam', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 23.3307, longitude: 75.0369, population: 264910, type: 'tier3' },
  { name: 'Rewa', state: 'Madhya Pradesh', stateCode: 'MP', latitude: 24.5320, longitude: 81.2989, population: 236371, type: 'tier3' },

  // Punjab
  { name: 'Ludhiana', state: 'Punjab', stateCode: 'PB', latitude: 30.9010, longitude: 75.8573, population: 1618799, type: 'tier1' },
  { name: 'Amritsar', state: 'Punjab', stateCode: 'PB', latitude: 31.6340, longitude: 74.8723, population: 1157170, type: 'tier1' },
  { name: 'Jalandhar', state: 'Punjab', stateCode: 'PB', latitude: 31.3260, longitude: 75.5764, population: 862196, type: 'tier2' },
  { name: 'Patiala', state: 'Punjab', stateCode: 'PB', latitude: 30.3398, longitude: 76.3869, population: 444896, type: 'tier2' },
  { name: 'Bathinda', state: 'Punjab', stateCode: 'PB', latitude: 30.2097, longitude: 74.9455, population: 285813, type: 'tier3' },
  { name: 'Mohali', state: 'Punjab', stateCode: 'PB', latitude: 30.6788, longitude: 76.7350, population: 212938, type: 'tier3' },
  { name: 'Pathankot', state: 'Punjab', stateCode: 'PB', latitude: 32.2644, longitude: 75.6425, population: 159909, type: 'tier3' },
  { name: 'Moga', state: 'Punjab', stateCode: 'PB', latitude: 30.8170, longitude: 75.1652, population: 159897, type: 'tier3' },

  // Haryana
  { name: 'Panipat', state: 'Haryana', stateCode: 'HR', latitude: 29.3909, longitude: 76.9695, population: 444824, type: 'tier2' },
  { name: 'Karnal', state: 'Haryana', stateCode: 'HR', latitude: 29.6804, longitude: 76.9907, population: 286827, type: 'tier3' },
  { name: 'Sonipat', state: 'Haryana', stateCode: 'HR', latitude: 28.9876, longitude: 77.0210, population: 278149, type: 'tier3' },
  { name: 'Rohtak', state: 'Haryana', stateCode: 'HR', latitude: 28.8943, longitude: 76.5805, population: 374292, type: 'tier3' },
  { name: 'Hisar', state: 'Haryana', stateCode: 'HR', latitude: 29.1492, longitude: 75.7217, population: 301383, type: 'tier3' },
  { name: 'Ambala', state: 'Haryana', stateCode: 'HR', latitude: 30.3782, longitude: 76.7842, population: 207934, type: 'tier3' },
  { name: 'Yamunanagar', state: 'Haryana', stateCode: 'HR', latitude: 30.1341, longitude: 77.2869, population: 216718, type: 'tier3' },
  { name: 'Panchkula', state: 'Haryana', stateCode: 'HR', latitude: 30.6942, longitude: 76.8603, population: 211355, type: 'tier3' },

  // Bihar
  { name: 'Patna', state: 'Bihar', stateCode: 'BR', latitude: 25.5941, longitude: 85.1376, population: 1684222, type: 'tier1' },
  { name: 'Gaya', state: 'Bihar', stateCode: 'BR', latitude: 24.7887, longitude: 84.9911, population: 468614, type: 'tier2' },
  { name: 'Bhagalpur', state: 'Bihar', stateCode: 'BR', latitude: 25.2558, longitude: 86.9916, population: 410210, type: 'tier2' },
  { name: 'Muzaffarpur', state: 'Bihar', stateCode: 'BR', latitude: 26.1226, longitude: 85.3905, population: 352046, type: 'tier2' },
  { name: 'Purnia', state: 'Bihar', stateCode: 'BR', latitude: 25.7810, longitude: 87.4765, population: 282248, type: 'tier3' },
  { name: 'Darbhanga', state: 'Bihar', stateCode: 'BR', latitude: 26.1665, longitude: 85.9040, population: 294616, type: 'tier3' },
  { name: 'Bihar Sharif', state: 'Bihar', stateCode: 'BR', latitude: 25.1977, longitude: 85.5253, population: 297269, type: 'tier3' },

  // Odisha
  { name: 'Bhubaneswar', state: 'Odisha', stateCode: 'OR', latitude: 20.2961, longitude: 85.8245, population: 837737, type: 'tier1' },
  { name: 'Cuttack', state: 'Odisha', stateCode: 'OR', latitude: 20.4625, longitude: 85.8830, population: 610189, type: 'tier2' },
  { name: 'Rourkela', state: 'Odisha', stateCode: 'OR', latitude: 22.2519, longitude: 84.8484, population: 536450, type: 'tier2' },
  { name: 'Puri', state: 'Odisha', stateCode: 'OR', latitude: 19.8126, longitude: 85.8308, population: 200698, type: 'tier3' },
  { name: 'Sambalpur', state: 'Odisha', stateCode: 'OR', latitude: 21.4661, longitude: 83.9760, population: 335761, type: 'tier3' },
  { name: 'Berhampur', state: 'Odisha', stateCode: 'OR', latitude: 19.3066, longitude: 84.7986, population: 356598, type: 'tier3' },

  // Kerala
  { name: 'Thiruvananthapuram', state: 'Kerala', stateCode: 'KL', latitude: 8.5241, longitude: 76.9366, population: 957730, type: 'tier1' },
  { name: 'Kochi', state: 'Kerala', stateCode: 'KL', latitude: 9.9674, longitude: 76.2455, population: 602046, type: 'tier1' },
  { name: 'Kozhikode', state: 'Kerala', stateCode: 'KL', latitude: 11.2588, longitude: 75.7804, population: 432094, type: 'tier2' },
  { name: 'Thrissur', state: 'Kerala', stateCode: 'KL', latitude: 10.5276, longitude: 76.2144, population: 315596, type: 'tier2' },
  { name: 'Kollam', state: 'Kerala', stateCode: 'KL', latitude: 8.8804, longitude: 76.5950, population: 348657, type: 'tier2' },
  { name: 'Alappuzha', state: 'Kerala', stateCode: 'KL', latitude: 9.4981, longitude: 76.3388, population: 240226, type: 'tier3' },
  { name: 'Kannur', state: 'Kerala', stateCode: 'KL', latitude: 11.8745, longitude: 75.3704, population: 232876, type: 'tier3' },

  // Jharkhand
  { name: 'Jamshedpur', state: 'Jharkhand', stateCode: 'JH', latitude: 22.8046, longitude: 86.2021, population: 1337873, type: 'tier1' },
  { name: 'Ranchi', state: 'Jharkhand', stateCode: 'JH', latitude: 23.3441, longitude: 85.3096, population: 1073690, type: 'tier1' },
  { name: 'Dhanbad', state: 'Jharkhand', stateCode: 'JH', latitude: 23.7957, longitude: 86.4304, population: 1162047, type: 'tier1' },
  { name: 'Bokaro Steel City', state: 'Jharkhand', stateCode: 'JH', latitude: 23.6670, longitude: 86.1510, population: 564319, type: 'tier2' },
  { name: 'Deoghar', state: 'Jharkhand', stateCode: 'JH', latitude: 24.4926, longitude: 86.7039, population: 203123, type: 'tier3' },

  // Assam
  { name: 'Guwahati', state: 'Assam', stateCode: 'AS', latitude: 26.1445, longitude: 91.7362, population: 967878, type: 'tier1' },
  { name: 'Silchar', state: 'Assam', stateCode: 'AS', latitude: 24.8317, longitude: 92.7981, population: 229136, type: 'tier3' },
  { name: 'Dibrugarh', state: 'Assam', stateCode: 'AS', latitude: 27.4728, longitude: 94.9120, population: 154296, type: 'tier3' },
  { name: 'Jorhat', state: 'Assam', stateCode: 'AS', latitude: 26.7406, longitude: 94.2019, population: 219138, type: 'tier3' },
  { name: 'Nagaon', state: 'Assam', stateCode: 'AS', latitude: 26.3486, longitude: 92.6834, population: 147233, type: 'tier3' },

  // Chhattisgarh
  { name: 'Raipur', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.2514, longitude: 81.6296, population: 1005656, type: 'tier1' },
  { name: 'Bhilai', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.2145, longitude: 81.4141, population: 625137, type: 'tier2' },
  { name: 'Bilaspur', state: 'Chhattisgarh', stateCode: 'CG', latitude: 22.0797, longitude: 82.1591, population: 455744, type: 'tier2' },
  { name: 'Durg', state: 'Chhattisgarh', stateCode: 'CG', latitude: 21.1910, longitude: 81.2849, population: 268679, type: 'tier3' },
  { name: 'Korba', state: 'Chhattisgarh', stateCode: 'CG', latitude: 22.3518, longitude: 82.6899, population: 299461, type: 'tier3' },

  // Union Territories
  { name: 'Chandigarh', state: 'Chandigarh', stateCode: 'CH', latitude: 30.7333, longitude: 76.7794, population: 960787, type: 'tier1' },
  { name: 'Pondicherry', state: 'Puducherry', stateCode: 'PY', latitude: 11.9318, longitude: 79.8298, population: 657209, type: 'tier2' },
  { name: 'Goa', state: 'Goa', stateCode: 'GA', latitude: 15.2993, longitude: 74.1240, population: 145854, type: 'tier3' },
  { name: 'Shimla', state: 'Himachal Pradesh', stateCode: 'HP', latitude: 31.1048, longitude: 77.1734, population: 169578, type: 'tier3' },
  { name: 'Srinagar', state: 'Jammu & Kashmir', stateCode: 'JK', latitude: 34.0837, longitude: 74.7973, population: 1187584, type: 'tier2' },
  { name: 'Jammu', state: 'Jammu & Kashmir', stateCode: 'JK', latitude: 32.7266, longitude: 74.8570, population: 568419, type: 'tier2' },
  { name: 'Dehradun', state: 'Uttarakhand', stateCode: 'UT', latitude: 30.3165, longitude: 78.0322, population: 578420, type: 'tier2' },
  { name: 'Haridwar', state: 'Uttarakhand', stateCode: 'UT', latitude: 29.9457, longitude: 78.1642, population: 228842, type: 'tier3' },
  { name: 'Gangtok', state: 'Sikkim', stateCode: 'SK', latitude: 27.3368, longitude: 88.6065, population: 100096, type: 'tier3' },
  { name: 'Aizawl', state: 'Mizoram', stateCode: 'MZ', latitude: 23.7212, longitude: 92.6171, population: 291822, type: 'tier3' },
  { name: 'Kohima', state: 'Nagaland', stateCode: 'NL', latitude: 25.6701, longitude: 94.1078, population: 99038, type: 'tier3' },
  { name: 'Imphal', state: 'Manipur', stateCode: 'MN', latitude: 24.8170, longitude: 93.9368, population: 264986, type: 'tier3' },
  { name: 'Itanagar', state: 'Arunachal Pradesh', stateCode: 'AR', latitude: 27.0844, longitude: 93.6053, population: 47587, type: 'tier3' },
  { name: 'Agartala', state: 'Tripura', stateCode: 'TR', latitude: 23.8314, longitude: 91.2868, population: 400004, type: 'tier3' }
];

// Helper functions for city data
export const getCityByName = (name: string): IndianCity | undefined => {
  return indianCities.find(city => 
    city.name.toLowerCase() === name.toLowerCase() ||
    city.name.toLowerCase().includes(name.toLowerCase()) ||
    name.toLowerCase().includes(city.name.toLowerCase())
  );
};

export const getCitiesByState = (stateCode: string): IndianCity[] => {
  return indianCities.filter(city => city.stateCode === stateCode);
};

export const getPopularCities = (): IndianCity[] => {
  return indianCities.filter(city => city.type === 'metro' || city.type === 'tier1');
};

export const searchCities = (query: string): IndianCity[] => {
  if (!query || query.length < 2) return [];
  
  const lowerQuery = query.toLowerCase();
  return indianCities.filter(city => 
    city.name.toLowerCase().includes(lowerQuery) ||
    city.state.toLowerCase().includes(lowerQuery) ||
    city.stateCode.toLowerCase().includes(lowerQuery)
  ).slice(0, 10); // Limit to 10 results for performance
};

// State-wise organization
export const states = [
  { code: 'MH', name: 'Maharashtra', cityCount: 10 },
  { code: 'DL', name: 'Delhi', cityCount: 1 },
  { code: 'KA', name: 'Karnataka', cityCount: 10 },
  { code: 'TN', name: 'Tamil Nadu', cityCount: 10 },
  { code: 'WB', name: 'West Bengal', cityCount: 8 },
  { code: 'GJ', name: 'Gujarat', cityCount: 10 },
  { code: 'UP', name: 'Uttar Pradesh', cityCount: 10 },
  { code: 'RJ', name: 'Rajasthan', cityCount: 10 },
  { code: 'AP', name: 'Andhra Pradesh', cityCount: 10 },
  { code: 'TS', name: 'Telangana', cityCount: 7 },
  { code: 'MP', name: 'Madhya Pradesh', cityCount: 10 },
  { code: 'PB', name: 'Punjab', cityCount: 8 },
  { code: 'HR', name: 'Haryana', cityCount: 8 },
  { code: 'BR', name: 'Bihar', cityCount: 7 },
  { code: 'OR', name: 'Odisha', cityCount: 6 },
  { code: 'KL', name: 'Kerala', cityCount: 7 },
  { code: 'JH', name: 'Jharkhand', cityCount: 5 },
  { code: 'AS', name: 'Assam', cityCount: 5 },
  { code: 'CG', name: 'Chhattisgarh', cityCount: 5 },
  { code: 'CH', name: 'Chandigarh', cityCount: 1 },
  { code: 'PY', name: 'Puducherry', cityCount: 1 },
  { code: 'GA', name: 'Goa', cityCount: 1 },
  { code: 'HP', name: 'Himachal Pradesh', cityCount: 1 },
  { code: 'JK', name: 'Jammu & Kashmir', cityCount: 2 },
  { code: 'UT', name: 'Uttarakhand', cityCount: 2 },
  { code: 'SK', name: 'Sikkim', cityCount: 1 },
  { code: 'MZ', name: 'Mizoram', cityCount: 1 },
  { code: 'NL', name: 'Nagaland', cityCount: 1 },
  { code: 'MN', name: 'Manipur', cityCount: 1 },
  { code: 'AR', name: 'Arunachal Pradesh', cityCount: 1 },
  { code: 'TR', name: 'Tripura', cityCount: 1 }
];
