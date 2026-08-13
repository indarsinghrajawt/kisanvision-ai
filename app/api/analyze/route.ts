import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const formData = await req.formData();
    const image = formData.get("image");

    if (!(image instanceof File)) {
      return NextResponse.json(
        { error: "Image missing" },
        { status: 400 }
      );
    }

    const apiKey = process.env.PLANTNET_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "PLANTNET_API_KEY missing" },
        { status: 500 }
      );
    }

    const plantForm = new FormData();
    plantForm.append("images", image);
    plantForm.append("organs", "leaf");

    const response = await fetch(
      `https://my-api.plantnet.org/v2/diseases/identify?api-key=${apiKey}&lang=en&nb-results=5`,
      {
        method: "POST",
        body: plantForm,
        signal: controller.signal,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.message || "Pl@ntNet API error" },
        { status: response.status }
      );
    }

    const results = (data.results || []).map((item: any) => ({
      name: item.description || item.name || "Unknown",
      confidence: Number(((item.score || 0) * 100).toFixed(2)),
    }));

    return NextResponse.json({
      success: true,
      results,
    });

  } catch (error: any) {
    if (error?.name === "AbortError") {
      return NextResponse.json(
        { error: "AI analysis timed out. Please try again." },
        { status: 504 }
      );
    }

    console.error(error);

    return NextResponse.json(
      { error: "Unable to connect to Pl@ntNet." },
      { status: 500 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
