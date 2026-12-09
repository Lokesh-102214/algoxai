import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import BST3DVisualizer from "../BST3DVisualizer";

vi.mock("@react-three/fiber", () => ({
  Canvas: () => {
    throw new Error("WebGL unavailable");
  },
}));
vi.mock("@react-three/drei", () => ({
  OrbitControls: () => null,
  Html: () => null,
}));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
describe("Tree scene failure recovery", () => {
  it("keeps tree operations working in the 2D fallback after a scene failure", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.useFakeTimers();
    render(<BST3DVisualizer />);
    expect(
      screen.getByRole("img", { name: "Interactive binary search tree in 2D" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Something went wrong")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Node value"), {
      target: { value: "45" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Insert" }));
    act(() => vi.runAllTimers());
    expect(within(screen.getByRole("img")).getByText("45")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Search" })).toBeEnabled();
  });
});
