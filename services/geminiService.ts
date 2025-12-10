import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const polishText = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following text to be more engaging, clear, and polite suitable for a community forum post. Do not change the meaning. Return ONLY the polished text. Text: "${text}"`,
      config: {
        systemInstruction: "You are a helpful forum editor.",
      }
    });
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return text;
  }
};

export const generatePostIdeas = async (topic: string): Promise<string[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate 3 engaging forum post titles about "${topic}".`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                }
            }
        });
        
        const text = response.text;
        if (!text) return ["Why " + topic + " is awesome", "Question about " + topic];
        
        return JSON.parse(text);
    } catch (e) {
        console.error("Gemini Idea Error", e);
        return ["Why " + topic + " is awesome", "Question about " + topic];
    }
}