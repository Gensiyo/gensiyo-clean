import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    
    const apiKey = process.env.ANTHROPIC_API_KEY;
    console.log("API Key exists:", !!apiKey);
    console.log("API Key prefix:", apiKey?.slice(0, 20));
    
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey ?? "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    console.log("Response status:", response.status);
    const data = await response.json();
    console.log("Response type:", data.type);
    console.log("Error:", data.error);
    
    return NextResponse.json(data);
  } catch (error) {
    console.error("MacroIRM error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
