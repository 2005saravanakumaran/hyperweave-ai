"use client";

import React, { useState } from 'react';
import { 
  Send, 
  Paperclip, 
  Video, 
  Image as ImageIcon, 
  FileText, 
  Type, 
  Sparkles,
  X,
  Loader2,
  Bot,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const modes = [
  { id: 'text', icon: Type, label: 'Document', color: 'text-blue-400' },
  { id: 'image', icon: ImageIcon, label: 'Visual', color: 'text-emerald-400' },
  { id: 'video', icon: Video, label: 'Cinematic', color: 'text-purple-400' },
  { id: 'all', icon: Sparkles, label: 'Full Suite', color: 'text-indigo-400' },
];

export default function PromptInterface() {
  const [prompt, setPrompt] = useState('');
  const [activeMode, setActiveMode] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<{ openai?: string; gemini?: string } | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setResults(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode: activeMode }),
      });
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6">
      <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">
        {/* Mode Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                activeMode === mode.id 
                  ? "bg-white text-black" 
                  : "bg-white/5 text-zinc-400 hover:bg-white/10"
              )}
            >
              <mode.icon size={16} className={activeMode === mode.id ? "text-indigo-600" : mode.color} />
              {mode.label}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your vision... (e.g., 'Explain quantum entanglement like I'm five')"
            className="w-full bg-transparent border-none focus:ring-0 text-lg text-white placeholder:text-zinc-600 resize-none min-h-[120px]"
          />
          
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <button className="p-2.5 rounded-xl hover:bg-white/5 text-zinc-400 transition-all">
                <Paperclip size={20} />
              </button>
              <div className="h-4 w-[1px] bg-white/10 mx-1" />
              <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                Orchestrator v2.5 (Multi-Agent)
              </span>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all",
                prompt.trim() && !isGenerating
                  ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20"
                  : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
              )}
            >
              {isGenerating ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Orchestrating...
                </>
              ) : (
                <>
                  Generate
                  <Send size={18} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Display */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <ResultCard 
              agent="ChatGPT (GPT-4o)" 
              content={results.openai} 
              icon={<Bot className="text-emerald-400" size={18} />} 
            />
            <ResultCard 
              agent="Gemini 1.5 Flash" 
              content={results.gemini} 
              icon={<Cpu className="text-blue-400" size={18} />} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultCard({ agent, content, icon }: { agent: string, content?: string, icon: React.ReactNode }) {
  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h4 className="font-bold text-sm text-zinc-300">{agent}</h4>
      </div>
      <div className="text-sm text-zinc-400 leading-relaxed whitespace-pre-wrap">
        {content || "No response received."}
      </div>
    </div>
  );
}