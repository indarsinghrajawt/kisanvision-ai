"use client";

import { useEffect, useState } from "react";

export default function Advisory() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("kisanvision_result");

    if (saved) {
      setResult(JSON.parse(saved));
    }
  }, []);

  const disease = result?.disease || "Crop Health Observation";
  const confidence = result?.confidence || 0;
  const advice =
    result?.advice ||
    "Inspect the affected crop carefully and continue monitoring.";

  return (
    <main className="feature-page">

      <div className="feature-head">
        <span className="eyebrow">
          AI FARM INTELLIGENCE
        </span>

        <h1>🤖 AI Advisory Center</h1>

        <p>
          Understand your crop scan and decide the next step.
        </p>
      </div>

      <div className="feature-grid">

        <div className="feature-card highlight">

          <span className="ai-badge">
            ✦ KISANVISION ANALYSIS
          </span>

          <h2>🌱 {disease}</h2>

          <div className="confidence-big">
            {confidence}%
            <small> confidence</small>
          </div>

          <p>
            This is an AI-generated preliminary observation.
            It should be verified with appropriate agricultural
            guidance before treatment decisions.
          </p>

          <button
            className="primary-btn"
            onClick={() => {
              localStorage.setItem(
                "kisanvision_saved",
                "true"
              );
              alert("✓ Saved to Farm Records");
            }}
          >
            ✓ Save to Farm History
          </button>

        </div>

        <div className="feature-card">

          <h2>💡 Recommended Actions</h2>

          <div className="action">
            01 <span>Inspect affected leaves</span>
          </div>

          <div className="action">
            02 <span>Check crop and soil conditions</span>
          </div>

          <div className="action">
            03 <span>Record the observation</span>
          </div>

          <div className="action">
            04 <span>Monitor the crop again</span>
          </div>

        </div>

      </div>

      <div className="feature-card">

        <h2>🧠 KisanVision Recommendation</h2>

        <div className="info-banner">
          <b>Next Step</b>
          <span>{advice}</span>
        </div>

      </div>

      <button
        className="secondary"
        onClick={() =>
          window.location.href = "/scan-crop"
        }
      >
        ← Back to Crop Scanner
      </button>

    </main>
  );
}
