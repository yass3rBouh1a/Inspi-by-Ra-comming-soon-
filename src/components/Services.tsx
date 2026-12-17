import React, { useState, useRef, useEffect } from 'react';
import { ProposalId, ServiceItem } from '../types';
import { SERVICES } from '../data/agencyData';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronUp, ChevronDown } from 'lucide-react';

interface ServicesProps {
  proposal: ProposalId;
  onSelectService?: (service: ServiceItem) => void;
}

export const Services: React.FC<ServicesProps> = ({ proposal, onSelectService }) => {
  const [activeHoverIndex, setActiveHoverIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const wheelLockRef = useRef(false);
  const wheelDeltaRef = useRef(0);
  const wheelIdleTimerRef = useRef<number | null>(null);

  activeIndexRef.current = activeHoverIndex;

  const focusService = (index: number) => {
    setActiveHoverIndex(index);
    const el = listRef.current?.children[index] as HTMLElement | undefined;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  // Garde le scroll dans la section 03 tant que tous les services ne sont pas passés
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || proposal !== 'editorial') return;

    const WHEEL_THRESHOLD = 90;
    const WHEEL_COOLDOWN_MS = 450;

    const onWheel = (e: WheelEvent) => {
      const idx = activeIndexRef.current;
      const movingDown = e.deltaY > 0 && idx < SERVICES.length - 1;
      const movingUp = e.deltaY < 0 && idx > 0;

      if (!movingDown && !movingUp) {
        wheelDeltaRef.current = 0;
        return;
      }

      e.preventDefault();
      if (wheelLockRef.current) return;

      // Reset accumulator if direction changed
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
        focusService(movingDown ? idx + 1 : idx - 1);
        window.setTimeout(() => { wheelLockRef.current = false; }, WHEEL_COOLDOWN_MS);
      }
    };

    const onSectionStep = (e: Event) => {
      const custom = e as CustomEvent<{ section: string; direction: 1 | -1 }>;
      if (custom.detail?.section !== 'services') return;
      const idx = activeIndexRef.current;
      if (custom.detail.direction === 1 && idx < SERVICES.length - 1) {
        e.preventDefault();
        focusService(idx + 1);
      } else if (custom.detail.direction === -1 && idx > 0) {
        e.preventDefault();
        focusService(idx - 1);
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchStartY - e.touches[0].clientY;
      const idx = activeIndexRef.current;
      if ((dy > 8 && idx < SERVICES.length - 1) || (dy < -8 && idx > 0)) {
        e.preventDefault();
      }
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = touchStartY - e.changedTouches[0].clientY;
      const idx = activeIndexRef.current;
      if (dy > 36 && idx < SERVICES.length - 1) {
        focusService(idx + 1);
      } else if (dy < -36 && idx > 0) {
        focusService(idx - 1);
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

  const rollServices = (direction: 'up' | 'down') => {
    const nextIndex =
      direction === 'down'
        ? Math.min(SERVICES.length - 1, activeHoverIndex + 1)
        : Math.max(0, activeHoverIndex - 1);
    focusService(nextIndex);
  };

  // PROPOSITION 01 — EDITORIAL GALLERY
  if (proposal === 'editorial') {
    return (
      <section
        ref={sectionRef}
        id="services"
        aria-label="Prestations et expertises de l'Atelier"
        className="h-screen snap-start snap-always flex flex-col justify-center pt-16 pb-4 lg:pt-20 lg:pb-8 overflow-hidden bg-[#FAF9F6] text-neutral-900 border-b border-neutral-200/80"
      >
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-neutral-300 pb-3 mb-4 lg:mb-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 block mb-1">
                03 — Des matières qui font la différence
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light tracking-tight text-neutral-900">
                Nos métiers & savoir-faire
              </h2>
            </div>
            <p className="font-sans-clean text-xs sm:text-sm text-neutral-500 max-w-sm mt-2 sm:mt-0 font-normal">
              Une approche où l’esthétique, la qualité et le souci du détail se rencontrent.
            </p>
          </div>

          {/* Interactive Editorial List with Fixed Side Image Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 relative">
              {/* Roll controls */}
              <div className="flex items-center justify-between mb-2 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                <span>
                  {String(activeHoverIndex + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => rollServices('up')}
                    aria-label="Service précédent"
                    className="w-7 h-7 border border-neutral-300 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rollServices('down')}
                    aria-label="Service suivant"
                    className="w-7 h-7 border border-neutral-300 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div
                ref={listRef}
                className="max-h-[66vh] sm:max-h-[68vh] lg:max-h-[54vh] overflow-y-auto overscroll-contain pr-2 divide-y divide-neutral-200 scroll-smooth snap-y snap-proximity hide-scrollbar"
              >
                {SERVICES.map((service, index) => {
                  const isActive = activeHoverIndex === index;
                  return (
                    <div
                      key={service.number}
                      onMouseEnter={() => setActiveHoverIndex(index)}
                      onClick={() => setActiveHoverIndex(index)}
                      className={`py-5 pr-3 group cursor-pointer transition-all duration-300 snap-start border-l-2 ${
                        isActive
                          ? 'opacity-100 bg-neutral-100/80 border-neutral-900 pl-4'
                          : 'opacity-40 hover:opacity-100 border-transparent pl-2 hover:bg-neutral-100/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between mb-1.5">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-neutral-400 group-hover:text-neutral-900 transition-colors">
                            {service.number}
                          </span>
                          <h3 className="font-serif-luxury text-xl sm:text-2xl font-medium tracking-tight group-hover:translate-x-1.5 transition-transform duration-300">
                            {service.title}
                          </h3>
                        </div>
                        <ArrowRight className={`w-4 h-4 text-neutral-500 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                      </div>

                      <p className="font-sans-clean text-xs sm:text-sm leading-relaxed text-neutral-600 pl-8 max-w-xl">
                        {service.shortDesc}
                      </p>

                      {/* Deliverables tags */}
                      <div className="pl-8 mt-2.5 flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 bg-neutral-100 px-2 py-0.5"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic preview image fixed on the right */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative h-[46vh] lg:h-[54vh] max-h-[440px] w-full overflow-hidden bg-neutral-200 border border-neutral-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHoverIndex}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={SERVICES[activeHoverIndex].image}
                      alt={SERVICES[activeHoverIndex].title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <span className="font-mono text-xs uppercase tracking-widest text-white/80 block mb-1">
                        Savoir-faire {SERVICES[activeHoverIndex].number}
                      </span>
                      <p className="font-serif-luxury text-lg font-normal">
                        {SERVICES[activeHoverIndex].title}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // PROPOSITION 02 — ART OBJECT
  if (proposal === 'art-object') {
    return (
      <section
        id="services"
        aria-label="Expertises du studio d'art"
        className="py-28 md:py-40 bg-[#0B0B0C] text-white border-b border-neutral-900 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="flex items-center justify-between font-mono text-xs text-neutral-500 uppercase tracking-[0.3em] mb-16">
            <span>[ 02 / EXPERTISES ]</span>
            <span>DISCIPLINES RADICALES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Interactive Title List */}
            <div className="lg:col-span-7 space-y-4">
              {SERVICES.map((service, idx) => {
                const isHovered = activeHoverIndex === idx;
                return (
                  <div
                    key={service.number}
                    onMouseEnter={() => setActiveHoverIndex(idx)}
                    className={`p-6 sm:p-8 border transition-all duration-300 cursor-pointer ${
                      isHovered
                        ? 'border-white bg-[#141417]'
                        : 'border-neutral-900 bg-[#0F0F10] hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xl sm:text-2xl text-amber-400 font-bold">
                        {service.number}
                      </span>
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                        PHASE {idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display-art text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-neutral-400 text-sm font-sans-clean leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <div className="mt-4 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400">
                      <span>{service.deliverables[0]}</span>
                      <span className="text-amber-400 font-mono">EN SAVOIR +</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hover Floating Canvas Visualizer */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative aspect-[3/4] w-full border border-neutral-800 bg-[#121214] p-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHoverIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full h-full overflow-hidden"
                  >
                    <img
                      src={SERVICES[activeHoverIndex].image}
                      alt={SERVICES[activeHoverIndex].title}
                      className="w-full h-full object-cover filter contrast-120 grayscale-[30%]"
                    />
                    <div className="absolute inset-0 bg-neutral-950/20" />
                    <div className="absolute top-4 left-4 bg-black/80 px-3 py-1 text-xs font-mono text-white border border-neutral-700">
                      OBJET #{SERVICES[activeHoverIndex].number}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // PROPOSITION 03 — QUIET LUXURY
  return (
    <section
      id="services"
      aria-label="Services d'architecture Quiet Luxury"
      className="py-28 md:py-44 bg-[#EFE9E0] text-[#1E1B18] border-b border-[#DDD3C7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#8C7355] block mb-4">
            Prestations & Mesure
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-light tracking-[0.15em] text-[#1E1B18]">
            L’Artisanat de l’Espace
          </h2>
          <div className="w-12 h-px bg-[#8C7355]/40 mx-auto mt-6" />
        </div>

        {/* 4 Serene Horizontal Minimalist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={service.number}
              className="bg-[#F8F5EF] p-8 border border-[#E3DACF] shadow-[0_2px_15px_-8px_rgba(0,0,0,0.03)] flex flex-col justify-between group hover:border-[#8C7355] transition-all duration-500"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden mb-6 bg-[#EBE4D8]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>

                <span className="font-cinzel text-xs text-[#8C7355] tracking-widest block mb-2">
                  DISCIPLINE {service.number}
                </span>

                <h3 className="font-serif-luxury text-2xl font-normal text-[#1E1B18] mb-4 leading-snug">
                  {service.title}
                </h3>

                <p className="font-sans-clean text-xs leading-relaxed text-[#615A50] font-light mb-6">
                  {service.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E3DACF]/80 flex items-center justify-between">
                <span className="font-serif-luxury italic text-xs text-[#8C7355]">
                  Sur mesure
                </span>
                <span className="text-[11px] uppercase tracking-widest text-[#1E1B18] group-hover:translate-x-1 transition-transform">
                  Découvrir →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
