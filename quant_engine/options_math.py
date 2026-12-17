"""
Options Pricing, SVI Volatility Surface & 1st/2nd-Order Greeks (Stage A).
Pure Python stdlib math implementation (zero external dependencies).
"""

import math
from dataclasses import dataclass
from typing import Literal


def _norm_cdf(x: float) -> float:
    return 0.5 * (1.0 + math.erf(x / math.sqrt(2.0)))


def _norm_pdf(x: float) -> float:
    return math.exp(-0.5 * x * x) / math.sqrt(2.0 * math.pi)


@dataclass(frozen=True)
class GreeksResult:
    price: float
    delta: float
    gamma: float
    vega: float   # per 1% IV change
    theta: float  # per calendar day
    vanna: float
    volga: float


def bsm_greeks(
    spot: float,
    strike: float,
    time_to_expiry_years: float,
    rate: float,
    volatility: float,
    option_type: Literal["CE", "PE"] = "CE",
) -> GreeksResult:
    """Black-Scholes-Merton price + 1st & 2nd order Greeks for NSE/BSE options."""
    if spot <= 0 or strike <= 0:
        raise ValueError("Spot and strike must be positive.")
    t = max(time_to_expiry_years, 1e-6)
    vol = max(volatility, 1e-4)
    sqrt_t = math.sqrt(t)

    d1 = (math.log(spot / strike) + (rate + 0.5 * vol * vol) * t) / (vol * sqrt_t)
    d2 = d1 - vol * sqrt_t

    pdf_d1 = _norm_pdf(d1)
    disc = math.exp(-rate * t)

    if option_type == "CE":
        price = spot * _norm_cdf(d1) - strike * disc * _norm_cdf(d2)
        delta = _norm_cdf(d1)
        theta_annual = (
            -(spot * pdf_d1 * vol) / (2.0 * sqrt_t)
            - rate * strike * disc * _norm_cdf(d2)
        )
    else:
        price = strike * disc * _norm_cdf(-d2) - spot * _norm_cdf(-d1)
        delta = _norm_cdf(d1) - 1.0
        theta_annual = (
            -(spot * pdf_d1 * vol) / (2.0 * sqrt_t)
            + rate * strike * disc * _norm_cdf(-d2)
        )

    gamma = pdf_d1 / (spot * vol * sqrt_t)
    vega_raw = spot * pdf_d1 * sqrt_t
    vega = vega_raw * 0.01
    theta = theta_annual / 365.0
    vanna = (vega_raw / spot) * (1.0 - d1 / (vol * sqrt_t))
    volga = vega_raw * (d1 * d2) / vol

    return GreeksResult(
        price=price,
        delta=delta,
        gamma=gamma,
        vega=vega,
        theta=theta,
        vanna=vanna,
        volga=volga,
    )


def svi_implied_vol(
    log_moneyness: float,
    t: float,
    a: float = 0.02,
    b: float = 0.12,
    rho: float = -0.35,
    m: float = 0.0,
    sigma: float = 0.15,
) -> float:
    """Gatheral SVI total-variance parameterization converted to annualized IV."""
    t_safe = max(t, 1e-4)
    k = log_moneyness - m
    w = a + b * (rho * k + math.sqrt(k * k + sigma * sigma))
    return math.sqrt(max(w, 1e-6) / t_safe)
