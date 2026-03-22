import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import axios from "axios";

export type AIProvider = "gemini" | "groq" | "together" | "mistral" | "openrouter";

export interface AIServiceConfig {
  provider: AIProvider;
  model?: string;
  apiKey?: string;
}

export class AIService {
  private gemini: GoogleGenAI | null = null;
  private config: AIServiceConfig;

  constructor(config: AIServiceConfig) {
    this.config = config;
    if (config.provider === "gemini" && process.env.GEMINI_API_KEY) {
      this.gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
  }

  async generate(prompt: string, systemInstruction?: string): Promise<string> {
    if (this.config.provider === "gemini") {
      if (!this.gemini) {
        throw new Error("Gemini API Key not found");
      }
      const response: GenerateContentResponse = await this.gemini.models.generateContent({
        model: this.config.model || "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || "You are a helpful coding assistant.",
        },
      });
      return response.text || "";
    } else {
      // Proxy through our backend for other providers
      const response = await axios.post("/api/ai/generate", {
        provider: this.config.provider,
        model: this.config.model,
        prompt,
        apiKey: this.config.apiKey,
        systemInstruction,
      });
      return response.data.choices[0].message.content;
    }
  }
}

export const orchestrate = async (
  task: string,
  onUpdate: (status: string, content: string) => void,
  config: AIServiceConfig
) => {
  const ai = new AIService(config);

  // 1. Plan
  onUpdate("planning", "Planning the implementation...");
  const plan = await ai.generate(
    `Task: ${task}\n\nProvide a step-by-step plan to implement this. Format as a list.`,
    "You are a technical architect. Break down the task into logical steps."
  );
  onUpdate("planned", plan);

  // 2. Code
  onUpdate("coding", "Generating code based on the plan...");
  const code = await ai.generate(
    `Plan: ${plan}\n\nTask: ${task}\n\nWrite the complete code for this. Provide only the code block.`,
    "You are an expert developer. Write clean, production-ready code."
  );
  onUpdate("coded", code);

  // 3. Review
  onUpdate("reviewing", "Reviewing the generated code...");
  const review = await ai.generate(
    `Code: ${code}\n\nReview this code for bugs, security issues, and performance. Suggest improvements.`,
    "You are a senior code reviewer. Be critical but constructive."
  );
  onUpdate("reviewed", review);

  // 4. Improve
  onUpdate("improving", "Improving code based on review...");
  const finalCode = await ai.generate(
    `Original Code: ${code}\n\nReview: ${review}\n\nApply the improvements and provide the final version.`,
    "You are a refactoring expert. Optimize the code."
  );
  onUpdate("completed", finalCode);

  return finalCode;
};
