# Prototype Starter

A ready-to-go starter kit for spinning up AI-powered prototypes quickly. Built with Next.js, Tailwind CSS, and an AI gateway that makes it easy to swap between LLM providers.

---

## What's Inside

- **Next.js** (App Router) with TypeScript
- **Tailwind CSS** + **shadcn/ui** components
- **AI Gateway** — call any LLM through one interface (OpenAI included out of the box)
- **SQLite database** via Prisma (zero setup, works locally)
- **Streaming chat UI** — ready to use on the homepage
- **Zod-validated environment** — fails fast if a key is missing or still has the placeholder

---

## Creating a New Project

Follow these steps every time you want to start a new prototype.

### Step 1: Clone the repo

Open your terminal and run:

```bash
git clone https://github.com/Wonderstand-AI/prototype-starter.git my-project-name
```

Replace `my-project-name` with whatever you want to call your project. Use dashes instead of spaces (e.g. `customer-dashboard`, `sms-demo`).

### Step 2: Go into the new folder

```bash
cd my-project-name
```

### Step 3: Run the setup script

```bash
./setup.sh my-project-name
```

Use the same name you used in Step 1. The script will:

- Rename the project everywhere (page title, nav bar, package.json)
- Install all dependencies
- Set up a fresh database
- Create a `.env.local` file for your keys
- Create your first git commit

This takes about a minute. Wait until you see "Done!" before continuing.

### Step 4: Add your API key

Open the file called `.env.local` in your code editor. Find this line:

```
OPENAI_API_KEY="sk-your-openai-key-here"
```

Replace `sk-your-openai-key-here` with your actual OpenAI API key. Keep the quotes.

> **Important:** The app will not start without a real key. If you see an error about "placeholder value", this is the step you missed.

### Step 5: Start the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see a chat interface. Type a message to confirm everything works.

To stop the app, press `Ctrl + C` in your terminal.

---

## Quick Start (for the impatient)

```bash
git clone https://github.com/Wonderstand-AI/prototype-starter.git my-project
cd my-project
./setup.sh my-project
# Add your OpenAI key to .env.local
npm run dev
```

---

## Project Structure

Here's where everything lives:

```
src/
  app/
    api/chat/route.ts         → The backend endpoint that talks to the LLM
    layout.tsx                 → The page shell (nav bar, toast notifications)
    page.tsx                   → The homepage (renders the chat)

  lib/
    ai/
      gateway.ts              → The main AI interface — you call this from your code
      types.ts                → Shared types for all LLM providers
      providers/
        openai.ts             → OpenAI implementation

    db.ts                     → Database connection
    env.ts                    → Environment variable validation

  components/
    chat.tsx                  → The chat UI component (streaming messages)
    layout/nav.tsx            → The top navigation bar
    ui/                       → Reusable UI components (button, input, etc.)

prisma/
  schema.prisma               → Database schema (define your tables here)

.env.example                  → Template for environment variables (safe to commit)
.env.local                    → Your actual keys (never committed)
setup.sh                      → Run this after cloning to set up a new project
```

---

## Everyday Commands

| Command              | What it does                                    |
| -------------------- | ----------------------------------------------- |
| `npm run dev`        | Start the development server at localhost:3000  |
| `npm run build`      | Create a production build                       |
| `npm run db:migrate` | Apply database changes after editing the schema |
| `npm run db:studio`  | Open a visual database browser                  |

---

## How To: Add a New LLM Provider

Want to use a different AI model alongside (or instead of) OpenAI? Here's how.

### 1. Create the provider file

The easiest way is to copy the existing OpenAI file as a starting point:

```bash
cp src/lib/ai/providers/openai.ts src/lib/ai/providers/anthropic.ts
```

Open the new file and swap out the OpenAI SDK calls for the new provider's SDK. The file needs to export an object with two methods: `createCompletion` (returns a string) and `createStreamingCompletion` (returns a stream).

### 2. Add the API key

Open `.env.local` and add a new line with the key:

```
ANTHROPIC_API_KEY="your-key-here"
```

Then open `src/lib/env.ts` and add validation for the new key inside the `envSchema` object:

```ts
ANTHROPIC_API_KEY: z.string().min(1, "ANTHROPIC_API_KEY is required"),
```

### 3. Register the provider

Open `src/lib/ai/gateway.ts`. Import your new provider at the top and add it to the `providers` map:

```ts
import { anthropicProvider } from "./providers/anthropic";

const providers: Record<string, AIProvider> = {
  openai: openaiProvider,
  anthropic: anthropicProvider,  // add this line
};
```

### 4. Use it

**Option A — Make it the default.** In `.env.local`, change:

```
AI_PROVIDER="anthropic"
```

**Option B — Use it per-request.** Pass `provider` when calling the chat endpoint:

```json
{ "messages": [...], "provider": "anthropic" }
```

---

## How To: Change the Database

The database schema lives in `prisma/schema.prisma`. It comes with two tables: `Conversation` and `Message`.

To add or change tables:

1. Open `prisma/schema.prisma` and make your changes
2. Run `npm run db:migrate`
3. Give the migration a short name when prompted (e.g. "add-users-table")
4. Done — the updated models are ready to use in your code via `db.conversation.findMany()` etc.

To browse your database visually, run `npm run db:studio` — it opens a web interface where you can view and edit records.

---

## Troubleshooting

**"OPENAI_API_KEY still has the placeholder value"**
Open `.env.local` and replace `sk-your-openai-key-here` with your real OpenAI API key.

**"Invalid environment variables" on startup**
You're missing a required key in `.env.local`. The error message tells you which one.

**"Cannot find module '@/generated/prisma/client'"**
The database client needs to be regenerated. Run:
```bash
npx prisma generate
```

**Chat sends a message but nothing comes back**
Check that your `OPENAI_API_KEY` in `.env.local` is valid and that the account has credits.

**"command not found: ./setup.sh"**
Make the script executable first:
```bash
chmod +x setup.sh
```
Then try again.

**Port 3000 is already in use**
Another app is using that port. Either stop it, or start this app on a different port:
```bash
npm run dev -- -p 3001
```
