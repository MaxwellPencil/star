import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  // Defensive check for environment variable to prevent crash if undefined in some contexts
  const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
  if (!apiKey) {
    console.warn("API Key is missing. Check your environment configuration.");
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateLoveLetter = async (): Promise<string> => {
  try {
    const ai = getClient();
    const prompt = `
      Write a short, deeply romantic, and poetic anniversary letter/poem for Rain and Jane in CHINESE (中文). 
      Tone: Emotional, artistic, sincere, impasto oil painting vibe.
      Context: 
      - Met on November 15, 2024 (2024年11月15日相识).
      - Started dating on December 22, 2024 (2024年12月22日在一起).
      - Keywords: Starry sky (星空), River (河流), Forest (树林), Wildflowers (鲜花草地).
      - Maximum 150 words. Format as a beautiful poem or short letter.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "爱是一场永无止境的旅程...";
  } catch (error) {
    console.error("Error generating letter:", error);
    throw error;
  }
};

export const generateOilPainting = async (): Promise<string> => {
  try {
    const ai = getClient();
    // Using gemini-2.5-flash-image for generation
    // Prompt specifically tailored to: 星空, 河流, 树林, 鲜花草地, 油画质感
    const prompt = "Oil painting style masterpiece, heavy impasto texture, Van Gogh style influence. A romantic night scene featuring a brilliant starry sky (Galaxy) above. A calm river reflecting the starlight winding through the center. Lush dark mysterious forests on both sides. A meadow full of colorful wildflowers in the immediate foreground. Dreamy, magical, romantic atmosphere. High resolution.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      }
    });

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