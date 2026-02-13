import { GoogleGenerativeAI } from "@google/generative-ai";

export const optimizeDescription = async (text: string): Promise<string> => {
  if (!text) return "";

  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("VITE_GEMINI_API_KEY is not set");
      return text;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Eres un experto en redactar descripciones persuasivas para campañas de recaudación de fondos familiares (bodas, bautizos, cumpleaños). 
      Tu objetivo es mejorar el siguiente texto para que sea más emotivo, profesional y claro, sin perder el toque personal. 
      Devuelve solo el texto optimizado en español.
      
      Texto original: "${text}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const optimizedText = response.text();

    return optimizedText || text;
  } catch (error) {
    console.error("Error optimizing description:", error);
    return text;
  }
};
