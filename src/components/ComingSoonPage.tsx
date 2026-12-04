import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { AGENCY_INFO, HERO_VIDEO } from '../data/agencyData';
import { BrandLogo, BrandSeal } from './BrandLogo';

import cozyHeroFallback from '../assets/images/cozy_coming_soon_hero_1796401328041.jpg';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ComingSoonPage: React.FC = () => {
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem('inspiration_by_ra_private_invite');
    } catch {
      return null;
    }
  });

  const videoRef = useRef<HTMLVideoElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_REGEX.test(cleaned)) {
      setError('Veuillez indiquer une adresse e-mail valide.');
      return;
    }
    setError(null);
    setSubmittedEmail(cleaned);
    try {
      window.localStorage.setItem('inspiration_by_ra_private_invite', cleaned);
    } catch {
      // Ignore storage restrictions
    }
    setEmail('');
  };

  return (
    <div className="relative w-full h-dvh min-h-[620px] overflow-hidden bg-[#1D1B18] text-[#FAF8F5] select-none flex flex-col justify-between">
      {/* FULL-BLEED CINEMATIC BACKDROP — Same quiet-luxury atmosphere as original Hero */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setIsVideoReady(true)}
          poster={cozyHeroFallback}
          className={`w-full h-full object-cover object-center scale-[1.03] transition-opacity duration-1000 ${
            isVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={HERO_VIDEO.src} type="video/mp4" />
        </video>

        {/* Warm cozy generated editorial fallback & initial poster */}
        {!heroImgFailed ? (
          <img
            src={cozyHeroFallback}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.02] transition-opacity duration-1000 ${
              isVideoReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#2B2723] via-[#1E1B18] to-[#141210]" />
        )}

        {/* Measured warm quiet-luxury scrim for serene legibility */}
        <div className="absolute inset-0 bg-[#1B1815]/52" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#161412]/55 via-transparent to-[#161412]/72" />
      </div>

      {/* TOP: Pure Brand Signature — Zero navigation links, zero distractions */}
      <header className="relative z-10 w-full px-6 sm:px-12 pt-7 sm:pt-10 flex items-center justify-between">
        <div className="hidden md:block w-44 text-[11px] font-poppins tracking-[0.22em] uppercase text-[#E6DDD1]/70">
          Agadir · Maroc
        </div>

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto"
        >
          <BrandLogo variant="light" size="md" withTagline={true} />
        </motion.div>

        <div className="hidden md:flex w-44 justify-end">
          <span className="text-[11px] font-poppins tracking-[0.22em] uppercase text-[#E6DDD1]/70">
            Maison d’Intérieur
          </span>
        </div>
      </header>

      {/* CENTER: Hushed, Absolute-Luxury Statement & Private Invitation */}
      <main className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-luxury italic text-base sm:text-xl tracking-[0.06em] text-[#E6DDD1]/90"
        >
          Bientôt disponible
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-5 font-serif-luxury font-light text-[#FAF8F5] text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.06] tracking-[0.01em] [text-wrap:balance]"
        >
          L’Épure Silencieuse.
        </motion.h1>

        {/* Fine Warm Taupe architectural hairline */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="my-6 sm:my-7 w-14 h-px bg-[#C7B092]/70"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg font-sans-clean font-light text-sm sm:text-[15px] leading-[1.85] tracking-[0.02em] text-[#F3EEE9]/85"
        >
          Notre nouvelle maison digitale est en cours de création. Décoration, design d’intérieur
          et ameublement sur mesure.
        </motion.p>

        {/* Whisper-quiet Private Invitation Line */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 sm:mt-11 w-full max-w-md"
        >
          {submittedEmail ? (
            <div className="py-3 border-b border-[#C7B092]/45 flex items-center justify-center gap-3 text-sm font-sans-clean text-[#FAF8F5]">
              <Check className="w-4 h-4 text-[#D8C3A5] shrink-0" aria-hidden="true" />
              <span className="font-light tracking-wide">
                Invitation réservée pour <span className="font-normal">{submittedEmail}</span>
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="w-full">
              <div className="flex items-center border-b border-[#FAF8F5]/35 focus-within:border-[#D8C3A5] transition-colors duration-300 pb-2">
                <label htmlFor="private-invite-email" className="sr-only">
                  Votre adresse e-mail pour être averti de l’ouverture
                </label>
                <input
                  id="private-invite-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Votre adresse e-mail"
                  className="flex-1 bg-transparent text-sm font-sans-clean font-light tracking-[0.04em] text-[#FAF8F5] placeholder:text-[#FAF8F5]/50 focus:outline-none py-2 pr-3 select-text"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 py-2 pl-4 text-[11px] font-poppins tracking-[0.22em] uppercase text-[#FAF8F5] hover:text-[#D8C3A5] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5]"
                >
                  <span>Être averti</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-2.5 text-xs text-[#F2C6BD] font-sans-clean font-light">
                  {error}
                </p>
              )}
            </form>
          )}
        </motion.div>
      </main>

      {/* BOTTOM: Quiet Coordinates & Official Seal */}
      <footer className="relative z-10 w-full px-6 sm:px-12 pb-6 sm:pb-9 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans-clean tracking-[0.14em] text-[#E6DDD1]/75">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
          <a
            href={`mailto:${AGENCY_INFO.email}`}
            className="hover:text-[#FAF8F5] transition-colors"
          >
            {AGENCY_INFO.email}
          </a>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <a
            href={`tel:${AGENCY_INFO.phone.replace(/[^0-9+]/g, '')}`}
            className="hover:text-[#FAF8F5] transition-colors"
          >
            {AGENCY_INFO.phone}
          </a>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          <a
            href={AGENCY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-[0.2em] hover:text-[#FAF8F5] transition-colors"
          >
            WhatsApp
          </a>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <a
            href={AGENCY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-[0.2em] hover:text-[#FAF8F5] transition-colors"
          >
            Instagram
          </a>
          <div className="hidden md:block ml-2 opacity-90">
            <BrandSeal size={54} variant="charcoal" />
          </div>
        </div>
      </footer>
    </div>
  );
};
