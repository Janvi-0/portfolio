import React from 'react';
import { ArrowUp, Heart, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-50 dark:bg-[#030712] border-t border-slate-200 dark:border-gray-800/80 pt-12 pb-8 overflow-hidden transition-colors duration-300">
      {/* Subtle Top Glow Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-gray-800/80">
          <div>
            <a href="#" className="text-lg font-bold text-slate-900 dark:text-white font-sans flex items-center gap-1.5">
              <span>{PERSONAL_INFO.name}</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold">.dev</span>
            </a>
            <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm mt-1 max-w-md flex items-center gap-1.5 font-sans font-medium">
              <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400 inline shrink-0" />
              Information Technology Student at {PERSONAL_INFO.institution}.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#111827] dark:hover:bg-gray-800 text-slate-700 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white border border-slate-200 dark:border-gray-800 transition-all hover:scale-105 shadow-sm"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#111827] dark:hover:bg-gray-800 text-slate-700 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white border border-slate-200 dark:border-gray-800 transition-all hover:scale-105 shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-gray-400 font-mono font-medium">
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 inline fill-indigo-500/20" /> using React, TypeScript & Tailwind CSS.
          </p>
          
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-100 hover:bg-indigo-600 dark:bg-[#111827] dark:hover:bg-indigo-600 text-slate-700 dark:text-gray-300 hover:text-white border border-slate-200 dark:border-gray-800 transition-all flex items-center gap-1 shadow-sm cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
