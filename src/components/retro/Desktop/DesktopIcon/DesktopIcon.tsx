import type { ReactNode } from "react";

interface DesktopIconProps {
  id: string;
  label: string;
  icon: ReactNode;
  onOpen: (id: string) => void;
}

const DesktopIcon: React.FC<DesktopIconProps> = ({
  id,
  label,
  icon,
  onOpen,
}) => {
  return (
    <button
      className="flex flex-col items-center gap-1 p-2 w-20 "
      onDoubleClick={() => onOpen(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          onOpen(id);
        }
      }}
    >
      <span className="select-none" aria-hidden="true">
        {icon}
      </span>
      <span className="text-s text-white leading-tight wrap-break-word select-none">
        {label}
      </span>
    </button>
  );
};

export default DesktopIcon;
