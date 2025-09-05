
import { GoogleGenAI, Modality } from "@google/genai";

// Assume API_KEY is set in the environment
if (!process.env.API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we'll alert and throw to stop execution.
  alert("API_KEY environment variable not set. The app cannot function.");
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PROMPT = "Remove the background of this image. The new background should be transparent. Only return the resulting image, no text.";

export async function removeBackground(base64ImageData: string, mimeType: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: PROMPT,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // Find the image part in the response
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData) {
        const resultMimeType = part.inlineData.mimeType;
        const resultBase64Data = part.inlineData.data;
        // The Gemini Vision API for background removal often returns PNG
        return `data:${resultMimeType};base64,${resultBase64Data}`;
      }
    }
    
    // If no image part is found
    return null;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI service.");
  }
}
