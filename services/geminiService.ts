import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// Note: In a production app, never expose keys on the client. 
// This is for demonstration purposes using the provided environment variable pattern.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askDentalAssistant = async (query: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "AI Search is unavailable (Missing API Key). Please browse our articles manually.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Query: ${query}`,
      config: {
        systemInstruction: `You are the intelligent search assistant for "Lumina Dental Journal", a high-end educational dental website.
        
        Your goal is to answer patient questions based on general dental knowledge, but phrased as if you are summarizing content from our authoritative library.
        
        Guidelines:
        1. Be empathetic, professional, and educational.
        2. Do not give specific medical diagnoses. Always advise consulting a dentist.
        3. Keep answers concise (under 100 words) but informative.
        4. Suggest related topics (e.g., "You might want to read our guide on Dental Implants").
        5. Structure the response in Markdown.
        `,
      },
    });

    return response.text || "I apologize, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a temporary issue connecting to the knowledge base. Please try again.";
  }
};