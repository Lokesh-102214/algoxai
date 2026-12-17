<div align="center">

<img src="./public/algoxai-logo.svg" alt="ManasCode logo" width="80" />

# ManasCode (Indic Coding Harness)

### *Apni bhasha mein code karo — kisi bhi model ke saath, free mein bhi.*
*A Hinglish-first autonomous terminal coding agent for Sarvam AI, local Ollama, and OpenAI-compatible LLMs.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Indic LLMs](https://img.shields.io/badge/Indic%20AI-Sarvam%20%7C%20Ollama%20%7C%20OpenAI-orange.svg)](https://sarvam.ai)
[![Vitest](https://img.shields.io/badge/Vitest-Passing-brightgreen?logo=vitest&logoColor=white)](https://vitest.dev/)

[Live Website](https://www.algoxai.tech/) · [Indic Harness Docs](indic-harness/README.md) · [7-Day Plan](Indic%20Coding%20Harness%207-Day%20Plan%20(Hinglish).md)

</div>

---

## 🧭 Overview

**ManasCode** (`indic-harness/`) is an open-source, clean-room terminal coding agent built for **Sarvam AI** (`sarvam-30b`, `sarvam-105b`), **local Ollama models**, **OpenRouter**, and any **OpenAI-compatible endpoint**.

It pairs a reliable English tool-calling core with a bilingual Hinglish/Devanagari/English conversational layer, plus a companion React web portal (`src/`).

---

## ⚡ 30-Second Quickstart

```bash
# Clone the repository
git clone https://github.com/Lokesh-102214/algoxai.git
cd algoxai

# Install dependencies
npm install

# Option A: Launch the Interactive ManasCode REPL (Hinglish/English/Devanagari)
npm run harness

# Option B: Run the 20-Task Dual-Language Benchmark Evaluator
npm run harness:eval

# Option C: Launch the Companion Website
npm run dev
```

---

## 🤖 Core Capabilities (Days 1–4 Complete)

- **Provider-Agnostic Engine:** Works with Sarvam AI (`api-subscription-key` & `Bearer`), local Ollama (`http://localhost:11434/v1`), OpenRouter, custom OpenAI-compatible servers, and an offline deterministic mock.
- **Minimal 7-Tool Suite:**
  - `read`: Line numbers, pagination (`start_line`, `line_count`), and workspace confinement.
  - `write`: File creation with auto-creation of missing parent directories.
  - `edit`: **Exact-string replacement** preventing line-number drift. Fails safely if `old_string` is missing or non-unique.
  - `bash`: Shell execution with destructive command blocklist (`rm -rf /`, `mkfs`, fork bombs) and 240-line output truncation.
  - `grep`: Codebase regex/string search ignoring `node_modules` and `.git`.
  - `glob`: Pattern-based file discovery.
  - `todo`: Session task tracker (`add`, `complete`, `in_progress`, `list`, `clear`).
- **Tool-Call Repair Layer:** Auto-heals malformed JSON (trailing commas, single quotes, markdown fences, unquoted keys, unescaped newlines) and extracts `<tool_call>` / `<function=name>` text tags.
- **Hinglish & Devanagari Layer:** Automatic language detection, Devanagari-to-Roman transliteration, colloquial normalization, and 6 built-in Hinglish skills (`.agents/skills/hinglish-*`).
- **Context & Memory:** Loads `MANAS.md` / `BHARAT.md` + `AGENTS.md` (with `CLAUDE.md` fallback), builds a compact `<repo_map>` symbol index, compacts older turns, and enforces read-only **Plan Mode** (`/yojana` → `/karo`).
- **IndicCodeBench Evaluator:** Evaluates 20 tasks across **Bug Fix**, **Refactor**, **Test Writing**, and **Repo Q&A** in English, Hinglish, and Devanagari.

👉 **[Read the complete Indic Harness Documentation](indic-harness/README.md)**

---

## 🛠️ Developer Scripts

| Command | Description |
| :--- | :--- |
| `npm run harness` | Launch interactive ManasCode terminal REPL CLI |
| `npm run harness:probe` | Test API endpoints, auth headers, and tool-call schemas |
| `npm run harness:eval` | Run the 20-task benchmark evaluation and generate `SCORECARD.md` |
| `npm run harness:test` | Run the `indic-harness` Vitest test suite |
| `npm test` | Run all tests (harness + website) |
| `npm run typecheck` | Run TypeScript compiler typechecks |
| `npm run dev` | Start local Vite development server for the website |
| `npm run build` | Build production bundle for the website |

---

## 📁 Repository Structure

```
algoxai/
├── indic-harness/              # ManasCode agent harness for Indic & local LLMs
│   ├── src/
│   │   ├── agent/             # Loop, system prompt, compaction, plan-mode, repair
│   │   ├── context/           # MANAS.md + AGENTS.md loader & Repo Map indexer
│   │   ├── indic/             # Language detector & Devanagari transliterator
│   │   ├── providers/         # Sarvam AI, OpenAI-compatible (Ollama/OpenRouter), Mock
│   │   ├── skills/            # 6 Hinglish developer skills & registry
│   │   ├── tools/             # read, write, edit, bash, grep, glob, todo
│   │   ├── cli.ts             # Interactive terminal REPL
│   │   ├── config.ts          # Env & provider configuration
│   │   ├── probe.ts           # API diagnostic runner
│   │   └── types.ts           # Core interfaces
│   ├── eval/                  # 20-task benchmark dataset, runner, & scorecard
│   ├── tests/                 # Unit & integration tests
│   └── README.md              # Dedicated harness documentation
├── .agents/skills/            # Portable Hinglish skills (hinglish-*)
├── src/                       # Companion website (React + Vite + Tailwind)
│   ├── components/            # Header, Footer, BrandMark, ErrorBoundary, UI primitives
│   ├── contexts/              # AuthContext
│   ├── pages/                 # HomePage, ProductPage, HowItWorksPage, AboutPage, etc.
│   └── test/                  # Vitest setup
└── README.md                  # Project overview (this file)
```

---

## 📄 License

MIT © [AlgoXAI / ManasCode Contributors](LICENSE).
