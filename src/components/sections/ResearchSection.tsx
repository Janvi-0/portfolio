import React from 'react';
import { Sparkles, Brain, Database, CheckCircle, GraduationCap, Calendar, Eye, Layers } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { RESEARCH_EXPERIENCE } from '../../data/portfolioData';

export const ResearchSection: React.FC = () => {
  const researchPillars = [
    {
      title: "Gemini Vision API",
      desc: "Multimodal medical image assessment for dental X-rays & intraoral condition analysis.",
      icon: Eye,
      color: "text-indigo-600 dark:text-indigo-400"
    },
    {
      title: "RAG Architecture",
      desc: "Context-aware conversational retrieval matching queries with indexed medical literature.",
      icon: Layers,
      color: "text-purple-600 dark:text-purple-400"
    },
    {
      title: "FAISS & LangChain",
      desc: "High-performance vector embedding store using Sentence-Transformer embeddings.",
      icon: Database,
      color: "text-cyan-600 dark:text-cyan-400"
    },
    {
      title: "Multimodal Intelligence",
      desc: "End-to-end fusion of image vision features with conversational LLM follow-ups.",
      icon: Brain,
      color: "text-emerald-600 dark:text-emerald-400"
    }
  ];

  return (
    <section id="research" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="ACADEMIC RESEARCH EXPERIENCE"
          title="Featured Multimodal AI Research:"
          highlightText="DentalGPT"
          subtitle="Highlighted research project supervised by faculty at National Institute of Technology, Kurukshetra."
        />

        {/* Featured DentalGPT Showcase Card */}
        <div className="relative">
          {/* Subtle Ambient Indigo/Purple Glow */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-20 dark:opacity-30 blur-2xl animate-indigo-glow pointer-events-none" />

          <GlassCard glowColor="indigo" className="p-8 sm:p-10 relative shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Research Content */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-300 dark:border-indigo-500/30">
                    Featured Research Project
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-gray-300 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {RESEARCH_EXPERIENCE.period}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-gray-300 font-semibold">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    Supervision: {RESEARCH_EXPERIENCE.supervisor}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight flex items-center gap-3 font-sans">
                    <Sparkles className="w-7 h-7 text-indigo-600 dark:text-indigo-400 animate-pulse shrink-0" />
                    <span>{RESEARCH_EXPERIENCE.title}</span>
                  </h3>
                  <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-bold mt-1.5">
                    Multimodal AI Assistant • Retrieval-Augmented Generation (RAG)
                  </p>
                </div>

                <p className="text-slate-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed font-sans font-medium">
                  {RESEARCH_EXPERIENCE.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2.5 pt-2">
                  {RESEARCH_EXPERIENCE.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-gray-300 font-sans font-medium">
                      <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack List */}
                <div className="pt-4 border-t border-slate-200 dark:border-gray-800 flex flex-wrap gap-2">
                  {RESEARCH_EXPERIENCE.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300 bg-slate-100 dark:bg-[#030712] border border-slate-200 dark:border-gray-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* Right Column: Research Pillars Grid */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {researchPillars.map((pillar) => {
                  const IconComp = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-[#030712]/80 border border-slate-200 dark:border-gray-800 hover:border-indigo-400 transition-all duration-300 shadow-sm"
                    >
                      <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 w-fit mb-3">
                        <IconComp className={`w-5 h-5 ${pillar.color}`} />
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 font-sans">{pillar.title}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-relaxed font-sans">{pillar.desc}</p>
                    </div>
                  );
                })}
              </div>

            </div>
          </GlassCard>
        </div>

      </div>
    </section>
  );
};
