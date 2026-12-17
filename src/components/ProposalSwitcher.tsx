import React, { useState } from 'react';
import { ProposalId, ProposalInfo } from '../types';
import { PROPOSALS } from '../data/agencyData';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronDown, Check, Info } from 'lucide-react';

interface ProposalSwitcherProps {
  currentProposal: ProposalId;
  onSelectProposal: (id: ProposalId) => void;
}

export const ProposalSwitcher: React.FC<ProposalSwitcherProps> = ({
  currentProposal,
  onSelectProposal,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeProposal = PROPOSALS.find((p) => p.id === currentProposal) || PROPOSALS[0];

  return (
    <aside
      aria-label="Sélecteur de proposition artistique"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-84 sm:w-96 rounded-2xl bg-neutral-950/95 text-neutral-100 backdrop-blur-xl border border-neutral-800/80 p-4 shadow-2xl shadow-black/40"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800/60 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  3 Directions Artistiques
                </span>
              </div>
              <span className="text-[10px] text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded-full border border-neutral-800">
                One-Page Studio
              </span>
            </div>

            <div className="space-y-2">
              {PROPOSALS.map((prop) => {
                const isSelected = prop.id === currentProposal;
                return (
                  <button
                    key={prop.id}
                    onClick={() => {
                      onSelectProposal(prop.id);
                    }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex flex-col gap-1 border ${
                      isSelected
                        ? 'bg-neutral-900 border-neutral-600/80 text-white ring-1 ring-neutral-500/20'
                        : 'bg-transparent border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold tracking-wide">
                          {prop.name}
                        </span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <p className="text-[11px] leading-relaxed text-neutral-400">
                      {prop.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-neutral-800/60 flex items-center justify-between text-[11px] text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> Architecture commune, DA distincte
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-white underline underline-offset-2"
              >
                Réduire
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-neutral-950/90 text-neutral-100 backdrop-blur-md border border-neutral-700/80 shadow-xl shadow-black/30 hover:border-neutral-500 transition-colors group cursor-pointer"
      >
        <span className="w-2 h-2 rounded-full bg-amber-400" />
        <span className="text-xs tracking-wider uppercase font-medium">
          {activeProposal.badge}
        </span>
        <span className="text-neutral-500 text-xs font-normal">| Changer</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </motion.button>
    </aside>
  );
};
