---
name: algoxai-quant-harness
description: >-
  Master Harness Contract for AlgoXAI: Institutional Quantitative Trading & Indian NSE/BSE Derivatives Harness.
  Combines Jane Street-style EV/volatility math, Indian NSE/BSE friction-first accounting,
  4-Stage Quantitative Gate, and deterministic pre-trade risk firewall.
---

# AlgoXAI Quant Harness — Master Contract (`SKILL.md`)

> **Core Engineering Rule:** LLMs **never** sit on the HFT or fast-execution hot path. They operate asynchronously as researchers, strategy coders, and regime supervisors (`harness/orchestrator.py`), while deterministic non-LLM code (`quant_engine/` + `execution/`) simulates, validates, and executes trades.
>
> **Promotion Rule:** **No strategy is promoted to paper or live trading without passing all 4 stages in `quant_engine/simulator.py` and `quant_engine/risk_firewall.py`.**

---

## 1. Repository Architecture

```
algoxai/
├── SKILL.md                     # Master Harness Contract for any coding agent
├── config/
│   ├── limits.yaml              # IMMUTABLE risk guardrails (user-only edit)
│   └── india_costs.yaml         # STT, SEBI, GST, Stamp Duty, brokerage tables
├── harness/
│   ├── agent.md                 # Agent persona, OODA loop, and horizon routing
│   ├── learnings.md             # Persistent post-trade journal & regime memory
│   ├── orchestrator.py          # Multi-agent Bull/Bear/Risk debate coordinator
│   └── pit_data.py              # Point-in-Time data loader (zero look-ahead)
├── quant_engine/
│   ├── options_math.py          # BSM, SABR/SVI vol surface, portfolio Greeks
│   ├── regime_detector.py       # HMM + GARCH(1,1) + India VIX classifier
│   ├── portfolio_opt.py         # Fractional Kelly, HRP, Black-Litterman
│   ├── simulator.py             # Event-driven backtester + WFO + Monte Carlo
│   └── risk_firewall.py         # Deterministic pre-trade circuit breakers
├── execution/
│   ├── broker_adapter.py        # Unified interface (Zerodha Kite, Dhan, Upstox, Paper)
│   └── order_slicer.py          # TWAP / VWAP / Limit-chasing execution logic
├── tests/
│   └── test_quant_harness.py    # Deterministic unit tests for all 4 stages
└── src/                         # AlgoXAI Web Frontend (Live Gatekeeper Dashboard)
```

---

## 2. The 4-Stage Quantitative Gate

1. **Stage A — Mathematical Models (`quant_engine/options_math.py`, `regime_detector.py`, `portfolio_opt.py`):**
   - Black-Scholes-Merton + SVI volatility surface + Greeks ($\Delta, \Gamma, \nu, \Theta$, Vanna, Volga).
   - Expected Value (EV) scoring: $EV = (P_{\text{win}} \times \text{AvgWin}) - (P_{\text{loss}} \times \text{AvgLoss}) - \text{Costs}$.
   - India VIX & term-structure regime detection + GARCH(1,1) volatility forecast.
   - Fractional Kelly ($0.25\times$–$0.5\times$) and Hierarchical Risk Parity (HRP).
2. **Stage B — Simulation & Anti-Overfitting (`quant_engine/simulator.py`, `harness/pit_data.py`):**
   - Strictly chronological Point-in-Time (PIT) replay (zero look-ahead bias).
   - Walk-Forward Optimization (WFO) & Purged K-Fold CV with embargo gap.
   - 10,000x Monte Carlo bootstrap for 99th percentile Max Drawdown & Risk of Ruin.
   - Black Swan Replay (March 2020 COVID crash, June 2024 Election Day volatility spike).
3. **Stage C — Minimum Acceptance Thresholds (Gatekeeper in `simulator.py`):**
   Automatically **REJECTS** any strategy failing:
   - Out-of-sample Sharpe Ratio `< 1.5` (or Sortino `< 2.0`)
   - Profit Factor `< 1.35` after Indian taxes & slippage (`config/india_costs.yaml`)
   - Max Drawdown `> 15%` (or Calmar Ratio `< 1.0`)
   - Deflated Sharpe Ratio (DSR) $p$-value `> 0.05`
4. **Stage D — Deterministic Pre-Trade Risk Firewall (`quant_engine/risk_firewall.py`):**
   Hard-coded non-LLM guardrails backed by `config/limits.yaml`:
   - Daily loss circuit breaker (`-2%` capital $\rightarrow$ auto-flatten)
   - Max position size per symbol & portfolio Delta/Gamma/Vega caps
   - SEBI peak margin check + fat-finger price collar check

---

## 3. Running Tests & Verification

```bash
python -m unittest discover -s tests -v   # Python 4-stage quant harness tests
npm run typecheck                         # Web dashboard TypeScript check
npm test                                  # Web dashboard Vitest tests
npm run build                             # Production web build
```
