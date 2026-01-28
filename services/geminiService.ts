
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export class AIService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private initChat() {
    if (!this.chat) {
      this.chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
    }
    return this.chat;
  }

  async sendMessage(message: string): Promise<string> {
    const chat = this.initChat();
    try {
      const response: GenerateContentResponse = await chat.sendMessage({ message });
      return response.text || "I'm sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I encountered an error while processing your request. Please try again later.";
    }
  }

  async sendMessageStream(message: string, onChunk: (chunk: string) => void) {
    const chat = this.initChat();
    try {
      const stream = await chat.sendMessageStream({ message });
      for await (const chunk of stream) {
        const text = (chunk as GenerateContentResponse).text;
        if (text) onChunk(text);
      }
    } catch (error) {
      console.error("Gemini Stream Error:", error);
      onChunk("\n[An error occurred during streaming]");
    }
  }

  resetChat() {
    this.chat = null;
  }
}

export const aiService = new AIService();
