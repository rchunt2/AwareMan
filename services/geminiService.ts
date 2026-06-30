
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export const getLeadershipInsight = async (prompt: string) => {
  try {
    let apiKey = process.env.API_KEY;

    // Fallback for production environments like GoDaddy where process.env is not available
    if (!apiKey || apiKey === 'undefined') {
      try {
        const configRes = await fetch('/config.json');
        const config = await configRes.json();
        apiKey = config.GEMINI_API_KEY;
      } catch (e) {
        console.warn("Could not load config.json fallback");
      }
    }

    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
      return "The Leadership Lab is currently offline for maintenance (API Key missing). Please check back soon.";
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm currently reflecting on that. Please try again shortly.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The connection to the leadership lab was interrupted. Let's try again.";
  }
};
