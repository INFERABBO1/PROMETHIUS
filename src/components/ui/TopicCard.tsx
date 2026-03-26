'use client';

import React from 'react';
import { ExternalLink, CheckCircle2, Circle, Clock } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { Topic } from '@/data/curriculum';
import { cn } from '@/lib/utils';

interface TopicCardProps {
  topic: Topic;
  className?: string;
}

export function TopicCard({ topic, className }: TopicCardProps) {
  const { toggleTopic, isTopicCompleted } = useProgress();
  const completed = isTopicCompleted(topic.id);

  return (
    <div
      className={cn(
        "group relative bg-white border p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5",
        completed ? "border-indigo-100 bg-indigo-50/20" : "border-slate-100",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                topic.type === 'project'
                  ? "bg-amber-100 text-amber-700"
                  : "bg-blue-100 text-blue-700"
              )}
            >
              {topic.type}
            </span>
            <div className="flex items-center gap-1 text-slate-400 text-xs">
              <Clock className="w-3 h-3" />
              <span>{topic.duration}</span>
            </div>
          </div>
          <h4 className={cn(
            "text-lg font-bold transition-colors mb-1",
            completed ? "text-slate-500" : "text-slate-800"
          )}>
            {topic.title}
          </h4>
          <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
            {topic.description}
          </p>
        </div>

        <button
          onClick={() => toggleTopic(topic.id)}
          className={cn(
            "p-2.5 rounded-xl transition-all duration-300 active:scale-95 group/btn",
            completed
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
              : "bg-slate-50 text-slate-300 hover:text-indigo-600 hover:bg-white border border-slate-100"
          )}
        >
          {completed ? (
            <CheckCircle2 className="w-6 h-6" />
          ) : (
            <Circle className="w-6 h-6 group-hover/btn:hidden" />
          )}
          {!completed && <CheckCircle2 className="w-6 h-6 hidden group-hover/btn:block text-indigo-400" />}
        </button>
      </div>

      {topic.githubUrl && (
        <a
          href={topic.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-slate-900 text-white rounded-xl text-sm font-bold transition-all duration-300 hover:bg-indigo-600 hover:shadow-lg active:scale-[0.98] group/cta"
        >
          <span>View on GitHub</span>
          <ExternalLink className="w-4 h-4 transition-transform group-hover/cta:translate-x-1" />
        </a>
      )}
    </div>
  );
}
