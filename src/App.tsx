import React, { useState, useCallback } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { Editor } from "./components/Editor";
import { Chat } from "./components/Chat";
import { orchestrate, AIProvider } from "./services/ai";
import { motion } from "motion/react";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  status?: "planning" | "planned" | "coding" | "coded" | "reviewing" | "reviewed" | "improving" | "completed";
}

export default function App() {
  const [activeTab, setActiveTab] = useState("editor");
  const [code, setCode] = useState("// Start describing your task in the chat...");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I am your AI Orchestrator. Describe a coding task, and I will plan, code, review, and improve it for you.",
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [provider, setProvider] = useState<AIProvider>("gemini");

  const handleSendMessage = useCallback(async (text: string) => {
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setIsProcessing(true);

    const assistantMsgId = (Date.now() + 1).toString();
    const updateAssistantMsg = (status: string, content: string) => {
      setMessages((prev) => {
        const existing = prev.find((m) => m.id === assistantMsgId);
        if (existing) {
          return prev.map((m) =>
            m.id === assistantMsgId ? { ...m, status: status as any, content } : m
          );
        }
        return [
          ...prev,
          { id: assistantMsgId, role: "assistant", status: status as any, content },
        ];
      });

      // If we have code, update the editor
      if (status === "coded" || status === "completed") {
        const codeMatch = content.match(/```(?:[\w]*)\n([\s\S]*?)```/);
        if (codeMatch && codeMatch[1]) {
          setCode(codeMatch[1].trim());
        }
      }
    };

    try {
      await orchestrate(text, updateAssistantMsg, { provider });
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "system",
          content: `Error: ${error.message || "Failed to orchestrate task."}`,
        },
      ]);
    } finally {
      setIsProcessing(false);
    }
  }, [provider]);

  return (
    <div className="h-screen w-screen bg-zinc-950 text-zinc-200 flex flex-col overflow-hidden font-sans">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 overflow-hidden"
            >
              {activeTab === "editor" && (
                <Editor code={code} onChange={(val) => setCode(val || "")} />
              )}
              {activeTab === "github" && (
                <div className="h-full flex items-center justify-center border border-zinc-800 rounded-lg bg-zinc-900/30 text-zinc-500 font-mono text-xs uppercase tracking-widest">
                  GitHub Integration: Coming Soon
                </div>
              )}
              {activeTab === "deploy" && (
                <div className="h-full flex items-center justify-center border border-zinc-800 rounded-lg bg-zinc-900/30 text-zinc-500 font-mono text-xs uppercase tracking-widest">
                  Vercel/Render Deployment: Coming Soon
                </div>
              )}
              {activeTab === "settings" && (
                <div className="h-full p-8 border border-zinc-800 rounded-lg bg-zinc-900/30 space-y-6 overflow-y-auto">
                  <h2 className="text-xl font-bold text-zinc-100">Settings</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">AI Provider</label>
                      <select 
                        value={provider}
                        onChange={(e) => setProvider(e.target.value as AIProvider)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500/50"
                      >
                        <option value="gemini">Google Gemini (Free Tier)</option>
                        <option value="groq">Groq (Llama 3 - Free Tier)</option>
                        <option value="together">Together AI (Free Tier)</option>
                        <option value="mistral">Mistral AI (Free Tier)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          <Chat 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isProcessing={isProcessing} 
          />
        </main>
      </div>
    </div>
  );
}
