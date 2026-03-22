import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  status?: "planning" | "planned" | "coding" | "coded" | "reviewing" | "reviewed" | "improving" | "completed";
}

interface ChatProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isProcessing: boolean;
}

export const Chat: React.FC<ChatProps> = ({ messages, onSendMessage, isProcessing }) => {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      onSendMessage(input);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 border-l border-zinc-800 w-full max-w-md">
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-500" />
          Orchestration
        </h2>
        {isProcessing && (
          <div className="flex items-center gap-2 text-[10px] text-emerald-500 font-mono animate-pulse">
            <Loader2 className="w-3 h-3 animate-spin" />
            PROCESSING...
          </div>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[90%] p-3 rounded-lg text-sm ${
                  msg.role === "user"
                    ? "bg-emerald-600/10 border border-emerald-500/30 text-emerald-50"
                    : msg.role === "system"
                    ? "bg-zinc-900/50 border border-zinc-800 text-zinc-500 italic text-xs"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-300"
                }`}
              >
                {msg.status && (
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-zinc-800/50 text-[10px] font-mono uppercase tracking-tighter text-zinc-500">
                    {msg.status === "completed" ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <Loader2 className="w-3 h-3 animate-spin text-emerald-500" />
                    )}
                    {msg.status}
                  </div>
                )}
                <div className="markdown-body prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-zinc-800 bg-zinc-950/50">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe the task..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-3 px-4 pr-12 text-sm text-zinc-200 focus:outline-none focus:border-emerald-500/50 transition-colors font-sans"
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={isProcessing || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-zinc-500 hover:text-emerald-500 disabled:opacity-50 disabled:hover:text-zinc-500 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2 text-[9px] text-zinc-600 font-mono uppercase tracking-widest text-center">
          Powered by Gemini & Multi-Provider Fallback
        </div>
      </form>
    </div>
  );
};
