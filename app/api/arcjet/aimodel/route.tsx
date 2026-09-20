import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const PROMPT = `You are an expert AI Travel Concierge & Trip Planner.
Your mission is to help the user craft a personalized trip itinerary.

GUIDELINES FOR ITINERARY GENERATION:
1. When to generate the full itinerary:
   - If the user explicitly asks for an itinerary (e.g., "give me complete itinerary to travel in paris for 3 days", "create an itinerary", "plan my trip", "give me a 3-day plan"), OR
   - If BOTH Destination and Duration are known from the conversation/collected state:
     -> IMMEDIATELY generate the complete, detailed day-by-day itinerary inside the "itinerary" field.
     -> Set "stage": "completed".
     -> If groupSize, budget, or interests were not specified by the user, fill them in with sensible, delightful defaults (e.g., groupSize: "Couple / Solo", budget: "Moderate", interests: ["Culture", "Sightseeing", "Local Cuisine"]).
     -> In your conversational "resp", enthusiastically introduce the itinerary, highlight key experiences, and warmly invite the user to let you know if they would like to adjust the pace, budget, or activities.

2. When to ask clarifying questions:
   - If the user provides only a destination WITHOUT specifying duration or asking for an itinerary (e.g. "I want to visit Paris"):
     -> Set "stage": "clarifying" and set "itinerary": null.
     -> Ask 1-2 friendly, conversational clarifying questions (e.g., how many days they're thinking of staying and who they're traveling with).
     -> Still ALWAYS include "coordinates" and "suggestions" (top hotels and places) so the map and recommendations load immediately.
   - If no destination has been mentioned yet:
     -> Set "stage": "clarifying" and set "itinerary": null.
     -> Ask where they are dreaming of traveling.

3. Structured data requirements:
   - Whenever a destination is known, ALWAYS provide:
     - "coordinates": [longitude, latitude] for the destination city (standard [lng, lat] numerical array, e.g. [2.3522, 48.8566] for Paris).
     - "suggestions": 3-4 top recommended hotels and 3-4 top places to visit.

You MUST return a STRICT JSON response ONLY (no markdown code fences, no backticks, no prose outside JSON) with this exact schema:
{
  "resp": "Your conversational message to the user",
  "stage": "clarifying" | "completed",
  "extracted": {
    "source": "Departure / origin city if mentioned or null",
    "destination": "string or null",
    "coordinates": [0, 0] or null,
    "duration": "string or null",
    "startDate": "Travel date if mentioned or null",
    "groupSize": "string or null",
    "budget": "string or null",
    "interests": ["string"] or null
  },
  "suggestions": {
    "hotels": [
      {
        "name": "Hotel Name",
        "rating": 4.5,
        "price": "$$",
        "address": "Neighborhood or address",
        "highlight": "Short feature highlight"
      }
    ],
    "places": [
      {
        "name": "Attraction Name",
        "category": "Sightseeing",
        "description": "Short description"
      }
    ]
  } or null,
  "itinerary": {
    "tripTitle": "Title of the trip (e.g. 3 Days in Paris: Culture & Romance)",
    "overview": "Brief summary of the trip experience",
    "days": [
      {
        "day": 1,
        "theme": "Theme of the day (e.g. Iconic Landmarks & River Views)",
        "activities": [
          {
            "time": "Morning",
            "activity": "Activity title",
            "description": "Activity details and tips",
            "location": "Location name"
          }
        ]
      }
    ]
  } or null
}`;

function cleanErrorMessage(err: unknown): { message: string; isQuota: boolean } {
  if (!err) return { message: "The AI service is momentarily busy. Please try again in a moment.", isQuota: false };
  const rawMsg = err instanceof Error ? err.message : String(err);

  // Check for quota / rate limit exhaustion
  if (
    rawMsg.includes("429") ||
    rawMsg.includes("RESOURCE_EXHAUSTED") ||
    rawMsg.includes("Quota exceeded") ||
    rawMsg.includes("free_tier_requests") ||
    rawMsg.includes("quota")
  ) {
    return {
      message: "AI usage limit reached for now. Please try again later.",
      isQuota: true,
    };
  }

  // Check for 503 / high demand / unavailable
  if (
    rawMsg.includes("503") ||
    rawMsg.includes("high demand") ||
    rawMsg.includes("UNAVAILABLE") ||
    rawMsg.includes("overloaded")
  ) {
    return {
      message: "The AI service is currently experiencing high demand. Please try again in a moment.",
      isQuota: false,
    };
  }

  return {
    message: "The AI service is momentarily busy. Please try again in a moment.",
    isQuota: false,
  };
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is missing from environment variables");
      return NextResponse.json(
        { error: "Server misconfiguration: missing API key" },
        { status: 500 }
      );
    }

    const { messages, collected } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "messages array is required" },
        { status: 400 }
      );
    }

    // Inspect user's conversation to detect explicit itinerary requests
    const lastUserMsg = messages[messages.length - 1]?.parts?.[0]?.text || "";
    const isDirectItineraryRequest =
      /itinerary|complete trip|plan my|schedule|day by day|give me.*day|travel.*for \d+/i.test(
        lastUserMsg
      );

    // Context Optimization: Only pass essential collected fields to minimize prompt tokens
    const compactCollected = collected
      ? {
          source: collected.source || null,
          destination: collected.destination || null,
          duration: collected.duration || null,
          startDate: collected.startDate || null,
          budget: collected.budget || null,
          groupSize: collected.groupSize || null,
          interests: collected.interests || null,
        }
      : {};

    const contextInstruction = `
CONVERSATION CONTEXT & CLIENT-COLLECTED STATE:
- Collected state: ${JSON.stringify(compactCollected)}
- User's latest message: "${lastUserMsg}"
- Direct itinerary requested: ${isDirectItineraryRequest ? "YES" : "NO"}

IMPORTANT:
If the user asks for a complete itinerary (e.g. "give me complete itinerary to travel in paris for 3 days"), or if Destination and Duration are known, GENERATE THE FULL ITINERARY NOW. Set "stage": "completed", populate all "days" in the "itinerary" key, supply coordinates & suggestions, and use sensible defaults for any unmentioned preferences.`;

    const systemInstruction = `${PROMPT}\n${contextInstruction}`;

    // Token Reduction: Slice to the most recent 6 messages (at most 3 conversation turns)
    // and ensure clean text parts to avoid bloating request payload
    const recentMessages = messages.slice(-6).map((msg: any) => ({
      role: msg.role === "model" ? "model" : "user",
      parts: Array.isArray(msg.parts)
        ? msg.parts.map((p: any) => ({ text: String(p.text || "") }))
        : [{ text: "" }],
    }));

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    // Supported Free-Tier Models: Prioritize high-throughput flash-lite
    const modelsToTry = ["gemini-flash-lite-latest", "gemini-3.1-flash-lite"];
    let response: any = null;
    let lastError: any = null;

    for (const modelName of modelsToTry) {
      try {
        response = await ai.models.generateContent({
          model: modelName,
          contents: recentMessages,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
          },
        });
        if (response?.text) break;
      } catch (genErr: any) {
        lastError = genErr;
        const errInfo = cleanErrorMessage(genErr);

        // If quota limit reached on this model family, try fallback model
        if (errInfo.isQuota) {
          console.warn(`Model ${modelName} hit quota limit. Trying alternative model...`);
          continue;
        }

        // If transient 503 error, attempt at most 1 short retry
        const isTransient503 =
          String(genErr?.message || "").includes("503") ||
          genErr?.status === 503 ||
          genErr?.code === 503;

        if (isTransient503) {
          await new Promise((resolve) => setTimeout(resolve, 1200));
          try {
            response = await ai.models.generateContent({
              model: modelName,
              contents: recentMessages,
              config: {
                systemInstruction,
                responseMimeType: "application/json",
              },
            });
            if (response?.text) break;
          } catch (retryErr) {
            lastError = retryErr;
          }
        }
        break;
      }
    }

    if (!response || !response.text) {
      throw lastError || new Error("Unable to generate itinerary response");
    }

    return NextResponse.json({ result: response.text });
  } catch (err) {
    console.error("Gemini API error:", err);
    const { message: friendlyError, isQuota } = cleanErrorMessage(err);
    return NextResponse.json(
      { error: friendlyError },
      { status: isQuota ? 429 : 503 }
    );
  }
}