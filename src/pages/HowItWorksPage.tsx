import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Cpu, Layers, Zap } from "lucide-react";

const HowItWorksPage: React.FC = () => {
  const horizons = [
    {
      number: "01",
      icon: Zap,
      title: "High-Frequency / Micro-Intraday",
      subtitle: "< 10 ms (Colocation) / < 200 ms (Retail API)",
      description:
        "LLM agents operate OFFLINE ONLY: analyzing microstructure logs, tuning spread and inventory parameters, and refactoring fast execution code. Deterministic tick engines handle orderbook imbalance, statistical arbitrage, and gamma scalping.",
      detail: "Primary Rule: LLMs never sit on the sub-200ms execution hot path.",
    },
    {
      number: "02",
      icon: Cpu,
      title: "Medium-Frequency (Intraday / Swing)",
      subtitle: "1 sec – 15 min · NIFTY / BANKNIFTY Options",
      description:
        "A supervising loop evaluates India VIX regimes and IV term structure, selecting non-directional Iron Flies / Strangles in calm contango markets and shifting to defined-risk Iron Condors or Debit Spreads when VIX spikes, with dynamic Delta hedging at |Delta| > 0.15.",
      detail: "Deterministic Greeks calculator + TWAP/limit order slicer handle execution.",
    },
    {
      number: "03",
      icon: Layers,
      title: "Long-Term (Portfolio / Wealth)",
      subtitle: "Daily – Quarterly · Equities & Factor ETFs",
      description:
        "An adversarial Bull vs. Bear vs. Risk Manager debate evaluates macro, fundamental, and EV conviction scores, feeding into Hierarchical Risk Parity (HRP) / Black-Litterman allocation and tax-loss harvesting.",
      detail: "Post-trade reflections are persisted automatically to harness/learnings.md.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge
          variant="outline"
          className="mb-4 text-xs font-medium text-primary border-primary/30 bg-primary/5"
        >
          Multi-Horizon Harness Architecture
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Decoupled Alpha vs. Deterministic Execution
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          AI agents act as researchers and regime supervisors; deterministic non-LLM code enforces risk gates and routes sliced orders.
        </p>
      </div>

      <div className="space-y-8 mb-20">
        {horizons.map((h) => {
          const Icon = h.icon;
          return (
            <Card
              key={h.number}
              className="p-6 md:p-8 border-border/60 bg-card/80 hover:border-primary/40 transition-all"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="text-3xl font-extrabold text-primary/40 font-mono">
                    {h.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-foreground">
                      {h.title}
                    </h2>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      {h.subtitle}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {h.description}
                  </p>
                  <p className="text-xs text-foreground/80 font-medium">
                    {h.detail}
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
            Inspect the 4-Stage Gate <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default HowItWorksPage;
