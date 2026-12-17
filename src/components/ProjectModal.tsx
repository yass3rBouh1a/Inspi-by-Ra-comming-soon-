import React from 'react';
import { ProjectItem, ProposalId } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, Maximize2, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onQuoteFromProject?: () => void;
  proposal: ProposalId;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onQuoteFromProject,
  proposal
}) => {
  if (!project) return null;

  const isArt = proposal === 'art-object';
  const isQuiet = proposal === 'quiet-luxury';

  const modalBg = isArt
    ? 'bg-[#0E0E10] text-white border-neutral-800'
    : isQuiet
    ? 'bg-[#F5F1EB] text-[#1E1B18] border-[#D8CFC2]'
    : 'bg-[#FAF9F6] text-neutral-900 border-neutral-200';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto border shadow-2xl ${modalBg} p-6 sm:p-10 md:p-12`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Info */}
          <div className="border-b border-current/10 pb-6 mb-8">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono opacity-60 mb-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {project.location}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {project.year}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5" /> {project.surface}
              </span>
              <span>·</span>
              <span className="uppercase">{project.type}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-light tracking-tight">
              {project.title}
            </h2>
          </div>

          {/* Dual High-Res Photography */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            {project.secondaryImage && (
              <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                <img
                  src={project.secondaryImage}
                  alt={`${project.title} - vue secondaire`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Description & Materials */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-4 border-t border-current/10">
            <div className="md:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest opacity-50 block">
                Parti Architectural
              </span>
              <p className="font-sans-clean text-sm sm:text-base leading-relaxed opacity-90">
                {project.description}
              </p>
            </div>

            <div className="md:col-span-4 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest opacity-50 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Matériaux & Finitions
              </span>
              <ul className="space-y-1.5 text-xs font-serif-luxury italic">
                {project.materials.map((mat) => (
                  <li key={mat} className="opacity-80">
                    — {mat}
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <button
                  onClick={() => {
                    onClose();
                    if (onQuoteFromProject) onQuoteFromProject();
                  }}
                  className="w-full text-center py-3 px-4 bg-current text-inverted font-mono text-xs uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    backgroundColor: isArt ? '#fff' : isQuiet ? '#1E1B18' : '#121212',
                    color: isArt ? '#000' : isQuiet ? '#FAF8F5' : '#FAF9F6'
                  }}
                >
                  Étudier un projet équivalent
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
