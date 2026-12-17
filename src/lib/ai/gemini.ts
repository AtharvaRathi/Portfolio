import { GoogleGenerativeAI } from "@google/generative-ai";
import { AIProvider, AIResponse } from "./provider";

export class GeminiProvider implements AIProvider {
  private client: GoogleGenerativeAI;

  constructor() {
    this.client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  }

  async ask(question: string, systemPrompt: string): Promise<AIResponse> {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not set.");
    }

    const model = this.client.getGenerativeModel({
      model: process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite",
      systemInstruction: systemPrompt,
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 1200,
      },
    });

    const prompt = `${question}\n\nReturn your response in JSON format exactly like: { "answer": "...", "relatedSection": "me" | "projects" | "research" | "skills" | "contact" | "resume" | null }`;

    const result = await model.generateContent(prompt, { timeout: 18000 });
    const response = await result.response;
    const text = response.text();

    try {
      // Clean up markdown block if the model still outputs it despite responseMimeType
      const cleanText = text
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();
      return JSON.parse(cleanText) as AIResponse;
    } catch {
      throw new Error("Invalid Gemini JSON response");
    }
  }
}
