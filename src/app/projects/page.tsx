'use client';

import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { TopicCard } from '@/components/ui/TopicCard';
import { curriculum } from '@/data/curriculum';
import { Terminal, Code } from 'lucide-react';

function ProjectsContent() {
  const allProjects = curriculum.flatMap(chapter =>
    chapter.topics.filter(topic => topic.type === 'project').map(topic => ({
      ...topic,
      chapterTitle: chapter.title
    }))
  );

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Project Portfolio</h2>
        <p className="text-slate-500 font-medium">Applied learning through real-world GitHub projects.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {allProjects.map((project) => (
          <div key={project.id} className="relative group">
            <div className="absolute -top-3 left-6 z-10">
              <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-slate-700 shadow-xl">
                {project.chapterTitle}
              </span>
            </div>
            <TopicCard topic={project} className="pt-8 h-full" />
          </div>
        ))}
      </div>

      <section className="mt-20 bg-indigo-600 rounded-[48px] p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] -mr-40 -mt-40" />

        <div className="relative z-10 max-w-2xl">
          <h3 className="text-3xl font-black mb-4">Master Git & Open Source</h3>
          <p className="text-indigo-100 font-medium text-lg leading-relaxed mb-8">
            Every project in this curriculum is linked to a professional GitHub repository. Practice cloning, branching, and contributing to build a real-world developer profile.
          </p>
          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
            >
              <Terminal className="w-5 h-5" />
              <span>Open Terminal</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-transform flex items-center gap-2 border border-indigo-400"
            >
              <Code className="w-5 h-5" />
              <span>Explore Repos</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Layout>
      <ProjectsContent />
    </Layout>
  );
}
