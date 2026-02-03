import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// Note: In a real production app, you might proxy this request to hide the key, 
// but for this personal project, we use the env var directly as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLovePoem = async (sender: string, receiver: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a short, funny, and slightly roasting but very sweet 4-line poem for ${receiver} from ${sender} about being their Valentine. Mention silly things like pizza, naps, or bad jokes. Keep it lighthearted and goofy.`,
    });
    
    return response.text || "Roses are red, violets are blue, Gemini failed, but I still love you! ❤️";
  } catch (error) {
    console.error("Error generating poem:", error);
    return "Roses are red, violets are blue, the AI is tired, but I love you! ❤️";
  }
};
