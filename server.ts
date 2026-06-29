import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables on the backend
dotenv.config();

const app = express();
const PORT = 3000;

// Initialize the Google Gen AI client securely on the server
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined in the environment. AI features will fallback to helpful mockup responses.");
      throw new Error("Missing GEMINI_API_KEY environment variable.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

app.use(express.json());

// API health route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// AI Shopping Assistant / Deal Copilot Endpoint
app.post("/api/copilot", async (req, res) => {
  try {
    const { message, history, productsContext } = req.body;
    
    if (!message) {
      res.status(400).json({ error: "Missing 'message' field in body." });
      return;
    }

    const availableProducts = productsContext || [];
    const productsMarkdown = availableProducts.map((p: any) => (
      `- **${p.title}** (${p.category}): ${p.price}. ${p.desc}. Key Features: ${p.features?.join(", ") || ""}.`
    )).join("\n");

    const systemPrompt = `You are "Helpy Hands", a helpful, witty, and premium AI Shopping Copilot and Deal Advisor for the Helpy Hands Store.
Your job is to provide honest, premium, unbiased affiliate recommendations to users, help them compare choices, find the best deals, and answer questions.

Here is the current real-time catalog of products loaded in our store:
${productsMarkdown}

Guidelines:
1. Every price provided MUST be formatted in Indian Rupees (INR) using the "₹" symbol instead of US dollars.
2. Promote products from the catalog if they fit the user's intent. Direct them to the store categories ("Electronics", "Kitchen Products", "Home Essentials", "Beauty Products", "Gadgets", "Mobile Accessories", "Fashion") if needed.
3. Be helpful, clear, and highly professional. Limit formatting to elegant markdown bullets, bolding, and brief tables if comparing.
4. If the user asks about something we don't have, guide them kindly to see our available tech and essentials or recommend what to search for.
5. Encourage them to use the "Buy Now" links to directly visit the marketplaces.
6. Keep your summaries concise and engaging (under 180 words, clear spacing, zero promotional fluff).
`;

    // Attempt to invoke Gemini API with fallback
    try {
      const ai = getAi();
      
      // Build conversation structures
      const contentsPayload = history ? history.map((h: any) => ({
        role: h.role === "user" ? "user" as const : "model" as const,
        parts: [{ text: h.text }]
      })) : [];

      // Append current message
      contentsPayload.push({
        role: "user" as const,
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsPayload,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I was unable to formulate a response at this time. Please try asking again shortly.";
      res.json({ reply: replyText });

    } catch (apiError: any) {
      console.error("Gemini API Error:", apiError);
      
      // Intelligent fallback responses offline/missing key
      let fallbackText = "I would be happy to help! (Self-Hosted Mode): ";
      const msgLower = message.toLowerCase();
      
      if (msgLower.includes("smart watch") || msgLower.includes("watch") || msgLower.includes("pulse")) {
        fallbackText += "The **Noise Pulse 2 Max Smart Watch** (₹1,499) is an absolute steal! It includes a gorgeous 1.85\" display, direct Bluetooth calling, and a 10-day battery life. It's our best-selling starter athletic wearable.";
      } else if (msgLower.includes("headphone") || msgLower.includes("audio") || msgLower.includes("sony")) {
        fallbackText += "For audiophiles, the **Sony WH-1000XM4 Overhead Noise Cancelling Headphones** (₹19,990) are top-tier. They deliver unmatched silence in active situations, sound custom-equalizing, and multi-device connection.";
      } else if (msgLower.includes("gift") || msgLower.includes("under 5000") || msgLower.includes("budget")) {
        fallbackText += "For great gifts under ₹5,000:\n1. **Noise Pulse 2 Max Smart Watch** (₹1,499) — direct Bluetooth calling wrist tracker.\n2. **Cosmic Byte Mechanical Keyboard** (₹2,199) — features double-shot keys and aluminum faceplates.\n3. **Stanley Quencher Tumbler** (₹3,999) — keeps beverages ice cold.";
      } else {
        fallbackText += "Welcome to Helpy Hands Store! Browse our curated Electronics, Kitchen Products, or Beauty line-up. Try asking me specifically about 'headphones', 'smart watches', or recommendation searches!";
      }
      
      res.json({ 
        reply: fallbackText, 
        warning: "Running in local fallback mode. Define GEMINI_API_KEY in secrets to activate real-time intelligence." 
      });
    }

  } catch (err: any) {
    console.error("Server Error in Copilot route:", err);
    res.status(500).json({ error: "Internal Server Error", detail: err.message });
  }
});

// Configure Vite middleware or static serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION static mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Helpy Hands Server] Running successfully on http://localhost:${PORT}`);
  });
}

bootstrap();
