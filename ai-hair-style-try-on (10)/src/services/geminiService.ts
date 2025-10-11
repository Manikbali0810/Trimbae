import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

// FIX: Switched from `import.meta.env` to `process.env` to adhere to API key guidelines.
// Access the API key from environment variables as per the guidelines.
// It is assumed to be available in the execution context.
const API_KEY = (globalThis as any).process?.env?.API_KEY;

let ai: GoogleGenAI | null = null;

// Lazily initialize the GoogleGenAI client
function getAiClient(): GoogleGenAI {
  if (ai) {
    return ai;
  }
  if (!API_KEY) {
    // This error will be caught and displayed to the user.
    // FIX: Updated error message to refer to API_KEY instead of VITE_API_KEY.
    throw new Error("API_KEY is not configured. Please set it in your environment variables.");
  }
  ai = new GoogleGenAI({ apiKey: API_KEY });
  return ai;
}

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data.split(',')[1],
      mimeType,
    },
  };
};

export const editImageWithHairstyle = async (
  base64Image: string,
  prompt: string
): Promise<string> => {
  try {
    const aiClient = getAiClient();
    const model = 'gemini-2.5-flash-image';
    const mimeType = base64Image.match(/data:(.*);base64,/)?.[1] ?? 'image/jpeg';
    const imagePart = fileToGenerativePart(base64Image, mimeType);

    const response: GenerateContentResponse = await aiClient.models.generateContent({
      model: model,
      contents: {
        parts: [
          imagePart,
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    
    throw new Error("No image was generated in the response.");

  } catch (error) {
    console.error("Error editing image with Gemini:", error);
    throw new Error((error as Error).message || "Failed to communicate with the AI model.");
  }
};
