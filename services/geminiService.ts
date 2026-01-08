
import { GoogleGenAI, Type } from "@google/genai";
import { Message, BoardSummary } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzePost = async (content: string): Promise<{ sentiment: string, category: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following message board post and return a JSON object with 'sentiment' (one emoji and one word, e.g., "😊 Friendly") and 'category' (one word, e.g., "Question", "Idea", "General"). Message: "${content}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ["sentiment", "category"]
        }
      }
    });

    return JSON.parse(response.text || '{"sentiment": "😐 Neutral", "category": "General"}');
  } catch (error) {
    console.error("Error analyzing post:", error);
    return { sentiment: "😐 Neutral", category: "General" };
  }
};

export const summarizeBoard = async (messages: Message[]): Promise<BoardSummary> => {
  if (messages.length === 0) {
    return { topic: "Quiet board", mood: "Waiting for activity", latestInsights: "No messages yet." };
  }

  const boardContent = messages.slice(0, 10).map(m => `${m.author}: ${m.content}`).join("\n");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize the current state of this message board based on the last 10 posts. Return JSON with 'topic', 'mood', and 'latestInsights' (short paragraph). Posts:\n${boardContent}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            mood: { type: Type.STRING },
            latestInsights: { type: Type.STRING },
          },
          required: ["topic", "mood", "latestInsights"]
        }
      }
    });

    return JSON.parse(response.text || '{"topic": "General Chat", "mood": "Active", "latestInsights": "The board is lively today."}');
  } catch (error) {
    console.error("Error summarizing board:", error);
    return { topic: "Conversation", mood: "Active", latestInsights: "Community members are sharing their thoughts." };
  }
};
