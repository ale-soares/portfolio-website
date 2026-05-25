import type { DesktopIconData } from "../components/retro/Desktop/Desktop";
import type { WindowRegistry } from "../components/retro/WindowManager/types/window.types";
import {
  WindowsMyComputer2,
  DossShell,
  InternetExplorer4,
} from "react-old-icons";
import { Placeholder } from "../components/retro/Placeholder";

export const desktopIcons: DesktopIconData[] = [
  {
    id: "about",
    label: "About Me",
    icon: <WindowsMyComputer2 size={64} />,
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: <DossShell size={64} />,
  },
  {
    id: "browser",
    label: "Internet",
    icon: <InternetExplorer4 size={64} />,
  },
];

export const windowRegistry: WindowRegistry = {
  about: {
    title: "About Me",
    icon: <WindowsMyComputer2 size={16} />,
    component: Placeholder,
  },
  terminal: {
    title: "MS-DOS Prompt",
    icon: <DossShell size={16} />,
    component: Placeholder,
  },
  browser: {
    title: "Internet Explorer",
    icon: <InternetExplorer4 size={16} />,
    component: Placeholder,
  },
};
