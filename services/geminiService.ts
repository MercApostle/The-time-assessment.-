
import { GoogleGenAI, Type } from "@google/genai";
import { AuditResults } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSystemizationAdvice = async (results: AuditResults): Promise<string> => {
  if (!process.env.API_KEY) return "Please provide an API key to get personalized advice.";

  const prompt = `
    Act as a high-tier efficiency consultant and actuary. 
    User Data:
    - Active Years Remaining: ${results.yearsUntilEndActive.toFixed(1)}
    - Years Wasted on Manual Tasks: ${results.yearsWastedTotal.toFixed(1)}
    - Projected Monetary Loss: $${results.moneyLostTotal.toLocaleString()}
    
    The user is currently "Time Poor." Their business systems are acting as a tax on their biological existence.
    Provide a professional, stark, and urgent "Life Ledger Audit."
    1. Quantify the psychological cost of "The 21% Bleed" (or their specific waste ratio).
    2. Explain "Time Affluence" vs. "The Efficiency Trap."
    3. List 3 high-leverage "Buy Back Your Life" protocols (systemization/automation) to move time from the "Waste Bucket" to the "Freedom Bucket."
    
    Keep it under 180 words. Tone: Financial Terminal / Memento Mori.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.6,
        topP: 0.9,
      }
    });

    return response.text || "Assessment failed. The clock continues to tick.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The system is currently auditing other high-value assets. Attempting reconnection.";
  }
};
