import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Languages,
  Layers,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";

const ProductPage: React.FC = () => {
  const modules = [
    {
      icon: Languages,
      title: "Hinglish & Devanagari Layer",
      badge: "Language Intelligence",
      description:
        "Detects English, Roman Hinglish, and Devanagari Hindi prompts automatically, normalizing colloquial developer phrasing while enforcing strict English identifiers in code.",
      capabilities: [
        "Keyword-density & Unicode Devanagari detector",
        "Deterministic Devanagari-to-Roman transliteration",
        "Colloquial normalizer (thik → theek, kardo → kar do)",
        "6 built-in Hinglish developer skills (.agents/skills/hinglish-*)",
      ],
    },
    {
      icon: Wrench,
      title: "7-Tool Minimal Agent Suite",
      badge: "Fail-Safe Tools",
      description:
        "Clean-room terminal toolset designed for smaller and Indic LLMs with compact, example-heavy schemas and strict workspace boundary confinement.",
      capabilities: [
        "read & write with pagination and auto-mkdir",
        "edit with exact-string unique match validation",
        "bash with destructive command blocklist & 240-line cap",
        "grep, glob, and session todo checklist tracker",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Tool-Call JSON Repair Layer",
      badge: "Self-Healing",
      description:
        "Automatically repairs malformed JSON arguments emitted by smaller or Indic models before failing a turn, dramatically reducing wasted steps.",
      capabilities: [
        "Strips markdown ```json code fences",
        "Fixes trailing commas, single quotes, and unquoted keys",
        "Escapes literal unescaped newlines inside strings",
        "Extracts <tool_call> and <function=name> text tags",
      ],
    },
    {
      icon: Layers,
      title: "Context Compaction & Repo Map",
      badge: "64K / 128K Memory",
      description:
        "Keeps long agent sessions within 64K/128K context windows through middle-truncation, turn summarization, project files, and symbol indexing.",
      capabilities: [
        "Loads MANAS.md + AGENTS.md (with CLAUDE.md fallback)",
        "Builds compact <repo_map> symbol index on startup",
        "Middle-truncates oversized tool outputs (> 1500 chars)",
        "Compacts older turns into <prior_context_summary>",
      ],
    },
    {
      icon: Terminal,
      title: "Plan Mode & Hinglish CLI",
      badge: "Interactive REPL",
      description:
        "Read-only exploration gate and bilingual terminal REPL with Hinglish slash command aliases so beginners never accidentally overwrite files.",
      capabilities: [
        "/yojana or /plan to lock write, edit, and bash",
        "/karo or /approve to unlock modifications",
        "/soochi, /madad, /saaf, /naksha, /dekho, /khoj",
        "/skills or /hunnar to inspect active skill runbooks",
      ],
    },
    {
      icon: BarChart3,
      title: "IndicCodeBench Evaluator",
      badge: "20-Task Benchmark",
      description:
        "Evaluates models across Bug Fix, Refactor, Test Writing, and Repo Q&A in English, Hinglish, and Devanagari to measure the Hinglish performance gap.",
      capabilities: [
        "Sarvam AI (30B / 105B), Ollama, OpenRouter & Mock",
        "Measures pass rate, avg steps, tool errors & latency",
        "Generates SCORECARD.md & results.json automatically",
        "59/59 Vitest unit & integration tests passing",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge
          variant="outline"
          className="mb-4 text-xs font-medium text-primary border-primary/30 bg-primary/5"
        >
          ManasCode Harness Architecture
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Everything inside ManasCode
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          A provider-agnostic, Hinglish-first coding harness built to run reliably on Sarvam AI, local Ollama models, and OpenAI-compatible endpoints.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <Card
              key={mod.title}
              className="p-6 border-border/60 bg-card/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {mod.badge}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {mod.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {mod.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {mod.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="text-center">
        <Button asChild size="lg">
          <Link to="/how-it-works">
            See how the agent loop works <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ProductPage;
