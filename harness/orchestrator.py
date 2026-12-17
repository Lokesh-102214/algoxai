"""
Multi-Agent Orchestrator & Regime Supervisor (Phase 3).
Coordinates Bull/Bear/Risk adversarial debate (Long-Term) and
India VIX + Greeks supervision (Medium-Frequency), plus auto-journaling to learnings.md.
"""

from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional, Sequence

from quant_engine.options_math import bsm_greeks
from quant_engine.portfolio_opt import compute_expected_value, fractional_kelly_fraction
from quant_engine.regime_detector import RegimeAssessment, detect_market_regime
from quant_engine.risk_firewall import FirewallDecision, OrderRequest, PortfolioState, RiskFirewall
from quant_engine.simulator import GatekeeperReport, SimulatedTrade, run_pit_backtest_and_gate


@dataclass
class AgentDebateThesis:
    bull_case: str
    bear_case: str
    risk_verdict: str
    conviction_score: float  # 0.0 to 1.0


@dataclass
class OrchestratorOutput:
    regime: RegimeAssessment
    debate: AgentDebateThesis
    gate_report: GatekeeperReport
    firewall_decision: FirewallDecision
    recommended_kelly_fraction: float
    expected_value_inr: float


def run_bull_bear_risk_debate(
    symbol: str,
    regime: RegimeAssessment,
    ev_inr: float,
    iv: float,
    rv: float,
) -> AgentDebateThesis:
    """Adversarial Bull vs. Bear vs. Risk Manager debate before thesis promotion."""
    iv_rv_spread = iv - rv
    bull = (
        f"BULL ({symbol}): IV ({iv:.1%}) > RV ({rv:.1%}) by {iv_rv_spread:.1%}; "
        f"positive EV Rs {ev_inr:,.0f} favors {regime.recommended_playbook}."
    )
    bear = (
        f"BEAR ({symbol}): India VIX={regime.india_vix:.1f}, "
        f"term_inverted={regime.term_structure_inverted}, GARCH vol={regime.garch_annual_vol:.1%}. "
        f"Gap risk & post-Oct-2024 STT can compress net expectancy."
    )
    if ev_inr <= 0:
        verdict = "REJECT: Negative Expected Value after Indian friction."
        conviction = 0.15
    elif regime.regime == "HIGH_VOL_CRISIS":
        verdict = "CAUTION: Shift to defined-risk structures and cap Kelly at 0.25x."
        conviction = 0.55
    else:
        verdict = "APPROVE FOR STAGE-B/C GATE: Positive EV with controlled regime."
        conviction = 0.80
    return AgentDebateThesis(
        bull_case=bull,
        bear_case=bear,
        risk_verdict=verdict,
        conviction_score=conviction,
    )


def append_learning_entry(
    summary: str,
    learnings_path: Optional[Path] = None,
) -> Path:
    """Appends persistent post-trade journal note to harness/learnings.md."""
    target = learnings_path or (Path(__file__).resolve().parent / "learnings.md")
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    entry = f"\n- **[{stamp}]** {summary.strip()}\n"
    with target.open("a", encoding="utf-8") as fh:
        fh.write(entry)
    return target


def supervise_and_evaluate(
    symbol: str,
    spot: float,
    strike: float,
    india_vix: float,
    near_iv: float,
    far_iv: float,
    recent_returns: Sequence[float],
    historical_trades: Sequence[SimulatedTrade],
    portfolio_state: PortfolioState,
    order_lots: int = 2,
    lot_size: int = 75,
) -> OrchestratorOutput:
    """Runs the full Stage A -> B -> C -> D pipeline deterministically."""
    regime = detect_market_regime(india_vix, near_iv, far_iv, recent_returns)
    greeks = bsm_greeks(spot, strike, 7.0 / 365.0, 0.065, near_iv, "CE")
    gate_report = run_pit_backtest_and_gate(
        historical_trades,
        initial_capital_inr=portfolio_state.capital_inr,
    )

    wins = [t.net_pnl_inr for t in historical_trades if t.net_pnl_inr > 0]
    losses = [abs(t.net_pnl_inr) for t in historical_trades if t.net_pnl_inr < 0]
    p_win = len(wins) / max(len(historical_trades), 1)
    avg_win = (sum(wins) / len(wins)) if wins else 0.0
    avg_loss = (sum(losses) / len(losses)) if losses else 1.0
    avg_cost = (gate_report.total_costs_inr / max(len(historical_trades), 1))
    ev_inr = compute_expected_value(p_win, avg_win, avg_loss, avg_cost)
    kelly = fractional_kelly_fraction(
        p_win,
        (avg_win / avg_loss) if avg_loss > 0 else 1.0,
        kelly_multiplier=regime.kelly_multiplier,
    )

    debate = run_bull_bear_risk_debate(symbol, regime, ev_inr, near_iv, regime.garch_annual_vol)

    order = OrderRequest(
        symbol=symbol,
        side="SELL",
        quantity=order_lots * lot_size,
        lots=order_lots,
        order_price=max(greeks.price, 10.0),
        reference_ltp=max(greeks.price, 10.0),
        required_margin_inr=160_000.0 * order_lots,
        projected_delta=0.04,
        projected_gamma=0.002,
        projected_vega=1200.0 * order_lots,
        gate_passed=gate_report.gate_passed,
    )
    firewall = RiskFirewall()
    decision = firewall.evaluate_order(order, portfolio_state)

    return OrchestratorOutput(
        regime=regime,
        debate=debate,
        gate_report=gate_report,
        firewall_decision=decision,
        recommended_kelly_fraction=kelly,
        expected_value_inr=ev_inr,
    )
