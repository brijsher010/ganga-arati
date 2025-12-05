const axios = require('axios');

const getLocationFromIP = async (ip) => {
  try {
    // Using ip-api.com (free, no API key required)
    const response = await axios.get(`http://ip-api.com/json/${ip}`);
    
    if (response.data.status === 'success') {
      return {
        country: response.data.country,
        region: response.data.regionName,
        city: response.data.city,
        lat: response.data.lat,
        lon: response.data.lon,
      };
    }
    
    return {
      country: 'Unknown',
      region: 'Unknown',
      city: 'Unknown',
    };
  } catch (error) {
    console.error('Error fetching location:', error);
    return {
      country: 'Unknown',
      region: 'Unknown',
      city: 'Unknown',
    };
  }
};

module.exports = getLocationFromIP;

