"use client";

export default function Weather() {
  return (
    <main className="feature-page">
      <div className="feature-head">
        <span className="eyebrow">SMART FARM MONITORING</span>
        <h1>🌦️ Weather & Irrigation</h1>
        <p>Farm conditions and irrigation guidance in one place.</p>
      </div>

      <div className="weather-grid">
        <div className="feature-card weather-main">
          <span className="eyebrow">TODAY</span>
          <div className="weather-temp">30°C</div>
          <h2>Partly Cloudy</h2>
          <p>Good conditions for routine farm monitoring.</p>
        </div>

        <div className="feature-card">
          <span className="eyebrow">SMART IRRIGATION</span>
          <h2>💧 Irrigation Recommendation</h2>
          <div className="irrigation-status">
            <span>●</span>
            Moderate water need
          </div>
          <p>
            Consider checking soil moisture before the next irrigation cycle.
          </p>
          <button className="primary-btn">
            View Farm Guidance →
          </button>
        </div>
      </div>

      <div className="feature-card">
        <h2>📊 Farm Conditions</h2>

        <div className="condition-grid">
          <div>
            <span>HUMIDITY</span>
            <b>68%</b>
          </div>

          <div>
            <span>WIND</span>
            <b>12 km/h</b>
          </div>

          <div>
            <span>SOIL MOISTURE</span>
            <b>54%</b>
          </div>

          <div>
            <span>RAIN CHANCE</span>
            <b>30%</b>
          </div>
        </div>
      </div>
    </main>
  );
}
