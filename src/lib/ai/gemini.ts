import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIProvider, AIResponse } from "./provider";

export class GeminiProvider implements AIProvider {
  async ask(question: string, systemPrompt: string): Promise<AIResponse> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) throw new Error("Gemini is not configured");

    const client = new GoogleGenerativeAI(apiKey);
    const primary = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    const models = Array.from(new Set([primary, "gemini-3.1-flash-lite"]));
    for (let index = 0; index < models.length; index++) {
      const name = models[index];
      try {
        const model = client.getGenerativeModel({
          model: name,
          systemInstruction: systemPrompt,
          generationConfig: { maxOutputTokens: 2048 },
        });

        const { response } = await model.generateContent(question, {
          timeout: 9500,
        });
        const answer = response.text().trim();
        if (!answer) throw new Error("Gemini returned an empty response");
        return { answer, relatedSection: null };
      } catch (error) {
        const status = (error as { status?: number } | null)?.status;
        // Authentication errors and quota limits should not trigger extra calls.
        if (index === models.length - 1 || (status && status < 500 && status !== 404))
          throw error;
        console.warn("Portfolio AI: trying alternate Gemini model", { status });
      }
    }
    throw new Error("Gemini models unavailable");
  }
}
