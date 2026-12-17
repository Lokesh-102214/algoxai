import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Cpu,
  Languages,
  Layers,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";

const HowItWorksPage: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: Languages,
      title: "Detect Language & Match Skill",
      subtitle: "Hinglish, Devanagari, or English",
      description:
        "When you enter a prompt, ManasCode detects whether it is Roman Hinglish, Devanagari Hindi, or English, and checks if it matches one of the 6 Hinglish developer skills (e.g., theek-kardo, samjhao, safai-refactor, jugaad-optimizer, yojana-planner, chalao-jaanch).",
      detail: "System instructions stay in English for reliable tool-calling while conversational output adapts to your language.",
    },
    {
      number: "02",
      icon: Layers,
      title: "Load Project Memory & Repo Map",
      subtitle: "MANAS.md + AGENTS.md + Symbol Index",
      description:
        "On startup, the harness reads MANAS.md and AGENTS.md (falling back to CLAUDE.md if absent) and scans source files to build a compact <repo_map> of exported functions, classes, interfaces, and types.",
      detail: "Eliminates blind grep loops and keeps the model oriented on 64K/128K context windows.",
    },
    {
      number: "03",
      icon: Cpu,
      title: "Invoke Any Model Provider",
      subtitle: "Sarvam AI, Ollama, OpenRouter, or Mock",
      description:
        "The AgentLoop sends the conversation and compact tool schemas to your chosen provider — Sarvam-30B/105B (with dual api-subscription-key & Bearer auth), local Ollama, OpenRouter, or the offline MockProvider.",
      detail: "Zero vendor lock-in: switch providers with environment variables or CLI options.",
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: "Repair & Validate Tool Calls",
      subtitle: "Auto-heal malformed JSON & tag fallbacks",
      description:
        "If a smaller or Indic model wraps arguments in markdown fences, leaves trailing commas, uses unquoted keys, or emits <tool_call> tags in plain text, the repair layer fixes it automatically before execution.",
      detail: "Reduces failed turns and keeps multi-step agent loops moving forward.",
    },
    {
      number: "05",
      icon: Wrench,
      title: "Execute Fail-Safe Tools (or Plan Mode)",
      subtitle: "Exact-string edits & workspace confinement",
      description:
        "If Plan Mode (/yojana) is active, write, edit, and bash are locked until you approve (/karo). Otherwise, exact-string edits require a unique match, paths are confined to the workspace, and dangerous bash commands are blocked.",
      detail: "Oversized tool outputs are middle-truncated and older turns are compacted automatically.",
    },
    {
      number: "06",
      icon: Terminal,
      title: "Respond in Your Language",
      subtitle: "English code, Hinglish explanation",
      description:
        "Once the task is verified, ManasCode summarizes what changed in natural Hinglish, Hindi, or English while keeping all code identifiers, types, file paths, and commit messages in standard English.",
      detail: "Team-ready code paired with accessible developer explanations.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge
          variant="outline"
          className="mb-4 text-xs font-medium text-primary border-primary/30 bg-primary/5"
        >
          Agent Loop Architecture
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          How ManasCode Works
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          A step-by-step look inside the autonomous multi-turn loop engineered for Hinglish prompts and Indic LLMs.
        </p>
      </div>

      <div className="space-y-8 mb-20">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <Card
              key={step.number}
              className="p-6 md:p-8 border-border/60 bg-card/80 hover:border-primary/40 transition-all"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="text-3xl font-extrabold text-primary/40 font-mono">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-foreground">
                      {step.title}
                    </h2>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <p className="text-xs text-foreground/80 font-medium">
                    {step.detail}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="text-center">
        <Button asChild size="lg">
          <Link to="/product">
            Explore all harness modules <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default HowItWorksPage;
