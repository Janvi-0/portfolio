import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 500);
          }, 200);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-white transition-colors duration-300"
        >
          {/* Ambient Lighting Background */}
          <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-transparent rounded-full blur-[140px]" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6 px-4">
            {/* Vercel-styled Logo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-[1px] shadow-xl shadow-indigo-500/20"
            >
              <div className="w-full h-full bg-white dark:bg-[#0B0F19] rounded-[15px] flex items-center justify-center font-mono font-bold text-xl text-indigo-600 dark:text-indigo-400">
                J
              </div>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-1"
            >
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-xs font-mono text-slate-600 dark:text-slate-400 tracking-wider">
                Software Engineer Portfolio
              </p>
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-56 h-1 bg-slate-200 dark:bg-gray-900 rounded-full overflow-hidden relative shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Progress Percentage */}
            <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
              {Math.min(progress, 100)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
