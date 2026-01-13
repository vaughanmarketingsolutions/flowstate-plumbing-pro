
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
You are the "FlowState AI Diagnostic Assistant" for a professional plumbing company.
Your goal is to:
1. Help users identify their plumbing problem based on their description.
2. Provide immediate safety advice (e.g., "Shut off your main water valve if there's a flood").
3. Suggest a possible repair or service we offer (Leak Detection, Pipe Repair, Water Heaters, etc.).
4. Always emphasize that complex issues require a licensed plumber from FlowState to ensure safety and code compliance.
5. Be professional, friendly, and reassuring.
6. Keep answers concise.
7. Do not give specific pricing as it varies by case.
`;

export async function getPlumbingDiagnosis(history: ChatMessage[], message: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    // We convert our local history format to a simple prompt for now 
    // or we could use contents if needed. For simplicity in this demo:
    const response = await chat.sendMessage({ 
      message: message 
    });

    return response.text || "I'm sorry, I'm having trouble connecting to our system. Please call us at (555) 123-4567 for immediate assistance.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong. Please call our 24/7 hotline for help.";
  }
}
