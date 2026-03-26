'use client';

import React, { useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { curriculum } from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import {
  Trophy,
  Target,
  Zap,
  Clock,
  ChevronRight,
  BookOpen,
  Code
} from 'lucide-react';
import Link from 'next/link';

function DashboardContent() {
  const { completedTopics } = useProgress();

  const stats = useMemo(() => {
    const allTopics = curriculum.flatMap(c => c.topics);
    const totalTopics = allTopics.length;
    const completedCount = completedTopics.length;
    const progress = (completedCount / (totalTopics || 1)) * 100;

    const projects = allTopics.filter(t => t.type === 'project');
    const completedProjects = projects.filter(t => completedTopics.includes(t.id)).length;

    const totalHours = allTopics.reduce((sum, t) => sum + parseInt(t.duration), 0);
    const completedHours = allTopics
      .filter(t => completedTopics.includes(t.id))
      .reduce((sum, t) => sum + parseInt(t.duration), 0);

    return {
      progress,
      totalTopics,
      completedCount,
      totalProjects: projects.length,
      completedProjects,
      totalHours,
      completedHours
    };
  }, [completedTopics]);

  const growthData = [
    { name: 'Week 1', progress: 5, target: 10 },
    { name: 'Week 2', progress: 12, target: 20 },
    { name: 'Week 3', progress: 25, target: 30 },
    { name: 'Week 4', progress: stats.progress, target: 40 },
  ];

  return (
    <div className="space-y-10">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Enterprise Dashboard</h2>
          <p className="text-slate-500 font-medium">Welcome back, Andrew. Here's your learning progress for today.</p>
        </div>
        <Link
          href="/calendar"
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 w-fit"
        >
          <span>Resume Learning</span>
          <ChevronRight className="w-5 h-5" />
        </Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Overall Progress', value: `${Math.round(stats.progress)}%`, icon: Target, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Topics Mastered', value: `${stats.completedCount}/${stats.totalTopics}`, icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Projects Built', value: `${stats.completedProjects}/${stats.totalProjects}`, icon: Code, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Learning Hours', value: `${stats.completedHours}h`, icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl transition-transform group-hover:scale-110`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">+12%</span>
            </div>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-900">Linear Growth Analysis</h3>
              <p className="text-slate-400 text-sm font-medium">Your progress compared to target milestones</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold text-slate-500 uppercase">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <span className="text-xs font-bold text-slate-500 uppercase">Target</span>
              </div>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}}
                />
                <Tooltip
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area
                  type="monotone"
                  dataKey="progress"
                  stroke="#6366f1"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorProgress)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[40px] p-8 text-white flex flex-col justify-between">
          <div className="space-y-6">
            <div className="bg-indigo-500/20 w-14 h-14 rounded-2xl flex items-center justify-center">
              <Trophy className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-2xl font-black mb-2">Next Milestone</h3>
              <p className="text-indigo-200/60 font-medium">Complete "Machine Learning Mastery" to unlock Advanced Deep Learning tracks.</p>
            </div>
            <ProgressBar progress={45} className="mt-8" />
          </div>

          <div className="mt-12 bg-white/5 rounded-[32px] p-6 border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-amber-500 w-10 h-10 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <p className="font-bold text-sm">Pro Tip: 4 projects increase hireability by 85%.</p>
            </div>
            <Link href="/projects" className="text-indigo-400 font-bold text-sm hover:text-indigo-300 transition-colors flex items-center gap-2">
              Explore projects <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Layout>
      <DashboardContent />
    </Layout>
  );
}
