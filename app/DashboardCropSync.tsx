"use client";

import { useEffect, useState } from "react";

export default function DashboardCropSync() {
  const [crop, setCrop] = useState("Tomato");
  const [disease, setDisease] = useState("Possible Nutrient Deficiency");
  const [confidence, setConfidence] = useState(78);

  useEffect(() => {
    const loadResult = () => {
      const saved = localStorage.getItem("kisanvision_result");

      if (!saved) return;

      try {
        const result = JSON.parse(saved);

        if (result.disease) {
          setDisease(result.disease);
        }

        if (typeof result.confidence === "number") {
          setConfidence(result.confidence);
        }

        if (result.crop) {
          setCrop(result.crop);
        }
      } catch {
        console.log("Could not read saved KisanVision result");
      }
    };

    loadResult();

    window.addEventListener("storage", loadResult);

    return () => {
      window.removeEventListener("storage", loadResult);
    };
  }, []);

  return (
    <div>
      <strong>{crop} field scanned</strong>
      <div>
        {disease} • {confidence}% confidence
      </div>
    </div>
  );
}
