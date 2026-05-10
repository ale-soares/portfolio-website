// import Navbar from "./sections/Navbar";
// import Hero from "./sections/Hero";
// import Skills from "./sections/Skills";
// import Projects from "./sections/Projects";
// import Other from "./sections/Other";
// import Footer from "./sections/Footer";
import Desktop from "./components/retro/Desktop/Desktop";
import {
  WindowsMyComputer2,
  DossShell,
  InternetExplorer4,
} from "react-old-icons";

const handleIconOpen = (iconId: string) => {
  console.log(iconId);
};

const App: React.FC = () => {
  return (
    // <>
    //   <div className="p-6">
    //     <Navbar />
    //     <div className="lg:px-80 pb-40">
    //       <Hero />
    //       <Skills />
    //       <Projects />
    //       <Other />
    //     </div>
    //     <Footer />
    //   </div>
    // </>
    <div className="crt-container">
      <Desktop
        onIconOpen={(id) => handleIconOpen(id)}
        icons={[
          {
            id: "string",
            label: "string",
            icon: <WindowsMyComputer2 size={64} />,
          },
          {
            id: "terminal",
            label: "terminal",
            icon: <DossShell size={64} />,
          },
          {
            id: "internet explorer",
            label: "internet explorer",
            icon: <InternetExplorer4 size={64} />,
          },
        ]}
      />
    </div>
  );
};

export default App;
