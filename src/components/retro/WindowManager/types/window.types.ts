import type { ReactNode } from "react";

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: string;
  title: string;
  position: WindowPosition;
  size: WindowSize;
  minimized: boolean;
  zIndex: number;
}

export interface WindowConfig {
  title: string;
  icon?: ReactNode;
  component: React.ComponentType;
  defaultSize?: WindowSize;
}

export type WindowRegistry = Record<string, WindowConfig>;

export type WindowAction =
  | { type: "OPEN"; id: string }
  | { type: "CLOSE"; id: string }
  | { type: "FOCUS"; id: string }
  | { type: "MINIMIZE"; id: string }
  | { type: "RESTORE"; id: string }
  | { type: "MOVE"; id: string; position: WindowPosition };

export interface WindowManagerContextValue {
  windows: WindowState[];
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  moveWindow: (id: string, position: WindowPosition) => void;
}

export const DEFAULT_WINDOW_SIZE: WindowSize = {
  width: 600,
  height: 400,
};
