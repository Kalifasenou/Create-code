import React from "react";
import MonacoEditor from "@monaco-editor/react";

interface EditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  language?: string;
}

export const Editor: React.FC<EditorProps> = ({ code, onChange, language = "typescript" }) => {
  return (
    <div className="h-full w-full border border-zinc-800 rounded-lg overflow-hidden bg-[#1e1e1e]">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
          <span className="ml-2 text-xs font-mono text-zinc-500 uppercase tracking-widest">
            {language}
          </span>
        </div>
        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-tighter">
          Orchestra Code AI v1.0
        </div>
      </div>
      <MonacoEditor
        height="calc(100% - 40px)"
        defaultLanguage={language}
        theme="vs-dark"
        value={code}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', monospace",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
        }}
      />
    </div>
  );
};
