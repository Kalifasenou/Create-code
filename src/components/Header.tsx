import React from "react";
import { Cpu, Zap, ShieldCheck, Globe } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-sm font-bold text-zinc-200 tracking-widest uppercase flex items-center gap-2">
          <Cpu className="w-5 h-5 text-emerald-500" />
          Orchestra <span className="text-emerald-500">Code AI</span>
        </h1>
        <div className="h-4 w-px bg-zinc-800" />
        <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-yellow-500" />
            Latency: 42ms
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            Security: Active
          </div>
          <div className="flex items-center gap-1.5">
            <Globe className="w-3 h-3 text-blue-500" />
            Region: Global
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center text-[8px] font-bold text-zinc-400"
            >
              U{i}
            </div>
          ))}
        </div>
        <button className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-mono text-zinc-400 hover:text-emerald-500 transition-colors uppercase tracking-widest">
          Share Session
        </button>
      </div>
    </header>
  );
};
