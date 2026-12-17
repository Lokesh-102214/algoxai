import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, Compass, Mail, ShieldAlert } from "lucide-react";

const AboutPage: React.FC = () => {
  const principles = [
    {
      title: "Expected Value Over Win Rate",
      items: [
        "Every trade scored by EV = (P_win * AvgWin) - (P_loss * AvgLoss) - Costs",
        "Volatility surface comparison (IV vs RV) over directional guessing",
        "Decoupled alpha signal generation vs TWAP/limit execution",
      ],
    },
    {
      title: "Indian NSE/BSE Execution",
      items: [
        "Dynamic Delta hedging on NIFTY/SENSEX Iron Flies & Strangles (|Delta| > 0.15)",
        "India VIX & term-structure inversion regime filtering",
        "Friction-first accounting: STT, Exchange Txn, SEBI, Stamp Duty, 18% GST",
      ],
    },
    {
      title: "Unified SKILL.md Harness",
      items: [
        "Immutable config/limits.yaml & deterministic risk_firewall.py",
        "Zero look-ahead PIT data loader & 10,000x Monte Carlo stress tests",
        "Compatible with Claude Code, Cursor, Codex, and Gemini agents",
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
          Institutional &amp; Indian Trader Methodology
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Closing the Open-Source Quant Gap
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          No open-source harness combined institutional quant validation, Indian NSE/BSE derivatives microstructure, and strict deterministic risk gates under a single SKILL.md contract — until AlgoXAI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <Card className="p-8 border-border/60 bg-card">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center mb-4">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">Why Retail &amp; AI Bots Fail</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Most AI trading bots overfit backtests with look-ahead bias, ignore Indian F&amp;O STT/GST/slippage friction, let LLMs sit on the execution hot path, and ship without hard-coded drawdown or SEBI margin circuit breakers.
          </p>
        </Card>

        <Card className="p-8 border-border/60 bg-card">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">The AlgoXAI Standard</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every strategy must survive chronological PIT replay, Purged WFO, 10,000x Monte Carlo, Black Swan shocks, and Indian statutory taxes before Stage D allows a single sliced limit order.
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {principles.map((p) => (
          <Card key={p.title} className="p-6 border-border/60 bg-card/80">
            <h3 className="text-lg font-bold text-foreground mb-3">{p.title}</h3>
            <ul className="space-y-2">
              {p.items.map((bullet) => (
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

      <div className="flex flex-wrap justify-center gap-4">
        <Button asChild size="lg">
          <Link to="/product">
            Explore 4-Stage Gate <ArrowRight />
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
