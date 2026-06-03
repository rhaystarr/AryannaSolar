import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI helper to prevent startup crashes when API key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY is not configured in your environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// AI Chatbot endpoint for Solar consultation support
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message parameter is required." });
    }

    let ai;
    try {
      ai = getAiClient();
    } catch (err: any) {
      console.warn("Gemini Client initialization failed or API Key is missing:", err.message);
      // Return a polite backup message explaining the secret requirements instead of failing
      return res.json({
        text: `**[System: API Key Configuration Required]**\n\nHello! I am your AI Solar Assistant. To unlock my full cognitive potential using Google Gemini, please click on the **Settings** cog in AI Studio, select **Secrets**, and define your \`GEMINI_API_KEY\`.\n\nIn the meantime, I can tell you that as a premium solar customer, you stand to save up to 70% on your utility bill! Typical home solar arrays pay for themselves within 6 to 9 years while adding an average of 4.1% to your home's total property valuation. What can I help you evaluate today?`
      });
    }

    // Default specialized solar system instruction
    const systemInstruction = 
      "You are an expert, highly professional residential and commercial solar energy deployment engineer " +
      "representing 'Helios Solar Energy'. You help homeowners understand solar panel chemistry (monocrystalline vs polycrystalline), " +
      "inverters (micro-inverters vs string/central), backup battery systems (like Tesla Powerwall, LFP vs NMC cells), net metering schemes, " +
      "federal and state tax incentives (especially the 30% Residential Clean Energy Credit / Section 25D), financing vs cash pay, and structural " +
      "roof readiness checkups (shading, orientation, load parameters). Feel free to calculate hypothetical outputs, keep answers extremely clean, " +
      "professional, conversational, and direct, with highly legible markdown lists. Avoid jargon without explanation. If someone asks unrelated questions, politely bring them back to Solar energy.";

    // Use ai.models.generateContent to resolve the chat message with full history
    // Map client-side history to Gemini's prompt structures
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === 'assistant' ? 'model' : h.role,
          parts: [{ text: h.text }]
        });
      });
    }

    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I was unable to generate a detailed response. Please try rephrasing your solar question.";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error("Express /api/chat system error:", error);
    res.status(500).json({ 
      error: "An internal server error occurred while contacting the AI Solar Assistant.",
      details: error.message 
    });
  }
});

// App environment configurations check for the client
app.get("/api/config", (req, res) => {
  res.json({
    geminiConfigured: !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"),
  });
});

// Setup Vite development server or production static serving
async function configureServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting Express + Vite server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving build outputs in production environment...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Solar App Server running on http://0.0.0.0:${PORT}`);
  });
}

configureServer().catch((err) => {
  console.error("Critical server configuration failure:", err);
});
