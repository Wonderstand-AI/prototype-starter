import { z } from "zod";

const envSchema = z.object({
  OPENAI_API_KEY: z
    .string()
    .min(1, "OPENAI_API_KEY is required")
    .refine((key) => !key.includes("your-") && !key.includes("-here"), {
      message: "OPENAI_API_KEY still has the placeholder value. Add your real key to .env.local",
    }),
  AI_PROVIDER: z.string().default("openai"),
  OPENAI_MODEL: z.string().default("gpt-4o"),
  DATABASE_URL: z.string().default("file:./dev.db"),
});

function parseEnv() {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables");
  }
  return parsed.data;
}

export const env = parseEnv();
