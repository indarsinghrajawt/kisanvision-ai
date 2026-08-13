"use client";

import { useEffect, useState } from "react";

type WeatherData = {
  temperature: number | null;
  humidity: number | null;
  rain: number | null;
  wind: number | null;
  rainProbability: number | null;
  soilMoisture: number | null;
};

export default function WeatherCard() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    fetch("/api/weather")
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch(() => setWeather(null));
  }, []);

  if (!weather) {
    return (
      <div className="panel weather-dashboard-card">
        <div className="panel-head">
          <div>
            <span className="label">SMART FARM MONITORING</span>
            <h2>🌦️ Weather & Irrigation</h2>
          </div>
        </div>

        <p>Loading live Jaipur weather...</p>
      </div>
    );
  }

  const moisture = weather.soilMoisture ?? 0;

  const irrigation =
    moisture < 0.25
      ? "Higher water need"
      : moisture < 0.45
        ? "Moderate water need"
        : "Low water need";

  return (
    <div className="panel weather-dashboard-card">

      <div className="panel-head">
        <div>
          <span className="label">LIVE FARM MONITORING</span>
          <h2>🌦️ Weather & Irrigation</h2>
        </div>

        <button
          className="text-button"
          onClick={() =>
            (window.location.href = "/weather")
          }
        >
          View details →
        </button>
      </div>

      <div className="weather-dashboard-grid">

        <div className="weather-today">
          <div className="weather-icon">☁️</div>

          <div>
            <strong>
              {weather.temperature}°C
            </strong>

            <span>
              Jaipur • Live
            </span>
          </div>
        </div>

        <div className="weather-item">
          <span>💧 IRRIGATION</span>
          <b>{irrigation}</b>
          <small>
            Soil {Math.round(moisture * 100)}%
          </small>
        </div>

        <div className="weather-item">
          <span>🌧️ RAIN CHANCE</span>
          <b>{weather.rainProbability}%</b>
          <small>
            Current rain {weather.rain} mm
          </small>
        </div>

        <div className="weather-item">
          <span>💦 HUMIDITY</span>
          <b>{weather.humidity}%</b>
          <small>
            Wind {weather.wind} km/h
          </small>
        </div>

      </div>

      <div className="irrigation-tip">
        <span>💡</span>

        <div>
          <b>
            Smart Recommendation
          </b>

          <p>
            {irrigation}. Check the field before
            starting the next irrigation cycle.
          </p>
        </div>
      </div>

    </div>
  );
}
