import React from "react";
import { FileText } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Navbar({ theme, onOpenCv }) {
  const { profile } = PORTFOLIO_DATA;

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Research (LaTeX)", href: "#research" },
    { label: "Skills", href: "#skills" },
    { label: "Journey", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className={`no-print sticky top-[45px] z-40 ${theme.navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#about" className="flex items-center gap-3 group">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${theme.accentBg}`}>
            {profile.monogram}
          </div>
          <div>
            <span className={`font-bold text-base tracking-tight block leading-none ${theme.headingFont}`}>
              {profile.name}
            </span>
            <span className={`text-xs ${theme.mutedText} font-mono`}>
              KUST • Full-Stack & XAI
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:opacity-80 transition-opacity"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenCv}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm flex items-center gap-2 cursor-pointer ${theme.accentBg}`}
          >
            <FileText className="w-4 h-4" />
            <span>Printable CV</span>
          </button>
        </div>
      </div>
    </header>
  );
}
