import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  return (
    <div className="weather-card">
      <div className="card-header">
        <h2 className="city-name">{data.name}</h2>
        <span className="time">{data.time}</span>
      </div>
      
      <div className="main-weather">
        <div className="temperature">
          {data.temperature}°<span style={{fontSize: '2rem'}}>C</span>
        </div>
        <div className="weather-icon">
          {data.icon}
        </div>
      </div>
      
      <div className="weather-desc">
        {data.description}
      </div>
      
      <div className="details">
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{data.windspeed} km/h</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.humidity}%</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
