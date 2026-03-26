'use client';

import React, { useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { dayWisePlan } from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

function CalendarContent() {
  const { toggleTopic, isTopicCompleted } = useProgress();

  const groupedDays = useMemo(() => {
    return dayWisePlan.reduce((acc: any, curr) => {
      if (!acc[curr.day]) acc[curr.day] = [];
      acc[curr.day].push(curr);
      return acc;
    }, {});
  }, []);

  const days = Object.keys(groupedDays).map(Number).sort((a, b) => a - b);

  return (
    <div className="space-y-12">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Adaptive Roadmap</h2>
          <p className="text-slate-500 font-medium">Your day-wise linear progression with dynamic slots.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm font-black text-indigo-600">
          <CalendarIcon className="w-5 h-5" />
          <span>March 2025</span>
        </div>
      </section>

      <div className="relative">
        <div className="absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-indigo-200 to-slate-100 rounded-full hidden md:block" />

        <div className="space-y-16">
          {days.map((day) => {
            const dayTopics = groupedDays[day];
            const isDayCompleted = dayTopics.every((t: any) => isTopicCompleted(t.topicId));

            return (
              <div key={day} className="relative group animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="md:flex gap-12 items-start">
                  <div className={cn(
                    "flex-shrink-0 w-20 h-20 rounded-[32px] flex flex-col items-center justify-center transition-all duration-500 z-10 relative mb-6 md:mb-0",
                    isDayCompleted
                      ? "bg-indigo-600 text-white scale-110 shadow-xl shadow-indigo-200"
                      : "bg-white text-slate-900 border-2 border-slate-100 shadow-lg group-hover:border-indigo-400 group-hover:text-indigo-600"
                  )}>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Day</span>
                    <span className="text-3xl font-black">{day}</span>
                    {isDayCompleted && (
                      <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full border-4 border-slate-50">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                        Session {day}
                      </h3>
                      <div className="h-px flex-1 bg-slate-100" />
                      <span className="text-sm font-bold text-slate-400">
                        {dayTopics.reduce((sum: number, t: any) => sum + parseInt(t.duration), 0)}h Total
                      </span>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      {dayTopics.map((slot: any) => {
                        const completed = isTopicCompleted(slot.topicId);
                        return (
                          <div
                            key={slot.topicId}
                            className={cn(
                              "group/slot p-6 rounded-[32px] transition-all duration-300 flex items-center justify-between border relative overflow-hidden",
                              completed
                                ? "bg-slate-50 border-indigo-100"
                                : "bg-white border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1"
                            )}
                          >
                            <div className="flex items-center gap-5 relative z-10">
                              <button
                                onClick={() => toggleTopic(slot.topicId)}
                                className={cn(
                                  "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                                  completed
                                    ? "bg-indigo-600 text-white scale-110"
                                    : "bg-slate-100 text-slate-300 hover:bg-indigo-100 hover:text-indigo-400"
                                )}
                              >
                                {completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                              </button>

                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className={cn(
                                    "px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider",
                                    slot.type === 'project'
                                      ? "bg-amber-100 text-amber-700"
                                      : "bg-indigo-100 text-indigo-700"
                                  )}>
                                    {slot.type}
                                  </span>
                                  <span className="text-slate-400 text-[10px] font-bold flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {slot.duration}
                                  </span>
                                </div>
                                <h4 className={cn(
                                  "font-black text-lg",
                                  completed ? "text-slate-400 line-through decoration-slate-300" : "text-slate-800"
                                )}>
                                  {slot.title}
                                </h4>
                              </div>
                            </div>

                            <div className="relative z-10 flex items-center gap-3">
                              <ArrowRight className={cn(
                                "w-5 h-5 transition-all duration-300",
                                completed ? "text-slate-300" : "text-slate-400 group-hover/slot:translate-x-1 group-hover/slot:text-indigo-500"
                              )} />
                            </div>

                            {completed && (
                              <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Layers className="w-20 h-20 text-indigo-900" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  return (
    <Layout>
      <CalendarContent />
    </Layout>
  );
}
