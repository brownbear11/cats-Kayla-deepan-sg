import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client server-side
const getGenAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. Gemini features will return fallback responses.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Route: Ask Meow AI (Cat Expert)
app.post("/api/gemini/ask", async (req, res) => {
  try {
    const { question, breedContext } = req.body;
    if (!question) {
      return res.status(400).json({ error: "Question is required." });
    }

    const ai = getGenAIClient();
    if (!ai) {
      return res.json({
        answer: "Gemini API key is not configured. Here is quick feline insight: Cats are fascinating, independent companions! Ensure freshwater, vertical climbing perches, and daily playtime for happiness.",
      });
    }

    const prompt = `You are "Meow AI", an expert feline behaviorist, cat breed specialist, and loving veterinarian assistant.
Answer the user's question with enthusiasm, warmth, and structured markdown (using bullet points, bold text, and clean formatting).
${breedContext ? `Context about cat breed currently viewed: ${breedContext}` : ""}

User question: ${question}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Meow AI, a friendly, accurate, feline expert who provides warm, concise, well-formatted answers about cat breeds, care, behavior, and history.",
      },
    });

    return res.json({ answer: response.text || "Meow! I couldn't generate a response right now." });
  } catch (error: any) {
    console.error("Error in /api/gemini/ask:", error);
    return res.status(500).json({ error: "Failed to process question via Gemini AI." });
  }
});

// API Route: AI Matchmaker Lifestyle Recommendation
app.post("/api/gemini/matchmaker", async (req, res) => {
  try {
    const { answers } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      return res.json({
        recommendation: "Based on your lifestyle, gentle medium-activity breeds like Ragdoll, British Shorthair, or Maine Coon are wonderful matches for your home!",
      });
    }

    const prompt = `Analyze this user's lifestyle profile for choosing the perfect cat breed:
- Living Space: ${answers.livingSpace}
- Activity Level: ${answers.activityLevel}
- Grooming Time Available: ${answers.groomingTime}
- Noise Tolerance: ${answers.noiseTolerance}
- Has Children or Other Pets: ${answers.hasChildrenOrPets ? "Yes" : "No"}
- Hypoallergenic Needed: ${answers.hypoallergenicNeeded ? "Yes" : "No"}
- First Time Cat Owner: ${answers.firstTimeOwner ? "Yes" : "No"}

Provide a personalized feline matchmaker report with:
1. Top 3 recommended cat breeds with match percentage.
2. Why each breed is a good fit.
3. Essential care tips tailored to their lifestyle.
Keep it warm, encouraging, and structured in Markdown!`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return res.json({ recommendation: response.text });
  } catch (error: any) {
    console.error("Error in /api/gemini/matchmaker:", error);
    return res.status(500).json({ error: "Failed to generate matchmaker recommendations." });
  }
});

// API Route: AI Dynamic Quiz Generator
app.post("/api/gemini/quiz", async (req, res) => {
  try {
    const { topic = "General Cat Knowledge" } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      return res.status(400).json({ error: "Gemini API key is required to generate dynamic quizzes." });
    }

    const prompt = `Generate 5 fun, educational, multiple-choice quiz questions about cats on topic: "${topic}".
Each question must have 4 choices, 0-based correct answer index, and a helpful explanation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctAnswerIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              category: { type: Type.STRING },
            },
            required: ["question", "options", "correctAnswerIndex", "explanation"],
          },
        },
      },
    });

    let questions = [];
    if (response.text) {
      questions = JSON.parse(response.text);
    }

    return res.json({ questions });
  } catch (error: any) {
    console.error("Error in /api/gemini/quiz:", error);
    return res.status(500).json({ error: "Failed to generate AI quiz questions." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
