import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateLoveLetter = async (): Promise<string> => {
  try {
    const ai = getClient();
    const prompt = `
      Write a short, deeply romantic, and poetic anniversary letter for Rain and Jane. 
      Tone: Emotional, artistic, sincere.
      Context: 
      - Met on November 15, 2024.
      - Started dating on December 22, 2024.
      - The theme of their love is like a starry night, a flowing river, and an eternal forest.
      - Do not use markdown formatting like **bold**. Keep it plain text but formatted in stanzas or paragraphs.
      - Maximum 150 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Love is a journey starting forever...";
  } catch (error) {
    console.error("Error generating letter:", error);
    throw error;
  }
};

export const generateOilPainting = async (): Promise<string> => {
  try {
    const ai = getClient();
    // Using gemini-2.5-flash-image for general image generation as per guidelines
    const prompt = "Oil painting style masterpiece, impasto texture. A breathtaking view of a starry night sky reflecting in a calm winding river. Lush dark green forest trees on the sides. A vibrant meadow of wildflowers in the foreground. Romantic, dreamy, magical atmosphere. High quality, detailed.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      }
    });

    // Check for image in parts
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
           return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image data received from Gemini.");

  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};