"""
Deterministic Pre-Trade Risk Firewall (Stage D).
Hard-coded in non-LLM Python code; cannot be overridden by AI agents.
"""

from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Dict, List, Optional


def _parse_simple_yaml(path: Path) -> Dict[str, Any]:
    """Zero-dependency parser for flat/2-level config YAML files."""
    data: Dict[str, Any] = {}
    current_section: Optional[str] = None
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.split("#", 1)[0].rstrip()
        if not line.strip():
            continue
        if not line.startswith(" ") and line.endswith(":"):
            current_section = line[:-1].strip()
            data[current_section] = {}
        elif ":" in line:
            key, val = line.split(":", 1)
            key = key.strip()
            val = val.strip()
            try:
                parsed: Any = float(val) if ("." in val or "e" in val.lower()) else int(val)
            except ValueError:
                parsed = val
            if current_section is not None and line.startswith(" "):
                data[current_section][key] = parsed
            else:
                data[key] = parsed
    return data


@dataclass(frozen=True)
class FirewallLimits:
    initial_inr: float = 2_500_000.0
    max_daily_loss_pct: float = 0.02
    max_drawdown_pct: float = 0.15
    max_symbol_exposure_pct: float = 0.20
    max_open_lots_nifty: int = 20
    max_open_lots_banknifty: int = 15
    fat_finger_collar_pct: float = 0.05
    max_abs_portfolio_delta: float = 0.15
    max_abs_portfolio_gamma: float = 0.05
    max_abs_portfolio_vega: float = 25_000.0
    sebi_peak_margin_buffer: float = 1.15
    min_free_margin_pct: float = 0.20

    @classmethod
    def from_yaml(cls, path: Optional[Path] = None) -> "FirewallLimits":
        cfg_path = path or (Path(__file__).resolve().parent.parent / "config" / "limits.yaml")
        if not cfg_path.exists():
            return cls()
        raw = _parse_simple_yaml(cfg_path)
        cap = raw.get("capital", {})
        pos = raw.get("position_limits", {})
        grk = raw.get("greeks_caps", {})
        mgn = raw.get("margin", {})
        return cls(
            initial_inr=float(cap.get("initial_inr", 2_500_000.0)),
            max_daily_loss_pct=float(cap.get("max_daily_loss_pct", 0.02)),
            max_drawdown_pct=float(cap.get("max_drawdown_pct", 0.15)),
            max_symbol_exposure_pct=float(pos.get("max_symbol_exposure_pct", 0.20)),
            max_open_lots_nifty=int(pos.get("max_open_lots_nifty", 20)),
            max_open_lots_banknifty=int(pos.get("max_open_lots_banknifty", 15)),
            fat_finger_collar_pct=float(pos.get("fat_finger_collar_pct", 0.05)),
            max_abs_portfolio_delta=float(grk.get("max_abs_portfolio_delta", 0.15)),
            max_abs_portfolio_gamma=float(grk.get("max_abs_portfolio_gamma", 0.05)),
            max_abs_portfolio_vega=float(grk.get("max_abs_portfolio_vega", 25_000.0)),
            sebi_peak_margin_buffer=float(mgn.get("sebi_peak_margin_buffer", 1.15)),
            min_free_margin_pct=float(mgn.get("min_free_margin_pct", 0.20)),
        )


@dataclass
class OrderRequest:
    symbol: str
    side: str  # "BUY" | "SELL"
    quantity: int
    lots: int
    order_price: float
    reference_ltp: float
    required_margin_inr: float
    projected_delta: float = 0.0
    projected_gamma: float = 0.0
    projected_vega: float = 0.0
    gate_passed: bool = False


@dataclass
class PortfolioState:
    capital_inr: float
    daily_pnl_inr: float
    available_margin_inr: float
    symbol_exposure_inr: float = 0.0
    open_lots_nifty: int = 0
    open_lots_banknifty: int = 0
    portfolio_delta: float = 0.0
    portfolio_gamma: float = 0.0
    portfolio_vega: float = 0.0


@dataclass
class FirewallDecision:
    approved: bool
    auto_flatten_triggered: bool = False
    hedge_required: bool = False
    violations: List[str] = field(default_factory=list)


class RiskFirewall:
    """Immutable deterministic pre-trade risk firewall."""

    def __init__(self, limits: Optional[FirewallLimits] = None) -> None:
        self._limits = limits or FirewallLimits.from_yaml()

    @property
    def limits(self) -> FirewallLimits:
        return self._limits

    def evaluate_order(
        self,
        order: OrderRequest,
        state: PortfolioState,
        **_: Any,  # Ignore any LLM-supplied override flags
    ) -> FirewallDecision:
        violations: List[str] = []
        auto_flatten = False

        # 0. Strategy promotion gate
        if not order.gate_passed:
            violations.append("STAGE_C_GATE_NOT_PASSED: Strategy has not passed simulator.py gates.")

        # 1. Daily loss circuit breaker (-2% -> auto-flatten)
        max_loss_inr = state.capital_inr * self._limits.max_daily_loss_pct
        if state.daily_pnl_inr <= -max_loss_inr:
            auto_flatten = True
            violations.append(
                f"DAILY_LOSS_CIRCUIT_BREAKER: PnL {state.daily_pnl_inr:.2f} <= -{max_loss_inr:.2f}. Auto-flatten triggered."
            )

        # 2. Fat-finger price collar
        if order.reference_ltp <= 0 or order.order_price <= 0:
            violations.append("INVALID_PRICE: Order price and reference LTP must be > 0.")
        else:
            dev = abs(order.order_price - order.reference_ltp) / order.reference_ltp
            if dev > self._limits.fat_finger_collar_pct:
                violations.append(
                    f"FAT_FINGER_COLLAR: Price deviation {dev:.2%} > {self._limits.fat_finger_collar_pct:.2%}."
                )

        # 3. Symbol exposure & lot caps
        order_notional = order.quantity * order.order_price
        projected_exposure = state.symbol_exposure_inr + order_notional
        max_exposure = state.capital_inr * self._limits.max_symbol_exposure_pct
        if projected_exposure > max_exposure:
            violations.append(
                f"MAX_SYMBOL_EXPOSURE: Projected {projected_exposure:.2f} > cap {max_exposure:.2f}."
            )

        sym_upper = order.symbol.upper()
        if "BANKNIFTY" in sym_upper:
            if state.open_lots_banknifty + order.lots > self._limits.max_open_lots_banknifty:
                violations.append(
                    f"MAX_LOTS_BANKNIFTY: {state.open_lots_banknifty + order.lots} > {self._limits.max_open_lots_banknifty}."
                )
        elif "NIFTY" in sym_upper:
            if state.open_lots_nifty + order.lots > self._limits.max_open_lots_nifty:
                violations.append(
                    f"MAX_LOTS_NIFTY: {state.open_lots_nifty + order.lots} > {self._limits.max_open_lots_nifty}."
                )

        # 4. SEBI peak margin & free margin buffer
        buffered_margin = order.required_margin_inr * self._limits.sebi_peak_margin_buffer
        remaining_margin = state.available_margin_inr - buffered_margin
        min_free = state.capital_inr * self._limits.min_free_margin_pct
        if remaining_margin < min_free:
            violations.append(
                f"SEBI_PEAK_MARGIN: Remaining margin {remaining_margin:.2f} < min free buffer {min_free:.2f}."
            )

        # 5. Portfolio Greeks caps
        new_delta = abs(state.portfolio_delta + order.projected_delta)
        new_gamma = abs(state.portfolio_gamma + order.projected_gamma)
        new_vega = abs(state.portfolio_vega + order.projected_vega)
        hedge_required = new_delta > self._limits.max_abs_portfolio_delta
        if new_delta > self._limits.max_abs_portfolio_delta:
            violations.append(
                f"DELTA_CAP: |Delta| {new_delta:.3f} > {self._limits.max_abs_portfolio_delta:.3f}."
            )
        if new_gamma > self._limits.max_abs_portfolio_gamma:
            violations.append(
                f"GAMMA_CAP: |Gamma| {new_gamma:.4f} > {self._limits.max_abs_portfolio_gamma:.4f}."
            )
        if new_vega > self._limits.max_abs_portfolio_vega:
            violations.append(
                f"VEGA_CAP: |Vega| {new_vega:.2f} > {self._limits.max_abs_portfolio_vega:.2f}."
            )

        return FirewallDecision(
            approved=len(violations) == 0,
            auto_flatten_triggered=auto_flatten,
            hedge_required=hedge_required,
            violations=violations,
        )
