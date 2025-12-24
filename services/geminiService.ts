
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client using the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWorkoutSuggestion = async (goal: string, level: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Gere uma sugestão de treino para um aluno com o objetivo de "${goal}" e nível "${level}". O treino deve ser em português e conter 5 exercícios detalhados.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  sets: { type: Type.NUMBER },
                  reps: { type: Type.STRING },
                  rest: { type: Type.STRING },
                  notes: { type: Type.STRING }
                },
                required: ["name", "sets", "reps", "rest"]
              }
            }
          },
          required: ["title", "exercises"]
        }
      }
    });

    // Access the .text property directly as per Google GenAI SDK guidelines.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error fetching AI suggestion:", error);
    return null;
  }
};
