import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Monitor, Download, Code2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { themeMode, cycleTheme } = useTheme();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Research', href: '#research' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderThemeIcon = () => {
    if (themeMode === 'light') return <Sun className="w-4 h-4 text-amber-500" />;
    if (themeMode === 'dark') return <Moon className="w-4 h-4 text-indigo-400" />;
    return <Monitor className="w-4 h-4 text-purple-500" />;
  };

  const getThemeTitle = () => {
    if (themeMode === 'light') return 'Theme: Light (Click to switch to Dark)';
    if (themeMode === 'dark') return 'Theme: Dark (Click to switch to System)';
    return 'Theme: System (Click to switch to Light)';
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-[#030712]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800/60 py-3 shadow-sm dark:shadow-xl dark:shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group text-lg font-bold tracking-tight"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 p-[1px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-white dark:bg-[#030712] rounded-[11px] flex items-center justify-center">
              <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 font-mono">
            <span className="text-slate-900 dark:text-white font-bold text-base tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold">.dev</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 dark:bg-[#111827]/80 backdrop-blur-md border border-gray-200 dark:border-gray-800/60 rounded-full px-3 py-1.5 shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors tracking-wide ${
                  isActive
                    ? 'text-slate-900 dark:text-white font-bold'
                    : 'text-slate-600 hover:text-slate-900 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabVercel"
                    className="absolute inset-0 bg-indigo-200/60 dark:bg-indigo-600/30 border border-indigo-400/50 dark:border-indigo-500/40 rounded-full shadow-sm"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Controls: 3-Mode Theme Switcher & Resume CTA */}
        <div className="flex items-center gap-3">
          {/* Light / Dark / System Mode Cycle Button */}
          <button
            onClick={cycleTheme}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#111827] dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 text-slate-700 dark:text-gray-300 transition-all hover:scale-105 shadow-sm cursor-pointer"
            aria-label="Cycle Theme Mode"
            title={getThemeTitle()}
          >
            {renderThemeIcon()}
            <span className="text-[11px] font-mono font-medium capitalize hidden sm:inline text-slate-700 dark:text-gray-300">
              {themeMode}
            </span>
          </button>

          {/* Resume CTA */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-white rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-all duration-200 shadow-md shadow-indigo-600/20 border border-indigo-400/30 hover:scale-105"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-[#111827] border border-gray-200 dark:border-gray-800 text-slate-700 dark:text-gray-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 dark:bg-[#030712]/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800/80 overflow-hidden px-4 py-6"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === link.name.toLowerCase()
                      ? 'bg-indigo-100 dark:bg-indigo-600/20 text-indigo-700 dark:text-indigo-400 border border-indigo-300 dark:border-indigo-500/30 font-semibold'
                      : 'text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-900'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-xs"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
