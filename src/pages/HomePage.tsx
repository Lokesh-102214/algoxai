import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Github,
  Languages,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type PillarId = "indic" | "tools" | "context" | "bench";

const pillars: {
  id: PillarId;
  title: string;
  icon: typeof Languages;
  label: string;
  heading: string;
  description: string;
  metric: string;
}[] = [
  {
    id: "indic",
    title: "Hinglish & Devanagari",
    icon: Languages,
    label: "APNI BHASHA MEIN CODE KARO",
    heading: "Think in Hinglish. Ship in English.",
    description:
      "Detects Roman Hinglish, Devanagari Hindi, and English automatically. Normalizes colloquial prompts while keeping all code, types, and git commits in idiomatic English.",
    metric: "6 Hinglish Skills",
  },
  {
    id: "tools",
    title: "7-Tool Agent Core",
    icon: Wrench,
    label: "FAIL-SAFE BY DESIGN",
    heading: "Minimal tools. Maximum reliability.",
    description:
      "Built with read, write, exact-string edit, bash, grep, glob, and todo. Includes a heuristic JSON repair layer that auto-fixes malformed tool calls from smaller or Indic models.",
    metric: "Exact-Match Edits",
  },
  {
    id: "context",
    title: "Memory & Plan Mode",
    icon: Layers,
    label: "64K / 128K CONTEXT READY",
    heading: "Explore first. Edit after approval.",
    description:
      "Loads MANAS.md and AGENTS.md on startup, indexes repository symbols into a compact repo map, compacts older turns, and enforces read-only Plan Mode via /yojana and /karo.",
    metric: "Compaction + Repo Map",
  },
  {
    id: "bench",
    title: "Provider-Agnostic",
    icon: Cpu,
    label: "ZERO VENDOR LOCK-IN",
    heading: "Sarvam AI, Ollama, or any endpoint.",
    description:
      "Run with Sarvam-30B / 105B, free local Ollama models, OpenRouter, or custom OpenAI-compatible servers. Benchmark English vs Hinglish vs Devanagari on 20 coding tasks.",
    metric: "20 Dual-Lang Tasks",
  },
];

const traceSteps = [
  {
    badge: "USER PROMPT",
    detail: '"Bhai src/search.ts mein off-by-one error theek kardo"',
  },
  {
    badge: "DETECTOR",
    detail: "Detected: hinglish (confidence 0.92) · Skill: theek-kardo",
  },
  {
    badge: "TOOL CALL",
    detail: 'read({ path: "src/search.ts", start_line: 1, line_count: 25 })',
  },
  {
    badge: "REPAIR LAYER",
    detail: "Sanitized trailing comma in edit JSON args (0 retries wasted)",
  },
  {
    badge: "FAIL-SAFE EDIT",
    detail: 'edit({ path: "src/search.ts", old_string: "low < high", new_string: "low <= high" })',
  },
  {
    badge: "RESPONSE",
    detail: '"Loop boundary low <= high kar diya hai. Tests ab 100% pass ho rahe hain!"',
  },
];

const capabilities = [
  {
    number: "01",
    icon: Terminal,
    title: "Interactive Hinglish REPL",
    text: "Use natural Hinglish prompts or slash aliases like /yojana, /karo, /soochi, /madad, and /saaf.",
    link: "/product",
    action: "Explore capabilities",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Safe & Fail-Safe Execution",
    text: "Workspace boundary confinement, destructive bash command blocklist, and unique exact-string edits.",
    link: "/how-it-works",
    action: "See how it works",
  },
  {
    number: "03",
    icon: Cpu,
    title: "Portable Skill Pack",
    text: "Includes 6 .agents/skills/hinglish-* runbooks and MANAS.md + AGENTS.md project guidelines.",
    link: "/about",
    action: "Read about ManasCode",
  },
];

export default function HomePage() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState<PillarId>("indic");
  const [copied, setCopied] = useState(false);

  const pillar = pillars.find((p) => p.id === active)!;
  const PillarIcon = pillar.icon;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () =>
        setStep((s) => {
          if (s >= traceSteps.length - 1) {
            setPlaying(false);
            return traceSteps.length - 1;
          }
          return s + 1;
        }),
      850,
    );
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText("npm run harness");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-content page-width">
          <a href="#explore" className="hero-eyebrow">
            <span className="status-dot" /> Open-source Hinglish-first coding harness{" "}
            <ArrowUpRight size={12} />
          </a>
          <h1>
            Apni bhasha mein code karo.
            <br />
            <span>Kisi bhi model ke saath.</span>
          </h1>
          <p className="hero-description">
            ManasCode is an Indic-first autonomous terminal coding agent for Sarvam AI,
            <br className="hidden sm:block" /> local Ollama models, and any OpenAI-compatible LLM.
          </p>
          <p className="hero-scope">
            Hinglish &amp; Devanagari <span>·</span> 7 fail-safe tools{" "}
            <span>·</span> JSON repair &amp; Plan Mode
          </p>
          <div className="hero-buttons">
            <Button asChild size="lg">
              <Link to="/product">
                Explore the harness <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://github.com/Lokesh-102214/algoxai"
                target="_blank"
                rel="noreferrer"
              >
                <Github /> View on GitHub <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>

        <div className="hero-showcase page-width">
          <div className="showcase-heading">
            <div>
              <span className="status-dot" />
              <span>MANASCODE AGENT LOOP</span>
              <span className="showcase-tag">Interactive trace</span>
            </div>
            <Link to="/how-it-works" aria-label="Learn how ManasCode works">
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/80 p-5 md:p-6 font-mono text-sm space-y-3">
            {traceSteps.map((item, idx) => {
              const isActive = idx === step;
              const isPast = idx < step;
              return (
                <div
                  key={item.badge}
                  className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-lg px-3 py-2 transition-colors ${
                    isActive
                      ? "bg-primary/15 text-foreground border border-primary/40"
                      : isPast
                        ? "text-foreground/85 bg-muted/30"
                        : "text-muted-foreground/50"
                  }`}
                >
                  <span className="text-xs font-semibold tracking-wider w-36 shrink-0 text-primary">
                    [{item.badge}]
                  </span>
                  <span className="break-words">{item.detail}</span>
                </div>
              );
            })}
          </div>

          <div className="canvas-bottom mt-4">
            <div className="canvas-caption">
              <Terminal size={17} />
              <span>
                Autonomous multi-turn loop with language detection, JSON repair, and exact-string edits.
              </span>
            </div>
            <div className="canvas-controls">
              <button
                type="button"
                className="play-button"
                onClick={() => {
                  if (step >= traceSteps.length - 1) setStep(0);
                  setPlaying((p) => !p);
                }}
                aria-label={playing ? "Pause" : "Run trace"}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
                <span>{playing ? "Pause" : "Run trace"}</span>
              </button>
              <button
                type="button"
                className="reset-button"
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
                aria-label="Reset trace"
              >
                <RotateCcw size={14} />
              </button>
              <span className="step-counter">
                STEP 0{step + 1} / 0{traceSteps.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="page-width py-20 border-t border-border/60">
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Harness pillars">
          {pillars.map((item) => {
            const Icon = item.icon;
            const selected = item.id === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-pressed={selected}
                onClick={() => setActive(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                  selected
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                <Icon size={15} />
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-2xl border border-border/70 bg-card/70 p-8">
          <div>
            <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">
              {pillar.label}
            </p>
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              {pillar.heading}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {pillar.description}
            </p>
            <div className="flex items-center gap-4">
              <Button asChild>
                <Link to="/product">
                  Explore {pillar.title} <ArrowRight />
                </Link>
              </Button>
              <span className="text-xs font-mono text-muted-foreground px-3 py-1.5 rounded-full bg-muted">
                {pillar.metric}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-background/70 p-6 font-mono text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 text-primary pb-2 border-b border-border/50">
              <PillarIcon size={16} />
              <span>manascode --status</span>
            </div>
            <p className="text-muted-foreground">Providers: Sarvam · Ollama · OpenAI-compatible · Mock</p>
            <p className="text-muted-foreground">Tools: read · write · edit · bash · grep · glob · todo</p>
            <p className="text-muted-foreground">Context: MANAS.md + AGENTS.md · Repo Map · Compaction</p>
            <p className="text-foreground">Tests: 59 / 59 passing (Vitest)</p>
          </div>
        </div>
      </section>

      <section className="page-width py-16 border-t border-border/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.number}
                className="rounded-2xl border border-border/70 bg-card/60 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-primary">{cap.number}</span>
                    <Icon size={18} className="text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cap.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {cap.text}
                  </p>
                </div>
                <Link
                  to={cap.link}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  {cap.action} <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="page-width py-16 border-t border-border/60">
        <div className="rounded-2xl border border-border/70 bg-card/80 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Start in 30 seconds</h2>
            <p className="text-sm text-muted-foreground">
              Launch the interactive ManasCode REPL with Hinglish, Devanagari, or English prompts.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-background border border-border rounded-xl px-4 py-2.5 font-mono text-sm">
            <code>npm run harness</code>
            <button
              type="button"
              onClick={copyCommand}
              aria-label="Copy install command"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? <Check size={15} className="text-primary" /> : <Copy size={15} />}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
