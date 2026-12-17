import React from 'react';
import { ProposalId } from '../types';
import { AGENCY_INFO, ABOUT_IMAGE } from '../data/agencyData';
import { BrandSeal } from './BrandLogo';
import { motion } from 'motion/react';

interface AboutProps {
  proposal: ProposalId;
}

export const About: React.FC<AboutProps> = ({ proposal }) => {
  if (proposal === 'editorial') {
    return (
      <section
        id="about"
        aria-label="À propos du studio"
        className="relative h-screen snap-start snap-always flex flex-col justify-center pt-16 pb-4 lg:pt-20 lg:pb-8 overflow-hidden bg-[#FAF9F6] text-neutral-900 border-b border-neutral-200/60"
      >
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-12 lg:px-16">
          {/* Header Tag / Micro-metadata */}
          <div className="flex items-center justify-between border-b border-neutral-200 pb-2 mb-3 lg:pb-3 lg:mb-5">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-neutral-500">
              02 — Notre Philosophie
            </span>
            <span className="font-serif-luxury text-xs sm:text-sm italic text-neutral-500">
              Maison fondée en {AGENCY_INFO.yearFounded}
            </span>
          </div>

          {/* Large Manifesto Statement */}
          <div className="max-w-5xl mb-3 lg:mb-6">
            <h2 className="font-serif-luxury text-xl sm:text-3xl lg:text-[2rem] xl:text-4xl font-light leading-[1.18] tracking-tight text-neutral-900">
              {AGENCY_INFO.manifesto.editorial}
            </h2>
          </div>

          {/* Editorial Double Layout: Image + Short Presentation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden bg-neutral-100 group">
                <img
                  src={ABOUT_IMAGE}
                  alt="Demeure contemporaine par Inspiration by RA"
                  className="w-full h-[170px] sm:h-[260px] lg:h-[42vh] max-h-[400px] object-cover object-center filter grayscale-[20%] transition-transform duration-700 ease-out group-hover:scale-103"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase font-mono tracking-widest text-neutral-800">
                  FIG. 00 — Étude d’ambiance & matières
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4 lg:pb-1">
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                  Notre Philosophie
                </p>
                <p className="font-sans-clean text-sm leading-relaxed text-neutral-700 font-normal">
                  Chez Inspiration by RA, nous cultivons l’art de transformer les espaces à travers une sélection de matières, de textures et de finitions.
                </p>
                <p className="font-sans-clean text-sm leading-relaxed text-neutral-700 font-normal">
                  Du parquet aux habillages muraux, en passant par les papiers peints et les moulures, nous vous accompagnons dans la création d’intérieurs harmonieux, élégants et intemporels.
                </p>
                <p className="font-serif-luxury italic text-base text-neutral-900">
                  Notre ambition : donner vie à vos inspirations.
                </p>
                <div className="pt-1">
                  <button
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    className="cursor-pointer bg-neutral-900 text-[#FAF9F6] hover:bg-neutral-800 text-xs tracking-[0.2em] uppercase font-medium px-6 py-2.5 transition-all duration-300"
                  >
                    Découvrir notre univers
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-200 space-y-1 hidden sm:block">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-600">
                  <span>DISCIPLINES</span>
                  <span className="text-neutral-900 font-sans">Décoration · Intérieur · Mobilier</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-neutral-600">
                  <span>VOCATION</span>
                  <span className="text-neutral-900 font-sans">Résidences de prestige & sur-mesure</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-neutral-600">
                  <span>GÉOGRAPHIE</span>
                  <span className="text-neutral-900 font-sans">{AGENCY_INFO.locations}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (proposal === 'art-object') {
    return (
      <section
        id="about"
        aria-label="Manifeste d'art architectural"
        className="relative py-28 md:py-40 bg-[#0B0B0C] text-neutral-100 overflow-hidden border-b border-neutral-900"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="mb-12 flex items-center justify-between font-mono text-xs text-neutral-500 uppercase tracking-[0.3em]">
            <span>[ 01 / STATEMENT ]</span>
            <span>RADICAL PURITY</span>
          </div>

          {/* Large Monumental Title */}
          <div className="mb-16 md:mb-24">
            <h2 className="font-display-art text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              L'ESPACE N'EST PAS UN DÉCOR.
            </h2>
            <p className="mt-6 font-display-art text-2xl sm:text-3xl text-neutral-400 font-light max-w-3xl leading-snug">
              C’est une sculpture habitable où chaque angle, chaque ombre et chaque texture répondent à une tension esthétique absolue.
            </p>
          </div>

          {/* Asymmetrical Floating Image Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
              <div className="p-8 border border-neutral-800 bg-[#121214]/60 backdrop-blur-md">
                <span className="text-amber-400/90 font-mono text-xs tracking-widest block mb-4">
                  // PROFIL STUDIO
                </span>
                <p className="font-sans-clean text-neutral-300 text-sm sm:text-base leading-relaxed">
                  {AGENCY_INFO.aboutBio}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border border-neutral-800 p-4">
                  <span className="block text-2xl font-mono text-white mb-1">01</span>
                  <span className="text-xs uppercase text-neutral-400 tracking-wider">Matières brutes</span>
                </div>
                <div className="border border-neutral-800 p-4">
                  <span className="block text-2xl font-mono text-white mb-1">02</span>
                  <span className="text-xs uppercase text-neutral-400 tracking-wider">Lumière sculptée</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative group">
                <div className="overflow-hidden border border-neutral-800">
                  <img
                    src={ABOUT_IMAGE}
                    alt="Intérieur architectural sculptural"
                    className="w-full h-[450px] sm:h-[580px] object-cover filter contrast-110 brightness-90 group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-white/60 pointer-events-none" />
                <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-white/60 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Quiet Luxury
  return (
    <section
      id="about"
      aria-label="Manifeste Quiet Luxury"
      className="relative py-28 md:py-44 bg-[#F2ECE4] text-[#1E1B18] border-b border-[#E2DAD0]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        {/* Centered Axial Composition */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-24">
          <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#8C7355] block mb-6">
            Maison & Philosophie
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light italic text-[#1E1B18] leading-tight mb-8">
            « L’élégance suprême réside dans l’absence d’artifice. Des volumes calmes, des matières sincères et le luxe absolu du silence. »
          </h2>
          <p className="font-sans-clean text-sm sm:text-base leading-relaxed text-[#59534A] font-light max-w-2xl mx-auto">
            {AGENCY_INFO.aboutBio}
          </p>
        </div>

        {/* Large Centered Architectural Artwork Photo */}
        <div className="relative max-w-5xl mx-auto">
          <div className="p-3 sm:p-5 bg-[#FAF7F2] shadow-sm border border-[#E5DDD2] relative">
            <img
              src={ABOUT_IMAGE}
              alt="Matières nobles, décoration et ameublement par Inspiration by RA"
              className="w-full h-[420px] sm:h-[600px] object-cover object-center"
              loading="lazy"
            />
            {/* Medallion Seal stamp on artwork */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:right-6 drop-shadow-xl hidden sm:block">
              <BrandSeal size={96} variant="slate" interactive={true} />
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between text-xs font-serif-luxury text-[#7A7165]">
            <span className="italic">Résidence d'art — Curation matières, décoration & ameublement sur mesure</span>
            <span className="tracking-widest uppercase text-[10px]">Inspiration by RA © 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};
