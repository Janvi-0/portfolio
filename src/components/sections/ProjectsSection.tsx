import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle, Plus, FolderPlus } from 'lucide-react';
import { GithubIcon } from '../common/SocialIcons';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { PROJECTS } from '../../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Full Stack', 'Data Science'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory || p.isAddCard);

  return (
    <section id="projects" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="FEATURED PROJECTS"
          title="Engineered &"
          highlightText="Deployed Software"
          subtitle="Explore full-stack AI web platforms and predictive machine learning models built using modern frameworks."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-indigo-600 shadow-md shadow-indigo-600/30 border border-indigo-400/40'
                    : 'text-slate-700 dark:text-gray-400 bg-white dark:bg-[#111827] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {

              /* Dedicated '+' Add Project Card */
              if (project.isAddCard) {
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    className="flex"
                  >
                    <GlassCard
                      glowColor="indigo"
                      className="flex flex-col justify-between w-full p-8 border-dashed border-2 border-indigo-400 dark:border-indigo-500/30 hover:border-indigo-600 dark:hover:border-indigo-400 group cursor-pointer text-center bg-white/60 dark:bg-[#111827]/40 hover:bg-indigo-50 dark:hover:bg-indigo-950/20"
                    >
                      <div className="my-auto space-y-4">
                        {/* Plus Icon */}
                        <div className="w-14 h-14 rounded-full bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-300 dark:border-indigo-500/40 mx-auto shadow-md group-hover:scale-110 transition-transform flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-800 dark:group-hover:text-white">
                          <Plus className="w-7 h-7" />
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-sans">
                            Add New Project
                          </h3>
                          <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
                            Single Data File Architecture
                          </p>
                        </div>

                        <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed max-w-xs mx-auto font-sans font-medium">
                          Easily extend this portfolio by adding new repositories, tech tags, and descriptions inside <code className="text-indigo-700 dark:text-indigo-300 bg-slate-100 dark:bg-[#030712] px-1.5 py-0.5 rounded border border-slate-200 dark:border-gray-800">portfolioData.ts</code>.
                        </p>

                        <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                          <FolderPlus className="w-4 h-4" />
                          <span>Edit portfolioData.ts</span>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              }

              /* Standard Project Card */
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  className="flex"
                >
                  <GlassCard
                    glowColor="indigo"
                    className="flex flex-col justify-between w-full group overflow-hidden"
                  >
                    <div>
                      {/* Image Banner */}
                      <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-2xl bg-gray-900">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 dark:opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-[#111827] via-transparent to-transparent" />
                        
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-white/90 dark:bg-indigo-950/80 border border-indigo-300 dark:border-indigo-500/30 backdrop-blur-md shadow-sm">
                            {project.category}
                          </span>
                        </div>

                        {project.period && (
                          <div className="absolute bottom-3 right-3 text-[10px] font-mono font-bold text-slate-800 dark:text-gray-300 bg-white/90 dark:bg-[#030712]/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-gray-800 shadow-sm">
                            {project.period}
                          </div>
                        )}
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors mb-1.5 font-sans">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold mb-3">{project.tagline}</p>
                      <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 font-sans font-medium">
                        {project.description}
                      </p>

                      {/* Highlights Bullet List */}
                      <div className="space-y-1.5 mb-6 pt-3 border-t border-slate-200 dark:border-gray-800">
                        {project.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-gray-300 font-sans font-medium">
                            <CheckCircle className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6 pt-2 border-t border-slate-200 dark:border-gray-800">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold text-slate-800 dark:text-gray-300 bg-slate-100 dark:bg-[#030712] border border-slate-200 dark:border-gray-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex items-center gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#030712] dark:hover:bg-gray-800 text-slate-800 dark:text-gray-200 border border-slate-200 dark:border-gray-800 font-semibold text-xs transition-all duration-200 shadow-sm"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Code</span>
                        </a>
                        
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white font-semibold text-xs shadow-md shadow-indigo-600/20 border border-indigo-400/30 transition-all duration-200"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>GitHub Profile</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
