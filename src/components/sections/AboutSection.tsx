import React from 'react';
import { GraduationCap, Target, Cpu, BookOpen, CheckCircle2, Award, Sparkles, Code2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  const learningFocus = [
    {
      title: "Multimodal AI & Distributed RAG",
      desc: "Building scalable retrieval-augmented generation systems using Gemini Vision, LangChain, FAISS, and vector store embeddings.",
      icon: Cpu
    },
    {
      title: "Full Stack Architecture",
      desc: "Architecting end-to-end web platforms with React, Node.js, Express, PostgreSQL, Prisma, and RESTful microservices.",
      icon: Target
    },
    {
      title: "Data Structures & Algorithms",
      desc: "Solving complex computational challenges in C++ & Java with strong focus on space and time complexity optimizations.",
      icon: BookOpen
    }
  ];

  return (
    <section id="about" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="ABOUT ME"
          title="Engineering &"
          highlightText="Academic Journey"
          subtitle="B.Tech Information Technology student at National Institute of Technology, Kurukshetra dedicated to full-stack systems and multimodal AI research."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Education Card */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <GlassCard glowColor="indigo" className="h-full flex flex-col justify-between p-8">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">Education & Credentials</h3>
                    <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">NIT Kurukshetra Academic Excellence</p>
                  </div>
                </div>

                <div className="space-y-4 text-slate-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base font-sans">
                  <p>{PERSONAL_INFO.bio}</p>

                  {/* Degree Highlight Box */}
                  <div className="p-5 rounded-2xl bg-slate-100 dark:bg-[#030712]/90 border border-slate-200 dark:border-gray-800 space-y-3 shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
                        {PERSONAL_INFO.institution}
                      </span>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-500/30 font-semibold">
                        {PERSONAL_INFO.batchPeriod} Batch
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-400">{PERSONAL_INFO.degree}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
                      <div className="p-2.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 flex flex-col">
                        <span className="text-slate-500 dark:text-gray-400 text-[10px]">CGPA</span>
                        <span className="text-indigo-700 dark:text-indigo-400 font-extrabold text-sm">{PERSONAL_INFO.cgpa}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 flex flex-col">
                        <span className="text-slate-500 dark:text-gray-400 text-[10px]">Class XII (HBSE)</span>
                        <span className="text-indigo-700 dark:text-indigo-400 font-extrabold text-sm">{PERSONAL_INFO.class12Percentage}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 flex flex-col">
                        <span className="text-slate-500 dark:text-gray-400 text-[10px]">Class X (HBSE)</span>
                        <span className="text-indigo-700 dark:text-indigo-400 font-extrabold text-sm">{PERSONAL_INFO.class10Percentage}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Career Objective Box */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-gray-800">
                <h4 className="text-xs font-mono text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-2 font-bold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Career Objective
                </h4>
                <p className="text-slate-800 dark:text-gray-300 text-xs sm:text-sm italic bg-slate-100 dark:bg-[#030712]/60 p-4 rounded-xl border border-slate-200 dark:border-gray-800">
                  "{PERSONAL_INFO.careerObjective}"
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Currently Learning & Focus Areas */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Currently Learning Banner */}
            <GlassCard glowColor="purple" className="p-5 bg-gradient-to-br from-indigo-50 via-white to-slate-50 dark:from-indigo-950/30 dark:via-[#111827] dark:to-[#030712] border-indigo-200 dark:border-indigo-500/25">
              <div className="flex items-center gap-2 mb-2 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-spin" />
                <span>What I'm Currently Learning</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-900 dark:text-gray-200 leading-relaxed font-semibold">
                {PERSONAL_INFO.currentlyLearning}
              </p>
            </GlassCard>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2 pt-2 font-sans">
              <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Technical Core Focus
            </h3>

            {learningFocus.map((focus, index) => {
              const IconComponent = focus.icon;
              return (
                <GlassCard
                  key={focus.title}
                  delay={index * 0.1}
                  glowColor="indigo"
                  className="p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base mb-1 font-sans">{focus.title}</h4>
                      <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed font-sans">{focus.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}

            {/* Engineering Strengths */}
            <GlassCard glowColor="indigo" className="p-5">
              <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-3 flex items-center gap-2 font-sans">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Engineering Strengths
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-700 dark:text-gray-300 font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  Multimodal RAG
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Optimal C++ DSA
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  React & TypeScript
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Prisma & PostgreSQL
                </div>
              </div>
            </GlassCard>

          </div>

        </div>
      </div>
    </section>
  );
};
