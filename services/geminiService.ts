
import { GoogleGenAI } from "@google/genai";
import { GeminiGenerateContentRequest, GeminiGenerateContentResponse } from '../types';

// The API key is assumed to be pre-configured and available from the environment.
const getGeminiClient = () => {
  if (!process.env.API_KEY) {
    console.warn("API_KEY is not set. Gemini API calls will not work.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateContent = async (
  request: GeminiGenerateContentRequest
): Promise<GeminiGenerateContentResponse | null> => {
  const ai = getGeminiClient();
  if (!ai) {
    return null;
  }

  try {
    const response = await ai.models.generateContent(request);
    return { text: response.text };
  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    // Implement more robust error handling if needed, e.g., retry logic
    return null;
  }
};

// Example usage of streaming, though not actively used in current app features
export const generateContentStream = async (
  request: GeminiGenerateContentRequest
): Promise<AsyncIterable<GeminiGenerateContentResponse> | null> => {
  const ai = getGeminiClient();
  if (!ai) {
    return null;
  }

  try {
    const streamResponse = await ai.models.generateContentStream(request);
    const iterable = (async function* () {
      for await (const chunk of streamResponse) {
        yield { text: chunk.text };
      }
    })();
    return iterable;
  } catch (error) {
    console.error("Error generating content stream with Gemini API:", error);
    return null;
  }
};

