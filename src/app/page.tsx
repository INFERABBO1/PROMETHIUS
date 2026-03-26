'use client';

import React from 'react';
import Link from 'next/link';
import { TrendingUp, ArrowRight, CheckCircle, Code, Shield, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tight">AI Mastermind</span>
        </div>
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
          <Link href="/chapters" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Chapters</Link>
          <Link
            href="/dashboard"
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-20 pb-32 px-8 max-w-7xl mx-auto text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 flex items-center justify-center opacity-30">
          <div className="w-[800px] h-[800px] bg-indigo-200 rounded-full blur-[120px]" />
          <div className="w-[600px] h-[600px] bg-purple-200 rounded-full blur-[100px] -ml-40 mt-40" />
        </div>

        <div className="space-y-6 max-w-3xl mx-auto">
          <span className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest border border-indigo-100 animate-bounce">
            The Ultimate Learning Management System
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-tight">
            Master Artificial Intelligence <br/>
            <span className="text-indigo-600">at Scale.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
            A production-grade platform designed for enterprise AI training. Structured roadmaps, project-based learning, and comprehensive progress tracking.
          </p>
          <div className="flex items-center justify-center gap-4 pt-8">
            <Link
              href="/dashboard"
              className="group bg-indigo-600 text-white px-10 py-5 rounded-3xl text-lg font-black shadow-2xl shadow-indigo-300 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center gap-3"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="px-8 max-w-7xl mx-auto pb-40">
        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Structured Roadmap",
              description: "Follow a logical path from Python basics to fine-tuning large language models.",
              icon: TrendingUp,
              color: "bg-blue-100 text-blue-600"
            },
            {
              title: "Project-Centric",
              description: "Build real-world applications with direct links to high-quality GitHub repositories.",
              icon: Code,
              color: "bg-indigo-100 text-indigo-600"
            },
            {
              title: "Enterprise Grade",
              description: "Advanced dashboard with linear growth tracking and role-based learning paths.",
              icon: Shield,
              color: "bg-purple-100 text-purple-600"
            }
          ].map((feature, i) => (
            <div key={i} className="group bg-white p-10 rounded-[40px] border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2">
              <div className={`${feature.color} w-16 h-16 rounded-3xl flex items-center justify-center mb-8 shadow-sm transition-transform duration-500 group-hover:scale-110`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 text-center text-slate-400 font-medium text-sm">
        &copy; 2025 AI Mastermind Enterprise. Built for excellence.
      </footer>
    </div>
  );
}
