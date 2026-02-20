import { env } from "@/lib/env";
import type { AIProvider, CompletionOptions } from "./types";
import { openaiProvider } from "./providers/openai";

// ── Provider Registry ──────────────────────────────────────────────
// To add a new provider:
//   1. Create src/lib/ai/providers/<name>.ts implementing AIProvider
//   2. Add the key to .env.local
//   3. Register it in the map below

const providers: Record<string, AIProvider> = {
  openai: openaiProvider,
};

// ── Public API ─────────────────────────────────────────────────────

function getProvider(name?: string): AIProvider {
  const key = name ?? env.AI_PROVIDER;
  const provider = providers[key];
  if (!provider) {
    throw new Error(
      `Unknown AI provider "${key}". Registered: ${Object.keys(providers).join(", ")}`
    );
  }
  return provider;
}

export async function createCompletion(
  options: CompletionOptions & { provider?: string }
) {
  const { provider: providerName, ...rest } = options;
  return getProvider(providerName).createCompletion(rest);
}

export async function createStreamingCompletion(
  options: CompletionOptions & { provider?: string }
) {
  const { provider: providerName, ...rest } = options;
  return getProvider(providerName).createStreamingCompletion(rest);
}
