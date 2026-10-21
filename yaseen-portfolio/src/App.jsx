import React, { useState } from "react";
import { THEMES } from "./themes/themeConfig";
import DesignSwitcher from "./components/DesignSwitcher";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import CvModal from "./components/CvModal";

export default function App() {
  const [activeTheme, setActiveTheme] = useState("cyber");
  const [isCvOpen, setIsCvOpen] = useState(false);

  const theme = THEMES[activeTheme];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme.pageBg}`}>
      {/* Top 4-Design Option Switcher */}
      <DesignSwitcher activeTheme={activeTheme} setActiveTheme={setActiveTheme} />

      {/* Main Navigation */}
      <Navbar theme={theme} onOpenCv={() => setIsCvOpen(true)} />

      {/* Portfolio Content Sections */}
      <main>
        <Hero theme={theme} />
        <Projects theme={theme} />
        <Research theme={theme} />
        <Skills theme={theme} />
        <Experience theme={theme} />
        <Contact theme={theme} />
      </main>

      {/* Footer */}
      <footer className="no-print py-8 px-4 border-t border-slate-500/20 text-center text-xs opacity-75 font-mono">
        © {new Date().getFullYear()} Muhammad Yaseen • Built with React, Vite & Tailwind CSS • Kohat University of Science and Technology (KUST)
      </footer>

      {/* Printable CV Modal */}
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}
