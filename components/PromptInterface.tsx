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
  Loader2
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
  const [files, setFiles] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => setIsGenerating(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto w-full">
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
            placeholder="Describe your vision... (e.g., 'Create a 4K cinematic trailer for a sci-fi documentary about Mars colonization')"
            className="w-full bg-transparent border-none focus:ring-0 text-lg text-white placeholder:text-zinc-600 resize-none min-h-[120px]"
          />
          
          {/* File Preview */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-wrap gap-2 mb-4"
              >
                {files.map((file, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-zinc-400">
                    <FileText size={14} />
                    <span>{file}</span>
                    <button onClick={() => setFiles(f => f.filter((_, idx) => idx !== i))} className="hover:text-white">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <button 
                className="p-2.5 rounded-xl hover:bg-white/5 text-zinc-400 transition-all relative group"
                onClick={() => setFiles(prev => [...prev, `context_${prev.length + 1}.pdf`])}
              >
                <Paperclip size={20} />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Add Context (Max 20)
                </span>
              </button>
              <div className="h-4 w-[1px] bg-white/10 mx-1" />
              <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                Orchestrator v2.4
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

      {/* Generation Status Simulation */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mt-8 p-6 rounded-3xl border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <Sparkles size={20} className="text-indigo-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-white">HyperWeave Engine Active</h4>
                  <p className="text-xs text-zinc-400">Routing to specialized pipelines...</p>
                </div>
              </div>
              <span className="text-xs font-mono text-indigo-400">42% Complete</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '42%' }}
                className="h-full bg-indigo-500"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              <StatusItem label="Text Analysis" status="Complete" />
              <StatusItem label="Visual Synthesis" status="Processing" />
              <StatusItem label="Video Rendering" status="Queued" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatusItem({ label, status }: { label: string, status: 'Complete' | 'Processing' | 'Queued' }) {
  return (
    <div className="text-center">
      <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">{label}</p>
      <p className={cn(
        "text-xs font-medium",
        status === 'Complete' ? "text-emerald-400" : 
        status === 'Processing' ? "text-indigo-400" : "text-zinc-600"
      )}>{status}</p>
    </div>
  );
}