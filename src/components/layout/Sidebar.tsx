'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Briefcase,
  TrendingUp,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { curriculum } from '@/data/curriculum';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Chapters', href: '/chapters', icon: BookOpen },
  { name: 'Projects', href: '/projects', icon: Briefcase },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
];

export function Sidebar() {
  const pathname = usePathname();
  const { completedTopics } = useProgress();

  const progress = useMemo(() => {
    const allTopics = curriculum.flatMap(c => c.topics);
    if (allTopics.length === 0) return 0;
    return Math.round((completedTopics.length / allTopics.length) * 100);
  }, [completedTopics]);

  return (
    <div className="flex flex-col w-64 bg-slate-900 text-white h-full shadow-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <TrendingUp className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight">AI Mastermind</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-400"
              )} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Total Progress</span>
            <span className="text-indigo-400 font-bold">{progress}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
