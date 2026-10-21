import React, { useState } from "react";
import { Copy, Check, FileCode } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Research({ theme }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyBibtex = (id, bibtex) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="research" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className={`text-xs font-mono uppercase tracking-wider mb-2 ${theme.accentText}`}>
          LaTeX Academic Documentation & Proposals
        </div>
        <h2 className={`text-3xl sm:text-4xl font-bold ${theme.headingFont}`}>
          Academic Research & Publications
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.research.map((item) => (
          <div key={item.id} className={`p-6 rounded-2xl flex flex-col justify-between ${theme.cardBg}`}>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className={`px-3 py-1 rounded-lg text-xs font-medium ${theme.badgeStyle}`}>
                  {item.type}
                </span>
                <span className={`text-xs font-mono ${theme.mutedText}`}>{item.date}</span>
              </div>

              <h3 className={`text-xl font-bold ${theme.headingFont}`}>{item.title}</h3>

              <p className={`text-sm leading-relaxed ${theme.mutedText}`}>{item.abstract}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-500/10 border border-slate-500/20"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* BibTeX Citation Block */}
              <div className="mt-4 rounded-xl bg-slate-950 text-slate-300 p-3.5 font-mono text-xs overflow-x-auto border border-slate-800">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <FileCode className="w-3.5 h-3.5" />
                    BibTeX / LaTeX Citation
                  </span>
                  <button
                    onClick={() => handleCopyBibtex(item.id, item.bibtex)}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy BibTeX</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="leading-relaxed">{item.bibtex}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
