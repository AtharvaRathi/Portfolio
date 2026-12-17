import type { AIProvider, AIResponse } from "./provider";

export class GeminiProvider implements AIProvider {
  async ask(question: string, systemPrompt: string): Promise<AIResponse> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) throw new Error("Gemini is not configured");

    const primary = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    const models = Array.from(new Set([primary, "gemini-3.1-flash-lite"]));
    for (let index = 0; index < models.length; index++) {
      const name = models[index];
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(name)}:generateContent`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
            signal: AbortSignal.timeout(9500),
            cache: "no-store",
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: "user", parts: [{ text: question }] }],
              generationConfig: { maxOutputTokens: 2048 },
            }),
          },
        );
        if (!response.ok) {
          throw Object.assign(new Error("Gemini request failed"), { status: response.status });
        }
        const result = await response.json() as {
          candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
        };
        const answer = result.candidates?.[0]?.content?.parts
          ?.filter((part) => !part.thought)
          .map((part) => part.text ?? "")
          .join("")
          .trim();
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
