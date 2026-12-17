import React, { useState, useRef, useEffect } from 'react';
import { ProposalId, ProjectItem } from '../types';
import { PROJECTS } from '../data/agencyData';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Eye, ArrowUpRight, Sparkles } from 'lucide-react';

interface ProjectsGalleryProps {
  proposal: ProposalId;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  proposal,
  onSelectProject,
}) => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const wheelLockRef = useRef(false);
  const wheelDeltaRef = useRef(0);
  const wheelIdleTimerRef = useRef<number | null>(null);

  activeIndexRef.current = activeProjectIndex;

  // Garde le scroll sur la galerie tant que tous les projets ne sont pas passés
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || proposal !== 'editorial') return;

    const WHEEL_THRESHOLD = 90;
    const WHEEL_COOLDOWN_MS = 450;

    const onWheel = (e: WheelEvent) => {
      const idx = activeIndexRef.current;
      const movingDown = e.deltaY > 0 && idx < PROJECTS.length - 1;
      const movingUp = e.deltaY < 0 && idx > 0;

      if (!movingDown && !movingUp) {
        wheelDeltaRef.current = 0;
        return;
      }

      e.preventDefault();
      if (wheelLockRef.current) return;

      if ((wheelDeltaRef.current > 0 && e.deltaY < 0) || (wheelDeltaRef.current < 0 && e.deltaY > 0)) {
        wheelDeltaRef.current = 0;
      }
      wheelDeltaRef.current += e.deltaY;

      if (wheelIdleTimerRef.current) window.clearTimeout(wheelIdleTimerRef.current);
      wheelIdleTimerRef.current = window.setTimeout(() => {
        wheelDeltaRef.current = 0;
      }, 250);

      if (Math.abs(wheelDeltaRef.current) >= WHEEL_THRESHOLD) {
        wheelDeltaRef.current = 0;
        wheelLockRef.current = true;
        const target = movingDown ? idx + 1 : idx - 1;
        setActiveProjectIndex(target);
        const card = scrollContainerRef.current?.children[target] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        window.setTimeout(() => { wheelLockRef.current = false; }, WHEEL_COOLDOWN_MS);
      }
    };

    const onSectionStep = (e: Event) => {
      const custom = e as CustomEvent<{ section: string; direction: 1 | -1 }>;
      if (custom.detail?.section !== 'projects') return;
      const idx = activeIndexRef.current;
      if (custom.detail.direction === 1 && idx < PROJECTS.length - 1) {
        e.preventDefault();
        const target = idx + 1;
        setActiveProjectIndex(target);
        const card = scrollContainerRef.current?.children[target] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      } else if (custom.detail.direction === -1 && idx > 0) {
        e.preventDefault();
        const target = idx - 1;
        setActiveProjectIndex(target);
        const card = scrollContainerRef.current?.children[target] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchStartY - e.touches[0].clientY;
      const idx = activeIndexRef.current;
      if ((dy > 8 && idx < PROJECTS.length - 1) || (dy < -8 && idx > 0)) {
        e.preventDefault();
      }
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = touchStartY - e.changedTouches[0].clientY;
      const idx = activeIndexRef.current;
      if (dy > 36 && idx < PROJECTS.length - 1) {
        const target = idx + 1;
        setActiveProjectIndex(target);
        const card = scrollContainerRef.current?.children[target] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      } else if (dy < -36 && idx > 0) {
        const target = idx - 1;
        setActiveProjectIndex(target);
        const card = scrollContainerRef.current?.children[target] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
    };

    section.addEventListener('wheel', onWheel, { passive: false });
    section.addEventListener('touchstart', onTouchStart, { passive: true });
    section.addEventListener('touchmove', onTouchMove, { passive: false });
    section.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('section-step', onSectionStep);
    return () => {
      section.removeEventListener('wheel', onWheel);
      section.removeEventListener('touchstart', onTouchStart);
      section.removeEventListener('touchmove', onTouchMove);
      section.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('section-step', onSectionStep);
      if (wheelIdleTimerRef.current) window.clearTimeout(wheelIdleTimerRef.current);
    };
  }, [proposal]);

  const activeProject = PROJECTS[activeProjectIndex];

  const nextProject = () => {
    setActiveProjectIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const prevProject = () => {
    setActiveProjectIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const scrollSlider = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -480 : 480;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // PROPOSITION 01 — EDITORIAL GALLERY (Horizontal Curated Showcase)
  if (proposal === 'editorial') {
    return (
      <section
        ref={sectionRef}
        id="projects"
        aria-label="Galerie des projets de l'Atelier"
        className="h-screen snap-start snap-always flex flex-col justify-center pt-16 pb-4 lg:pt-20 lg:pb-6 bg-[#FAF9F6] text-neutral-900 border-b border-neutral-200/80 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-300 pb-3 mb-4 lg:mb-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 block mb-1">
                04 — De l’inspiration à la réalité
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light tracking-tight text-neutral-900">
                Sélection de réalisations
              </h2>
              <p className="mt-1.5 font-sans-clean text-xs sm:text-sm text-neutral-600 max-w-xl">
                <span className="font-medium text-neutral-900">Un intérieur élégant et chaleureux :</span>{' '}
                Un équilibre subtil entre matières naturelles, textures modernes et détails raffinés.
              </p>
            </div>
            <div className="flex items-center gap-4 mt-6 md:mt-0">
              <span className="text-xs font-mono text-neutral-400">
                {activeProjectIndex + 1} / {PROJECTS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={prevProject}
                  aria-label="Projet précédent"
                  className="w-10 h-10 border border-neutral-300 hover:border-neutral-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextProject}
                  aria-label="Projet suivant"
                  className="w-10 h-10 border border-neutral-300 hover:border-neutral-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Large Focal Showcase + Right Column with Project Index Underneath */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            {/* Left: Large Focal Image */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="cursor-pointer group relative overflow-hidden bg-neutral-100 h-full"
                  onClick={() => onSelectProject(activeProject)}
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-[190px] sm:h-[260px] lg:h-[60vh] max-h-[540px] object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/95 text-neutral-900 px-5 py-2.5 text-xs font-mono uppercase tracking-widest flex items-center gap-2 shadow-lg">
                      <Eye className="w-3.5 h-3.5" /> Explorer l'ouvrage
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Project Details + Index des Projets underneath */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
                      <span>{activeProject.location}</span>
                      <span>—</span>
                      <span>{activeProject.year}</span>
                    </div>

                    <h3 className="font-serif-luxury text-2xl sm:text-3xl text-neutral-900 leading-tight">
                      {activeProject.title}
                    </h3>

                    <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-neutral-500 bg-neutral-100 px-2.5 py-1">
                      {activeProject.type}
                    </span>

                    <p className="font-sans-clean text-xs sm:text-sm leading-relaxed text-neutral-600 pt-1">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-200">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block mb-1.5">
                      Matériaux Signature
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.materials.map((m) => (
                        <span key={m} className="text-xs font-serif-luxury italic text-neutral-700">
                          {m} ·
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => onSelectProject(activeProject)}
                      className="mt-4 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-neutral-600 transition-colors cursor-pointer"
                    >
                      <span>Découvrir la réalisation →</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Horizontal Editorial Filmstrip / Thumbnails under Project Details */}
              <div className="pt-3 border-t border-neutral-200">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    Index des Projets
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => scrollSlider('left')}
                      className="p-0.5 text-neutral-400 hover:text-neutral-900 cursor-pointer"
                      aria-label="Faire défiler la liste vers la gauche"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => scrollSlider('right')}
                      className="p-0.5 text-neutral-400 hover:text-neutral-900 cursor-pointer"
                      aria-label="Faire défiler la liste vers la droite"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div
                  ref={scrollContainerRef}
                  className="flex gap-2 overflow-x-auto overscroll-contain pb-1 hide-scrollbar scroll-smooth"
                >
                  {PROJECTS.map((proj, idx) => {
                    const isCurrent = idx === activeProjectIndex;
                    return (
                      <div
                        key={proj.id}
                        onMouseEnter={() => setActiveProjectIndex(idx)}
                        onClick={() => setActiveProjectIndex(idx)}
                        className={`shrink-0 w-24 sm:w-28 cursor-pointer group transition-all duration-300 p-1 border ${
                          isCurrent
                            ? 'opacity-100 bg-neutral-100/90 border-neutral-900/30'
                            : 'opacity-40 hover:opacity-100 border-transparent hover:bg-neutral-100/50'
                        }`}
                      >
                        <div className="relative aspect-[16/9] overflow-hidden mb-1 bg-neutral-200">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {isCurrent && (
                            <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-neutral-900" />
                          )}
                        </div>
                        <div className="flex items-baseline justify-between gap-1">
                          <span className="font-serif-luxury text-[11px] font-medium text-neutral-900 truncate">
                            {proj.title}
                          </span>
                          <span className="font-mono text-neutral-400 text-[9px] shrink-0">
                            {proj.year}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // PROPOSITION 02 — ART OBJECT (Contemporary Monograph / Monumental Gallery)
  if (proposal === 'art-object') {
    return (
      <section
        id="projects"
        aria-label="Portfolio expérimental d'architecture"
        className="py-28 md:py-40 bg-[#0B0B0C] text-white border-b border-neutral-900"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="flex items-center justify-between font-mono text-xs text-neutral-500 uppercase tracking-[0.3em] mb-12">
            <span>[ 03 / PORTFOLIO ]</span>
            <span>OEUVRES HABITABLES</span>
          </div>

          <div className="mb-16">
            <h2 className="font-display-art text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-none">
              MONOGRAPHIE SPATIALE
            </h2>
          </div>

          {/* Asymmetric Fullscreen Card Gallery */}
          <div className="space-y-24">
            {PROJECTS.map((project, index) => (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-neutral-800/80 pt-12 group"
              >
                <div className="lg:col-span-4 space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-4xl sm:text-5xl text-neutral-500 font-bold group-hover:text-white transition-colors">
                      0{index + 1}
                    </span>
                    <span className="h-px flex-1 bg-neutral-800" />
                    <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
                      {project.year}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display-art text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-neutral-400 mt-2">
                      {project.type} — {project.location}
                    </p>
                  </div>

                  <p className="font-sans-clean text-sm text-neutral-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-3 border border-neutral-700 bg-neutral-900/80 px-5 py-3 text-xs font-mono uppercase tracking-widest hover:border-white hover:bg-white hover:text-black transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Fiche technique</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div
                  className="lg:col-span-8 cursor-pointer overflow-hidden border border-neutral-800 relative bg-neutral-900"
                  onClick={() => onSelectProject(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[400px] sm:h-[520px] object-cover filter contrast-110 grayscale-[20%] group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 font-mono text-xs text-white border border-neutral-700">
                    {project.surface}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // PROPOSITION 03 — QUIET LUXURY (Timeless Architectural Sanctuary)
  return (
    <section
      id="projects"
      aria-label="Projets d'architecture d'intérieur haut de gamme"
      className="py-28 md:py-44 bg-[#F2ECE4] text-[#1E1B18] border-b border-[#E2DAD0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E2DAD0] pb-8 mb-16">
          <div>
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#8C7355] block mb-3">
              Archives & Réalisations
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-light tracking-[0.12em] text-[#1E1B18]">
              Demeures d’Exception
            </h2>
          </div>
          <p className="font-serif-luxury italic text-sm text-[#70675B] max-w-sm mt-4 md:mt-0">
            Une collection de lieux singuliers où chaque détail résonne avec la matière vivante.
          </p>
        </div>

        {/* Large Slider with warm serene aesthetic */}
        <div className="relative">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#FAF7F2] border border-[#E0D8CC] shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full cursor-pointer group"
                onClick={() => onSelectProject(activeProject)}
              >
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-white max-w-xl">
                  <span className="font-cinzel text-xs uppercase tracking-[0.25em] text-[#D8C7B0] block mb-2">
                    {activeProject.type} · {activeProject.year}
                  </span>
                  <h3 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF8F5] mb-2">
                    {activeProject.title}
                  </h3>
                  <p className="font-sans-clean text-xs sm:text-sm text-neutral-200 font-light max-w-md hidden sm:block">
                    {activeProject.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls below the image */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-[#E2DAD0]">
            <div className="flex items-center gap-6">
              <span className="font-cinzel text-xs text-[#8C7355] tracking-widest">
                PROJET {activeProjectIndex + 1} DE {PROJECTS.length}
              </span>
              <span className="text-xs font-serif-luxury italic text-[#6B6255]">
                {activeProject.location} — {activeProject.surface}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => onSelectProject(activeProject)}
                className="text-xs font-cinzel uppercase tracking-[0.2em] text-[#1E1B18] hover:text-[#8C7355] transition-colors border-b border-current pb-0.5"
              >
                Voir les détails de l'ouvrage
              </button>
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={prevProject}
                  aria-label="Projet précédent"
                  className="w-10 h-10 border border-[#D5CCC0] text-[#1E1B18] hover:border-[#1E1B18] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextProject}
                  aria-label="Projet suivant"
                  className="w-10 h-10 border border-[#D5CCC0] text-[#1E1B18] hover:border-[#1E1B18] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
