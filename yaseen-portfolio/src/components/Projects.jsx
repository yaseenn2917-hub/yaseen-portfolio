import React, { useState } from "react";
import { Users, CheckCircle2, Eye, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Projects({ theme }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const categories = ["All", "MERN Stack", "AI & Research", "Web & Business Systems"];

  const filteredProjects =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className={`text-xs font-mono uppercase tracking-wider mb-2 ${theme.accentText}`}>
            Production Engineering & Academic Systems
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold ${theme.headingFont}`}>
            Featured Software Projects
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === cat ? theme.accentBg : theme.secondaryBtn
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`p-6 rounded-2xl flex flex-col justify-between ${theme.cardBg}`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`px-3 py-1 rounded-lg text-xs font-medium ${theme.badgeStyle}`}>
                  {project.category}
                </span>
                <span className={`text-xs font-mono ${theme.mutedText}`}>
                  {project.period}
                </span>
              </div>

              <div>
                <h3 className={`text-xl font-bold ${theme.headingFont}`}>
                  {project.title}
                </h3>
                <p className={`text-xs sm:text-sm font-medium mt-0.5 ${theme.accentText}`}>
                  {project.subtitle}
                </p>
              </div>

              <p className={`text-sm leading-relaxed ${theme.mutedText}`}>
                {project.summary}
              </p>

              {/* Key Engineering Highlights */}
              <ul className="space-y-2 pt-1">
                {project.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.accentText}`} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Collaborators (if applicable, e.g., FYP) */}
              {project.collaborators.length > 0 && (
                <div className={`flex items-center gap-2 text-xs pt-2 ${theme.mutedText}`}>
                  <Users className={`w-4 h-4 ${theme.accentText}`} />
                  <span>
                    Collaborators: <strong>{project.collaborators.join(" & ")}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Tech Stack & Modal Trigger Footer */}
            <div className="pt-6 mt-6 border-t border-slate-500/20 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-500/10 border border-slate-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className={`text-xs font-mono ${theme.mutedText}`}>
                  {project.metrics}
                </span>
                <button
                  onClick={() => setActiveProject(project)}
                  className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer ${theme.secondaryBtn}`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Architecture</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-2xl w-full p-6 sm:p-8 rounded-2xl ${theme.cardBg}`}>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className={`px-2.5 py-1 rounded text-xs font-mono ${theme.badgeStyle}`}>
                  {activeProject.category} • {activeProject.period}
                </span>
                <h3 className={`text-2xl font-bold mt-2 ${theme.headingFont}`}>
                  {activeProject.title}
                </h3>
                <p className={`text-sm font-medium ${theme.accentText}`}>
                  {activeProject.subtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className={`p-2 rounded-lg cursor-pointer ${theme.secondaryBtn}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className={`text-sm leading-relaxed mb-4 ${theme.mutedText}`}>
              {activeProject.summary}
            </p>

            <div className="space-y-2 mb-6">
              <div className="text-xs font-mono uppercase tracking-wider opacity-75">
                Key Architectural Highlights:
              </div>
              {activeProject.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.accentText}`} />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-500/20">
              {activeProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-500/10 border border-slate-500/20"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
