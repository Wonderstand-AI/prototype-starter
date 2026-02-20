import { createStreamingCompletion } from "@/lib/ai/gateway";
import type { Message } from "@/lib/ai/types";

export async function POST(req: Request) {
  const { messages, provider } = (await req.json()) as {
    messages: Message[];
    provider?: string;
  };

  const stream = await createStreamingCompletion({
    messages,
    provider,
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
