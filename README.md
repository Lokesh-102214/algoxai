<div align="center">

<img src="./public/algoxai-logo.svg" alt="AlgoXAI logo" width="80" />

# AlgoXAI

### *Institutional Quantitative Trading & Indian NSE/BSE Derivatives Harness*
*Jane Street-style EV & volatility surface math + NSE/BSE friction-first accounting + deterministic 4-Stage Risk Gate under a unified `SKILL.md` harness.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/Tests-Passing-brightgreen)](SKILL.md)

[Live Gatekeeper Dashboard](https://www.algoxai.tech/) · [Master Harness Contract (SKILL.md)](SKILL.md) · [Risk Limits](config/limits.yaml) · [Indian Costs](config/india_costs.yaml)

</div>

---

## 🧭 Overview

**AlgoXAI** closes the open-source quant gap by combining:
1. **Stage A — Mathematical Models (`quant_engine/`):** Black-Scholes-Merton + SVI volatility surface + 1st/2nd-order Greeks ($\Delta, \Gamma, \nu, \Theta$, Vanna, Volga), India VIX & term-structure regime detection + GARCH(1,1), EV scoring, Fractional Kelly ($0.25\times$–$0.5\times$), and Hierarchical Risk Parity (HRP).
2. **Stage B — Simulation & Anti-Overfitting (`simulator.py`, `pit_data.py`):** Zero-leakage chronological Point-in-Time (PIT) replay, Walk-Forward Optimization & Purged K-Fold CV, 10,000x Monte Carlo bootstrap, and Black Swan shocks (March 2020 COVID crash, June 2024 Election Day spike).
3. **Stage C — Minimum Acceptance Thresholds:** Rejects any strategy with OOS Sharpe `< 1.5` (Sortino `< 2.0`), Profit Factor `< 1.35` after Indian taxes (STT, NSE Txn, SEBI, Stamp Duty, 18% GST, slippage), Max Drawdown `> 15%`, or DSR $p$-value `> 0.05`.
4. **Stage D — Deterministic Pre-Trade Risk Firewall (`risk_firewall.py`):** Non-LLM hard guardrails backed by `config/limits.yaml` (`-2%` daily loss circuit breaker, SEBI `1.15x` peak margin buffer, `±5%` fat-finger collar, and portfolio Delta/Gamma/Vega caps).

> **Critical Rule:** LLMs never sit on the execution hot path. They operate asynchronously as researchers and regime supervisors (`harness/orchestrator.py`), while deterministic code executes sliced orders (`execution/order_slicer.py`).

---

## ⚡ Quickstart

```bash
# 1. Run Python 4-Stage Quant Harness unit tests
python -m unittest discover -s tests -v

# 2. Install frontend dependencies & launch the Live Gatekeeper Dashboard
npm install
npm run dev
```

---

## 📁 Repository Architecture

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
│   ├── options_math.py          # BSM, SVI vol surface, portfolio Greeks
│   ├── regime_detector.py       # GARCH(1,1) + India VIX + term structure classifier
│   ├── portfolio_opt.py         # EV scoring, Fractional Kelly, HRP weights
│   ├── simulator.py             # PIT backtester + WFO + Monte Carlo + Stage C Gate
│   └── risk_firewall.py         # Deterministic pre-trade circuit breakers
├── execution/
│   ├── broker_adapter.py        # Unified interface (Paper, Zerodha Kite, Dhan, Upstox)
│   └── order_slicer.py          # TWAP child limit-order slicing
├── tests/
│   └── test_quant_harness.py    # 8 unit tests across Stages A–D & Execution
└── src/                         # AlgoXAI Web Frontend (Live Gatekeeper Dashboard)
```

---

## 📄 License

MIT © [AlgoXAI Contributors](LICENSE).
