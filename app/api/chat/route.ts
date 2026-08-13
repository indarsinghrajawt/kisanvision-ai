import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, cropResult } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    let weatherContext = "Live weather data is unavailable.";

    try {
      const weatherResponse = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=26.9124&longitude=75.7873&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&hourly=precipitation_probability,soil_moisture_0_to_1cm&timezone=Asia%2FKolkata",
        { cache: "no-store" }
      );

      if (weatherResponse.ok) {
        const weather = await weatherResponse.json();

        weatherContext =
          `Jaipur live weather: temperature ${weather.current?.temperature_2m ?? "unknown"}°C, ` +
          `humidity ${weather.current?.relative_humidity_2m ?? "unknown"}%, ` +
          `rainfall ${weather.current?.precipitation ?? "unknown"} mm, ` +
          `wind ${weather.current?.wind_speed_10m ?? "unknown"} km/h, ` +
          `rain probability ${weather.hourly?.precipitation_probability?.[0] ?? "unknown"}%, ` +
          `soil moisture ${weather.hourly?.soil_moisture_0_to_1cm?.[0] ?? "unknown"}.`;
      }
    } catch {
      weatherContext = "Live weather data is unavailable.";
    }

    const cropContext = cropResult
      ? `Latest crop scan: ${cropResult.disease}, confidence ${cropResult.confidence}%.`
      : "No recent crop scan is available.";

    const systemPrompt = [
      "You are KisanVision, a helpful farming assistant.",
      "",
      "LANGUAGE RULE:",
      "- Reply in the SAME LANGUAGE as the farmer's latest question.",
      "- English question = completely English response.",
      "- Hindi question = completely Hindi response.",
      "- Hinglish question = natural Hinglish response.",
      "",
      "Use the following context when relevant:",
      cropContext,
      weatherContext,
      "",
      "Give simple, practical farming guidance.",
      "Do not claim that weather or soil moisture data comes from a physical farm sensor.",
      "If the information is uncertain, say so.",
      "For serious crop disease or treatment decisions, recommend consulting a local agriculture expert."
    ].join("\n");

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            {
              role: "user",
              content: message,
            },
          ],
          temperature: 0.4,
          max_tokens: 500,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            "AI request failed",
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      reply:
        data?.choices?.[0]?.message?.content ||
        "Sorry, I could not generate a response.",
    });

  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Unable to connect to AI service." },
      { status: 500 }
    );
  }
}
