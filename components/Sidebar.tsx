"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Sparkles, 
  FolderOpen, 
  Settings, 
  Layers, 
  PlusCircle,
  BarChart3,
  Users,
  ShoppingBag
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Studio', href: '/dashboard' },
  { icon: FolderOpen, label: 'My Projects', href: '/dashboard/projects' },
  { icon: ShoppingBag, label: 'Templates', href: '/dashboard/templates' },
  { icon: Users, label: 'Collaborate', href: '/dashboard/teams' },
  { icon: BarChart3, label: 'Insights', href: '/dashboard/insights' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-white/10 bg-black flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Layers size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tighter text-white">HyperWeave</span>
        </Link>
      </div>

      <div className="px-4 mb-6">
        <button className="w-full flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all">
          <PlusCircle size={18} />
          New Creation
        </button>
      </div>

      <nav className="flex-1 px-2 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
              pathname === item.href 
                ? "bg-white/10 text-white" 
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <Settings size={18} />
          Settings
        </Link>
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
          <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">Free Studio Access</p>
          <p className="text-xs text-zinc-400 leading-tight">All multi-modal features unlocked for your account.</p>
        </div>
      </div>
    </aside>
  );
}