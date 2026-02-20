export interface Message {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface CompletionOptions {
  messages: Message[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AIProvider {
  name: string;
  createCompletion(options: CompletionOptions): Promise<string>;
  createStreamingCompletion(
    options: CompletionOptions
  ): Promise<ReadableStream<Uint8Array>>;
}
