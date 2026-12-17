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

describe("ManasCode homepage", () => {
  it("switches harness pillar tabs and updates content", () => {
    renderHome();
    fireEvent.click(
      screen.getByRole("tab", { name: /7-Tool Agent Core/i }),
    );
    expect(
      screen.getByRole("tab", { name: /7-Tool Agent Core/i }),
    ).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: "Minimal tools. Maximum reliability." }),
    ).toBeInTheDocument();
  });

  it("plays, pauses, resets, and replays the agent trace", () => {
    vi.useFakeTimers();
    renderHome();
    fireEvent.click(screen.getByRole("button", { name: "Run trace" }));
    act(() => vi.advanceTimersByTime(1700));
    expect(screen.getByText("STEP 03 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    act(() => vi.advanceTimersByTime(1700));
    expect(screen.getByText("STEP 03 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset trace" }));
    expect(screen.getByText("STEP 01 / 06")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Run trace" }));
    act(() => vi.advanceTimersByTime(5100));
    expect(screen.getByText("STEP 06 / 06")).toBeInTheDocument();
  });

  it("copies the harness run command", async () => {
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
    expect(writeText).toHaveBeenCalledWith("npm run harness");
  });
});
