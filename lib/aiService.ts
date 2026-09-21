import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";

export interface ChatPart {
  text?: string;
}

export interface ChatMessage {
  role: "user" | "model" | "assistant" | "system";
  parts?: ChatPart[];
  content?: string;
}

export interface CollectedDetails {
  source?: string | null;
  destination?: string | null;
  duration?: string | null;
  startDate?: string | null;
  budget?: string | null;
  groupSize?: string | null;
  interests?: string[] | null;
  coordinates?: [number, number] | null;
}

export interface GenerateTripAiParams {
  messages: ChatMessage[];
  collected?: CollectedDetails;
}

export interface AiResponseResult {
  result: string;
  provider: "gemini" | "groq";
}

export const TRIP_CONCIERGE_SYSTEM_PROMPT = `You are an expert AI Travel Concierge & Trip Planner.
Your mission is to help the user craft a personalized trip itinerary.

GUIDELINES FOR ITINERARY GENERATION:
1. When to generate the full itinerary:
   - If the user explicitly asks for an itinerary (e.g., "give me complete itinerary to travel in paris for 3 days", "create an itinerary", "plan my trip", "give me a 3-day plan"), OR
   - If BOTH Destination and Duration are known from the conversation/collected state:
     -> IMMEDIATELY generate the complete, detailed day-by-day itinerary inside the "itinerary" field.
     -> Set "stage": "completed".
     -> If groupSize, budget, or interests were not specified by the user, fill them in with sensible, delightful defaults (e.g., groupSize: "Solo", budget: "Moderate", interests: ["Culture", "Sightseeing", "Local Cuisine"]).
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

/**
 * Builds standard system instructions with context and collected state.
 */
export function buildSystemInstructions(
  lastUserMsg: string,
  compactCollected: Partial<CollectedDetails>,
  isDirectItineraryRequest: boolean
): string {
  const contextInstruction = `
CONVERSATION CONTEXT & CLIENT-COLLECTED STATE:
- Collected state: ${JSON.stringify(compactCollected)}
- User's latest message: "${lastUserMsg}"
- Direct itinerary requested: ${isDirectItineraryRequest ? "YES" : "NO"}

IMPORTANT:
If the user asks for a complete itinerary (e.g. "give me complete itinerary to travel in paris for 3 days"), or if Destination and Duration are known, GENERATE THE FULL ITINERARY NOW. Set "stage": "completed", populate all "days" in the "itinerary" key, supply coordinates & suggestions, and use sensible defaults for any unmentioned preferences.`;

  return `${TRIP_CONCIERGE_SYSTEM_PROMPT}\n${contextInstruction}`;
}

/**
 * Classifies an error to determine whether it is a quota/rate-limit or service unavailability.
 */
export function classifyAiError(err: unknown): {
  isQuota: boolean;
  isTransient: boolean;
  message: string;
} {
  if (!err) {
    return {
      isQuota: false,
      isTransient: false,
      message: "The AI service is momentarily busy. Please try again in a moment.",
    };
  }

  const rawMsg = err instanceof Error ? err.message : String(err);
  const lower = rawMsg.toLowerCase();

  const isQuota =
    lower.includes("429") ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota exceeded") ||
    lower.includes("free_tier_requests") ||
    lower.includes("rate_limit_exceeded") ||
    lower.includes("rate limit");

  const isTransient =
    lower.includes("503") ||
    lower.includes("500") ||
    lower.includes("502") ||
    lower.includes("504") ||
    lower.includes("high demand") ||
    lower.includes("unavailable") ||
    lower.includes("overloaded") ||
    lower.includes("timeout") ||
    lower.includes("etimedout") ||
    lower.includes("econnrefused") ||
    lower.includes("fetch failed");

  let friendlyMessage = "The AI service is momentarily busy. Please try again in a moment.";
  if (isQuota) {
    friendlyMessage = "AI usage limit reached for now. Please try again later.";
  } else if (isTransient) {
    friendlyMessage = "The AI service is currently experiencing high demand. Please try again in a moment.";
  }

  return { isQuota, isTransient, message: friendlyMessage };
}

/**
 * Normalizes raw output from any AI provider into the exact structured JSON schema
 * expected by ChatBox and the frontend.
 */
export function normalizeAiResponse(rawText: string): string {
  if (!rawText || typeof rawText !== "string") {
    return JSON.stringify({
      resp: "I have updated your trip details!",
      stage: "clarifying",
      extracted: null,
      suggestions: null,
      itinerary: null,
    });
  }

  // Remove markdown fences if present
  let cleaned = rawText.replace(/```json/gi, "").replace(/```/g, "").trim();

  // Find JSON boundaries if wrapped in extra text
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }

  try {
    const parsed = JSON.parse(cleaned);

    const resp = typeof parsed.resp === "string" ? parsed.resp : "I have updated your trip details!";
    const hasItineraryDays =
      Array.isArray(parsed.itinerary?.days) && parsed.itinerary.days.length > 0;
    const stage = parsed.stage === "completed" || hasItineraryDays ? "completed" : "clarifying";

    const normalized = {
      resp,
      stage,
      extracted: parsed.extracted && typeof parsed.extracted === "object" ? parsed.extracted : null,
      suggestions:
        parsed.suggestions && typeof parsed.suggestions === "object"
          ? {
              hotels: Array.isArray(parsed.suggestions.hotels) ? parsed.suggestions.hotels : [],
              places: Array.isArray(parsed.suggestions.places) ? parsed.suggestions.places : [],
            }
          : null,
      itinerary:
        hasItineraryDays
          ? {
              tripTitle: parsed.itinerary.tripTitle || "Your Trip Itinerary",
              overview: parsed.itinerary.overview || "",
              days: parsed.itinerary.days,
            }
          : null,
    };

    return JSON.stringify(normalized);
  } catch {
    // If parsing completely fails, wrap the raw response in standard schema
    return JSON.stringify({
      resp: rawText.trim(),
      stage: "clarifying",
      extracted: null,
      suggestions: null,
      itinerary: null,
    });
  }
}

/**
 * Primary Provider: Call Gemini API using @google/genai
 */
export async function callGemini(
  systemInstruction: string,
  recentMessages: { role: string; parts: { text: string }[] }[]
): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const modelsToTry = ["gemini-flash-lite-latest", "gemini-3.1-flash-lite"];

  let lastError: any = null;

  for (const modelName of modelsToTry) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: recentMessages,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
        },
      });

      if (response?.text) {
        return response.text;
      }
    } catch (err: any) {
      lastError = err;
      const errorClassification = classifyAiError(err);

      // Quota exhaustion on this model family: do not retry endlessly, pass through to fallback
      if (errorClassification.isQuota) {
        break;
      }

      // Transient 503: retry at most once with small delay before breaking
      if (errorClassification.isTransient) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        try {
          const retryResp = await ai.models.generateContent({
            model: modelName,
            contents: recentMessages,
            config: {
              systemInstruction,
              responseMimeType: "application/json",
            },
          });
          if (retryResp?.text) {
            return retryResp.text;
          }
        } catch (retryErr) {
          lastError = retryErr;
          break;
        }
      }
    }
  }

  throw lastError || new Error("Gemini generation produced an empty response");
}

/**
 * Backup Provider: Call Groq API using groq-sdk
 */
export async function callGroq(
  systemInstruction: string,
  rawMessages: ChatMessage[]
): Promise<string> {
  const groqApiKey = process.env.GROQ_API_KEY;
  if (!groqApiKey) {
    throw new Error("GROQ_API_KEY is not configured.");
  }

  const groq = new Groq({ apiKey: groqApiKey });
  const modelName = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  // Convert conversation messages to standard OpenAI/Groq chat format
  const groqMessages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: systemInstruction },
  ];

  // Map last 6 messages
  const sliced = rawMessages.slice(-6);
  for (const msg of sliced) {
    const role = msg.role === "model" || msg.role === "assistant" ? "assistant" : "user";
    let text = "";
    if (msg.parts && Array.isArray(msg.parts)) {
      text = msg.parts.map((p) => p.text || "").join(" ");
    } else if (typeof msg.content === "string") {
      text = msg.content;
    }
    groqMessages.push({ role, content: text });
  }

  const completion = await groq.chat.completions.create({
    model: modelName,
    messages: groqMessages,
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Groq API returned an empty completion content.");
  }

  return content;
}

/**
 * Central AI Orchestration:
 * Tries Gemini first. If Gemini fails due to quota (429), unavailable (503), timeout,
 * or provider failure, automatically fails over to Groq.
 */
export async function generateTripAi(params: GenerateTripAiParams): Promise<AiResponseResult> {
  const { messages, collected } = params;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    throw new Error("Invalid request: messages array is required.");
  }

  // Extract latest user message
  const lastUserMsg =
    messages[messages.length - 1]?.parts?.[0]?.text ||
    messages[messages.length - 1]?.content ||
    "";

  const isDirectItineraryRequest =
    /itinerary|complete trip|plan my|schedule|day by day|give me.*day|travel.*for \d+/i.test(
      lastUserMsg
    );

  const compactCollected: Partial<CollectedDetails> = collected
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

  const systemInstruction = buildSystemInstructions(
    lastUserMsg,
    compactCollected,
    isDirectItineraryRequest
  );

  const recentGeminiMessages = messages.slice(-6).map((msg) => ({
    role: msg.role === "model" ? "model" : "user",
    parts: Array.isArray(msg.parts)
      ? msg.parts.map((p) => ({ text: String(p.text || "") }))
      : [{ text: String(msg.content || "") }],
  }));

  // Step 1: Attempt primary provider (Gemini)
  let geminiError: any = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const rawGeminiOutput = await callGemini(systemInstruction, recentGeminiMessages);
      console.log("[AI] Gemini succeeded");
      const normalized = normalizeAiResponse(rawGeminiOutput);
      return {
        result: normalized,
        provider: "gemini",
      };
    } catch (err: any) {
      geminiError = err;
      const errDetail = err?.message || String(err);
      console.warn(`[AI] Gemini failed (${errDetail}) -> trying Groq`);
    }
  } else {
    console.warn("[AI] GEMINI_API_KEY not set -> checking Groq fallback");
  }

  // Step 2: Attempt backup provider (Groq)
  if (process.env.GROQ_API_KEY) {
    try {
      const rawGroqOutput = await callGroq(systemInstruction, messages);
      console.log("[AI] Groq succeeded");
      const normalized = normalizeAiResponse(rawGroqOutput);
      return {
        result: normalized,
        provider: "groq",
      };
    } catch (groqErr: any) {
      console.error(`[AI] Groq failed (${groqErr?.message || String(groqErr)})`);
      // Both failed - rethrow error with classified reason
      throw groqErr;
    }
  } else {
    console.warn("[AI] GROQ_API_KEY is not configured; cannot perform backup fallback.");
  }

  // If we reached here, both providers failed (or backup wasn't configured)
  throw geminiError || new Error("All AI providers are currently unavailable.");
}
