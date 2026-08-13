"use client";

import { useEffect, useState } from "react";

type WeatherData = {
  temperature: number | null;
  humidity: number | null;
  rain: number | null;
  wind: number | null;
  weatherCode: number | null;
  soilMoisture: number | null;
  rainProbability: number | null;
};

export default function Weather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/weather")
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch(() => setWeather(null))
      .finally(() => setLoading(false));
  }, []);

  const irrigation =
    weather && weather.soilMoisture !== null
      ? weather.soilMoisture < 0.25
        ? "Higher water need"
        : weather.soilMoisture < 0.45
          ? "Moderate water need"
          : "Low water need"
      : "Check soil moisture";

  return (
    <main className="feature-page">

      <div className="feature-head">
        <span className="eyebrow">LIVE FARM MONITORING</span>

        <h1>🌦️ Weather & Irrigation</h1>

        <p>
          Live weather conditions for your Jaipur farm.
        </p>
      </div>

      {loading ? (
        <div className="feature-card">
          <h2>⏳ Loading live weather...</h2>
        </div>
      ) : weather ? (
        <>
          <div className="weather-grid">

            <div className="feature-card weather-main">
              <span className="eyebrow">CURRENT WEATHER</span>

              <div className="weather-temp">
                {weather.temperature}°C
              </div>

              <h2>☁️ Live Conditions</h2>

              <p>
                Jaipur • Updated from live weather data
              </p>
            </div>

            <div className="feature-card">

              <span className="eyebrow">
                SMART IRRIGATION
              </span>

              <h2>💧 {irrigation}</h2>

              <div className="irrigation-status">
                Soil moisture:{" "}
                {weather.soilMoisture !== null
                  ? `${Math.round(weather.soilMoisture * 100)}%`
                  : "Unavailable"}
              </div>

              <p>
                Check soil conditions before deciding the
                next irrigation cycle.
              </p>

            </div>

          </div>

          <div className="feature-card">

            <h2>📊 Live Farm Conditions</h2>

            <div className="condition-grid">

              <div>
                <span>HUMIDITY</span>
                <b>{weather.humidity}%</b>
              </div>

              <div>
                <span>RAIN PROBABILITY</span>
                <b>{weather.rainProbability}%</b>
              </div>

              <div>
                <span>WIND</span>
                <b>{weather.wind} km/h</b>
              </div>

              <div>
                <span>RAINFALL</span>
                <b>{weather.rain} mm</b>
              </div>

            </div>

          </div>

          <div className="feature-card">

            <h2>💡 Farmer Action Plan</h2>

            <div className="info-banner">

              <b>{irrigation}</b>

              <span>
                With current soil moisture at{" "}
                {weather.soilMoisture !== null
                  ? `${Math.round(weather.soilMoisture * 100)}%`
                  : "the available level"}
                , check the field before irrigation.
              </span>

            </div>

          </div>
        </>
      ) : (
        <div className="feature-card">
          <h2>⚠️ Weather unavailable</h2>
          <p>
            Unable to load live weather right now. Please try again.
          </p>
        </div>
      )}

      <button
        className="secondary"
        onClick={() => (window.location.href = "/")}
      >
        ← Back to Dashboard
      </button>

    </main>
  );
}
