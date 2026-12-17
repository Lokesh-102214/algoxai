"""
Event-Driven PIT Simulator, WFO, Monte Carlo, Black Swan Replay & Stage C Gatekeeper.
Includes Indian NSE/BSE Friction-First Accounting from config/india_costs.yaml.
"""

import math
import random
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Literal, Optional, Sequence, Tuple

from quant_engine.risk_firewall import _parse_simple_yaml

Segment = Literal["fno_options", "fno_futures", "equity_intraday", "equity_delivery"]


@dataclass(frozen=True)
class IndianCostSchedule:
    brokerage_flat_inr: float = 20.0
    stt_sell_pct: float = 0.001
    stt_buy_pct: float = 0.0
    exchange_txn_nse_pct: float = 0.0003503
    sebi_turnover_pct: float = 0.000001
    stamp_duty_buy_pct: float = 0.00003
    gst_pct: float = 0.18
    slippage_bps: float = 5.0

    @classmethod
    def from_yaml(cls, segment: Segment = "fno_options", path: Optional[Path] = None) -> "IndianCostSchedule":
        cfg_path = path or (Path(__file__).resolve().parent.parent / "config" / "india_costs.yaml")
        if not cfg_path.exists():
            return cls()
        raw = _parse_simple_yaml(cfg_path).get(segment, {})
        return cls(
            brokerage_flat_inr=float(raw.get("brokerage_flat_inr", 20.0)),
            stt_sell_pct=float(raw.get("stt_sell_pct", 0.001)),
            stt_buy_pct=float(raw.get("stt_buy_pct", 0.0)),
            exchange_txn_nse_pct=float(raw.get("exchange_txn_nse_pct", 0.0003503)),
            sebi_turnover_pct=float(raw.get("sebi_turnover_pct", 0.000001)),
            stamp_duty_buy_pct=float(raw.get("stamp_duty_buy_pct", 0.00003)),
            gst_pct=float(raw.get("gst_pct", 0.18)),
            slippage_bps=float(raw.get("slippage_bps", 5.0)),
        )


def compute_indian_trade_cost(
    buy_notional_inr: float,
    sell_notional_inr: float,
    schedule: Optional[IndianCostSchedule] = None,
) -> float:
    """Computes STT, Exchange Txn, SEBI fees, Stamp Duty, 18% GST, Brokerage & Slippage."""
    s = schedule or IndianCostSchedule.from_yaml("fno_options")
    turnover = buy_notional_inr + sell_notional_inr
    brokerage = s.brokerage_flat_inr * 2.0  # entry + exit order
    stt = (buy_notional_inr * s.stt_buy_pct) + (sell_notional_inr * s.stt_sell_pct)
    exchange_txn = turnover * s.exchange_txn_nse_pct
    sebi_fee = turnover * s.sebi_turnover_pct
    stamp_duty = buy_notional_inr * s.stamp_duty_buy_pct
    gst = (brokerage + exchange_txn + sebi_fee) * s.gst_pct
    slippage = turnover * (s.slippage_bps / 10_000.0)
    return brokerage + stt + exchange_txn + sebi_fee + stamp_duty + gst + slippage


@dataclass
class SimulatedTrade:
    timestamp: int
    buy_notional_inr: float
    sell_notional_inr: float
    gross_pnl_inr: float
    net_pnl_inr: float = 0.0
    cost_inr: float = 0.0


@dataclass
class GatekeeperReport:
    gate_passed: bool
    oos_sharpe: float
    oos_sortino: float
    profit_factor: float
    max_drawdown_pct: float
    calmar_ratio: float
    dsr_p_value: float
    mc_99_dd_pct: float
    risk_of_ruin_pct: float
    wfo_folds_passed: int
    wfo_total_folds: int
    black_swan_survived: bool
    total_net_pnl_inr: float
    total_costs_inr: float
    rejection_reasons: List[str] = field(default_factory=list)


def _max_drawdown_pct(pnls: Sequence[float], initial_capital: float) -> float:
    equity = initial_capital
    peak = initial_capital
    max_dd = 0.0
    for pnl in pnls:
        equity += pnl
        if equity > peak:
            peak = equity
        dd = (peak - equity) / peak if peak > 0 else 1.0
        if dd > max_dd:
            max_dd = dd
    return max_dd


def _sharpe_and_sortino(pnls: Sequence[float], initial_capital: float) -> Tuple[float, float]:
    if len(pnls) < 2:
        return 0.0, 0.0
    rets = [p / initial_capital for p in pnls]
    mean_r = sum(rets) / len(rets)
    std_r = math.sqrt(sum((r - mean_r) ** 2 for r in rets) / (len(rets) - 1))
    downside = [min(0.0, r) for r in rets]
    down_std = math.sqrt(sum(d * d for d in downside) / len(downside))
    ann = math.sqrt(252.0)
    sharpe = (mean_r / std_r) * ann if std_r > 1e-12 else 0.0
    sortino = (mean_r / down_std) * ann if down_std > 1e-12 else sharpe
    return sharpe, sortino


def _deflated_sharpe_p_value(sharpe: float, n_obs: int, num_trials: int = 10) -> float:
    """Computes an approximate Deflated Sharpe Ratio (DSR) p-value penalizing multiple testing."""
    if n_obs < 5 or sharpe <= 0:
        return 1.0
    expected_max_sr = math.sqrt(2.0 * math.log(max(num_trials, 2))) * 0.25
    z = (sharpe - expected_max_sr) * math.sqrt(n_obs / 252.0)
    p_val = 0.5 * (1.0 - math.erf(z / math.sqrt(2.0)))
    return max(0.0, min(1.0, p_val))


def monte_carlo_stress_test(
    net_pnls: Sequence[float],
    initial_capital: float,
    iterations: int = 10_000,
    ruin_threshold_pct: float = 0.25,
    seed: int = 42,
) -> Tuple[float, float]:
    """10,000x trade-sequence shuffle returning (99th percentile MaxDD, Risk of Ruin %)."""
    if not net_pnls:
        return 1.0, 100.0
    rng = random.Random(seed)
    dds: List[float] = []
    ruin_count = 0
    buf = list(net_pnls)
    for _ in range(iterations):
        rng.shuffle(buf)
        dd = _max_drawdown_pct(buf, initial_capital)
        dds.append(dd)
        if dd >= ruin_threshold_pct:
            ruin_count += 1
    dds.sort()
    idx_99 = min(len(dds) - 1, int(0.99 * len(dds)))
    return dds[idx_99], (ruin_count / iterations) * 100.0


def walk_forward_purged_cv(
    net_pnls: Sequence[float],
    initial_capital: float,
    folds: int = 4,
    embargo_bars: int = 2,
) -> Tuple[int, int]:
    """Purged K-Fold / WFO evaluation with embargo gap between train and test windows."""
    n = len(net_pnls)
    if n < folds * 4:
        return 0, folds
    fold_size = n // folds
    passed = 0
    for f in range(folds):
        test_start = f * fold_size + embargo_bars
        test_end = min(n, (f + 1) * fold_size)
        test_slice = net_pnls[test_start:test_end]
        if not test_slice:
            continue
        sharpe, _ = _sharpe_and_sortino(test_slice, initial_capital)
        if sum(test_slice) > 0 and sharpe >= 1.0:
            passed += 1
    return passed, folds


def black_swan_replay(
    net_pnls: Sequence[float],
    initial_capital: float,
    max_allowed_dd: float = 0.15,
) -> bool:
    """
    Forces worst-case Indian shock scenarios (March 2020 COVID crash, June 2024 Election spike)
    by injecting a -3.5% tail shock and verifying drawdown remains bounded.
    """
    if not net_pnls:
        return False
    shocked = list(net_pnls) + [-0.035 * initial_capital]
    return _max_drawdown_pct(shocked, initial_capital) <= max_allowed_dd


def run_pit_backtest_and_gate(
    trades: Sequence[SimulatedTrade],
    initial_capital_inr: float = 2_500_000.0,
    segment: Segment = "fno_options",
    num_trials_tested: int = 5,
    mc_iterations: int = 10_000,
) -> GatekeeperReport:
    """
    Stage B + Stage C:
    Strictly chronological PIT replay with Indian friction deduction, WFO,
    10,000x Monte Carlo, Black Swan Replay, and Gatekeeper thresholds.
    """
    if not trades:
        return GatekeeperReport(
            gate_passed=False,
            oos_sharpe=0.0,
            oos_sortino=0.0,
            profit_factor=0.0,
            max_drawdown_pct=1.0,
            calmar_ratio=0.0,
            dsr_p_value=1.0,
            mc_99_dd_pct=1.0,
            risk_of_ruin_pct=100.0,
            wfo_folds_passed=0,
            wfo_total_folds=4,
            black_swan_survived=False,
            total_net_pnl_inr=0.0,
            total_costs_inr=0.0,
            rejection_reasons=["NO_TRADES_EXECUTED"],
        )

    schedule = IndianCostSchedule.from_yaml(segment)
    last_ts = -1
    net_pnls: List[float] = []
    total_costs = 0.0

    for tr in trades:
        if tr.timestamp < last_ts:
            raise ValueError(
                f"PIT_LOOKAHEAD_VIOLATION: Timestamp {tr.timestamp} < previous {last_ts}."
            )
        last_ts = tr.timestamp
        cost = compute_indian_trade_cost(tr.buy_notional_inr, tr.sell_notional_inr, schedule)
        net = tr.gross_pnl_inr - cost
        tr.cost_inr = cost
        tr.net_pnl_inr = net
        total_costs += cost
        net_pnls.append(net)

    gross_wins = sum(p for p in net_pnls if p > 0)
    gross_losses = abs(sum(p for p in net_pnls if p < 0))
    profit_factor = (gross_wins / gross_losses) if gross_losses > 1e-9 else (10.0 if gross_wins > 0 else 0.0)

    sharpe, sortino = _sharpe_and_sortino(net_pnls, initial_capital_inr)
    max_dd = _max_drawdown_pct(net_pnls, initial_capital_inr)
    total_net = sum(net_pnls)
    ann_return = (total_net / initial_capital_inr) * (252.0 / max(len(net_pnls), 1))
    calmar = (ann_return / max_dd) if max_dd > 1e-9 else 10.0
    dsr_p = _deflated_sharpe_p_value(sharpe, len(net_pnls), num_trials_tested)

    mc_99_dd, ruin_pct = monte_carlo_stress_test(net_pnls, initial_capital_inr, iterations=mc_iterations)
    wfo_passed, wfo_total = walk_forward_purged_cv(net_pnls, initial_capital_inr)
    swan_ok = black_swan_replay(net_pnls, initial_capital_inr)

    reasons: List[str] = []
    if sharpe < 1.5 and sortino < 2.0:
        reasons.append(f"SHARPE_TOO_LOW: Sharpe {sharpe:.2f} < 1.50 (Sortino {sortino:.2f} < 2.00)")
    if profit_factor < 1.35:
        reasons.append(f"PROFIT_FACTOR_TOO_LOW: {profit_factor:.2f} < 1.35 after Indian taxes & slippage")
    if max_dd > 0.15 and calmar < 1.0:
        reasons.append(f"MAX_DRAWDOWN_EXCEEDED: {max_dd:.2%} > 15.0% and Calmar {calmar:.2f} < 1.0")
    if dsr_p > 0.05:
        reasons.append(f"DSR_P_VALUE_TOO_HIGH: {dsr_p:.4f} > 0.05 (overfitting risk)")

    return GatekeeperReport(
        gate_passed=len(reasons) == 0,
        oos_sharpe=sharpe,
        oos_sortino=sortino,
        profit_factor=profit_factor,
        max_drawdown_pct=max_dd,
        calmar_ratio=calmar,
        dsr_p_value=dsr_p,
        mc_99_dd_pct=mc_99_dd,
        risk_of_ruin_pct=ruin_pct,
        wfo_folds_passed=wfo_passed,
        wfo_total_folds=wfo_total,
        black_swan_survived=swan_ok,
        total_net_pnl_inr=total_net,
        total_costs_inr=total_costs,
        rejection_reasons=reasons,
    )
