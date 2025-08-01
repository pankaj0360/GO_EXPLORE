//  Geocoding function to get coordinates from a location name
const axios = require('axios');

async function geocodeLocation(locationName) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}`;
  
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'wanderlust-app' // Nominatim requires this
      }
    });

    if (response.data.length === 0) {
      throw new Error("Location not found");
    }

    const lat = parseFloat(response.data[0].lat);
    const lon = parseFloat(response.data[0].lon);

    return {
      type: "Point",
      coordinates: [lon, lat]
    };
  } catch (err) {
    console.error("Geocoding failed:", err);
    throw err;
  }
}

module.exports = geocodeLocation;
