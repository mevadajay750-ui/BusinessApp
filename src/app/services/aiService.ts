/**
 * AI integration layer — plug in LLM providers, on-device models, or cloud APIs.
 * Keeps feature modules decoupled from vendor-specific SDKs.
 */
export type AiRequest = {
  prompt: string;
  context?: Record<string, unknown>;
};

export const aiService = {
  async complete(_request: AiRequest): Promise<string> {
    // Future: OpenAI, Gemini, or on-device inference
    return '';
  },
};
