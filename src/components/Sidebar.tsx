import React from "react";
import { Layout, Github, Cloud, Settings, Terminal, Layers } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "editor", icon: Terminal, label: "Editor" },
    { id: "github", icon: Github, label: "GitHub" },
    { id: "deploy", icon: Cloud, label: "Deploy" },
    { id: "orchestra", icon: Layers, label: "Orchestra" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="w-16 bg-zinc-950 border-r border-zinc-800 flex flex-col items-center py-6 gap-8">
      <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
        <Layout className="text-white w-6 h-6" />
      </div>
      
      <div className="flex-1 flex flex-col gap-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-3 rounded-xl transition-all group relative ${
              activeTab === tab.id
                ? "bg-zinc-900 text-emerald-500 border border-zinc-800"
                : "text-zinc-600 hover:text-zinc-400 hover:bg-zinc-900/50"
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="absolute left-full ml-4 px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-mono uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden">
        <div className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse" />
      </div>
    </div>
  );
};
