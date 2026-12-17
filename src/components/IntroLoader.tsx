import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface IntroLoaderProps {
  durationMs?: number;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ durationMs = 3000 }) => {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (!isVisible) return;

    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, durationMs);

    const handleQuickDismiss = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        setIsVisible(false);
      }
    };

    window.addEventListener('keydown', handleQuickDismiss);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleQuickDismiss);
    };
  }, [durationMs, isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="Chargement de l'expérience Inspiration by RA"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setIsVisible(false)}
          className="fixed inset-0 z-[100] bg-[#0D0D0F]/95 backdrop-blur-xl text-white flex flex-col items-center justify-center px-6 text-center cursor-pointer select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center max-w-md space-y-8"
          >
            {/* Logo officiel */}
            <BrandLogo variant="light" size="xl" className="[&>img]:h-24 sm:[&>img]:h-28" />

            {/* Indication flèches haut / bas */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <motion.span
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-10 h-10 rounded-lg border border-[#C9A961]/60 bg-white/5 flex items-center justify-center text-[#C9A961] shadow-[0_0_15px_rgba(201,169,97,0.18)]"
                >
                  <ArrowUp className="w-4 h-4" />
                </motion.span>
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                  className="w-10 h-10 rounded-lg border border-[#C9A961]/60 bg-white/5 flex items-center justify-center text-[#C9A961] shadow-[0_0_15px_rgba(201,169,97,0.18)]"
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.span>
              </div>

              <p className="font-serif-luxury text-lg sm:text-xl font-light text-neutral-100 leading-snug">
                Utilisez les flèches <span className="text-[#C9A961]">haut</span> et{' '}
                <span className="text-[#C9A961]">bas</span> de votre clavier
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                ou faites défiler pour naviguer de section en section
              </p>
            </div>

            {/* Barre de progression discrète */}
            <div className="w-44 h-px bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: durationMs / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="w-full h-full bg-[#C9A961]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
