import React from "react";
import { Palette, Check } from "lucide-react";
import { THEMES } from "../themes/themeConfig";

export default function DesignSwitcher({ activeTheme, setActiveTheme }) {
  return (
    <div className="no-print sticky top-0 z-50 bg-slate-950 text-white border-b border-slate-800 px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
          <Palette className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Select Portfolio Design Theme:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.values(THEMES).map((t) => {
            const isActive = activeTheme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTheme(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? "bg-emerald-500 text-slate-950 font-semibold shadow-sm"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                }`}
              >
                {isActive && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
