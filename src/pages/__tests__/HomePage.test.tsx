import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomePage from "../HomePage";

// Chart rendering is covered by browser checks; these tests exercise the controls.
vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  LineChart: () => <div aria-label="Theoretical growth chart" />,
  CartesianGrid: () => null,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  Tooltip: () => null,
}));
const renderHome = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
afterEach(() => vi.useRealTimers());

describe("Interactive research homepage", () => {
  it("switches category content, illustration, and destination together", () => {
    renderHome();
    fireEvent.click(
      screen.getByRole("button", { name: /Trees & structures/i }),
    );
    expect(
      screen.getByRole("button", { name: /Trees & structures/i }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { name: "A new perspective on data." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /tree algorithm technical illustration/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore trees & structures/i }),
    ).toHaveAttribute("href", "/visualizations?tool=bst3d");
  });

  it("plays, pauses, resets, and replays the trace without advancing while paused", () => {
    vi.useFakeTimers();
    renderHome();
    fireEvent.click(screen.getByRole("button", { name: "Run trace" }));
    act(() => vi.advanceTimersByTime(1700));
    expect(screen.getByText("STEP 03 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    act(() => vi.advanceTimersByTime(1700));
    expect(screen.getByText("STEP 03 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset illustration" }));
    expect(screen.getByText("STEP 01 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Run trace" }));
    act(() => vi.advanceTimersByTime(5100));
    expect(screen.getByText("STEP 06 / 06")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Run trace" }),
    ).toBeInTheDocument();
  });

  it("copies the usable install command", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    renderHome();
    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", { name: "Copy install command" }),
      );
    });
    expect(writeText).toHaveBeenCalledWith("npm install algoxai");
    expect(
      screen.getByRole("button", { name: "Install command copied" }),
    ).toBeInTheDocument();
  });
});
