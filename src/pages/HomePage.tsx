import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Github,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sigma,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type StageId = "stage-a" | "stage-b" | "stage-c" | "stage-d";

const stages: {
  id: StageId;
  title: string;
  icon: typeof Sigma;
  label: string;
  heading: string;
  description: string;
  metric: string;
  details: string[];
}[] = [
  {
    id: "stage-a",
    title: "Stage A: Quant Math",
    icon: Sigma,
    label: "OPTIONS PRICING, REGIME & SIZING",
    heading: "BSM + SVI Vol Surface, Regime & Fractional Kelly.",
    description:
      "Computes 1st and 2nd-order Greeks (Delta, Gamma, Vega, Theta, Vanna, Volga), classifies India VIX & term-structure regimes with GARCH(1,1), and sizes via Fractional Kelly (0.25x–0.5x) & HRP.",
    metric: "EV > Win-Rate",
    details: [
      "NIFTY 24500 Iron Fly · Delta: +0.04 · Gamma: +0.002 · Vega: -₹1,200",
      "India VIX: 13.2 (Contango) · GARCH(1,1) Vol: 12.8% -> MEAN_REVERTING",
      "Fractional Kelly: 0.35x -> 12.4% allocation (capped <= 20%)",
    ],
  },
  {
    id: "stage-b",
    title: "Stage B: PIT & Monte Carlo",
    icon: Activity,
    label: "ZERO LOOK-AHEAD SIMULATION",
    heading: "Chronological PIT Replay, WFO & 10,000x Bootstrap.",
    description:
      "Replays ticks/bars strictly chronologically with publication-date cutoffs, Purged K-Fold / Walk-Forward Optimization with embargo gaps, 10,000x Monte Carlo shuffling, and Black Swan replay.",
    metric: "10,000x Bootstrap",
    details: [
      "PIT Look-Ahead Violations: 0 (strict timestamp monotonicity)",
      "Purged WFO Folds Passed: 4 / 4 (embargo = 2 bars)",
      "Monte Carlo 99% Max Drawdown: 6.4% · Risk of Ruin: 0.00%",
    ],
  },
  {
    id: "stage-c",
    title: "Stage C: Gatekeeper",
    icon: BarChart3,
    label: "INDIAN FRICTION-FIRST THRESHOLDS",
    heading: "Automatic rejection after STT, GST & slippage.",
    description:
      "Deducts NSE F&O STT (0.1% sell-side), Exchange Txn charges, SEBI turnover fees, Stamp Duty, 18% GST, and 5 bps slippage before scoring OOS Sharpe (>= 1.5), Profit Factor (>= 1.35), and DSR (p <= 0.05).",
    metric: "Sharpe >= 1.50",
    details: [
      "OOS Sharpe Ratio: 2.34 (>= 1.50) · Sortino: 3.41 (>= 2.00)",
      "Net Profit Factor (post-tax & slippage): 2.18 (>= 1.35)",
      "Deflated Sharpe Ratio (DSR) p-value: 0.012 (<= 0.05) -> PASSED",
    ],
  },
  {
    id: "stage-d",
    title: "Stage D: Risk Firewall",
    icon: ShieldAlert,
    label: "IMMUTABLE NON-LLM CIRCUIT BREAKERS",
    heading: "Hard-coded limits the AI agent cannot override.",
    description:
      "Enforces config/limits.yaml in deterministic Python: -2% daily loss auto-flatten, symbol exposure & lot caps, portfolio Delta/Gamma/Vega limits, SEBI peak margin 1.15x buffer, and 5% fat-finger collar.",
    metric: "Non-Overridable",
    details: [
      "Daily Loss Circuit Breaker: -₹50,000 (-2.0% of ₹25L) -> Armed",
      "SEBI Peak Margin Buffer: 1.15x + 20% Free Cash -> Verified",
      "Fat-Finger Collar: ±5.0% LTP · |Portfolio Delta| <= 0.15",
    ],
  },
];

const gateTrace = [
  {
    badge: "STAGE A · MATH",
    detail: "NIFTY Iron Fly · BSM Delta=+0.04, VIX=13.2 (Contango) · EV=+₹1,840/trade",
  },
  {
    badge: "STAGE B · PIT & MC",
    detail: "PIT Replay (0 leaks) · WFO 4/4 folds · Monte Carlo 99% DD=6.4% · Black Swan OK",
  },
  {
    badge: "STAGE C · GATE",
    detail: "OOS Sharpe=2.34 (>=1.5) · Net PF=2.18 (>=1.35) · DSR p=0.012 (<=0.05) -> PASS",
  },
  {
    badge: "AGENT DEBATE",
    detail: "Bull: IV>RV (+1.8%) | Bear: STT drag | Risk: Approved for 0.35x Kelly",
  },
  {
    badge: "STAGE D · FIREWALL",
    detail: "SEBI 1.15x margin OK · |Delta|=0.04<=0.15 · -2% daily breaker armed -> APPROVED",
  },
  {
    badge: "EXECUTION · TWAP",
    detail: "Sliced 150 qty across 4 limit orders via PaperBrokerAdapter (0ms LLM hot-path)",
  },
];

const scorecardCards = [
  { label: "OOS Sharpe / Sortino", value: "2.34 / 3.41", threshold: "Min 1.50 / 2.00" },
  { label: "Net Profit Factor", value: "2.18", threshold: "Min 1.35 (post-STT & GST)" },
  { label: "Monte Carlo 99% DD", value: "6.4%", threshold: "Max 15.0% · DSR p = 0.012" },
  { label: "Portfolio Greeks", value: "Δ +0.04 · ν -₹1.2k", threshold: "Auto-hedge |Δ| > 0.15" },
];

export default function HomePage() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState<StageId>("stage-a");
  const [copied, setCopied] = useState(false);

  const stage = stages.find((s) => s.id === active)!;
  const StageIcon = stage.icon;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () =>
        setStep((s) => {
          if (s >= gateTrace.length - 1) {
            setPlaying(false);
            return gateTrace.length - 1;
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
      await navigator.clipboard.writeText("python -m unittest discover -s tests -v");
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
          <a href="#gatekeeper" className="hero-eyebrow">
            <span className="status-dot" /> Unified SKILL.md Quant &amp; NSE/BSE Harness{" "}
            <ArrowUpRight size={12} />
          </a>
          <h1>
            Institutional Quant Math.
            <br />
            <span>Deterministic Risk Gates.</span>
          </h1>
          <p className="hero-description">
            AlgoXAI combines Jane Street-style EV &amp; volatility surface math, Indian NSE/BSE
            <br className="hidden sm:block" /> friction-first accounting, and an un-overridable pre-trade risk firewall.
          </p>
          <p className="hero-scope">
            4-Stage Quantitative Gate <span>·</span> STT / GST / Slippage{" "}
            <span>·</span> Zero LLM on Execution Hot Path
          </p>
          <div className="hero-buttons">
            <Button asChild size="lg">
              <Link to="/product">
                Inspect 4-Stage Gate <ArrowRight />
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
              <span>LIVE 4-STAGE VALIDATION SCORECARD</span>
              <span className="showcase-tag">NIFTY Weekly Iron Fly</span>
            </div>
            <Link to="/how-it-works" aria-label="View multi-horizon architecture">
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {scorecardCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-border/60 bg-card/80 p-4"
              >
                <div className="text-xs font-mono text-muted-foreground mb-1">
                  {card.label}
                </div>
                <div className="text-xl font-bold text-foreground mb-1">
                  {card.value}
                </div>
                <div className="text-xs text-primary font-mono">
                  {card.threshold}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border/60 bg-card/80 p-5 md:p-6 font-mono text-sm space-y-3">
            {gateTrace.map((item, idx) => {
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
                  <span className="text-xs font-semibold tracking-wider w-44 shrink-0 text-primary">
                    [{item.badge}]
                  </span>
                  <span className="break-words">{item.detail}</span>
                </div>
              );
            })}
          </div>

          <div className="canvas-bottom mt-4">
            <div className="canvas-caption">
              <ShieldCheck size={17} />
              <span>
                No strategy reaches paper or live execution without clearing Stage A–D gates.
              </span>
            </div>
            <div className="canvas-controls">
              <button
                type="button"
                className="play-button"
                onClick={() => {
                  if (step >= gateTrace.length - 1) setStep(0);
                  setPlaying((p) => !p);
                }}
                aria-label={playing ? "Pause" : "Run gate"}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
                <span>{playing ? "Pause" : "Run gate"}</span>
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
                STAGE 0{step + 1} / 0{gateTrace.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="gatekeeper" className="page-width py-20 border-t border-border/60">
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="4-Stage Quantitative Gate">
          {stages.map((item) => {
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
              {stage.label}
            </p>
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              {stage.heading}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {stage.description}
            </p>
            <div className="flex items-center gap-4">
              <Button asChild>
                <Link to="/product">
                  Explore {stage.title} <ArrowRight />
                </Link>
              </Button>
              <span className="text-xs font-mono text-muted-foreground px-3 py-1.5 rounded-full bg-muted">
                {stage.metric}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-background/70 p-6 font-mono text-xs sm:text-sm space-y-2.5">
            <div className="flex items-center gap-2 text-primary pb-2 border-b border-border/50">
              <StageIcon size={16} />
              <span>quant_engine :: {stage.id}</span>
            </div>
            {stage.details.map((line) => (
              <p key={line} className="text-foreground/90">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="page-width py-16 border-t border-border/60">
        <div className="rounded-2xl border border-border/70 bg-card/80 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Verify the 4-Stage Gate locally</h2>
            <p className="text-sm text-muted-foreground">
              Run the deterministic Python test suite covering BSM Greeks, PIT zero-leakage, Indian F&amp;O friction, and the Risk Firewall.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-background border border-border rounded-xl px-4 py-2.5 font-mono text-sm">
            <code>python -m unittest discover -s tests -v</code>
            <button
              type="button"
              onClick={copyCommand}
              aria-label="Copy test command"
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
