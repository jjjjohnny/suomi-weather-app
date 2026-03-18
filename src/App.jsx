import React, { useState, useEffect } from 'react';
import { fetchWeatherForCities } from './services/api';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWeather = async () => {
      try {
        setLoading(true);
        const data = await fetchWeatherForCities();
        setWeatherData(data);
        
        // Dynamic background update
        const avgTemp = data.reduce((acc, curr) => acc + curr.temperature, 0) / data.length;
        if (avgTemp <= 0) {
          document.body.style.backgroundImage = 'var(--cold-bg)';
        } else if (avgTemp >= 20) {
          document.body.style.backgroundImage = 'var(--warm-bg)';
        } else {
          document.body.style.backgroundImage = 'var(--neutral-bg)';
        }

        setError(null);
      } catch (err) {
        setError("Failed to fetch weather data. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
    
    // Refresh every 15 minutes
    const interval = setInterval(loadWeather, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">SuomiWeather</h1>
        <p className="subtitle">Real-Time Weather for Major Finnish Cities</p>
      </header>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p style={{marginTop: '20px', color: 'var(--text-secondary)'}}>Fetching latest forecast...</p>
        </div>
      ) : error ? (
        <div className="error-container" style={{color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', padding: '20px', borderRadius: '10px'}}>
          <p>{error}</p>
        </div>
      ) : (
        <div className="weather-grid">
          {weatherData.map((data) => (
            <WeatherCard key={data.id} data={data} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
