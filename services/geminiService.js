
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartAdvice = async (medicines, diagnosis) => {
    if (!process.env.API_KEY) return "AI Insights unavailable (No API Key).";

    const medList = medicines.map(m => `${m.name} (${m.dosage})`).join(", ");
    const prompt = `Act as a senior medical assistant. I have prescribed these medicines: ${medList} for a patient diagnosed with: ${diagnosis}. 
  Provide 3-4 bullet points of essential lifestyle or dietary advice for the patient. Keep it professional, concise, and empathetic. 
  Do not include a disclaimer about being an AI in the final output.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Please maintain regular hydration and follow the dosage strictly.";
    }
};

export const checkPrescribability = async (medicineName, age) => {
    if (!process.env.API_KEY || !medicineName) return null;

    const prompt = `Act as a clinical safety auditor. 
  Check if the medicine "${medicineName}" is typically appropriate and safe for a patient aged ${age}. 
  Provide a very brief verdict (max 8 words). 
  Start with "SAFE:", "CAUTION:", or "WARNING:". 
  Example: "SAFE: Standard adult dosage appropriate." or "WARNING: Pediatric contraindication possible."`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        console.error("Gemini Safety Check Error:", error);
        return null;
    }
};
