# 🇮🇳 ManasCode — Hinglish-first coding agent

**Apni bhasha mein code karo — kisi bhi model ke saath, free mein bhi.**

A clean-room, open-source coding agent that understands Hinglish, Hindi (Devanagari) and English prompts, and runs on **any** model: Sarvam (`sarvam-30b`, `sarvam-105b`), a free local model via Ollama, OpenRouter, or any OpenAI-compatible endpoint. Features: minimal toolset, exact-string fail-safe edits, tool-call repair, session checklist, context compaction, repo map, Plan Mode, and replies in the user's language with code kept in English. (Inspired by publicly documented coding agents such as Claude Code and opencode; not affiliated with them.)

---

## 🌟 Architecture & Completed Milestones (Days 1 to 4)

```
                            ┌────────────────────────────────────────┐
                            │    Developer Input (Hinglish / DEV)    │
                            └───────────────────┬────────────────────┘
                                                │
                                                ▼
                            ┌────────────────────────────────────────┐
                            │    Language Detector & Transliterate   │
                            │  (detector.ts & transliterate.ts)      │
                            └───────────────────┬────────────────────┘
                                                │
                                                ▼
                            ┌────────────────────────────────────────┐
                            │    Interactive CLI REPL (cli.ts)       │
                            │  Hinglish Aliases: /yojana, /karo, etc.│
                            └───────────────────┬────────────────────┘
                                                │
                                                ▼
                            ┌────────────────────────────────────────┐
                            │    Context Compactor & Repo Map        │
                            │  - MANAS.md + AGENTS.md Instructions   │
                            │  - Compact Symbol Index (<repo_map>)   │
                            │  - Tool Output & History Compaction    │
                            └───────────────────┬────────────────────┘
                                                │
                                                ▼
                            ┌────────────────────────────────────────┐
                            │       Autonomous Agent Loop            │
                            │  Plan Mode Gate & Multi-Turn Execution │
                            └───────┬────────────────────────▲───────┘
                                    │                        │
                      LLM Request   │                        │ Tool Results
                                    ▼                        │
         ┌──────────────────────────────────────┐            │
         │       Model Provider Layer           │            │
         │  - Sarvam AI (api-subscription-key)  │            │
         │  - OpenAI-compatible fallback        │            │
         │  - Offline Deterministic Mock        │            │
         └──────────────────┬───────────────────┘            │
                            │                                │
                            ▼                                │
         ┌──────────────────────────────────────┐            │
         │      Tool-Call Repair Layer          │            │
         │  - Strip markdown code blocks        │            │
         │  - Auto-fix trailing commas & keys   │            │
         │  - Tag fallback (<tool_call> tags)   │            │
         └──────────────────┬───────────────────┘            │
                            │ Cleaned Tool Calls             │
                            ▼                                │
         ┌───────────────────────────────────────────────────┴───────┐
         │              Minimal 7-Tool Suite                         │
         │  • read   : line numbers + pagination                     │
         │  • write  : auto-mkdir parent directories                 │
         │  • edit   : fail-safe exact unique match (no line drift)  │
         │  • bash   : sandboxed exec + dangerous command blocklist  │
         │  • grep   : regex & string codebase search                │
         │  • glob   : pattern-based file discovery                  │
         │  • todo   : session planning checklist tracker            │
         └───────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### 1. Pick a model (create `.env` in the project root)

**Free local path (no signup):** run [Ollama](https://ollama.com) with a coder model, then:

```bash
OPENAI_BASE_URL="http://localhost:11434/v1"   # no API key needed
OPENAI_MODEL="qwen2.5-coder:7b"
```

**Sarvam:**

```bash
SARVAM_API_KEY="your-sarvam-api-key"
SARVAM_MODEL="sarvam-30b" # or sarvam-105b
```

**OpenRouter / any OpenAI-compatible API:** set `OPENAI_BASE_URL`, `OPENAI_API_KEY`, `OPENAI_MODEL`.

| Variable | Values | Default |
| :--- | :--- | :--- |
| `HARNESS_PROVIDER` | `auto` \| `sarvam` \| `openai` \| `mock` | `auto` (Sarvam key → Sarvam, OpenAI key or custom URL → OpenAI-compatible, else mock) |
| `HARNESS_LANG` | `auto` \| `hinglish` \| `devanagari` \| `english` | `auto` |
| `HARNESS_CODE_COMMENTS` | `english` \| `user` | `english` (comments stay English; `user` writes them in your language) |
| `HARNESS_MAX_STEPS` | number | `25` |

*(With no model configured the harness runs in an offline mock mode, so the CLI, tests and benchmark still work without credentials.)*

---

### 2. Available Commands

| Command | Description |
| :--- | :--- |
| `npm run harness` | Launch interactive terminal REPL CLI |
| `npm run harness:probe` | Run live Sarvam API diagnostics (auth, schemas, streaming) |
| `npm run harness:eval` | Run 20-task benchmark & generate comparison scorecard |
| `npm run harness:test` | Run the Vitest test suite (69 tests) |

---

## 🇮🇳 Custom Hinglish Developer Skills

The harness and workspace come pre-configured with 6 specialized skills tailored to popular Hinglish developer vocabulary. When the user speaks colloquially, the harness activates the corresponding structured runbook:

| Skill ID | Hindi Title | Popular Hinglish Trigger Words | Runbook Focus |
| :--- | :--- | :--- | :--- |
| `theek-kardo` | ठीक कर दो | `theek kardo`, `fix karo`, `error aa raha hai`, `fat gaya`, `crash ho raha hai` | Diagnoses stack trace, root cause fix, fail-safe edit, test verification |
| `samjhao` | समझाओ | `samjhao`, `flow batao`, `ye kya kar raha hai`, `architecture samjhao` | Step-by-step logic breakdown, complexity analysis, tech lead analogies |
| `safai-refactor` | सफ़ाई और रिफैक्टर | `safai karo`, `clean karo`, `refactor kardo`, `dead code hatao`, `clean code banao` | DRY deduplication, dead code removal, helper extraction, guard clauses |
| `jugaad-optimizer`| जुगाड़ ऑप्टिमाइज़र | `jugaad lagao`, `fast karo`, `optimize kardo`, `slow chal raha hai`, `speed badhao` | O(n²) to O(1) Map lookups, memoization, batching, algorithmic speedups |
| `yojana-planner` | योजना प्लानर | `yojana banao`, `plan karo`, `pehle socho`, `steps batao`, `roadmap banao` | Read-only exploration, ordered `todo` checklist, risk assessment |
| `chalao-jaanch` | चलाओ और जाँचो | `tests chalao`, `chalao aur dekho`, `jaanch karo`, `verify karo`, `check karo` | Test runner execution, failure diagnosis, auto-fixing until 100% green |

*Use `/skills` or `/hunnar` inside the CLI to inspect all active skills.*

---

## 💻 Interactive REPL CLI & Hinglish Slash Commands

Launch the CLI:
```bash
npm run harness
```

### Hinglish & English Slash Commands:
- `/yojana` or `/plan` : Toggle Plan Mode (Read-only exploration before execution).
- `/karo` or `/approve` : Approve planned changes and unlock modifying tools.
- `/soochi` or `/todo` : View session planning checklist.
- `/madad` or `/help` : Display help, active tools, and command aliases.
- `/saaf` or `/clear` : Reset conversational context memory.
- `/bhasha` or `/lang <mode>` : Set language mode (`hinglish` | `english` | `devanagari` | `auto`).
- `/repomap` or `/naksha` : Display compact codebase symbol index.
- `/manas` or `/init` : Scaffold `MANAS.md` project agent guidelines.
- `/dekho <file>` : Quick inspect file contents.
- `/khoj <pattern>` : Quick grep codebase for regex or string.
- `/alvida` or `/exit` : Close session.

---

## 🧠 Context Management & Memory (Day 4)

1. **Context Compaction (`compaction.ts`):**
   - Head/tail middle-truncation for oversized tool outputs (> 1500 characters).
   - Turn compaction: summarizes earlier turns into `<prior_context_summary>` while preserving recent turns and system prompt intact.
2. **Project Guidelines (`MANAS.md` + `AGENTS.md`):**
   - Both are loaded on startup and merged (MANAS.md first). `AGENTS.md` is the cross-tool standard, so existing projects work without a new file format.
   - `CLAUDE.md` is read only as a fallback when neither exists.
3. **Repo Map Symbol Index (`repo-map.ts`):**
   - Scans project source files (`.ts`, `.tsx`, `.js`, `.py`) and builds a compact index of exported functions, classes, interfaces, and types.
   - Prevents the agent from executing wasteful blind `grep` iterations.
4. **Plan Mode Safety Gate (`plan-mode.ts`):**
   - Restricts operations to read-only exploration (`read`, `grep`, `glob`, `todo`).
   - Hard blocks `write`, `edit`, and `bash` until user runs `/approve` or `/karo`.

---

## 🔬 Benchmark Evaluation & Hinglish Gap Metric

The evaluation suite runs 20 software tasks across 4 categories, each in **English**, **Hinglish** and **Devanagari**. A task passes only if the agent finishes, answers, uses every expected tool, and hits no tool errors.
1. **Bug Fix (5 tasks):** Off-by-one errors, null pointers, missing awaits, inverted guards, in-place mutations.
2. **Refactor (5 tasks):** Extract helpers, callback to async/await, O(n²) optimization, controller extraction, dead code removal.
3. **Test Writing (5 tasks):** Negative inputs, empty arrays, error throws, async retry, snapshot tests.
4. **Repo Q&A (5 tasks):** Architecture explanations, algorithm complexity, pathfinding heuristics, edge-case analysis.

### Run Evaluation:
```bash
# Run full benchmark (EN + Hinglish + Devanagari)
npm run harness:eval

# Pick a provider explicitly, or skip Devanagari
npx tsx indic-harness/eval/run-eval.ts --provider=openai
npx tsx indic-harness/eval/run-eval.ts --no-devanagari

# Run with task limit
npx tsx indic-harness/eval/run-eval.ts --limit=5

# Run specific category
npx tsx indic-harness/eval/run-eval.ts --category=bug_fix
```

Scorecards are saved automatically to `indic-harness/eval/SCORECARD.md` and `indic-harness/eval/results.json`.

> The committed scorecard comes from the scripted mock provider. It checks harness wiring only; real-model numbers (and the real Hinglish gap) come from the Day 5 baseline runs.

---

## 🧪 Verified Test Suite

Run the Vitest suite:
```bash
npm run harness:test
```

**69 tests:**
- `skills.test.ts`: Keyword matching and skill activation for 6 Hinglish developer skills.
- `detector.test.ts`: Language detection (English, Hinglish, Devanagari, confidence scoring).
- `transliterate.test.ts`: Devanagari ↔ Roman transliteration and colloquial normalization.
- `context.test.ts`: MANAS.md + AGENTS.md merging, Repo Map symbol extraction, context compaction.
- `config.test.ts`: Provider selection (incl. keyless Ollama), comment-language rule, sticky `/lang` choice.
- `plan-mode.test.ts`: Read-only enforcement, tool-blocking errors, plan approval unblocking.
- `tools.test.ts`: Exact-string edits, directory confinement, command blocklist, todo tracking.
- `repair.test.ts`: Markdown fence stripping, trailing commas, unquoted keys, single quotes, tag fallback.
- `agent.test.ts`: Multi-turn reasoning loops, repair auto-fix, max step limits.
