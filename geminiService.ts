
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Creating GoogleGenAI instance inside functions to ensure fresh state/key usage
// and utilizing responseSchema for structured JSON output as recommended.

export async function getZenWisdom(): Promise<{ quote: string; author: string }> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a short, unique Zen-like piece of wisdom or an anti-stress advice.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quote: {
              type: Type.STRING,
              description: "The zen wisdom or advice.",
            },
            author: {
              type: Type.STRING,
              description: "The author or source.",
            },
          },
          required: ["quote", "author"],
        },
      }
    });

    const text = response.text;
    const data = JSON.parse(text || '{"quote": "Be here now.", "author": "Zen Hub"}');
    return data;
  } catch (error) {
    console.error("Gemini Wisdom Error:", error);
    return { quote: "The breath is the bridge which connects life to consciousness.", author: "Thich Nhat Hanh" };
  }
}

export async function generateGameVariation(baseId: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a visual theme or specific mechanic for an anti-stress game based on "${baseId}". Keep it brief and peaceful.`,
    });
    return response.text || "A peaceful forest setting with soft morning mist.";
  } catch (error) {
    console.error("Gemini Variation Error:", error);
    return "A peaceful forest setting with soft morning mist.";
  }
}
