import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ShieldAlert,
  Sigma,
  Zap,
} from "lucide-react";

const ProductPage: React.FC = () => {
  const modules = [
    {
      icon: Sigma,
      title: "Stage A: Quant Math & Volatility",
      badge: "quant_engine/",
      description:
        "Black-Scholes-Merton pricing with SVI volatility surface fitting, 1st & 2nd-order Greeks, India VIX + GARCH(1,1) regime classification, and Fractional Kelly / HRP sizing.",
      capabilities: [
        "options_math.py: Delta, Gamma, Vega, Theta, Vanna, Volga",
        "regime_detector.py: TRENDING / MEAN_REVERTING / HIGH_VOL_CRISIS",
        "portfolio_opt.py: EV scoring, 0.25x–0.5x Kelly, HRP weights",
      ],
    },
    {
      icon: Activity,
      title: "Stage B: PIT & Anti-Overfitting",
      badge: "simulator.py + pit_data.py",
      description:
        "Chronological Point-in-Time replay with zero future data leakage, Walk-Forward Optimization, Purged K-Fold CV, 10,000x Monte Carlo, and Black Swan shocks.",
      capabilities: [
        "Throws PIT_LOOKAHEAD_VIOLATION on out-of-order timestamps",
        "Purged K-Fold CV with embargo gap between train and test",
        "10,000x Monte Carlo 99% MaxDD & March 2020 / June 2024 shocks",
      ],
    },
    {
      icon: BarChart3,
      title: "Stage C: Indian Friction Gatekeeper",
      badge: "config/india_costs.yaml",
      description:
        "Every strategy is automatically rejected if it fails out-of-sample thresholds after deducting NSE/BSE statutory charges and realistic tick slippage.",
      capabilities: [
        "Deducts STT (0.1% option sell), NSE Txn, SEBI, Stamp Duty, 18% GST",
        "Requires OOS Sharpe >= 1.5 (or Sortino >= 2.0) & PF >= 1.35",
        "Requires Max Drawdown <= 15% & DSR p-value <= 0.05",
      ],
    },
    {
      icon: ShieldAlert,
      title: "Stage D: Deterministic Risk Firewall",
      badge: "config/limits.yaml",
      description:
        "Hard-coded in non-LLM Python code. AI agents cannot bypass drawdown limits, margin buffers, lot caps, or price collars.",
      capabilities: [
        "-2% daily loss circuit breaker -> auto-flatten all positions",
        "SEBI peak margin 1.15x buffer + 20% minimum free cash",
        "5% fat-finger LTP collar + |Delta| <= 0.15 dynamic hedge cap",
      ],
    },
    {
      icon: Bot,
      title: "Multi-Agent Debate & Journal",
      badge: "harness/orchestrator.py",
      description:
        "Adversarial Bull vs. Bear vs. Risk Manager debate evaluates IV vs. RV and VIX regimes, logging post-trade lessons to harness/learnings.md.",
      capabilities: [
        "Long-Term Research Swarm for macro & fundamental conviction",
        "Medium-Frequency Supervisor for VIX & Iron Fly / Condor selection",
        "Persistent learnings.md post-trade memory",
      ],
    },
    {
      icon: Zap,
      title: "Decoupled Execution & Slicing",
      badge: "execution/",
      description:
        "LLMs never sit on the execution hot path. Alpha signals route through deterministic TWAP/VWAP limit-order slicers and unified broker adapters.",
      capabilities: [
        "broker_adapter.py: Paper, Zerodha Kite, Dhan, Upstox interface",
        "order_slicer.py: TWAP child limit-order slicing",
        "Strict separation between research and order routing",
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
          4-Stage Quantitative Gate
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Architecture of AlgoXAI Quant Harness
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Institutional quantitative validation + Indian NSE/BSE derivatives microstructure under a unified SKILL.md contract.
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
                  <Badge variant="secondary" className="text-xs font-mono">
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
            View Multi-Horizon Architecture <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ProductPage;
