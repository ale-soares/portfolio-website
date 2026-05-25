import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WindowManager } from "./index";
import { useWindowManager } from "./hooks/useWindowManager";
import type { WindowRegistry } from "./types/window.types";

vi.stubGlobal("innerWidth", 1024);
vi.stubGlobal("innerHeight", 768);

const TestContent: React.FC = () => <div>Test Content</div>;

const registry: WindowRegistry = {
  test: {
    title: "Test Window",
    component: TestContent,
  },
  other: {
    title: "Other Window",
    component: TestContent,
  },
};

const TestHarness: React.FC = () => {
  const { openWindow, closeWindow, focusWindow, minimizeWindow, moveWindow } =
    useWindowManager();

  return (
    <div>
      <button onClick={() => openWindow("test")}>Open Test</button>
      <button onClick={() => openWindow("other")}>Open Other</button>
      <button onClick={() => closeWindow("test")}>Close Test</button>
      <button onClick={() => focusWindow("test")}>Focus Test</button>
      <button onClick={() => minimizeWindow("test")}>Minimize Test</button>
      <button onClick={() => moveWindow("test", { x: 100, y: 200 })}>
        Move Test
      </button>
      <span>child content</span>
    </div>
  );
};

function renderHarness(reg = registry) {
  const user = userEvent.setup();
  const result = render(
    <WindowManager windowRegistry={reg}>
      <TestHarness />
    </WindowManager>,
  );
  return { user, ...result };
}

describe("WindowManager", () => {
  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
  });

  it("renders children", () => {
    renderHarness();
    expect(screen.getByText("child content")).toBeInTheDocument();
  });

  describe("window layer", () => {
    it("renders a window when openWindow is called", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));

      expect(screen.getByText("Test Window")).toBeInTheDocument();
    });

    it("renders the component from the registry inside the window", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));

      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("only allows a single instance per window type", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      await user.click(screen.getByText("Open Test"));

      const titles = screen.getAllByText("Test Window");
      expect(titles).toHaveLength(1);
    });

    it("restores and focuses a minimized window when reopened", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      await user.click(screen.getByText("Minimize Test"));
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();

      await user.click(screen.getByText("Open Test"));
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("renders multiple windows of different types", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      await user.click(screen.getByText("Open Other"));

      expect(screen.getByText("Test Window")).toBeInTheDocument();
      expect(screen.getByText("Other Window")).toBeInTheDocument();
    });

    it("positions the window at a random location", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));

      const windowEl = screen.getByText("Test Window").closest(".win98-window");
      expect(windowEl).toBeInTheDocument();

      const style = windowEl!.getAttribute("style") ?? "";
      expect(style).toMatch(/left:\s*\d+px/);
      expect(style).toMatch(/top:\s*\d+px/);
    });

    it("uses default size when no custom size is configured", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));

      const windowEl = screen.getByText("Test Window").closest(".win98-window");
      const style = windowEl!.getAttribute("style") ?? "";
      expect(style).toContain("width: 600px");
      expect(style).toContain("height: 400px");
    });

    it("uses custom size from registry when configured", async () => {
      const customRegistry: WindowRegistry = {
        test: {
          title: "Test Window",
          component: TestContent,
          defaultSize: { width: 800, height: 500 },
        },
      };
      const { user } = renderHarness(customRegistry);

      await user.click(screen.getByText("Open Test"));

      const windowEl = screen.getByText("Test Window").closest(".win98-window");
      const style = windowEl!.getAttribute("style") ?? "";
      expect(style).toContain("width: 800px");
      expect(style).toContain("height: 500px");
    });
  });

  describe("closing", () => {
    it("removes the window when closeWindow is called", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      expect(screen.getByText("Test Window")).toBeInTheDocument();

      await user.click(screen.getByText("Close Test"));
      expect(screen.queryByText("Test Window")).not.toBeInTheDocument();
    });

    it("can close via the window's close button", async () => {
      const { user } = renderHarness();
      await user.click(screen.getByText("Open Test"));

      const closeBtn = screen.getByLabelText("Close");
      await user.click(closeBtn);

      expect(screen.queryByText("Test Window")).not.toBeInTheDocument();
    });
  });

  describe("minimizing", () => {
    it("hides the window content when minimized", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      expect(screen.getByText("Test Content")).toBeInTheDocument();

      await user.click(screen.getByText("Minimize Test"));
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
    });
  });

  describe("focus", () => {
    it("sets a higher zIndex when focused", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      const initialStyle =
        screen
          .getByText("Test Window")
          .closest(".win98-window")!
          .getAttribute("style") ?? "";

      await user.click(screen.getByText("Focus Test"));
      const focusedStyle =
        screen
          .getByText("Test Window")
          .closest(".win98-window")!
          .getAttribute("style") ?? "";

      const initialZ = Number(
        initialStyle.match(/z-index:\s*(\d+)/)?.[1] ?? "0",
      );
      const focusedZ = Number(
        focusedStyle.match(/z-index:\s*(\d+)/)?.[1] ?? "0",
      );
      expect(focusedZ).toBeGreaterThan(initialZ);
    });

    it("focuses a window when clicking on it", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      const initialStyle =
        screen
          .getByText("Test Window")
          .closest(".win98-window")!
          .getAttribute("style") ?? "";

      await user.click(screen.getByText("Test Window"));
      const focusedStyle =
        screen
          .getByText("Test Window")
          .closest(".win98-window")!
          .getAttribute("style") ?? "";

      const initialZ = Number(
        initialStyle.match(/z-index:\s*(\d+)/)?.[1] ?? "0",
      );
      const focusedZ = Number(
        focusedStyle.match(/z-index:\s*(\d+)/)?.[1] ?? "0",
      );
      expect(focusedZ).toBeGreaterThan(initialZ);
    });
  });

  describe("move", () => {
    it("updates window position", async () => {
      const { user } = renderHarness();

      await user.click(screen.getByText("Open Test"));
      await user.click(screen.getByText("Move Test"));

      const windowEl = screen.getByText("Test Window").closest(".win98-window");
      const style = windowEl!.getAttribute("style") ?? "";
      expect(style).toContain("left: 100px");
      expect(style).toContain("top: 200px");
    });
  });

  describe("useWindowManager hook", () => {
    it("throws when used outside WindowManager", () => {
      const BadComponent: React.FC = () => {
        useWindowManager();
        return null;
      };

      expect(() => render(<BadComponent />)).toThrow(
        "useWindowManager must be used within a <WindowManager> provider",
      );
    });
  });
});
