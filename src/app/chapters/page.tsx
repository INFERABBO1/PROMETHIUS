'use client';

import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { TopicCard } from '@/components/ui/TopicCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { curriculum, Chapter } from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';
import { ChevronDown, ChevronUp, CheckCircle2, BookOpen, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

function ChapterBlock({ chapter, completedTopics }: { chapter: Chapter, completedTopics: string[] }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const completedCount = chapter.topics.filter(t => completedTopics.includes(t.id)).length;
  const totalCount = chapter.topics.length;
  const progress = (completedCount / (totalCount || 1)) * 100;
  const isFullyCompleted = completedCount === totalCount;

  return (
    <div className={cn(
      "bg-white rounded-[32px] border border-slate-100 overflow-hidden transition-all duration-300",
      isExpanded ? "shadow-xl shadow-slate-200/50" : "shadow-sm hover:shadow-md"
    )}>
      <div
        className={cn(
          "p-8 cursor-pointer flex items-center justify-between transition-colors",
          isExpanded ? "bg-slate-50/50 border-b border-slate-100" : "hover:bg-slate-50"
        )}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-6 flex-1">
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
            isFullyCompleted ? "bg-emerald-100 text-emerald-600" : "bg-indigo-100 text-indigo-600"
          )}>
            {isFullyCompleted ? <CheckCircle2 className="w-8 h-8" /> : <BookOpen className="w-8 h-8" />}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-black text-slate-900 mb-1">{chapter.title}</h3>
            <div className="flex items-center gap-4">
              <p className="text-slate-500 text-sm font-medium">{chapter.description}</p>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-100 rounded-lg text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                <Clock className="w-3 h-3" />
                <span>{chapter.topics.reduce((acc, t) => acc + parseInt(t.duration), 0)}h Total</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:block w-48">
            <ProgressBar progress={progress} size="sm" />
            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest text-right">
              {completedCount} of {totalCount} Topics
            </p>
          </div>
          <div className="p-2 rounded-xl bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="p-8 bg-white grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
          {chapter.topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      )}
    </div>
  );
}

function ChaptersContent() {
  const { completedTopics } = useProgress();

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Curriculum Chapters</h2>
        <p className="text-slate-500 font-medium">Master AI through structured, collapsible modules.</p>
      </section>

      <div className="space-y-6">
        {curriculum.map((chapter) => (
          <ChapterBlock key={chapter.id} chapter={chapter} completedTopics={completedTopics} />
        ))}
      </div>
    </div>
  );
}

export default function ChaptersPage() {
  return (
    <Layout>
      <ChaptersContent />
    </Layout>
  );
}
