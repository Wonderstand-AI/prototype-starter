import OpenAI from "openai";
import { env } from "@/lib/env";
import type { AIProvider, CompletionOptions } from "../types";

const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });

export const openaiProvider: AIProvider = {
  name: "openai",

  async createCompletion({ messages, model, temperature = 0.7, maxTokens }) {
    const response = await client.chat.completions.create({
      model: model ?? env.OPENAI_MODEL,
      messages,
      temperature,
      ...(maxTokens && { max_tokens: maxTokens }),
    });
    return response.choices[0]?.message?.content ?? "";
  },

  async createStreamingCompletion({ messages, model, temperature = 0.7, maxTokens }) {
    const response = await client.chat.completions.create({
      model: model ?? env.OPENAI_MODEL,
      messages,
      temperature,
      stream: true,
      ...(maxTokens && { max_tokens: maxTokens }),
    });

    const encoder = new TextEncoder();

    return new ReadableStream({
      async start(controller) {
        for await (const chunk of response) {
          const text = chunk.choices[0]?.delta?.content ?? "";
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
        controller.close();
      },
    });
  },
};
