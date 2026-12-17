"""
Unified Broker Adapter Interface (Zerodha Kite, Dhan, Upstox, Paper).
Strictly deterministic; never invokes LLMs on the execution path.
"""

from dataclasses import dataclass, field
from typing import Dict, List, Literal, Protocol

BrokerName = Literal["PAPER", "ZERODHA_KITE", "DHAN", "UPSTOX"]


@dataclass
class BrokerOrder:
    symbol: str
    side: Literal["BUY", "SELL"]
    quantity: int
    order_type: Literal["LIMIT", "MARKET"]
    price: float


@dataclass
class BrokerFill:
    order_id: str
    broker: BrokerName
    symbol: str
    side: str
    filled_qty: int
    avg_price: float
    status: Literal["FILLED", "REJECTED"]
    reason: str = ""


class BrokerAdapter(Protocol):
    name: BrokerName

    def place_order(self, order: BrokerOrder) -> BrokerFill:
        ...


@dataclass
class PaperBrokerAdapter:
    name: BrokerName = "PAPER"
    _counter: int = 0
    fills: List[BrokerFill] = field(default_factory=list)
    ltp_book: Dict[str, float] = field(default_factory=dict)

    def place_order(self, order: BrokerOrder) -> BrokerFill:
        self._counter += 1
        fill_price = order.price if order.order_type == "LIMIT" else self.ltp_book.get(order.symbol, order.price)
        fill = BrokerFill(
            order_id=f"PAPER-{self._counter:05d}",
            broker=self.name,
            symbol=order.symbol,
            side=order.side,
            filled_qty=order.quantity,
            avg_price=fill_price,
            status="FILLED",
        )
        self.fills.append(fill)
        return fill
