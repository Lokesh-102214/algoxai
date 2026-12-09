import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AIDashboardPage from "../AIDashboardPage";

// Use the browser build: the package's Node export intentionally skips panel layout.
vi.mock(
  "react-resizable-panels",
  () =>
    import(
      "../../../node_modules/react-resizable-panels/dist/react-resizable-panels.browser.development.esm.js"
    ),
);
const chat = vi.hoisted(() => ({
  messages: [],
  isLoading: false,
  activeAgent: null,
  sendMessage: vi.fn(),
  clearMessages: vi.fn(),
  setHelpful: vi.fn(),
}));
vi.mock("@/hooks/useAIChat", () => ({ useAIChat: () => chat }));
vi.mock("@/components/ArchitectureExplainer", () => ({
  default: () => <div>Architecture workspace</div>,
}));
vi.mock("@/components/MarkdownRenderer", () => ({ default: () => null }));
beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  Object.defineProperty(window, "innerWidth", { value: 1440, writable: true });
  HTMLElement.prototype.scrollTo = vi.fn();
});
const renderChat = () =>
  render(
    <MemoryRouter>
      <AIDashboardPage />
    </MemoryRouter>,
  );

describe("Chat workspace controls", () => {
  it("collapses and expands desktop tools while retaining the conversation", async () => {
    renderChat();
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Collapse chat tools" }),
      ).toBeEnabled(),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Collapse chat tools" }),
    );
    expect(
      screen.getByRole("button", { name: "Expand chat tools" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("log", { name: "Conversation" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Expand chat tools" }));
    expect(
      screen.getByRole("button", { name: "Collapse chat tools" }),
    ).toHaveAttribute("aria-expanded", "true");
  });

  it("opens mobile tools in a drawer and keeps the composer on the main screen", async () => {
    window.innerWidth = 375;
    renderChat();
    expect(screen.queryByText("Agent Override")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open chat tools" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Explain this topic" }));
    expect(chat.sendMessage).toHaveBeenCalledWith(
      "Explain this topic",
      "ai-dashboard",
      undefined,
    );
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    expect(
      screen.getByRole("textbox", { name: "Message the AI tutor" }),
    ).toBeVisible();
  });
});
