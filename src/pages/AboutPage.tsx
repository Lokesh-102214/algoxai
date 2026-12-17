import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Mail,
  ShieldAlert,
} from "lucide-react";

const AboutPage: React.FC = () => {
  const roadmapItems = [
    {
      quarter: "Days 1–4 (Completed)",
      status: "Done",
      title: "Core Harness, Hinglish Layer & Memory",
      items: [
        "Sarvam AI, OpenAI-compatible, and deterministic Mock providers",
        "7-tool minimal suite (read, write, exact-string edit, bash, grep, glob, todo)",
        "Tool-call JSON repair layer + <tool_call> text fallback",
        "Language detector, Devanagari transliterator, 6 Hinglish skills, compaction, Repo Map & Plan Mode",
      ],
    },
    {
      quarter: "Days 5–6 (Next)",
      status: "Planned",
      title: "Safety, Local Models & Portable Packaging",
      items: [
        "Permission modes (safe / auto-edit / yolo) & /wapas undo snapshots",
        "First-class Ollama preset, probe fallback & Windows PowerShell detection",
        "Standalone npx manascode CLI + portable Hinglish MCP server",
      ],
    },
    {
      quarter: "Day 7 & Beyond",
      status: "Upcoming",
      title: "IndicCodeBench & Community",
      items: [
        "Expand benchmark from 20 to 50 tasks across English, Hinglish, and Devanagari",
        "Public leaderboard comparing Sarvam-30B, Sarvam-105B, Ollama, and frontier models",
        "Regional language packs (Tanglish, Benglish, Marathi, Telugu)",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge
          variant="outline"
          className="mb-4 text-xs font-medium text-primary border-primary/30 bg-primary/5"
        >
          Mission &amp; Roadmap
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Apni Bhasha Mein Code Karo
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          ManasCode is an open-source Indic coding harness built so Indian developers, students, and AI researchers can code in Hinglish and Hindi across any model.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <Card className="p-8 border-border/60 bg-card">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center mb-4">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">The Problem</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Most coding agents assume fluent English prompts and frontier paid APIs. Meanwhile, smaller or Indic LLMs often fail on strict JSON tool-calling schemas or lose context on long tasks.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Translating technical thoughts from Hinglish into formal English adds friction, and there has been no public benchmark measuring how coding agents perform across English, Hinglish, and Devanagari.
          </p>
        </Card>

        <Card className="p-8 border-border/60 bg-card">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">Our Approach</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            ManasCode keeps system prompts and code identifiers in standard English while detecting Hinglish/Devanagari user intent, repairing malformed tool JSON, and explaining changes in natural Hinglish.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            It is clean-room, MIT-licensed, and provider-agnostic — supporting Sarvam AI, Ollama, OpenRouter, and custom OpenAI-compatible endpoints.
          </p>
        </Card>
      </div>

      <div className="space-y-6 mb-16">
        <h2 className="text-2xl font-bold text-foreground text-center mb-8">
          7-Day Build Roadmap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmapItems.map((item) => (
            <Card key={item.title} className="p-6 border-border/60 bg-card/80">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-primary">
                  {item.quarter}
                </span>
                <Badge variant="secondary" className="text-xs">
                  {item.status}
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <ul className="space-y-2">
                {item.items.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-xs text-muted-foreground"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Button asChild size="lg">
          <Link to="/product">
            Explore Harness <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/contact">
            <Mail className="w-4 h-4 mr-2" /> Get in touch
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default AboutPage;
