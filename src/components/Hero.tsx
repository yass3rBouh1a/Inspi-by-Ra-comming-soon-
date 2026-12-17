import React, { useState, useEffect, useRef } from 'react';
import { ProposalId } from '../types';
import { PROJECTS, HERO_VIDEO, AGENCY_INFO } from '../data/agencyData';
import { BrandSeal } from './BrandLogo';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Film, Sliders, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

interface HeroProps {
  proposal: ProposalId;
  onExploreClick: () => void;
  onQuoteClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ proposal, onExploreClick, onQuoteClick }) => {
  const [heroMode, setHeroMode] = useState<'video' | 'slides'>('video');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-advance slides when in 'slides' mode
  useEffect(() => {
    if (heroMode !== 'slides') return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % PROJECTS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroMode]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % PROJECTS.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  // Art direction typography & colors
  const getThemeData = () => {
    switch (proposal) {
      case 'editorial':
        return {
          title: "L’élégance prend matière.",
          subtitle: "MATIÈRES • DÉCORATION • DESIGN D’INTÉRIEUR",
          description: "Des matières d’exception, des détails raffinés et des solutions décoratives pour créer des intérieurs qui vous ressemblent.",
          titleClass: "font-serif-luxury text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight text-white drop-shadow-sm",
          subClass: "font-sans-clean text-xs sm:text-sm tracking-[0.25em] uppercase text-neutral-200 font-light",
          overlayClass: "bg-black/40 backdrop-brightness-95",
          primaryBtn: "bg-[#FAF9F6] text-neutral-900 hover:bg-white text-xs tracking-[0.2em] uppercase font-medium px-7 py-3.5 transition-all duration-300",
          secondaryBtn: "border border-white/60 text-white hover:bg-white/10 text-xs tracking-[0.2em] uppercase font-medium px-7 py-3.5 transition-all duration-300",
          toggleActive: "bg-white text-neutral-900 shadow-sm",
          toggleInactive: "text-white/70 hover:text-white"
        };
      case 'art-object':
        return {
          title: "L'ESPACE SCULPTÉ.",
          subtitle: "INSPIRATION BY RA // DÉCORATION // DESIGN D'INTÉRIEUR // AMEUBLEMENT",
          titleClass: "font-display-art text-5xl sm:text-7xl lg:text-9xl font-extrabold tracking-tighter text-white uppercase",
          subClass: "font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-neutral-300",
          overlayClass: "bg-black/55 backdrop-contrast-105",
          primaryBtn: "bg-white text-black hover:bg-neutral-200 text-xs tracking-widest uppercase font-semibold px-8 py-4 transition-all duration-300",
          secondaryBtn: "border border-neutral-600 text-neutral-200 hover:border-white hover:text-white text-xs tracking-widest uppercase font-semibold px-8 py-4 transition-all duration-300",
          toggleActive: "bg-white text-black font-semibold",
          toggleInactive: "text-neutral-400 hover:text-white"
        };
      case 'quiet-luxury':
      default:
        return {
          title: "L'Épure Silencieuse.",
          subtitle: "Inspiration by RA — Décoration, Design d'Intérieur & Ameublement",
          titleClass: "font-cinzel text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[0.15em] text-[#FAF8F5]",
          subClass: "font-serif-luxury italic text-base sm:text-lg tracking-wider text-[#DCD4CA]",
          overlayClass: "bg-stone-950/45",
          primaryBtn: "bg-[#F3EFEA] text-[#1E1B18] hover:bg-white text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300",
          secondaryBtn: "border border-[#E0D7CC]/60 text-[#FAF8F5] hover:bg-white/10 text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300",
          toggleActive: "bg-[#F3EFEA] text-[#1E1B18]",
          toggleInactive: "text-[#FAF8F5]/70 hover:text-white"
        };
    }
  };

  const theme = getThemeData();

  return (
    <section
      id="hero"
      aria-label="Accueil"
      className="relative w-full h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Media Container */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        {heroMode === 'video' ? (
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              onLoadedData={() => setIsVideoLoaded(true)}
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
              poster={HERO_VIDEO.fallbackImage}
            >
              <source src={HERO_VIDEO.src} type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
            {/* Fallback image if video is not yet ready or restricted */}
            {!isVideoLoaded && (
              <img
                src={HERO_VIDEO.fallbackImage}
                alt="Intérieur minimaliste d'architecte"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
            )}
          </div>
        ) : (
          /* Slideshow Mode */
          <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={PROJECTS[currentSlide].image}
                  alt={PROJECTS[currentSlide].title}
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation arrows */}
            <div className="absolute bottom-24 right-8 z-20 hidden md:flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                aria-label="Projet précédent"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                aria-label="Projet suivant"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Artistic Overlay Gradient */}
        <div className={`absolute inset-0 transition-colors duration-700 ${theme.overlayClass}`} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center justify-center mt-12 md:mt-16">
        {/* Subtle Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`mb-4 sm:mb-6 max-w-xl ${theme.subClass}`}
        >
          {theme.subtitle}
        </motion.p>

        {/* Impactful Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`mb-5 sm:mb-6 max-w-4xl leading-tight ${theme.titleClass}`}
        >
          {theme.title}
        </motion.h1>

        {/* Description */}
        {'description' in theme && theme.description && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42 }}
            className="mb-8 sm:mb-10 max-w-2xl font-sans-clean text-sm sm:text-base text-neutral-200/90 font-light leading-relaxed"
          >
            {theme.description}
          </motion.p>
        )}

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5"
        >
          <button
            id="hero-primary-cta"
            onClick={onExploreClick}
            className={`cursor-pointer ${theme.primaryBtn}`}
          >
            Découvrir nos univers
          </button>
          <button
            id="hero-secondary-cta"
            onClick={onQuoteClick}
            className={`cursor-pointer ${theme.secondaryBtn}`}
          >
            Parlons de votre projet
          </button>
        </motion.div>
      </div>

      {/* Hero Mode Switcher (VIDEO / SLIDES) - Requirement 2 */}
      <div className="absolute bottom-8 left-6 sm:left-12 z-20 flex items-center gap-3">
        <div className="bg-black/50 backdrop-blur-md border border-white/20 p-1 rounded-full flex items-center text-[11px] uppercase tracking-wider">
          <button
            id="hero-mode-video"
            onClick={() => setHeroMode('video')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              heroMode === 'video' ? theme.toggleActive : theme.toggleInactive
            }`}
          >
            <Film className="w-3 h-3" />
            <span>Vidéo</span>
          </button>
          <button
            id="hero-mode-slides"
            onClick={() => setHeroMode('slides')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              heroMode === 'slides' ? theme.toggleActive : theme.toggleInactive
            }`}
          >
            <Sliders className="w-3 h-3" />
            <span>Slides</span>
          </button>
        </div>

        {/* Audio mute toggle when video active */}
        {heroMode === 'video' && (
          <button
            onClick={toggleSound}
            aria-label={isMuted ? "Activer l'ambiance sonore" : "Couper le son"}
            className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Brand Seal Medallion (from client's identity) in Hero */}
      {heroMode === 'video' && (
        <div
          className="absolute bottom-8 right-6 sm:right-12 z-20 hidden md:flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/15 p-2 rounded-full shadow-2xl transition-all duration-300 hover:border-white/30"
          title="Inspiration by RA • Sceau d'authenticité"
        >
          <BrandSeal
            size={72}
            variant="slate"
            interactive={true}
          />
          <div className="pr-3 text-left hidden lg:block">
            <span className="block text-[9px] uppercase tracking-[0.25em] text-white/90 font-mono">
              Label d’Atelier
            </span>
            <span className="block text-[11px] text-amber-200/90 font-serif-luxury italic">
              Décoration · Intérieur · Mobilier
            </span>
          </div>
        </div>
      )}

      {/* Slide indicator when in slides mode */}
      {heroMode === 'slides' && (
        <div className="absolute bottom-8 right-6 sm:right-12 z-20 text-white font-mono text-xs tracking-widest bg-black/40 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full">
          <span>0{currentSlide + 1}</span>
          <span className="opacity-40 mx-1.5">/</span>
          <span className="opacity-40">0{PROJECTS.length}</span>
          <span className="ml-3 text-[10px] uppercase font-sans tracking-normal opacity-70 hidden sm:inline">
            {PROJECTS[currentSlide].title}
          </span>
        </div>
      )}

      {/* Coordinates indicator (Bottom center / scroll prompt) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden lg:flex flex-col items-center text-white/60 hover:text-white transition-colors cursor-pointer" onClick={onExploreClick}>
        <span className="text-[10px] uppercase tracking-[0.3em] mb-2 font-mono">
          30°25'36"N · 09°35'53"O
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.div>
      </div>
    </section>
  );
};
