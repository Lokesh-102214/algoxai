"""
Market Regime Detection: India VIX, Term Structure & GARCH(1,1) (Stage A).
Classifies market into TRENDING, MEAN_REVERTING, or HIGH_VOL_CRISIS.
"""

import math
from dataclasses import dataclass
from typing import Literal, Sequence

RegimeLabel = Literal["TRENDING", "MEAN_REVERTING", "HIGH_VOL_CRISIS"]


@dataclass(frozen=True)
class RegimeAssessment:
    regime: RegimeLabel
    india_vix: float
    term_structure_inverted: bool
    garch_annual_vol: float
    recommended_playbook: str
    kelly_multiplier: float


def garch_1_1_forecast(
    returns: Sequence[float],
    omega: float = 1e-6,
    alpha: float = 0.09,
    beta: float = 0.89,
) -> float:
    """Computes next-step annualized volatility using GARCH(1,1)."""
    if not returns:
        return 0.15
    var = sum(r * r for r in returns) / len(returns)
    for r in returns:
        var = omega + alpha * (r * r) + beta * var
    return math.sqrt(max(var, 1e-10) * 252.0)


def detect_market_regime(
    india_vix: float,
    near_iv: float,
    far_iv: float,
    recent_returns: Sequence[float],
    trend_strength: float = 0.0,
) -> RegimeAssessment:
    """
    Classifies Indian index/derivatives regime using India VIX, IV term structure,
    GARCH(1,1) realized/forecast vol, and trend strength.
    """
    inverted = near_iv > far_iv
    garch_vol = garch_1_1_forecast(recent_returns)

    if india_vix >= 20.0 or inverted or garch_vol >= 0.24:
        return RegimeAssessment(
            regime="HIGH_VOL_CRISIS",
            india_vix=india_vix,
            term_structure_inverted=inverted,
            garch_annual_vol=garch_vol,
            recommended_playbook="Defined-Risk Iron Condor / Long-Gamma Debit Spread",
            kelly_multiplier=0.25,
        )

    if abs(trend_strength) >= 0.60:
        return RegimeAssessment(
            regime="TRENDING",
            india_vix=india_vix,
            term_structure_inverted=inverted,
            garch_annual_vol=garch_vol,
            recommended_playbook="Directional Ratio Spread / Momentum Breakout",
            kelly_multiplier=0.35,
        )

    return RegimeAssessment(
        regime="MEAN_REVERTING",
        india_vix=india_vix,
        term_structure_inverted=inverted,
        garch_annual_vol=garch_vol,
        recommended_playbook="Non-Directional Short Iron Fly / Strangle + Delta Hedge (|Delta|>0.15)",
        kelly_multiplier=0.50,
    )
