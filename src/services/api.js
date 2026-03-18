const CITIES = [
  { name: 'Helsinki', lat: 60.1695, lon: 24.9354 },
  { name: 'Espoo', lat: 60.2055, lon: 24.6559 },
  { name: 'Tampere', lat: 61.4991, lon: 23.7871 },
  { name: 'Vantaa', lat: 60.2941, lon: 25.0440 },
  { name: 'Oulu', lat: 65.0124, lon: 25.4682 },
  { name: 'Turku', lat: 60.4518, lon: 22.2666 },
];

// Map WMO Weather interpretation codes to readable descriptions and emojis
export function getWeatherDescription(code) {
  const codeMap = {
    0: { desc: 'Clear sky', icon: '☀️' },
    1: { desc: 'Mainly clear', icon: '🌤️' },
    2: { desc: 'Partly cloudy', icon: '⛅' },
    3: { desc: 'Overcast', icon: '☁️' },
    45: { desc: 'Fog', icon: '🌫️' },
    48: { desc: 'Depositing rime fog', icon: '🌫️' },
    51: { desc: 'Light drizzle', icon: '🌧️' },
    53: { desc: 'Moderate drizzle', icon: '🌧️' },
    55: { desc: 'Dense drizzle', icon: '🌧️' },
    56: { desc: 'Light freezing drizzle', icon: '🌧️❄️' },
    57: { desc: 'Dense freezing drizzle', icon: '🌧️❄️' },
    61: { desc: 'Slight rain', icon: '🌦️' },
    63: { desc: 'Moderate rain', icon: '🌧️' },
    65: { desc: 'Heavy rain', icon: '🌧️' },
    66: { desc: 'Light freezing rain', icon: '🌧️❄️' },
    67: { desc: 'Heavy freezing rain', icon: '🌧️❄️' },
    71: { desc: 'Slight snow fall', icon: '🌨️' },
    73: { desc: 'Moderate snow fall', icon: '❄️' },
    75: { desc: 'Heavy snow fall', icon: '❄️' },
    77: { desc: 'Snow grains', icon: '❄️' },
    80: { desc: 'Slight rain showers', icon: '🌦️' },
    81: { desc: 'Moderate rain showers', icon: '🌧️' },
    82: { desc: 'Violent rain showers', icon: '⛈️' },
    85: { desc: 'Slight snow showers', icon: '🌨️' },
    86: { desc: 'Heavy snow showers', icon: '❄️' },
    95: { desc: 'Thunderstorm', icon: '⛈️' },
    96: { desc: 'Thunderstorm with slight hail', icon: '⛈️' },
    99: { desc: 'Thunderstorm with heavy hail', icon: '⛈️' }
  };
  return codeMap[code] || { desc: 'Unknown', icon: '🌡️' };
}

export async function fetchWeatherForCities() {
  try {
    const promises = CITIES.map(async (city) => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true&hourly=relativehumidity_2m&timezone=Europe%2FHelsinki`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      
      const current = data.current_weather;
      // Extract humidity from hourly data closest to current time
      const currentTime = current.time;
      const timeIndex = data.hourly.time.indexOf(currentTime);
      const humidity = timeIndex !== -1 ? data.hourly.relativehumidity_2m[timeIndex] : '--';
      
      const { desc, icon } = getWeatherDescription(current.weathercode);
      
      return {
        id: city.name,
        name: city.name,
        temperature: Math.round(current.temperature),
        description: desc,
        icon: icon,
        windspeed: current.windspeed,
        humidity: humidity,
        time: new Date(current.time).toLocaleTimeString('en-FI', { hour: '2-digit', minute: '2-digit' })
      };
    });
    
    return await Promise.all(promises);
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}
