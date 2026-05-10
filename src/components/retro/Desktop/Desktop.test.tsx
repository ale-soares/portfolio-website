import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Desktop from "./Desktop";
import { InternetExplorer } from "react-old-icons";

const mockIcons = [
  { id: "about", label: "About Me", icon: <InternetExplorer size={32} alt="" /> },
  { id: "projects", label: "Projects", icon: <InternetExplorer size={32} alt="" /> },
  { id: "skills", label: "Skills", icon: <InternetExplorer size={32} alt="" /> },
];

describe("Desktop", () => {
  it("renders all desktop icons by label", () => {
    render(<Desktop icons={mockIcons} onIconOpen={vi.fn()} />);

    expect(screen.getByText("About Me")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
    expect(screen.getByText("Skills")).toBeInTheDocument();
  });

  it("calls onIconOpen with the icon id when double-clicking an icon", async () => {
    const onOpen = vi.fn();
    const user = userEvent.setup();

    render(<Desktop icons={mockIcons} onIconOpen={onOpen} />);

    await user.dblClick(screen.getByText("About Me"));

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledWith("about");
  });

  it("calls onIconOpen with the icon id when pressing Enter on a focused icon", async () => {
    const onOpen = vi.fn();
    const user = userEvent.setup();

    render(<Desktop icons={mockIcons} onIconOpen={onOpen} />);

    const icon = screen.getByText("About Me").closest("button")!;
    icon.focus();
    await user.keyboard("{Enter}");

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledWith("about");
  });

  it("renders the taskbar when provided", () => {
    render(
      <Desktop icons={mockIcons} onIconOpen={vi.fn()} taskbar={<div>Start</div>} />
    );

    expect(screen.getByText("Start")).toBeInTheDocument();
  });

  it("renders children as the window layer", () => {
    render(
      <Desktop icons={mockIcons} onIconOpen={vi.fn()}>
        <div>Test Window</div>
      </Desktop>
    );

    expect(screen.getByText("Test Window")).toBeInTheDocument();
  });

  it("allows tab navigation between icons", async () => {
    const user = userEvent.setup();

    render(<Desktop icons={mockIcons} onIconOpen={vi.fn()} />);

    await user.tab();
    expect(screen.getByText("About Me").closest("button")).toHaveFocus();

    await user.tab();
    expect(screen.getByText("Projects").closest("button")).toHaveFocus();

    await user.tab();
    expect(screen.getByText("Skills").closest("button")).toHaveFocus();
  });

  it("decorative icon span has aria-hidden", () => {
    render(<Desktop icons={mockIcons} onIconOpen={vi.fn()} />);

    const iconSpans = document.querySelectorAll('[aria-hidden="true"]');
    expect(iconSpans.length).toBe(mockIcons.length);
  });
});
