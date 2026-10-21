import React from "react";
import { Briefcase } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Experience({ theme }) {
  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className={`text-xs font-mono uppercase tracking-wider mb-2 ${theme.accentText}`}>
          Academic, Leadership & Digital Media Journey
        </div>
        <h2 className={`text-3xl sm:text-4xl font-bold ${theme.headingFont}`}>
          Experience & Leadership
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.timeline.map((item, index) => (
          <div key={index} className={`p-6 rounded-2xl ${theme.cardBg}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className={`px-3 py-1 rounded-lg text-xs font-mono ${theme.badgeStyle}`}>
                {item.period}
              </span>
              <Briefcase className={`w-4 h-4 ${theme.accentText}`} />
            </div>
            <h3 className={`text-lg font-bold mt-2 ${theme.headingFont}`}>{item.role}</h3>
            <div className={`text-xs sm:text-sm font-medium mb-3 ${theme.accentText}`}>
              {item.org}
            </div>
            <p className={`text-sm leading-relaxed ${theme.mutedText}`}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
