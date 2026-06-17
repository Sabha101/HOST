import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Lazy-load Gemini to avoid crashing on launch if the key is missing.
let aiInstance: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

export async function POST(req: NextRequest) {
  try {
    const { keyword, tld = "com" } = await req.json();

    if (!keyword) {
      return NextResponse.json({ error: "Missing keyword parameter" }, { status: 400 });
    }

    const ai = getGemini();

    if (!ai) {
      // Fallback response with excellent mock lists if GEMINI_API_KEY is not configured yet.
      const fallbackDomains = [
        { domain: `${keyword}cloud.${tld}`, reason: "Perfect brand association for high-performance cloud hosting databases.", price: 9.99, tag: "Popular" },
        { domain: `${keyword}space.${tld}`, reason: "Excellent futuristic, modern visual identity for digital agencies.", price: 14.99, tag: "Premium" },
        { domain: `${keyword}host.${tld}`, reason: "Direct, high-authority domain conveying immediate hosting trust.", price: 12.99, tag: "Hot" },
        { domain: `get${keyword}.${tld}`, reason: "Strong action-oriented domain that increases click-through metrics.", price: 8.99, tag: "Tech" },
        { domain: `${keyword}ventures.${tld}`, reason: "Premium corporate appeal for long term enterprises.", price: 19.99, tag: "Corporate" },
        { domain: `${keyword}hub.${tld}`, reason: "Engaging and social tech-centric namespace.", price: 11.99, tag: "Trending" }
      ];
      return NextResponse.json({ domains: fallbackDomains, isAI: false });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate exactly 6 premium, professional web domain name ideas related to the keyword: "${keyword}".
The output domains MUST end with .${tld} and be highly creative, authoritative, and brandable for enterprise hosting, SaaS, or agencies.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            domains: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  domain: { type: Type.STRING, description: "The recommended domain name including .tld (lowercase)" },
                  reason: { type: Type.STRING, description: "A highly marketing-focused reason why this domain is excellent for web hosting startups." },
                  price: { type: Type.NUMBER, description: "A simulated registration cost estimate between 8.99 and 25.90 based on demand." },
                  tag: { type: Type.STRING, description: "Small visual tag: Popular, Premium, Brandable, Trending, or Value." }
                },
                required: ["domain", "reason", "price", "tag"]
              }
            }
          },
          required: ["domains"]
        }
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    return NextResponse.json({ ...data, isAI: true });

  } catch (error: any) {
    console.error("Gemini domain suggestion error:", error);
    return NextResponse.json({
      error: "Failed to generate suggestions securely.",
      details: error.message
    }, { status: 500 });
  }
}
