"use client";

import React from 'react';
import Image from 'next/image';
import Sidebar from '@/components/Sidebar';
import PromptInterface from '@/components/PromptInterface';
import { 
  LayoutGrid, 
  Clock, 
  Star, 
  TrendingUp,
  Search
} from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 sticky top-0 bg-black/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <input 
                type="text" 
                placeholder="Search projects, templates, or assets..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[10px] font-bold">
                  U{i}
                </div>
              ))}
            </div>
            <button className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs">
              JD
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 text-center">
              <h1 className="text-3xl font-bold mb-2">Welcome back, Creator</h1>
              <p className="text-zinc-400">What will you orchestrate today?</p>
            </div>

            {/* Main Interface */}
            <PromptInterface />

            {/* Quick Access Sections */}
            <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Clock size={20} className="text-indigo-400" />
                    Recent Orchestrations
                  </h3>
                  <button className="text-xs text-zinc-500 hover:text-white transition-colors">View All</button>
                </div>
                <div className="space-y-3">
                  <RecentItem title="Cyberpunk Cityscape" type="Video" date="2 hours ago" />
                  <RecentItem title="Q3 Marketing Strategy" type="Document" date="5 hours ago" />
                  <RecentItem title="Abstract Geometry Set" type="Visual" date="Yesterday" />
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Star size={20} className="text-purple-400" />
                    Popular Templates
                  </h3>
                  <button className="text-xs text-zinc-500 hover:text-white transition-colors">Marketplace</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <TemplateCard title="Academic Thesis" category="Education" />
                  <TemplateCard title="Pitch Deck" category="Business" />
                  <TemplateCard title="Cinematic Short" category="Video" />
                  <TemplateCard title="Brand Identity" category="Design" />
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function RecentItem({ title, type, date }: { title: string, type: string, date: string }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all cursor-pointer group">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
          <LayoutGrid size={18} className="text-zinc-400 group-hover:text-indigo-400" />
        </div>
        <div>
          <h4 className="text-sm font-bold">{title}</h4>
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{type}</p>
        </div>
      </div>
      <span className="text-xs text-zinc-600">{date}</span>
    </div>
  );
}

function TemplateCard({ title, category }: { title: string, category: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
      <div className="aspect-video rounded-lg bg-zinc-800 mb-3 overflow-hidden relative">
        <Image 
          src="/next.svg" 
          alt={title}
          width={400}
          height={225}
          className="opacity-20 group-hover:opacity-40 transition-opacity object-center p-8"
          style={{ width: "100%", height: "auto" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <h4 className="text-sm font-bold">{title}</h4>
      <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{category}</p>
    </div>
  );
}