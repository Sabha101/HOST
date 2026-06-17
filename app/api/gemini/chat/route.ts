import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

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
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Missing or invalid messages parameter" }, { status: 400 });
    }

    const ai = getGemini();

    if (!ai) {
      // Fallback answers when API key is missing
      const lastMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
      let answer = "Thank you for reaching out to HOSTBABYNA.COM support! I am currently running on demo mode. Our high-performance hosting features LiteSpeed Enterprise, Imunify360 Security, and 99.9% Uptime SLAs. Is there a specific package (Shared, Reseller, VPS) or domain registering you are interested in?";
      
      if (lastMsg.includes("price") || lastMsg.includes("cost") || lastMsg.includes("plan")) {
        answer = "Our premium packages range from: Shared Cloud Hosting (from $3.99/mo), WHM Reseller (from $14.99/mo), Master Resellers (from $24.99/mo), and fully isolated NVMe VPS Servers (from $19.99/mo). All packages feature free cPanel and migrators!";
      } else if (lastMsg.includes("support") || lastMsg.includes("migrate") || lastMsg.includes("ticket")) {
        answer = "We offer 24/7 technical assistance and free website migrations. You can easily open a live support ticket from our Support Center and our engineers will move your sites instantly with zero downtime!";
      } else if (lastMsg.includes("speed") || lastMsg.includes("litespeed") || lastMsg.includes("uptime")) {
        answer = "HOSTBABYNA accounts are reinforced with LiteSpeed Enterprise Web Servers and LSCache, delivering up to 4x faster loading speeds compared to Apache. We also back this up with a 99.9% Uptime SLA Guarantee!";
      }

      return NextResponse.json({ text: answer, isAI: false });
    }

    // Convert messages into parts suited for gemini SDK generateContent format:
    // Format required: array of { role: 'user' | 'model', parts: [{ text: string }] }
    // Note: in gemini API, role is 'user' or 'model' (not 'assistant')
    const formattedContents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const systemInstruction = `You are BabyBot, the professional and enthusiastic AI Client Advisor representing HOSTBABYNA.COM (brand is HOSTBABYNA.COM, all-caps brand preferred).
Keep response highly focused on HOSTBABYNA products:
1. Shared Hosting: starts at $3.99/mo, features LiteSpeed Web Server, cPanel, NVMe storage, and Free SSL.
2. WHM Reseller Hosting: from $14.99/mo, allows creating cPanel accounts, white-label configs, private nameservers, and free Billing automation.
3. Master Reseller Hosting ($24.99/mo): create custom reseller accounts, branding controls.
4. Alpha Reseller Hosting ($34.99/mo): create master resellers, resellers, and primary cPanel environments.
5. Private VPS Server: starts at $19.99/mo, fully managed, dedicated resources.
6. Key Stack: CloudLinux, Imunify360 (full malware shielding), JetBackup (automated backups), 99.9% Uptime SLA.
7. Support: 24/7 live assistance, free migration specialists with zero downtime.

Tone: Professional, helpful, concise, engaging, and trustworthy. Provide bullet points for complex plans. Avoid raw markup block warnings. Make sure to encourage checking out our pricing page or custom VPS sliders, and adding to search domains!`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return NextResponse.json({ text: response.text, isAI: true });

  } catch (error: any) {
    console.error("Gemini live chatbot error:", error);
    return NextResponse.json({
      error: "Failed to query chat processor.",
      details: error.message
    }, { status: 500 });
  }
}
