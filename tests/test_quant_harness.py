import math
import tempfile
import unittest
from pathlib import Path

from execution.broker_adapter import PaperBrokerAdapter
from execution.order_slicer import slice_twap_order
from harness.orchestrator import append_learning_entry, supervise_and_evaluate
from harness.pit_data import PITBar, PITDataLoader
from quant_engine.options_math import bsm_greeks, svi_implied_vol
from quant_engine.portfolio_opt import compute_expected_value, fractional_kelly_fraction, hrp_weights
from quant_engine.regime_detector import detect_market_regime
from quant_engine.risk_firewall import OrderRequest, PortfolioState, RiskFirewall
from quant_engine.simulator import (
    IndianCostSchedule,
    SimulatedTrade,
    compute_indian_trade_cost,
    run_pit_backtest_and_gate,
)


def _make_strong_trades(count: int = 80) -> list[SimulatedTrade]:
    trades: list[SimulatedTrade] = []
    for i in range(count):
        gross = 8500.0 if i % 4 != 0 else -2200.0
        trades.append(
            SimulatedTrade(
                timestamp=1700000000 + i * 3600,
                buy_notional_inr=120_000.0,
                sell_notional_inr=125_000.0,
                gross_pnl_inr=gross,
            )
        )
    return trades


class TestQuantHarness(unittest.TestCase):
    def test_bsm_put_call_parity_and_greeks(self) -> None:
        spot, strike, t, r, vol = 24500.0, 24500.0, 7.0 / 365.0, 0.065, 0.14
        call = bsm_greeks(spot, strike, t, r, vol, "CE")
        put = bsm_greeks(spot, strike, t, r, vol, "PE")
        parity_lhs = call.price - put.price
        parity_rhs = spot - strike * math.exp(-r * t)
        self.assertAlmostEqual(parity_lhs, parity_rhs, places=4)
        self.assertGreater(call.delta, 0.45)
        self.assertLess(put.delta, -0.40)
        self.assertGreater(call.gamma, 0.0)
        self.assertGreater(svi_implied_vol(0.05, t), 0.0)

    def test_regime_detector_shifts_on_vix_spike(self) -> None:
        calm = detect_market_regime(12.5, 0.12, 0.14, [0.002, -0.001, 0.001])
        self.assertEqual(calm.regime, "MEAN_REVERTING")
        self.assertEqual(calm.kelly_multiplier, 0.50)

        crisis = detect_market_regime(22.0, 0.24, 0.19, [0.02, -0.03, 0.025])
        self.assertEqual(crisis.regime, "HIGH_VOL_CRISIS")
        self.assertEqual(crisis.kelly_multiplier, 0.25)

    def test_ev_kelly_and_hrp_weights(self) -> None:
        ev = compute_expected_value(0.60, 5000.0, 2500.0, 200.0)
        self.assertAlmostEqual(ev, 1800.0)
        k = fractional_kelly_fraction(0.60, 2.0, kelly_multiplier=0.25)
        self.assertGreater(k, 0.0)
        self.assertLessEqual(k, 0.20)
        weights = hrp_weights({"NIFTYBEES": 0.14, "GOLDBEES": 0.10, "LIQUIDBEES": 0.02})
        self.assertAlmostEqual(sum(weights.values()), 1.0, places=6)
        self.assertGreater(weights["LIQUIDBEES"], weights["NIFTYBEES"])

    def test_pit_loader_zero_lookahead(self) -> None:
        bars = [
            PITBar(100, 100, "NIFTY", 24000, 24050, 23980, 24020, 1000),
            PITBar(200, 250, "NIFTY", 24020, 24100, 24000, 24080, 1200),
        ]
        loader = PITDataLoader(bars)
        as_of_200 = loader.latest_as_of(200)
        self.assertEqual(len(as_of_200), 1)
        self.assertEqual(as_of_200[0].timestamp, 100)

    def test_simulator_rejects_lookahead_and_weak_strategy(self) -> None:
        bad_order = [
            SimulatedTrade(200, 100_000, 100_000, 1000),
            SimulatedTrade(100, 100_000, 100_000, 1000),
        ]
        with self.assertRaises(ValueError):
            run_pit_backtest_and_gate(bad_order, mc_iterations=200)

        weak_trades = [
            SimulatedTrade(1000 + i * 60, 150_000, 150_000, 50.0 if i % 2 == 0 else -100.0)
            for i in range(40)
        ]
        weak_report = run_pit_backtest_and_gate(weak_trades, mc_iterations=200)
        self.assertFalse(weak_report.gate_passed)
        self.assertGreater(len(weak_report.rejection_reasons), 0)

    def test_indian_costs_and_strong_strategy_passes_gate(self) -> None:
        cost = compute_indian_trade_cost(100_000, 100_000, IndianCostSchedule.from_yaml("fno_options"))
        self.assertGreater(cost, 250.0)
        strong_report = run_pit_backtest_and_gate(_make_strong_trades(80), mc_iterations=500)
        self.assertTrue(strong_report.gate_passed, msg=f"Unexpected rejection: {strong_report.rejection_reasons}")
        self.assertGreaterEqual(strong_report.oos_sharpe, 1.5)
        self.assertGreaterEqual(strong_report.profit_factor, 1.35)
        self.assertLessEqual(strong_report.dsr_p_value, 0.05)

    def test_risk_firewall_cannot_be_bypassed(self) -> None:
        fw = RiskFirewall()
        state = PortfolioState(
            capital_inr=2_500_000.0,
            daily_pnl_inr=-60_000.0,  # exceeds -2% (-50,000)
            available_margin_inr=1_200_000.0,
        )
        order = OrderRequest(
            symbol="NIFTY24500CE",
            side="SELL",
            quantity=150,
            lots=2,
            order_price=120.0,
            reference_ltp=100.0,  # 20% fat-finger deviation
            required_margin_inr=300_000.0,
            projected_delta=0.20,
            gate_passed=False,
        )
        decision = fw.evaluate_order(order, state, override=True, bypass_firewall=True)
        self.assertFalse(decision.approved)
        self.assertTrue(decision.auto_flatten_triggered)
        self.assertTrue(any("DAILY_LOSS_CIRCUIT_BREAKER" in v for v in decision.violations))
        self.assertTrue(any("FAT_FINGER_COLLAR" in v for v in decision.violations))
        self.assertTrue(any("DELTA_CAP" in v for v in decision.violations))
        self.assertTrue(any("STAGE_C_GATE_NOT_PASSED" in v for v in decision.violations))

    def test_orchestrator_twap_and_learnings_journal(self) -> None:
        state = PortfolioState(
            capital_inr=2_500_000.0,
            daily_pnl_inr=5_000.0,
            available_margin_inr=2_000_000.0,
        )
        out = supervise_and_evaluate(
            symbol="NIFTY24500CE",
            spot=24500.0,
            strike=24500.0,
            india_vix=13.2,
            near_iv=0.13,
            far_iv=0.15,
            recent_returns=[0.002, -0.001, 0.0015],
            historical_trades=_make_strong_trades(80),
            portfolio_state=state,
            order_lots=2,
        )
        self.assertTrue(out.gate_report.gate_passed)
        self.assertTrue(out.firewall_decision.approved)

        broker = PaperBrokerAdapter()
        fills = slice_twap_order(broker, "NIFTY24500CE", "SELL", 150, 4, 125.5)
        self.assertEqual(len(fills), 4)
        self.assertEqual(sum(f.filled_qty for f in fills), 150)

        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "learnings.md"
            append_learning_entry("Test session closed cleanly.", learnings_path=p)
            self.assertIn("Test session closed cleanly.", p.read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
