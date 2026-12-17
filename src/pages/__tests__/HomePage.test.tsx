import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomePage from "../HomePage";

const renderHome = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

afterEach(() => vi.useRealTimers());

describe("AlgoXAI Quant Gatekeeper homepage", () => {
  it("switches 4-Stage Gate tabs and updates content", () => {
    renderHome();
    fireEvent.click(
      screen.getByRole("tab", { name: /Stage D: Risk Firewall/i }),
    );
    expect(
      screen.getByRole("tab", { name: /Stage D: Risk Firewall/i }),
    ).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: /Hard-coded limits the AI agent cannot override/i }),
    ).toBeInTheDocument();
  });

  it("plays, pauses, resets, and replays the 4-stage gate trace", () => {
    vi.useFakeTimers();
    renderHome();
    fireEvent.click(screen.getByRole("button", { name: "Run gate" }));
    act(() => vi.advanceTimersByTime(1700));
    expect(screen.getByText("STAGE 03 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    act(() => vi.advanceTimersByTime(1700));
    expect(screen.getByText("STAGE 03 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset trace" }));
    expect(screen.getByText("STAGE 01 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Run gate" }));
    act(() => vi.advanceTimersByTime(5100));
    expect(screen.getByText("STAGE 06 / 06")).toBeInTheDocument();
  });

  it("copies the Python quant test command", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    renderHome();
    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", { name: "Copy test command" }),
      );
    });
    expect(writeText).toHaveBeenCalledWith("python -m unittest discover -s tests -v");
  });
});
