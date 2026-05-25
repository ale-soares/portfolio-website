import type { ReactNode } from "react";
import DesktopIcon from "./DesktopIcon/DesktopIcon";

export interface DesktopIconData {
  id: string;
  label: string;
  icon: ReactNode;
}

interface DesktopProps {
  icons: DesktopIconData[];
  onIconOpen: (id: string) => void;
  taskbar?: ReactNode;
  children?: ReactNode;
}

const Desktop: React.FC<DesktopProps> = ({
  icons,
  onIconOpen,
  taskbar,
  children,
}) => {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-win95-teal">
      <div className="absolute inset-0 p-4 flex flex-col flex-wrap content-start gap-2 pb-10">
        {icons.map((icon) => (
          <DesktopIcon
            key={icon.id}
            id={icon.id}
            label={icon.label}
            icon={icon.icon}
            onOpen={onIconOpen}
          />
        ))}
      </div>

      {children}

      {taskbar}
    </div>
  );
};

export default Desktop;
