# Context audit

Measured on 2026-12-03 from `main` at `8b2f506`, plus the files this change adds. `/context` is not available in this environment, so none of the token figures below come from it.

Character counts are measured Unicode code points (`len` of the UTF-8 text). Estimated tokens are `ceil(characters / 4)`. Byte sizes are measured file or directory sizes. A number is labeled **measured** or **estimated** in the table it appears in. Binary files get a byte size and no token estimate.

Claude Code loads `CLAUDE.md` into every session. It does not load `README.md`, `.claude/settings.json`, or `.claude/launch.json` as prompt text. `settings.json` is harness configuration: the deny rules are enforced, and the file body is not a memory file. This repo has no `AGENTS.md`, no `.cursor/rules`, no `.claude/rules`, no `.claude/skills`, and no nested `CLAUDE.md`.

## Session start, before and after

| Source | Before | After | In the prompt? |
| --- | --- | --- | --- |
| `CLAUDE.md` | Absent (measured). 0 characters. 0 estimated tokens. | 2,591 characters, 2,599 bytes, 44 lines (measured). 648 estimated tokens. | Yes, after |
| `AGENTS.md` | Absent (measured). 0 estimated tokens. | Absent (measured). 0 estimated tokens. | No file |
| `.cursor/rules` | Absent (measured). 0 estimated tokens. | Absent (measured). 0 estimated tokens. | No file |
| Nested `CLAUDE.md`, `.claude/rules`, `.claude/skills` | Absent (measured). 0 estimated tokens. | Absent (measured). 0 estimated tokens. | No files |
| MCP tool definitions | No `.mcp.json` and no `mcpServers` entry (measured). 0 estimated tokens. | Still none. The new settings file has no `mcpServers` key. 0 estimated tokens. | No |
| `README.md` | 1,450 characters (measured). Not auto-loaded. 0 estimated prompt tokens. | Unchanged. 0 estimated prompt tokens. | No |
| `.claude/settings.json` | Absent (measured). | 780 characters, 31 lines (measured). 195 estimated tokens if the file were read. 0 estimated prompt tokens. | No |
| `.claude/launch.json` | 314 characters (measured). Not auto-loaded. | Unchanged. Not auto-loaded. | No |
| **Project text in the session-start prompt** | **0 estimated tokens** | **648 estimated tokens** | `CLAUDE.md` only |

The session-start prompt from this repo goes from 0 to 648 estimated tokens. That increase is the lean instruction file. It is not a reduction. The reduction is in files a session no longer opens, in the next section.

## What an agent tends to crawl

These paths do not load at session start. The character counts are the cost of reading the whole file.

| Path | Measured size | Estimated tokens if read whole | Ordinary work needs it? | After this change |
| --- | --- | --- | --- | --- |
| `package-lock.json` | 260,720 characters | 65,180 | No | `Read` denied |
| `.git/` | 154,059 bytes for the directory. 26 UTF-8 files, 28,052 characters. | 7,013 for those text files. No token estimate for the binary objects. | No. Use `git` commands. | `Read` denied inside `.git/` |
| `src/app/page.tsx` | 2,885 characters | 722 | Only when the page changes | On demand, and only the range you need |
| `src/app/layout.tsx` | 689 characters | 173 | Only when the layout changes | On demand |
| `src/app/globals.css` | 488 characters | 122 | Only when styles change | On demand |
| `src/app/favicon.ico` | 25,931 bytes, binary | None | No | Leave it closed |
| `README.md` | 1,450 characters | 363 | No. Commands are in `CLAUDE.md`. | On demand |
| `public/*.svg` (5 files) | 3,314 characters | 829 | No, unless the asset is the task | On demand |
| Config text: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `.gitignore`, `.claude/launch.json` | 2,851 characters | 713 | Only the file the task is changing | On demand |
| `node_modules/`, `.next/`, `dist/`, `build/`, `out/`, `coverage/` | Not in the tree (measured). 0 files. | No estimate. There is nothing to count. | No | `Read` denied for when they appear |

Working-tree text, excluding `package-lock.json`, `.git/`, and the binary favicon: 11,677 characters, 2,920 estimated tokens. Adding `package-lock.json` makes 272,397 characters, 68,100 estimated tokens. Both totals are `ceil` of those measured sums divided by 4, not `/context` output. `.git/` is not included in either total.

`node_modules` and the build directories are also listed in `.gitignore`. Claude Code's search tools skip gitignored paths by default. The deny rules additionally block an explicit read, which gitignore does not block.

## MCP servers to disable

None. Nothing in this repo configures an MCP server.

Checked on this tree: no `.mcp.json`, no `.cursor/mcp.json`, no `mcpServers` key, no plugin file. The new `.claude/settings.json` does not add one. User-level servers in a personal Claude Code or Cursor config were not part of this repo and were not measured, so this audit does not disable them.

## Permission deny rules

`.claude/settings.json` did not exist. It now contains only `permissions.deny` `Read` rules, using the project-settings patterns from Claude Code's permissions docs. This environment did not execute Claude Code against those rules, so the match behavior is the documented one, not a runtime test.

Denied reads:

- `node_modules`, `dist`, `build`, `out`, `.next`, `coverage`, and the contents of `.git`
- Lockfiles: `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `bun.lock`, `bun.lockb`, `npm-shrinkwrap.json`
- Logs: `*.log`, `npm-debug.log*`, `yarn-debug.log*`, `yarn-error.log*`, `.pnpm-debug.log*`
- Generated: `next-env.d.ts`, `*.tsbuildinfo`
- Secrets: `.env` and `.env.*`, with carve-outs for `.env.example`, `.env.local.example`, and `.env*.example`

No `.env*` file is in this tree (measured). The carve-outs are so a future example template stays readable.

Directory patterns end in `/**/*`, so the directory itself can still be listed. `Read` deny rules also block Edit and Write on the same path in current Claude Code. Shell commands that read a file without naming it can still surface contents. `CLAUDE.md` tells the session not to open these paths.

## Final check

- The command list repeats the `package.json` scripts on purpose. Those four commands are what a session needs without opening the manifest. The alias line is the one fact from `tsconfig.json` worth keeping in the prompt.
- `next.config.ts` being empty, Tailwind v4 having no config file, and five declared dependencies having no `src/` imports are conclusions from the tree. They are not comments the code already makes.
- Launch profiles stay in `.claude/launch.json` (314 characters measured). They are not copied into `CLAUDE.md`.
- This audit stays in `docs/context-audit.md` and is linked, not inlined.
- The context rules (search before reading, subagents, `/clear` and `/compact`, Haiku / Sonnet / Opus, tools on demand, filter large tool output) apply to every session. That is why they sit in `CLAUDE.md` and nowhere else.
- A new engineer can find the scripts, the `src/app` map, the Tailwind setup, and the fact that Supabase, Recharts, `yahoo-finance2`, and Zod have no call sites yet.

`origin/feature/phase1-scaffold` is not this working tree and was not measured. Routine work on this branch should not check it out to load more context.

## WHAT AM I STILL PAYING FOR?

- **648 estimated tokens on every Claude Code session**, from `CLAUDE.md`. Before this change the repo contributed 0 estimated tokens to the session-start prompt. The file is 44 lines. Further cuts mean dropping a command, the folder map, or a context rule.
- **Claude Code's own system prompt, built-in tools, and anything in the user account** (`~/.claude/CLAUDE.md`, user settings, user MCP servers). Those are outside this repo. They were not measured. A real session still pays for them.
- **`README.md`**, the create-next-app text, 1,450 characters, 363 estimated tokens, only when a task opens it.
- **`package-lock.json`**, 260,720 characters, 65,180 estimated tokens if something prints it. The file stays committed. The `Read` deny blocks the file tools. A shell dump can still put it in the conversation. The instruction is to leave it closed.
- **`.git/`**, 154,059 bytes on disk. Reading every UTF-8 file under it would be 28,052 characters, 7,013 estimated tokens, mostly unused sample hooks. `git` output still enters the conversation when you run git.
- **Install and build output that is not here yet.** `node_modules`, `.next`, `dist`, `build`, `out`, and `coverage` measured as absent. Their token cost appears only after install or build. The deny rules are the cap. No size was invented for them.
- **No project MCP tax.** There is no server to disable and no tool schema from this repo in the prompt.
- **Declared dependencies with no `src/` imports** (`@supabase/ssr`, `@supabase/supabase-js`, `recharts`, `yahoo-finance2`, `zod`). The declarations are a few lines of `package.json`. Their documentation and installed sources cost tokens only on the task that wires them.
- **This audit.** It is linked from `CLAUDE.md` and is not part of the 648. Its own size is the measured count in the sentence below, paid only when a task opens the file.

This file is 9,273 characters (2,319 estimated tokens) and does not load at session start.
