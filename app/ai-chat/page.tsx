"use client";

import { useEffect, useState } from "react";

type Message = {
  role: "user" | "ai";
  text: string;
};

type CropResult = {
  disease: string;
  confidence: number;
};

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [cropResult, setCropResult] = useState<CropResult | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Namaste! I am KisanVision AI Assistant. Ask me anything about your crop or farm. 🌱",
    },
  ]);

  useEffect(() => {
    const savedQuestion = localStorage.getItem(
      "kisanvision_chat_question"
    );

    const savedResult = localStorage.getItem(
      "kisanvision_result"
    );

    if (savedResult) {
      try {
        const result = JSON.parse(savedResult);

        if (result.disease && result.confidence) {
          setCropResult({
            disease: result.disease,
            confidence: Number(result.confidence),
          });
        }
      } catch {
        console.log("Could not load crop result");
      }
    }

    if (savedQuestion) {
      setMessage(savedQuestion);
      localStorage.removeItem("kisanvision_chat_question");
      return;
    }

    if (savedResult) {
      try {
        const result = JSON.parse(savedResult);

        if (result.disease && result.confidence) {
          setMessage(
            `My crop scan detected ${result.disease} with ${result.confidence}% confidence. What should I do to improve my crop health?`
          );
        }
      } catch {
        console.log("Could not create crop question");
      }
    }
  }, []);

  const sendMessage = async () => {
    const text = message.trim();

    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          cropResult,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "AI request failed"
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "AI service is currently unavailable. Please check your API key and server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="feature-page">

      <div className="feature-head">

        <span className="eyebrow">
          KISANVISION AI
        </span>

        <h1>
          🤖 Farmer AI Assistant
        </h1>

        <p>
          Ask questions about your crop, disease and farm conditions.
        </p>

      </div>

      {cropResult && (
        <div className="feature-card">

          <span className="eyebrow">
            LATEST CROP SCAN
          </span>

          <h2>
            🌱 {cropResult.disease}
          </h2>

          <p>
            AI Confidence:{" "}
            <strong>
              {cropResult.confidence}%
            </strong>
          </p>

          <div className="info-banner">
            <b>AI Context Connected</b>

            <span>
              Your latest crop scan is available to the AI Assistant.
            </span>
          </div>

        </div>
      )}

      <div className="feature-card chat-card">

        <div className="chat-messages">

          {messages.map((item, index) => (

            <div
              key={index}
              className={
                item.role === "user"
                  ? "chat-message user"
                  : "chat-message ai"
              }
            >

              <span>
                {item.role === "user" ? "👨‍🌾" : "🤖"}
              </span>

              <p>
                {item.text}
              </p>

            </div>

          ))}

          {loading && (
            <div className="chat-message ai">

              <span>🤖</span>

              <p>
                AI is thinking... ⏳
              </p>

            </div>
          )}

        </div>

        <div className="chat-input">

          <input
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask about your crop..."
            disabled={loading}
          />

          <button
            className="primary"
            onClick={sendMessage}
            disabled={loading}
          >
            {loading ? "..." : "Ask AI →"}
          </button>

        </div>

      </div>

      <button
        className="secondary"
        onClick={() =>
          (window.location.href = "/")
        }
      >
        ← Back to Dashboard
      </button>

    </main>
  );
}
