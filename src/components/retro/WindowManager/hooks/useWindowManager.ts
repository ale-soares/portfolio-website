import { useContext } from "react";
import type { WindowManagerContextValue } from "../types/window.types";
import { WindowManagerContext } from "../context/WindowManager.context";

export function useWindowManager(): WindowManagerContextValue {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error(
      "useWindowManager must be used within a <WindowManager> provider",
    );
  }
  return ctx;
}
