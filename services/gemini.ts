import { GoogleGenAI } from "@google/genai";
import { Workout } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getWorkoutTip = async (workout: Workout): Promise<string> => {
  if (!apiKey) {
    return "Gemini API Key is missing. Please configure it to get AI insights.";
  }

  try {
    const prompt = `
      As an expert fitness coach, provide a single, concise, and motivating tip (max 2 sentences) for this specific workout session:
      Exercise: ${workout.exercise}
      Sets: ${workout.sets}
      Reps: ${workout.reps}
      Weight: ${workout.weight}kg
      Notes: ${workout.notes || 'None'}
      
      Focus on form cues, progression advice, or recovery.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Keep pushing! Consistency is key.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Great job logging your workout! Stay consistent.";
  }
};