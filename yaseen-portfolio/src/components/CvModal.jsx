import React from "react";
import { X, Printer } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function CvModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  const { profile, projects, research, skills, timeline } = PORTFOLIO_DATA;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-2xl max-w-4xl w-full p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Modal Controls */}
        <div className="no-print flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Curriculum Vitae — Print / Save as PDF
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable CV Body */}
        <div className="space-y-6 text-sm">
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="text-3xl font-bold text-slate-900">{profile.name}</h1>
            <p className="font-semibold text-blue-800 mt-0.5">{profile.title}</p>
            <p className="text-xs text-slate-600 mt-1">
              {profile.degree} — {profile.university} • {profile.location}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Key Software Projects
            </h2>
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="flex justify-between font-bold">
                    <span>{p.title}</span>
                    <span className="text-xs font-mono text-slate-600">{p.period}</span>
                  </div>
                  <p className="text-xs text-slate-700 mt-0.5">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Academic Research (LaTeX)
            </h2>
            <div className="space-y-2">
              {research.map((r) => (
                <div key={r.id}>
                  <div className="font-bold">{r.title}</div>
                  <div className="text-xs text-slate-600">
                    {r.type} ({r.date}) — Collaborators: {r.collaborators.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skills.map((s) => (
                <div key={s.category}>
                  <strong>{s.category}: </strong>
                  {s.items.map((i) => i.name).join(", ")}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Leadership & Experience
            </h2>
            <div className="space-y-2">
              {timeline.map((t, i) => (
                <div key={i} className="text-xs">
                  <strong>{t.role}</strong> — {t.org} ({t.period})
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
