import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Sparkles, MapPin, Award, FileCode, CheckCircle2, ChevronRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const HeroSection: React.FC = () => {
  const titles = [
    "Software Engineer",
    "AI & Multimodal RAG Developer",
    "Full Stack Web Engineer",
    "NIT Kurukshetra IT Undergrad"
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const speed = isDeleting ? 35 : 70;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText === currentTitle) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      {/* Subtle Indigo/Purple Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-2/3 right-12 w-80 h-80 bg-purple-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Personal Intro */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping" />
              <span>NIT Kurukshetra • B.Tech IT ({PERSONAL_INFO.batchPeriod}) • CGPA {PERSONAL_INFO.cgpa}</span>
            </motion.div>

            {/* Main Title Heading */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none font-sans text-slate-900 dark:text-white">
                Hi, I'm <span className="text-gradient">{PERSONAL_INFO.name}</span>
              </h1>
            </motion.div>

            {/* Typing Animation Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="h-10 flex items-center justify-center lg:justify-start"
            >
              <p className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-300 tracking-tight flex items-center gap-2 font-mono">
                <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                <span>{displayText}</span>
                <span className="w-2 h-6 bg-indigo-600 dark:bg-indigo-400 animate-ping inline-block ml-0.5" />
              </p>
            </motion.div>

            {/* Short Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-slate-600 dark:text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0 font-sans font-medium"
            >
              Information Technology student at <strong className="text-slate-900 dark:text-white font-semibold">NIT Kurukshetra</strong>. {PERSONAL_INFO.tagline}. Passionate about high-performance web systems and 400+ solved algorithmic challenges.
            </motion.p>

            {/* Stats Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-slate-700 dark:text-gray-300"
            >
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 shadow-sm">
                <Award className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                400+ LeetCode Solved
              </span>
            </motion.div>

            {/* Action Buttons & Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="pt-2 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              {/* Resume Button */}
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white font-semibold text-sm tracking-wide shadow-md shadow-indigo-600/25 hover:scale-105 transition-all duration-200 group border border-indigo-400/30"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              {/* Contact Button */}
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl glass-button text-slate-800 dark:text-gray-200 hover:text-slate-900 dark:hover:text-white font-semibold text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Contact Me</span>
              </a>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:ml-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-gray-800 transition-all hover:scale-105 shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-gray-800 transition-all hover:scale-105 shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>

            </motion.div>

          </div>

          {/* Right Column: VS Code Style Editor Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glowing Border */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 opacity-30 blur-xl animate-indigo-glow" />
              
              {/* VS Code Window Container */}
              <div className="relative rounded-xl border border-slate-300 dark:border-gray-800 bg-slate-900 dark:bg-[#0D1117] shadow-2xl overflow-hidden text-left font-mono">
                
                {/* VS Code Window Header / Tabs */}
                <div className="flex items-center justify-between bg-slate-800 dark:bg-[#161B22] px-4 py-2.5 border-b border-slate-700 dark:border-gray-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  </div>

                  {/* Active File Tab */}
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 dark:bg-[#0D1117] rounded-t-md border-t-2 border-indigo-500 text-xs text-slate-100 dark:text-gray-300 font-mono">
                    <FileCode className="w-3.5 h-3.5 text-indigo-400" />
                    <span>janvi.config.ts</span>
                  </div>

                  <div className="text-[10px] text-slate-400 dark:text-gray-500 font-mono hidden sm:block">
                    UTF-8
                  </div>
                </div>

                {/* VS Code Breadcrumb Path Bar */}
                <div className="flex items-center gap-1 px-4 py-1 bg-slate-900/90 dark:bg-[#0D1117] border-b border-slate-800 dark:border-gray-800/80 text-[11px] text-slate-400 dark:text-gray-500 font-mono">
                  <span>src</span>
                  <ChevronRight className="w-3 h-3" />
                  <span>config</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-slate-200 dark:text-gray-300">janvi.config.ts</span>
                </div>

                {/* VS Code Code Area with Line Numbers */}
                <div className="p-4 text-xs sm:text-sm leading-relaxed space-y-1.5 text-slate-200 dark:text-gray-300 font-mono overflow-x-auto">
                  
                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">1</span>
                    <p><span className="text-purple-400">export const</span> <span className="text-indigo-400">engineer</span> = &#123;</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">2</span>
                    <p className="pl-4"><span className="text-cyan-400">name</span>: <span className="text-emerald-400">"{PERSONAL_INFO.name}"</span>,</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">3</span>
                    <p className="pl-4"><span className="text-cyan-400">college</span>: <span className="text-emerald-400">"NIT Kurukshetra"</span>,</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">4</span>
                    <p className="pl-4"><span className="text-cyan-400">cgpa</span>: <span className="text-amber-400">{PERSONAL_INFO.cgpa}</span>,</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">5</span>
                    <p className="pl-4"><span className="text-cyan-400">dsaSolved</span>: <span className="text-amber-400">400</span>,</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">6</span>
                    <p className="pl-4"><span className="text-cyan-400">research</span>: <span className="text-emerald-400">"DentalGPT (Gemini Vision)"</span>,</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">7</span>
                    <p className="pl-4"><span className="text-cyan-400">coreStack</span>: [</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">8</span>
                    <p className="pl-8 text-slate-400 dark:text-gray-400">"React", "TypeScript", "Node.js", "LangChain"</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">9</span>
                    <p className="pl-4">],</p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">10</span>
                    <p className="pl-4"><span className="text-cyan-400">status</span>: <span className="text-emerald-400">"Ready for SDE Roles"</span></p>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-slate-500 dark:text-gray-600 select-none w-4 text-right">11</span>
                    <p>&#125;;</p>
                  </div>

                </div>

                {/* VS Code Status Bar */}
                <div className="flex items-center justify-between px-4 py-1 bg-slate-800 dark:bg-[#161B22] border-t border-slate-700 dark:border-gray-800 text-[11px] text-slate-300 dark:text-gray-400 font-mono">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    TypeScript 5.0 • 0 errors
                  </span>
                  <span className="text-indigo-400">LN 11, COL 3</span>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
