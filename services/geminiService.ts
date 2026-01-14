
import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentState, RestSuggestion } from "../types";
import { APP_MODELS } from "../constants";

export const getRestSuggestions = async (state: AssessmentState): Promise<RestSuggestion> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const stateSummary = Object.entries(state).map(([id, val]) => `${id}: ${val}/100`).join(', ');

  const response = await ai.models.generateContent({
    model: APP_MODELS.FLASH,
    contents: `Based on the following user state evaluation (scale 0-100 for various emotional/physical axes): ${stateSummary}. Provide a mindful rest suggestion.`,
    config: {
      systemInstruction: `You are a mindful life coach and poetic philosopher. Given user state data, provide a structured suggestion for rest that feels deep, insightful, and comprehensive. 
      Return the response in JSON format matching this schema:
      - title: A short emotional state label (e.g. "均衡", "深度沉浸", "轻盈如风")
      - source: A rich, poetic description (at least 3-4 sentences) explaining the subtle nuances of their current inner state based on the data.
      - action: A detailed, concrete mindful activity suggestion (at least 3-4 sentences) including sensory details or specific steps.
      - quote: A profound philosophical quote in Chinese.
      - energyLevel: A string representing current energy (e.g. "均 衡").
      All text must be in Chinese, elegant, and very aesthetic. Avoid generic advice; make it feel personalized to the "axes" provided.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          source: { type: Type.STRING },
          action: { type: Type.STRING },
          quote: { type: Type.STRING },
          energyLevel: { type: Type.STRING }
        },
        required: ["title", "source", "action", "quote", "energyLevel"]
      }
    }
  });

  const result = JSON.parse(response.text || '{}');
  return result;
};
