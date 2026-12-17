# Indic Coding Harness: 7-Day Plan (Hinglish) — v2

Pehla draft: 23 Oct 2026. Revised: 25 Oct 2026 (Days 1–4 ke baad, open-source adoption ko focus mein rakh ke).

## Idea, ek line mein

**"Apni bhasha mein code karo — kisi bhi model ke saath, free mein bhi."**

Ek open-source coding agent (working name: `manascode`) jo Hinglish, Hindi (Devanagari) aur aage chal ke Tamil/Telugu/Bengali mixed-language prompts samajhta hai, aur **kisi bhi** model pe chalta hai: Sarvam, local Ollama model, OpenRouter, ya koi bhi OpenAI-compatible endpoint. Sarvam ek strong default hai, par lock-in nahi.

## v1 plan mein kya kami thi (general audience ke nazariye se)

| Problem | Kyun matter karta hai | v2 fix |
| :--- | :--- | :--- |
| Sirf Sarvam pe focus | Jiske paas API key/credit nahi, wo try hi nahi kar payega. Students sabse bada audience hain aur paid API sabse bada blocker hai. | Provider-agnostic. **Free path**: Ollama + local coder model, zero signup. |
| Harness ek visualizer app ke andar (`npm run harness`, repo clone karke) | Koi bhi repo clone karke dependencies install nahi karega sirf try karne ke liye. | Standalone package: `npx manascode` ek command mein. |
| Sab kuch apne CLI mein band | Developers already opencode / Aider / Continue / Claude Code / Qwen Code use karte hain; naya tool adopt karna mushkil hai. | Hinglish layer ko **portable** banao: `AGENTS.md` skill pack + MCP server, jo existing tools mein bhi chale. |
| Eval sirf mock model pe, 4 tasks | "Hinglish gap 0%" mock pe meaningless hai; credibility nahi banti. | Real models pe numbers, aur benchmark ko **alag public dataset** ki tarah release karo. |
| Linux-first assumptions (bash, bubblewrap) | India mein bahut saare students/devs Windows pe hain. | Windows first-class: PowerShell support, Windows CI. |
| Subagents, LoRA, SWE-bench 7 din mein | Scope zyada; launch late hoga, aur ye features first-time user ko dikhte bhi nahi. | Launch ke baad ke roadmap mein shift. |
| "Claude Code-style" branding pe zyada zor | Trademark confusion, aur identity apni nahi banti. | Positioning: "Hinglish-first coding agent" — Claude Code sirf inspiration, naam/branding nahi. |

## Target users (priority order)

1. **Students aur naye developers** (tier-2/3 colleges, Hindi-medium background). Pain: English docs aur error messages samajhna mushkil, paid tools afford nahi. Chahiye: free local mode, "samjhao" mode jo har change ko Hinglish mein explain kare, safe defaults.
2. **Working Indian developers** jo sochte Hinglish mein hain par likhte English mein. Pain: prompt ko English mein translate karna friction hai. Chahiye: apne existing editor/agent mein Hinglish support, BYO model.
3. **Indic LLM builders aur researchers** (Sarvam, Krutrim, BharatGen, academic labs). Pain: Indic coding/tool-use ke liye koi public benchmark nahi. Chahiye: reproducible benchmark, leaderboard, aur anonymised traces.

Group 3 chhota hai par sabse zyada long-term pull dega: ek accha benchmark models ke release notes aur papers mein cite hota hai, aur wo baaki logon ko project tak laata hai.

## Product shape: 3 cheezein ship karo

1. **`manascode` CLI** — `npx manascode` ya `npm i -g manascode`. First run pe setup wizard: "Model kaunsa? (1) Free local (Ollama) (2) Sarvam (3) OpenRouter (4) Custom URL".
2. **Hinglish Skill Pack** — `.agents/skills/hinglish-*` (already bane hue hain) + ek `AGENTS.md` snippet + chhota MCP server (`detect_language`, `transliterate`, `explain_in_hinglish`). Isse koi bhi existing agent Hinglish-aware ho jaata hai, bina humara CLI install kiye. **Ye sabse wide reach wala piece hai.**
3. **IndicCodeBench** — dataset (JSON) + runner + leaderboard page. Har task English / Hinglish / Devanagari teeno versions mein. Hugging Face aur GitHub dono pe.

Reusable libraries bhi alag export karo (npm pe, chhote): tool-call JSON repair, Hinglish detector/transliterator. Doosre harness authors inhe directly use kar sakte hain.

## Adoption principles (har decision inse check karo)

- **60 second rule**: naya user 1 minute mein pehla kaam karwa le, bina account banaye.
- **Zero-cost path hamesha kaam kare**: local model ke saath core flow tested ho.
- **Safe by default**: beginner galti se files delete na kare. Default mode = har edit/bash pe "ask".
- **Windows, macOS, Linux teeno CI mein**.
- **Low-end hardware/bandwidth**: install chhota rakho (heavy deps jaise tree-sitter WASM lazy-load ho), 8GB RAM laptop pe chhote local model ke saath chalna chahiye.
- **Code English mein, baat user ki bhasha mein**: identifiers, commits, comments English (team projects ke liye zaroori), explanation user ki language mein. Config se badal sakte ho.

## Status: Days 1–4 (done)

Scratch se TypeScript harness bana (opencode fork ki zarurat nahi padi):

- Providers: Sarvam, OpenAI-compatible, mock
- Tools: read, write, edit (exact-string, fail-safe), bash, grep, glob, todo
- Tool-call repair, compaction, `BHARAT.md` project file, repo map, plan mode
- Language detector + transliteration, Hinglish slash aliases (`/yojana`, `/karo`, `/madad`)
- 6 Hinglish skills, 20-task eval dataset, scorecard generator, tests

**Gaps jo launch se pehle bharne zaroori hain:**

- Scorecard abhi mock model pe hai, sirf 4 tasks. Real numbers nahi hain.
- Harness `algoxai` repo ke andar hai; standalone install nahi.
- Local model (Ollama) path test nahi hua.
- Permissions/sandbox nahi hai (Day 5 ka kaam).
- `BHARAT.md` ke saath `AGENTS.md` bhi read hona chahiye (ye emerging cross-tool standard hai; users ko naya file format seekhna na pade).

## Day 5: Safety + "kisi bhi model" support

- **Permissions**: allow/ask/deny rules, teen modes: `safe` (default, sab pe ask), `auto-edit` (edits allow, bash pe ask), `yolo` (explicit flag). Dangerous patterns (`rm -rf /`, `curl | sh`, `del /s`, `Remove-Item -Recurse` on root/home) pe hard block.
- **Undo**: har edit se pehle snapshot, `/wapas` (undo) command. Beginners ke liye ye sandbox se zyada useful hai.
- **Windows**: bash tool ko shell-aware banao (PowerShell / Git Bash detect). Docker sandbox optional rakho, required nahi.
- **Provider presets**: `ollama` (localhost:11434, OpenAI-compatible endpoint), `openrouter`, `sarvam`, `custom`. Ek `probe` command jo bataye ki model tool-calling theek se karta hai ya nahi, aur nahi karta to text-based tool-call fallback on kar de.
- **Real baseline**: Sarvam-30B, Sarvam-105B, ek local coder model (Ollama), aur ek strong English coding model pe poora 20-task eval chalao. Asli Hinglish gap ka number yahin se aayega.

## Day 6: Packaging + portable Hinglish layer

- `indic-harness/` ko apne package mein nikaalo (monorepo workspace ya alag repo). `bin: manascode`. npm naam pehle check karo ki available hai.
- First-run setup wizard (Hinglish + English), config `~/.manascode/config.json` mein.
- **"Samjhao" mode** (`--seekho` / `/seekho`): har tool call aur edit ke baad 1–2 line Hinglish explanation. Students ke liye main hook; AlgoXAI ke education angle se bhi juda hai.
- **Skill pack + MCP server** publish karo, aur opencode, Aider, Continue, Claude Code mein use karne ke copy-paste setup docs likho.
- MCP client support humare CLI mein (doosre tools ke MCP servers use kar sake).
- Hooks: pre/post tool-use scripts (simple JSON config).

## Day 7: Benchmark, docs, launch

- **IndicCodeBench v0.1**: 20 → 50 tasks, categories balanced (bug fix, refactor, tests, repo Q&A). Har task ka automatic check (test pass/fail), LLM-judge nahi. Dataset card, license (CC-BY-4.0), aur "naya task kaise add karein" guide.
- **Leaderboard**: static page (algoxai.tech pe), results JSON se generate. Columns: model, pass % (EN / Hinglish / Devanagari), Hinglish gap, avg cost, avg steps, local/hosted.
- **Docs**: README Hinglish + English, 60-second quickstart (free local path pehle), 2-minute demo video Hindi mein (GIF bhi), troubleshooting (Windows, Ollama, API keys).
- **Contributor funnel**: 15–20 `good first issue` tayyar rakho: naya eval task, naya provider preset, Hinglish slash alias, translation fix, naye language pack ka skeleton (Tanglish, Benglish, etc.).
- **Release**: GitHub release + npm publish, CI se. Telemetry **opt-in only**; traces sirf local JSONL mein, upload tabhi jab user khud share kare.

## Launch ke baad (30 din)

- **Week 2**: Language packs (Tamil/Telugu/Bengali/Marathi mixed-script) community ke saath. Har pack = detector rules + prompt variant + 10 eval tasks.
- **Week 2–3**: VS Code extension (thin wrapper over CLI), kyunki students ka bada hissa terminal se zyada editor use karta hai.
- **Week 3**: Subagents (`task` tool) aur model routing (chhote kaam sasta/local model, planning bada model).
- **Week 4**: Opt-in traces se Hinglish tool-use dataset (consent + PII scrub ke saath), Indic model teams ke saath share karo for fine-tuning. LoRA experiments yahan se.
- **Ongoing**: Har naye Indic model release pe IndicCodeBench chala ke leaderboard update. Ye project ko news cycle se jodta hai.

## Distribution

- Sarvam, AI4Bharat, Hugging Face India communities; Indic model teams ko benchmark results ke saath direct reach-out.
- College coding clubs, GDG/MLSA chapters, Hindi tech YouTubers (demo video share karo).
- Hacker News / r/LocalLLaMA ke liye angle: "local models pe mixed-language coding agent ka benchmark". Ye global audience ko bhi interest karega.
- Show HN / Reddit posts tab karo jab free local path smoothly chal raha ho, pehle nahi.

## Success metrics (30 din)

Stars vanity hain; ye track karo:

- npm weekly downloads aur first-run → pehla successful task completion %
- External contributors (target: 10+), merged community eval tasks (target: 25+)
- Kitne external tools/repos ne skill pack ya MCP server use kiya
- Kam se kam 1 Indic model team ne IndicCodeBench numbers report kiye
- Real models pe Hinglish gap ka trend (har release pe kam hona chahiye)

## Kya cut kiya (7 din se bahar)

- Subagents, LoRA/SFT, SWE-bench-lite integration → launch ke baad.
- Docker/bubblewrap sandbox mandatory → optional; undo + permissions pehle.
- opencode/Qwen Code fork → zarurat nahi, apna harness kaam kar raha hai. Unke users tak skill pack + MCP se pahuncho.

## Risks

- **Local chhote models tool-calling mein fail**: text-based tool-call fallback + repair layer; README mein honestly likho ki kaunsa model kitna accha chalta hai (leaderboard se).
- **Sarvam tool-calling weak nikli**: hybrid mode (Sarvam language layer, core coding doosra model). Provider abstraction already hai.
- **Benchmark contamination**: tasks ka ek hidden split private rakho, public leaderboard us pe bhi chalao.
- **Maintainer bandwidth**: issue templates, CONTRIBUTING mein clear scope, aur "language pack" jaise self-contained contribution units, taaki review aasaan ho.
- **Naming/trademark**: "Claude Code" naam product/branding mein mat use karo; sirf "inspired by" mention.
- **Other Indic models** (Krutrim, BharatGen Param, etc.): coding-capable open checkpoints abhi confirm nahi; HF pe check karte raho aur leaderboard mein add karo jaise hi aayein.
