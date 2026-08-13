"use client";

import { useEffect, useState } from "react";
import WeatherCard from "./WeatherCard";

const menu = [
  ["🏠", "Dashboard"],
  ["🌱", "Crop AI Scanner"],
  ["🤖", "AI Advisory"],
  ["💬", "Farmer AI Chat"],
  ["🐄", "Livestock"],
  ["📋", "Farm Records"],
  ["🔔", "Notifications"],
  ["🌦️", "Weather & Irrigation"],
];

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [hindi, setHindi] = useState(false);

  const [cropResult, setCropResult] = useState({
    disease: "No recent scan",
    confidence: 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem("kisanvision_result");

    if (saved) {
      try {
        const result = JSON.parse(saved);

        setCropResult({
          disease: result.disease || "Crop Health Observation",
          confidence: Number(result.confidence) || 0,
        });
      } catch {
        console.log("Could not load crop result");
      }
    }
  }, []);

  const goTo = (name: string) => {
    setActive(name);

    const routes: Record<string, string> = {
      Dashboard: "/",
      "Crop AI Scanner": "/scan-crop",
      "AI Advisory": "/ai-advisory",
      "Farmer AI Chat": "/ai-chat",
      Livestock: "/livestock",
      "Farm Records": "/farm-records",
      Notifications: "/notifications",
      "Weather & Irrigation": "/weather",
    };

    window.location.href = routes[name] || "/";
  };

  return (
    <main className="app">
<section className="content">

        <header>

          <div>
            <span className="eyebrow">
              SMART FARMING • AI ASSISTANT
            </span>

            <h1>{hindi ? "नमस्ते, रमेश 👋" : "Namaste, Ramesh 👋"}</h1>

            <p>
              {hindi ? "आज आपके खेत की स्थिति यहाँ देखें।" : "Farm updates for today."}
            </p>
          </div>

          <button
  className="language"
  onClick={() => setHindi(!hindi)}
>
  {hindi ? "English" : "हिंदी"} ▾
</button>

        </header>


        <div className="stats">

          <Stat
            title={hindi ? "मेरी फसलें" : "MY CROPS"}
            value="03"
            text={hindi ? "+1 इस सीजन" : "+1 this season"}
          />

          <Stat
            title={hindi ? "पशुधन" : "LIVESTOCK"}
            value="08"
            text={hindi ? "सभी रिकॉर्ड अपडेट हैं" : "All records updated"}
          />

          <Stat
            title={hindi ? "समस्याएँ" : "ISSUES DETECTED"}
            value="02"
            text={hindi ? "ध्यान देने की जरूरत" : "Needs attention"}
            warning
          />

          <Stat
            title={hindi ? "AI सलाह" : "AI ADVISORIES"}
            value="03"
            text={hindi ? "समीक्षा के लिए तैयार" : "Ready to review"}
          />

        </div>


        <div className="main-grid">

          <div className="panel">

            <div className="panel-head">

              <div>
                <span className="label">
                  {hindi ? "खेत का स्वास्थ्य" : "FARM HEALTH"}
                </span>

                <h2>
                  {hindi ? "फसल स्वास्थ्य" : "Crop Health Overview"}
                </h2>
              </div>

              <button
                className="primary"
                onClick={() =>
                  window.location.href = "/scan-crop"
                }
              >
                📷 {hindi ? "फसल स्कैन करें" : "Scan Crop"}
              </button>

            </div>


            <div className="health-bar">
              <div />
            </div>


            <div className="legend">
              <span>● {hindi ? "स्वस्थ 67%" : "Healthy 67%"}</span>
              <span>● {hindi ? "मध्यम 21%" : "Moderate 21%"}</span>
              <span>● {hindi ? "ध्यान 12%" : "Attention 12%"}</span>
            </div>


            <div className="activity">

              <div className="activity-icon green">
                🌱
              </div>

              <div>
                <b>
                  {hindi ? "टमाटर का खेत स्कैन किया गया" : "Tomato field scanned"}
                </b>

                <small>
                  {cropResult.disease} • {cropResult.confidence}% confidence
                </small>
              </div>

              <strong>
                AI
              </strong>

            </div>


            <div className="activity">

              <div className="activity-icon blue">
                🌾
              </div>

              <div>
                <b>
                  {hindi ? "गेहूँ के खेत की जाँच" : "Wheat field check"}
                </b>

                <small>
                  {hindi ? "फार्म रिकॉर्ड 2 दिन पहले अपडेट हुआ" : "Farm record updated 2 days ago"}
                </small>
              </div>

              <strong>
                OK
              </strong>

            </div>

          </div>


          <div className="panel advisory">

            <div className="advisory-top">

              <span className="ai-badge">
                ✦ {hindi ? "AI सलाह" : "AI ADVISORY"}
              </span>

              <span className="attention">
                {hindi ? "कार्रवाई" : "ACTION"}
              </span>

            </div>


            <h2>
              {cropResult.confidence > 0
                ? (hindi ? "फसल पर ध्यान देने की जरूरत" : "Crop needs attention")
                : (hindi ? "कोई हालिया फसल स्कैन नहीं" : "No recent crop scan")}
            </h2>


            <p>
              {cropResult.confidence > 0
                ? (hindi
                    ? "KisanVision ने फसल में संभावित स्वास्थ्य समस्या का पता लगाया है। सलाह देखें और अगला कदम उठाएँ।"
                    : "KisanVision detected a possible crop health issue. Review the advisory and take the recommended next step.")
                : (hindi
                    ? "AI आधारित फार्म सलाह पाने के लिए फसल स्कैन करें।"
                    : "Run a crop scan to receive an AI-powered farm advisory.")}
            </p>


            <div className="recommendation">

              <span>
                💡
              </span>

              <div>
                <b>
                  {hindi ? "अगला सुझाव" : "Recommended next step"}
                </b>

                <small>
                  {hindi ? "फसल की स्थिति देखें और जानकारी सेव करें।" : "Review crop condition and save the observation."}
                </small>
              </div>

            </div>


            <button
              className="secondary"
              onClick={() =>
                window.location.href = "/ai-advisory"
              }
            >
              {hindi ? "पूरी सलाह देखें →" : "View Full Advisory →"}
            </button>

          </div>

        </div>


        <WeatherCard />


        <div className="bottom-grid">

          <div className="panel">

            <div className="panel-head">

              <div>
                <span className="label">
                  {hindi ? "निगरानी" : "MONITORING"}
                </span>

                <h2>
                  {hindi ? "पशुधन" : "Livestock"}
                </h2>
              </div>

              <button
                className="text-button"
                onClick={() =>
                  window.location.href = "/livestock"
                }
              >
                {hindi ? "सभी देखें →" : "View all →"}
              </button>

            </div>


            <div className="animals">

              <Animal
                icon="🐄"
                name="Gauri"
                type="Cow"
                status="Healthy"
              />

              <Animal
                icon="🐃"
                name="Moti"
                type="Buffalo"
                status="Healthy"
              />

              <Animal
                icon="🐐"
                name="Sheru"
                type="Goat"
                status="Attention"
                warning
              />

            </div>

          </div>


          <div className="panel">

            <div className="panel-head">

              <div>
                <span className="label">
                  {hindi ? "फार्म इंटेलिजेंस" : "FARM INTELLIGENCE"}
                </span>

                <h2>
                  {hindi ? "हाल की गतिविधि" : "Recent Activity"}
                </h2>
              </div>

            </div>


            <div className="timeline">

              <p>
                <span>●</span>
                {hindi ? "फसल स्कैन पूरा हुआ" : "Crop scan completed"}
                <small>{hindi ? "आज" : "Today"}</small>
              </p>

              <p>
                <span>●</span>
                {hindi ? "AI सलाह तैयार हुई" : "Advisory generated"}
                <small>{hindi ? "आज" : "Today"}</small>
              </p>

              <p>
                <span>●</span>
                {hindi ? "पशुधन" : "Livestock"} record updated
                <small>{hindi ? "कल" : "Yesterday"}</small>
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}


function Stat({
  title,
  value,
  text,
  warning = false,
}: {
  title: string;
  value: string;
  text: string;
  warning?: boolean;
}) {
  return (
    <div className="stat">

      <span>
        {title}
      </span>

      <strong>
        {value}
      </strong>

      <small className={warning ? "orange" : ""}>
        {text}
      </small>

    </div>
  );
}


function Animal({
  icon,
  name,
  type,
  status,
  warning = false,
}: {
  icon: string;
  name: string;
  type: string;
  status: string;
  warning?: boolean;
}) {
  return (
    <div className="animal">

      <span className="animal-icon">
        {icon}
      </span>

      <div>
        <b>
          {name}
        </b>

        <small>
          {type}
        </small>
      </div>

      <span
        className={
          warning
            ? "status warning"
            : "status"
        }
      >
        {status}
      </span>

    </div>
  );
}





