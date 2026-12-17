"""
Portfolio Optimization & Position Sizing (Stage A).
- Expected Value (EV) scoring over raw win-rate
- Fractional Kelly Criterion (0.25x to 0.5x)
- Hierarchical Risk Parity (HRP) inverse-volatility allocation
"""

from typing import Dict, Sequence


def compute_expected_value(
    win_prob: float,
    avg_win_inr: float,
    avg_loss_inr: float,
    costs_inr: float,
) -> float:
    """EV = (P_win * AvgWin) - (P_loss * AvgLoss) - Costs."""
    p = max(0.0, min(1.0, win_prob))
    return (p * avg_win_inr) - ((1.0 - p) * avg_loss_inr) - costs_inr


def fractional_kelly_fraction(
    win_prob: float,
    payoff_ratio: float,
    kelly_multiplier: float = 0.25,
    max_cap: float = 0.20,
) -> float:
    """
    Computes Fractional Kelly position size bounded to [0, max_cap].
    Default multiplier 0.25x–0.5x prevents ruin under parameter uncertainty.
    """
    if payoff_ratio <= 0 or win_prob <= 0:
        return 0.0
    p = min(1.0, win_prob)
    q = 1.0 - p
    raw_kelly = p - (q / payoff_ratio)
    if raw_kelly <= 0:
        return 0.0
    clamped_mult = max(0.25, min(0.50, kelly_multiplier))
    return min(max_cap, raw_kelly * clamped_mult)


def hrp_weights(asset_volatilities: Dict[str, float]) -> Dict[str, float]:
    """
    Inverse-variance / HRP-style stability weights across multi-asset equity/ETF buckets.
    Far more stable out-of-sample than unconstrained Markowitz Mean-Variance.
    """
    if not asset_volatilities:
        return {}
    inv_vars: Dict[str, float] = {}
    for sym, vol in asset_volatilities.items():
        safe_vol = max(vol, 1e-4)
        inv_vars[sym] = 1.0 / (safe_vol * safe_vol)
    total = sum(inv_vars.values())
    return {sym: w / total for sym, w in inv_vars.items()}


def realized_volatility(returns: Sequence[float]) -> float:
    if len(returns) < 2:
        return 0.15
    mean = sum(returns) / len(returns)
    var = sum((r - mean) ** 2 for r in returns) / (len(returns) - 1)
    return (var ** 0.5) * (252.0 ** 0.5)
