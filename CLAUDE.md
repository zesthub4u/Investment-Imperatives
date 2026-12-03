# investment-imperatives

Next.js 16 App Router app. Application source is `src/app`. The `@/*` alias maps to `./src/*`.

## Commands

- Dev: `npm run dev` (http://localhost:3000)
- Build: `npm run build`
- Start: `npm run start`
- Lint: `npm run lint` (flat config in `eslint.config.mjs`)

`package.json` has no test script. Do not add a test runner unless the task asks for tests.

## Folder map

- `src/app/` — `layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`
- `public/` — static SVGs
- `.claude/` — launch profiles and permission settings
- `docs/` — notes opened only when a task needs them

## Rules that are not obvious from the code

- Tailwind CSS v4 has no `tailwind.config.*`. It loads from `@import "tailwindcss"` in `src/app/globals.css` and the plugin in `postcss.config.mjs`.
- `next.config.ts` exports an empty config object.
- Declared in `package.json` and not imported anywhere under `src/`: `@supabase/ssr`, `@supabase/supabase-js`, `recharts`, `yahoo-finance2`, `zod`.
- Never read, write, or commit `.env` files. `.env.example` templates are the exception if one is added later.

## Context

Search before you read. Use grep and glob to find the exact symbol, then read only that range of the file, never the whole thing. Never open lockfiles, build output, logs, or generated code.

Reads of `node_modules`, `dist`, `build`, `out`, `.next`, `.git`, lockfiles, logs, generated output, and `.env` files are denied in `.claude/settings.json`.

Any broad exploration (a codebase sweep, a doc search, a long log) runs in a subagent with its own context window. The subagent reads the files and returns about a 10-line summary. The main session keeps the conclusion and never the dumps.

One task per session. Run `/clear` when switching to unrelated work, and `/compact` with a short focus note when a long task passes the halfway mark, so stale tool output does not ride along on every turn.

Match the model to the job. Use Haiku for renames, lookups, formatting, and simple subagents. Use Sonnet for everyday coding. Use Opus only for architecture, hard debugging, and planning.

Load tools when they are needed, not upfront. This repo configures no MCP servers. Do not enable one unless the task needs that system. Keep skills short so only their one-line description sits in context until they are called.

When a tool returns big data (a large table or a full API response), filter it with a script and pass only the rows that matter back into the conversation. The model reads results, not raw dumps.

Measurements and the deny list: `docs/context-audit.md`.
