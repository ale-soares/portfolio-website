import { useReducer, useCallback, type ReactNode } from "react";
import { WindowManagerContext } from "./context/WindowManager.context";
import type {
  WindowAction,
  WindowManagerContextValue,
  WindowPosition,
  WindowRegistry,
  WindowState,
} from "./types/window.types";
import { DEFAULT_WINDOW_SIZE } from "./types/window.types";

function getRandomPosition(): WindowPosition {
  const maxX = Math.max(0, window.innerWidth - 200);
  const maxY = Math.max(0, window.innerHeight - 200);
  return {
    x: Math.floor(Math.random() * maxX),
    y: Math.floor(Math.random() * maxY),
  };
}

function windowReducer(
  state: WindowState[],
  action: WindowAction,
  registry: WindowRegistry,
): WindowState[] {
  const maxZ = Math.max(0, ...state.map((w) => w.zIndex));

  switch (action.type) {
    case "OPEN": {
      const existing = state.find((w) => w.id === action.id);
      if (existing) {
        return state.map((w) =>
          w.id === action.id ? { ...w, zIndex: maxZ + 1, minimized: false } : w,
        );
      }
      const config = registry[action.id];
      const size = config?.defaultSize ?? DEFAULT_WINDOW_SIZE;
      const newWindow: WindowState = {
        id: action.id,
        title: config?.title ?? action.id,
        position: getRandomPosition(),
        size,
        minimized: false,
        zIndex: maxZ + 1,
      };
      return [...state, newWindow];
    }
    case "CLOSE":
      return state.filter((w) => w.id !== action.id);
    case "FOCUS":
      return state.map((w) =>
        w.id === action.id ? { ...w, zIndex: maxZ + 1 } : w,
      );
    case "MINIMIZE":
      return state.map((w) =>
        w.id === action.id ? { ...w, minimized: true } : w,
      );
    case "RESTORE":
      return state.map((w) =>
        w.id === action.id ? { ...w, minimized: false, zIndex: maxZ + 1 } : w,
      );
    case "MOVE":
      return state.map((w) =>
        w.id === action.id ? { ...w, position: action.position } : w,
      );
    default:
      return state;
  }
}

interface WindowManagerProps {
  windowRegistry: WindowRegistry;
  children: ReactNode;
}

const WindowManager: React.FC<WindowManagerProps> = ({
  windowRegistry,
  children,
}) => {
  const [windows, dispatch] = useReducer(
    (state: WindowState[], action: WindowAction) =>
      windowReducer(state, action, windowRegistry),
    [],
  );

  const openWindow = useCallback(
    (id: string) => dispatch({ type: "OPEN", id }),
    [],
  );

  const closeWindow = useCallback(
    (id: string) => dispatch({ type: "CLOSE", id }),
    [],
  );

  const focusWindow = useCallback(
    (id: string) => dispatch({ type: "FOCUS", id }),
    [],
  );

  const minimizeWindow = useCallback(
    (id: string) => dispatch({ type: "MINIMIZE", id }),
    [],
  );

  const moveWindow = useCallback(
    (id: string, position: WindowPosition) =>
      dispatch({ type: "MOVE", id, position }),
    [],
  );

  const contextValue: WindowManagerContextValue = {
    windows,
    openWindow,
    closeWindow,
    focusWindow,
    minimizeWindow,
    moveWindow,
  };

  const visibleWindows = windows.filter((w) => !w.minimized);

  return (
    <WindowManagerContext.Provider value={contextValue}>
      {children}

      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 10 }}>
        {visibleWindows.map((win) => {
          const config = windowRegistry[win.id];
          const Content = config?.component;

          return (
            <div
              key={win.id}
              className="pointer-events-auto absolute win98-window"
              style={{
                left: win.position.x,
                top: win.position.y,
                width: win.size.width,
                height: win.size.height,
                zIndex: win.zIndex,
              }}
              onPointerDown={() => focusWindow(win.id)}
            >
              <div className="win98-title-bar">
                <div className="win98-title-bar-text">{win.title}</div>
                <div className="win98-title-bar-controls">
                  <button className="win98-button"
                    aria-label="Minimize"
                    onClick={() => minimizeWindow(win.id)}
                  />
                  <button className="win98-button" aria-label="Maximize" />
                  <button className="win98-button"
                    aria-label="Close"
                    onClick={() => closeWindow(win.id)}
                  />
                </div>
              </div>
              <div className="win98-window-body">
                {Content ? <Content /> : <p>No content</p>}
              </div>
            </div>
          );
        })}
      </div>
    </WindowManagerContext.Provider>
  );
};

export default WindowManager;
