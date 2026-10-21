import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Skills({ theme }) {
  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className={`text-xs font-mono uppercase tracking-wider mb-2 ${theme.accentText}`}>
          Full-Stack • Systems • Automation • AI Media
        </div>
        <h2 className={`text-3xl sm:text-4xl font-bold ${theme.headingFont}`}>
          Technical Skills Matrix
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.skills.map((group) => (
          <div key={group.category} className={`p-6 rounded-2xl ${theme.cardBg}`}>
            <h3 className={`text-lg font-bold mb-5 ${theme.headingFont}`}>
              {group.category}
            </h3>

            <div className="space-y-4">
              {group.items.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs sm:text-sm font-medium">
                    <span>{skill.name}</span>
                    <span className={`font-mono ${theme.accentText}`}>{skill.level}%</span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${theme.progressTrack}`}>
                    <div
                      className={`h-full rounded-full ${theme.progressBar}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
