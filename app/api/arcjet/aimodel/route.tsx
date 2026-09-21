import { NextRequest, NextResponse } from "next/server";
import { generateTripAi, classifyAiError } from "@/lib/aiService";

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY && !process.env.GROQ_API_KEY) {
      console.error("Neither GEMINI_API_KEY nor GROQ_API_KEY is configured.");
      return NextResponse.json(
        { error: "Server misconfiguration: missing AI API keys" },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || !body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "messages array is required" },
        { status: 400 }
      );
    }

    const { messages, collected } = body;

    const { result, provider } = await generateTripAi({
      messages,
      collected,
    });

    return NextResponse.json(
      { result, provider },
      {
        headers: {
          "x-ai-provider": provider,
        },
      }
    );
  } catch (err) {
    console.error("AI service error:", err);
    const { message: friendlyError, isQuota } = classifyAiError(err);
    return NextResponse.json(
      { error: friendlyError },
      { status: isQuota ? 429 : 503 }
    );
  }
}