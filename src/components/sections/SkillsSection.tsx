import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Bot, Database, Wrench, BookOpen, Check } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'languages': return Code2;
      case 'frontend': return Layout;
      case 'backend': return Server;
      case 'aiml': return Bot;
      case 'database': return Database;
      case 'tools': return Wrench;
      case 'cs': return BookOpen;
      default: return Code2;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="TECHNICAL COMPETENCIES"
          title="Technical Skills &"
          highlightText="Specializations"
          subtitle="Comprehensive breakdown of programming languages, AI frameworks, web technologies, and computer science fundamentals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const IconComponent = getCategoryIcon(category.categoryKey);

            return (
              <GlassCard
                key={category.title}
                delay={idx * 0.06}
                glowColor="indigo"
                className="flex flex-col justify-between p-6"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-200 dark:border-gray-800">
                    <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight font-sans">{category.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-gray-400 font-sans">{category.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.04 }}
                        className="group relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#030712]/90 border border-slate-200 dark:border-gray-800 hover:border-indigo-500/50 transition-all duration-200 shadow-sm"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 group-hover:animate-ping" />
                        <span className="text-xs font-semibold text-slate-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-white font-sans">
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                            • {skill.level}
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Skill Item Count Indicator */}
                <div className="mt-6 pt-3 border-t border-slate-200 dark:border-gray-800 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-gray-400">
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <Check className="w-3.5 h-3.5" /> Resume Verified
                  </span>
                  <span className="text-indigo-700 dark:text-indigo-400 font-bold">{category.skills.length} Competencies</span>
                </div>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
