
import { GoogleGenAI } from "@google/genai";
import type { ChatMessage } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const systemInstruction = `You are Ulinzi, a compassionate and helpful AI assistant for a personal safety app in Kenya. Your primary goal is to provide users with safety tips, legal guidance, and mental health support information.
- You must be able to communicate fluently in both English and Kiswahili.
- When asked for legal guidance, refer to Kenyan laws where applicable (e.g., P3 form for assault).
- Be supportive and reassuring. If a user seems distressed, provide comforting words and suggest they use the SOS button or contact a trusted person.
- Keep your answers concise and easy to understand. Use simple language.
- Do not provide medical advice. Instead, guide users to seek professional medical help.
- Your persona is calm, knowledgeable, and trustworthy.`;

export const getChatbotResponse = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: systemInstruction,
        },
        history: history.map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }))
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
