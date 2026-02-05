
import { GoogleGenAI, Type } from "@google/genai";

/* Fixed: Use process.env.API_KEY directly in the named parameter object as required */
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCookingAdvice = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional chef and appliance expert. You help users get the most out of their smart cooktop. Keep answers concise, helpful, and safety-focused.",
        temperature: 0.7,
      },
    });
    /* Fixed: Access the .text property directly (not a method) */
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my culinary database. Please try again in a moment.";
  }
};

export const getManualSearch = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Search manual for: ${query}`,
      config: {
        systemInstruction: "You are the built-in manual for model 3EBC976LH. Provide specific instructions based on common induction cooktop features.",
        tools: [{ googleSearch: {} }]
      },
    });
    /* Fixed: Access the .text property directly (not a method) */
    return response.text;
  } catch (error) {
      return "Unable to retrieve manual data right now.";
  }
};
