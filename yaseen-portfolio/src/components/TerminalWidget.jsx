import React, { useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

export default function TerminalWidget() {
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      output:
        "Muhammad Yaseen — BSCS Scholar @ KUST | Full-Stack Developer (MERN, PHP/MySQL) | Linux & n8n Automation | HCI Explainable AI Researcher.",
    },
    {
      cmd: "cat hardware.conf",
      output:
        "Host: Dell (Intel Core i7 8th Gen, 24GB RAM, 512GB NVMe SSD) | Dual-OS: Linux & Windows | Mobile Testbeds: iPhone 15 Pro Max & Vivo S1",
    },
  ]);
  const [input, setInput] = useState("");

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const responses = {
      help: "Available commands: whoami, projects, fyp, research, skills, stack, clear",
      whoami:
        "Muhammad Yaseen | Computer Science Student at Kohat University of Science and Technology (KUST).",
      projects:
        "1. Adaptive HCI XAI Financial Interface (FYP)\n2. LABRKP (WorkForce-KPK Marketplace)\n3. EduConnect (MERN + Socket.IO)\n4. Fazal Mobile Center Invoice System\n5. Rizwan Fabrics E-Commerce\n6. KUST Course Management System",
      fyp: "Adaptive HCI Explainable AI Interface for Non-Technical Financial Users — Co-researched with Farishta Hidayat & Hasnat SaifUllah.",
      research:
        "LaTeX Proposal: 'Examining the Rural Education Gap in Serai Naurang, District Lakki Marwat' (Feb 2026) & XAI Financial HCI (2026).",
      skills:
        "MERN (MongoDB, Express, React, Node), Vite, Tailwind, PHP, MySQL, C#, Kotlin, C++, Python, x86 Assembly, Linux CLI, n8n, LaTeX, Google Veo.",
      stack:
        "Preferred Bootstrap: Vite + React.js + Tailwind CSS + Node.js + Express + Mongoose + pnpm.",
    };

    const output =
      responses[cmd] ||
      `Command not found: '${cmd}'. Type 'help' or click a quick-command chip above.`;

    setHistory((prev) => [...prev, { cmd: rawCmd, output }]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#050811] text-slate-200 shadow-2xl font-mono text-xs sm:text-sm">
      {/* Terminal Top Bar */}
      <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="ml-2 text-slate-400 flex items-center gap-1.5 text-xs">
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            yaseen@kust-linux:~
          </span>
        </div>
        <span className="text-[11px] text-slate-500">bash • 24GB RAM</span>
      </div>

      {/* Quick Command Chips */}
      <div className="px-4 py-2 bg-slate-950/70 border-b border-slate-800/80 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-slate-400 mr-1">Run:</span>
        {["whoami", "projects", "fyp", "research", "skills", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-500/20 hover:text-emerald-300 text-slate-300 border border-slate-700 text-[11px] transition-colors cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-400">
              <span>yaseen@kust-linux:~$</span>
              <span className="text-white">{item.cmd}</span>
            </div>
            <div className="text-slate-300 whitespace-pre-line pl-3 border-l-2 border-slate-800 leading-relaxed">
              {item.output}
            </div>
          </div>
        ))}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400 shrink-0">yaseen@kust-linux:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, projects, fyp..."
            className="w-full bg-transparent text-white focus:outline-none placeholder:text-slate-600"
          />
        </form>
      </div>
    </div>
  );
}
