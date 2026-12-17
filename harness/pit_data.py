"""
Point-in-Time (PIT) Data Loader (Zero Look-Ahead Bias).
Enforces strict publication-date / timestamp cutoffs so future bars never leak.
"""

from dataclasses import dataclass
from typing import Iterator, List, Sequence


@dataclass(frozen=True)
class PITBar:
    timestamp: int
    published_at: int
    symbol: str
    open: float
    high: float
    low: float
    close: float
    volume: float
    india_vix: float = 13.5


class PITDataLoader:
    """Replays bars strictly chronologically and blocks look-ahead queries."""

    def __init__(self, bars: Sequence[PITBar]) -> None:
        self._bars: List[PITBar] = sorted(bars, key=lambda b: b.timestamp)

    def iter_as_of(self, cutoff_timestamp: int) -> Iterator[PITBar]:
        for bar in self._bars:
            if bar.timestamp <= cutoff_timestamp and bar.published_at <= cutoff_timestamp:
                yield bar

    def latest_as_of(self, cutoff_timestamp: int) -> List[PITBar]:
        return list(self.iter_as_of(cutoff_timestamp))
