# Persistent Post-Trade Journal & Regime Memory (`harness/learnings.md`)

> Updated automatically by `harness/orchestrator.py` after market close or simulated session completion.

## Baseline Regime Playbook Memory
- **LOW_VOL / MEAN_REVERTING (`India VIX < 14`, contango term structure):** Non-directional short Iron Fly / Strangle with dynamic Delta hedging at `|Delta| > 0.15`.
- **HIGH_VOL_CRISIS (`India VIX >= 20` or term structure inverted `near_iv > far_iv`):** Shift immediately to defined-risk Iron Condors or long-gamma Debit Spreads; halve Kelly fraction (`0.25x`).
- **Friction Lesson:** Intraday NIFTY option scalps with `< 12 bps` gross edge fail Stage C Profit Factor (`< 1.35`) once post-Oct-2024 0.1% sell-side STT and 5 bps slippage are deducted.
