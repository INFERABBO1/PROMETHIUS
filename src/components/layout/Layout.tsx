'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { ProgressProvider } from '@/context/ProgressContext';
import { Bell, User, Search } from 'lucide-react';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProgressProvider>
      <div className="flex h-screen bg-slate-50">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-full w-96 max-w-full">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search topics, projects..."
                className="bg-transparent border-none focus:outline-none text-slate-600 w-full placeholder:text-slate-400"
              />
            </div>

            <div className="flex items-center gap-6">
              <button className="relative text-slate-400 hover:text-indigo-600 transition-colors">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                  3
                </span>
              </button>
              <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                  AJ
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-slate-700 leading-none">Andrew Jayalalithaa</p>
                  <p className="text-[10px] font-medium text-slate-400 mt-1 uppercase tracking-wider">Enterprise Learner</p>
                </div>
              </div>
            </div>
          </header>
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-8 scroll-smooth">
            <div className="max-w-7xl mx-auto space-y-12 pb-12">
              {children}
            </div>
          </div>
        </main>
      </div>
    </ProgressProvider>
  );
}
