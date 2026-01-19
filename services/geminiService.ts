import { GoogleGenAI, Type } from "@google/genai";
import { AppData } from '../types';

// NOTE: In a real production app, API calls should go through a backend proxy 
// to protect the API KEY. For this demo, we access env directly.
const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AI features will run in mock mode.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateAppMetadata = async (appName: string, platform: string): Promise<Partial<AppData>> => {
  const ai = getAI();
  
  if (!ai) {
    // Mock fallback if no API key
    return new Promise(resolve => setTimeout(() => resolve({
      description: `[MOCK] generated description for ${appName}. Please add API_KEY to env for real AI.`,
      shortDescription: `[MOCK] Short description for ${appName}.`,
      tags: ['Mock', 'Demo', 'Software'],
      rating: 4.5
    }), 1000));
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a JSON object containing a creative 'description' (max 80 words), a 'shortDescription' (max 10 words), a 'rating' (number between 3.5 and 5.0), and 3-4 'tags' for a software named "${appName}" on platform "${platform}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            shortDescription: { type: Type.STRING },
            rating: { type: Type.NUMBER },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });

    let jsonString = response.text;
    if (!jsonString) throw new Error("No response text");

    // Remove markdown code blocks if present (common in LLM responses)
    jsonString = jsonString.replace(/^```json\s*/, '').replace(/^```\s*/, '').replace(/\s*```$/, '');

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      description: "Could not generate description at this time.",
      shortDescription: "Software application.",
      tags: ["Utility"],
      rating: 4.0
    };
  }
};

export const getExpertAdvice = async (topic: string, question: string): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Please configure the API_KEY to receive real-time expert advice.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a Senior Systems Architect and CTO. Provide a concise, professional, and technical answer (max 150 words) regarding "${topic}" for a software download website similar to Uptodown or Softonic. \n\nUser Question: ${question}`,
    });
    return response.text || "No advice available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Expert advice is currently unavailable.";
  }
};