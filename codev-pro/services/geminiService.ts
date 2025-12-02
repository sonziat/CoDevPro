import { GoogleGenAI } from "@google/genai";
import { AIReviewResponse } from "../types";

// Initialize Gemini Client
// Note: process.env.API_KEY is assumed to be available
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMentorshipAdvice = async (
  context: string,
  userRole: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Tu es un mentor expert en développement logiciel sur une plateforme professionnelle.
      Ton interlocuteur est un ${userRole}.
      
      Contexte de la demande: ${context}
      
      Donne un conseil concis, encourageant et technique. Format Markdown.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: "Tu es un Tech Lead bienveillant et exigeant.",
      }
    });

    return response.text || "Désolé, je ne peux pas générer de conseil pour le moment.";
  } catch (error) {
    console.error("Gemini Mentorship Error:", error);
    return "Une erreur est survenue lors de la communication avec le mentor IA.";
  }
};

export const simulateCodeReview = async (
  taskDescription: string,
  mockCode: string
): Promise<AIReviewResponse> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Agis comme un Senior Software Engineer faisant une Code Review.
      
      Tâche: ${taskDescription}
      Code proposé (simulé): ${mockCode}
      
      Retourne un JSON strict avec la structure suivante:
      {
        "review": "Analyse critique et constructive du code",
        "score": (nombre entre 0 et 100),
        "suggestions": ["suggestion 1", "suggestion 2"]
      }
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIReviewResponse;
  } catch (error) {
    console.error("Gemini Review Error:", error);
    return {
      review: "Impossible d'analyser le code pour le moment.",
      score: 0,
      suggestions: ["Vérifiez votre connexion API", "Réessayez plus tard"]
    };
  }
};

export const generateProjectBrief = async (techStack: string[]): Promise<string> => {
    try {
        const model = 'gemini-2.5-flash';
        const prompt = `Génère une idée de projet réaliste et complexe pour un portfolio de développeur utilisant cette stack: ${techStack.join(', ')}.
        Inclus: Titre, Description courte, et 3 fonctionnalités clés techniques (Auth, Real-time, CI/CD, etc).
        Format Markdown court.`;

        const response = await ai.models.generateContent({
            model: model,
            contents: prompt
        });
        return response.text || "";
    } catch (e) {
        return "Erreur de génération de projet.";
    }
}
