"""
Order Slicer (TWAP / VWAP / Limit-Chasing).
Decouples alpha signal generation from market-impact-minimizing execution.
"""

from typing import List

from execution.broker_adapter import BrokerAdapter, BrokerFill, BrokerOrder


def slice_twap_order(
    broker: BrokerAdapter,
    symbol: str,
    side: str,
    total_qty: int,
    num_slices: int,
    limit_price: float,
) -> List[BrokerFill]:
    """Splits a parent order into equal TWAP child limit slices."""
    if total_qty <= 0 or num_slices <= 0:
        raise ValueError("total_qty and num_slices must be positive.")
    base_qty = total_qty // num_slices
    remainder = total_qty % num_slices
    fills: List[BrokerFill] = []
    for idx in range(num_slices):
        qty = base_qty + (1 if idx < remainder else 0)
        if qty <= 0:
            continue
        child = BrokerOrder(
            symbol=symbol,
            side="BUY" if side.upper() == "BUY" else "SELL",
            quantity=qty,
            order_type="LIMIT",
            price=limit_price,
        )
        fills.append(broker.place_order(child))
    return fills
