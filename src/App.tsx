import Desktop from "./components/retro/Desktop/Desktop";
import { WindowManager, useWindowManager } from "./components/retro/WindowManager";
import { desktopIcons, windowRegistry } from "./mocks/DesktopIcons";

const DesktopApp: React.FC = () => {
  const { openWindow } = useWindowManager();

  return (
    <Desktop
      icons={desktopIcons}
      onIconOpen={openWindow}
    />
  );
};

const App: React.FC = () => {
  return (
    <div className="crt-container">
      <WindowManager windowRegistry={windowRegistry}>
        <DesktopApp />
      </WindowManager>
    </div>
  );
};

export default App;
