import React from 'react';
import { Users, Calendar, Award, CheckCircle } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { LEADERSHIP_ITEMS } from '../../data/portfolioData';

export const LeadershipSection: React.FC = () => {
  return (
    <section id="leadership" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="POSITIONS OF RESPONSIBILITY"
          title="Campus Leadership &"
          highlightText="Management Roles"
          subtitle="Positions held at HLAD Club, NIT Kurukshetra demonstrating event anchoring, team coordination, and media strategy."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Bar */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-10">
            {LEADERSHIP_ITEMS.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 hidden sm:flex w-9 h-9 rounded-full bg-white dark:bg-[#030712] border-2 border-indigo-600 dark:border-indigo-500 items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-md">
                    <Users className="w-4 h-4" />
                  </div>

                  {/* Leadership Card Container */}
                  <div className="w-full md:w-1/2 sm:px-6">
                    <GlassCard
                      glowColor="indigo"
                      delay={idx * 0.1}
                      className="p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-500/30">
                          {item.organization}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 font-sans">{item.role}</h3>
                      <p className="text-xs font-mono text-indigo-700 dark:text-indigo-400 mb-4 font-semibold">
                        {item.highlight}
                      </p>

                      {/* Description List */}
                      <ul className="space-y-2 mb-4">
                        {item.description.map((desc, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-gray-300 leading-relaxed font-sans font-medium">
                            <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-slate-200 dark:border-gray-800 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-gray-400">
                        <Award className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>Leadership & Team Management</span>
                      </div>
                    </GlassCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
