"use client";

import { useEffect, useState } from "react";

type Record = {
  id: number;
  crop: string;
  disease: string;
  confidence: number;
  source: string;
  date: string;
};

export default function FarmRecords() {
  const [records, setRecords] = useState<Record[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("kisanvision_history");

    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch {
        setRecords([]);
      }
    }
  }, []);

  return (
    <main className="feature-page">

      <div className="feature-head">
        <span className="eyebrow">FARM INTELLIGENCE</span>

        <h1>📋 Farm Records</h1>

        <p>
          Your AI crop scans and farm observations in one place.
        </p>
      </div>

      <div className="feature-card">

        <div className="feature-title">
          <h2>AI Scan History</h2>

          <span className="ai-badge">
            {records.length} RECORDS
          </span>
        </div>

        {records.length === 0 ? (
          <div className="info-banner">
            <b>No scan records yet</b>
            <span>
              Run a Crop AI Scan and the result will automatically
              appear here.
            </span>
          </div>
        ) : (
          records.map((record) => (
            <div className="record-row" key={record.id}>

              <div>
                <b>🌱 {record.crop} Crop</b>

                <small>
                  {record.disease} • {record.confidence}% confidence
                </small>
              </div>

              <span>
                {record.date}
              </span>

              <span className="green-text">
                AI Scan
              </span>

            </div>
          ))
        )}

      </div>

      <div className="feature-card">

        <h2>🔗 KisanVision Data Flow</h2>

        <div className="info-banner">
          <b>Automatic Record Creation</b>

          <span>
            Crop scan → AI result → Advisory → Farm Records
          </span>
        </div>

      </div>

      <button
        className="secondary"
        onClick={() =>
          window.location.href = "/scan-crop"
        }
      >
        🌱 New Crop Scan →
      </button>

    </main>
  );
}
