import { NextResponse } from "next/server";

export async function GET() {
  try {
    const url =
      "https://api.open-meteo.com/v1/forecast" +
      "?latitude=26.9124" +
      "&longitude=75.7873" +
      "&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m" +
      "&hourly=precipitation_probability,soil_moisture_0_to_1cm" +
      "&timezone=Asia%2FKolkata";

    const response = await fetch(url, {
      next: { revalidate: 600 },
    });

    if (!response.ok) {
      throw new Error("Weather API request failed");
    }

    const data = await response.json();

    return NextResponse.json({
      temperature: data.current?.temperature_2m ?? null,
      humidity: data.current?.relative_humidity_2m ?? null,
      rain: data.current?.precipitation ?? null,
      wind: data.current?.wind_speed_10m ?? null,
      weatherCode: data.current?.weather_code ?? null,
      soilMoisture: data.hourly?.soil_moisture_0_to_1cm?.[0] ?? null,
      rainProbability:
        data.hourly?.precipitation_probability?.[0] ?? null,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to fetch Jaipur weather" },
      { status: 500 }
    );
  }
}
