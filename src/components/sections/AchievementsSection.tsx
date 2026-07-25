import React from 'react';
import { Code2, Trophy, Award, Flame, Star, CheckCircle } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { ACHIEVEMENTS, PERSONAL_INFO } from '../../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Trophy': return Trophy;
      case 'Award': return Award;
      case 'Flame': return Flame;
      default: return Trophy;
    }
  };

  return (
    <section id="achievements" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="HONORS & MILESTONES"
          title="Algorithmic & Academic"
          highlightText="Achievements"
          subtitle="Key distinctions demonstrating problem-solving rigor, national aptitude rankings, and competitive hackathon selections."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const IconComponent = getIcon(item.iconName);

            return (
              <GlassCard
                key={item.id}
                delay={idx * 0.08}
                glowColor="indigo"
                className="flex flex-col justify-between p-6 text-center group"
              >
                <div>
                  {/* Icon Badge */}
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 border border-indigo-300 dark:border-indigo-500/30 group-hover:scale-105 transition-transform duration-300 shadow-md mb-4 flex items-center justify-center text-indigo-700 dark:text-indigo-400">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Badge */}
                  <div className="inline-block px-3 py-0.5 rounded-full text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 mb-3">
                    {item.badge}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-1.5 tracking-tight font-sans">
                    {item.metric}
                  </h3>

                  <h4 className="text-sm font-semibold text-indigo-700 dark:text-indigo-400 mb-2 font-sans">
                    {item.title}
                  </h4>

                  <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed font-sans font-medium">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200 dark:border-gray-800 flex items-center justify-center gap-1 text-[11px] text-indigo-600 dark:text-indigo-400 font-mono font-semibold">
                  <Star className="w-3.5 h-3.5 fill-indigo-400/20" />
                  <span>Verified Distinction</span>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* 400+ DSA Details Banner */}
        <div className="mt-12">
          <GlassCard glowColor="indigo" className="p-6 md:p-8 bg-gradient-to-r from-indigo-50 via-white to-slate-50 dark:from-indigo-950/30 dark:via-[#111827] dark:to-[#030712]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 shrink-0 shadow-md">
                  <Code2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1 font-sans">
                    LeetCode Problem Solving — 400+ Algorithmic Solutions
                  </h4>
                  <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans font-medium">
                    Demonstrated expertise in C++ Data Structures & Algorithms covering Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, and Binary Search.
                  </p>
                </div>
              </div>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-[#030712] dark:hover:bg-gray-800 text-white font-semibold text-xs transition-all shadow-md"
              >
                <span>View GitHub Profile</span>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              </a>
            </div>
          </GlassCard>
        </div>

      </div>
    </section>
  );
};
