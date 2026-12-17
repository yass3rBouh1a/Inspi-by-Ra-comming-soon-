import React, { useState } from 'react';
import { ProposalId, QuoteFormData } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Send, ArrowRight } from 'lucide-react';

interface QuoteSectionProps {
  proposal: ProposalId;
}

const PROJECT_TYPES = [
  'Projet Global (Design d’Intérieur + Décoration + Ameublement)',
  'Design d’Intérieur & Architecture Spatiale',
  'Décoration, Curation Matières & Textiles d’Éditeurs',
  'Ameublement Exclusif & Mobilier sur Mesure'
];

const BUDGET_TIERS = [
  '150 000 MAD — 300 000 MAD',
  '300 000 MAD — 600 000 MAD',
  '600 000 MAD — 1 000 000 MAD',
  '> 1 000 000 MAD'
];

export const QuoteSection: React.FC<QuoteSectionProps> = ({ proposal }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_TIERS[1],
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const getThemeStyles = () => {
    switch (proposal) {
      case 'editorial':
        return {
          sectionBg: 'bg-[#FAF9F6] text-neutral-900 border-b border-neutral-200/80',
          titleFont: 'font-serif-luxury text-3xl sm:text-4xl font-light tracking-tight',
          subtitleFont: 'font-mono text-xs uppercase tracking-[0.25em] text-neutral-500',
          input: 'w-full bg-transparent border-b border-neutral-300 focus:border-neutral-900 px-0 py-1.5 text-sm outline-none transition-colors font-sans-clean placeholder:text-neutral-400',
          label: 'font-mono text-[10px] uppercase tracking-widest text-neutral-500 block mb-0.5',
          select: 'w-full bg-transparent border-b border-neutral-300 focus:border-neutral-900 px-0 py-1.5 text-sm outline-none cursor-pointer font-sans-clean',
          btn: 'w-full sm:w-auto bg-neutral-900 text-[#FAF9F6] hover:bg-neutral-800 text-xs tracking-[0.2em] uppercase font-medium px-8 py-2.5 transition-all duration-300'
        };
      case 'art-object':
        return {
          sectionBg: 'bg-[#0B0B0C] text-white border-b border-neutral-900',
          titleFont: 'font-display-art text-4xl sm:text-6xl font-extrabold uppercase tracking-tight',
          subtitleFont: 'font-mono text-xs text-neutral-500 uppercase tracking-[0.3em]',
          input: 'w-full bg-[#121214] border border-neutral-800 focus:border-white px-4 py-3.5 text-sm sm:text-base outline-none transition-colors text-white font-mono placeholder:text-neutral-600',
          label: 'font-mono text-[11px] uppercase tracking-widest text-neutral-400 block mb-2',
          select: 'w-full bg-[#121214] border border-neutral-800 focus:border-white px-4 py-3.5 text-sm sm:text-base outline-none cursor-pointer text-white font-mono',
          btn: 'w-full sm:w-auto bg-white text-black hover:bg-neutral-200 text-xs tracking-widest uppercase font-semibold px-10 py-4 transition-all duration-300'
        };
      case 'quiet-luxury':
      default:
        return {
          sectionBg: 'bg-[#F2ECE4] text-[#1E1B18] border-b border-[#E2DAD0]',
          titleFont: 'font-cinzel text-3xl sm:text-5xl font-light tracking-[0.15em]',
          subtitleFont: 'font-cinzel text-xs uppercase tracking-[0.3em] text-[#8C7355]',
          input: 'w-full bg-transparent border-b border-[#D8CFC2] focus:border-[#8C7355] px-0 py-3.5 text-sm sm:text-base outline-none transition-colors text-[#1E1B18] font-sans-clean placeholder:text-[#9E9588]',
          label: 'font-serif-luxury italic text-xs text-[#7A7165] block mb-1 tracking-wider',
          select: 'w-full bg-transparent border-b border-[#D8CFC2] focus:border-[#8C7355] px-0 py-3.5 text-sm sm:text-base outline-none cursor-pointer text-[#1E1B18] font-sans-clean',
          btn: 'w-full sm:w-auto bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#38332C] text-xs tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300'
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <section
      id="quote"
      aria-label="Demande de devis et contact"
      className={`min-h-screen lg:h-screen snap-start snap-always flex flex-col justify-start lg:justify-center pt-20 pb-6 lg:pt-20 lg:pb-6 overflow-hidden ${styles.sectionBg}`}
    >
      <div className="max-w-5xl mx-auto w-full px-6 sm:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-5">
          <span className={`${styles.subtitleFont} block mb-1.5`}>
            05 — Donnons vie à vos envies
          </span>
          <h2 className={`${styles.titleFont} leading-tight`}>
            Parlons de votre projet.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 font-sans-clean leading-relaxed">
            Une idée, une envie ou un projet d’aménagement ? Notre équipe vous accompagne dans le choix des matières et des solutions adaptées à votre intérieur.
          </p>
          <div className="mt-2.5 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-[#896F4C]">
            <a href="tel:+212528230632" className="hover:underline flex items-center gap-1.5">
              <span>Tél : +212 (0) 5 28 23 06 32</span>
            </a>
            <span className="opacity-40">•</span>
            <a href="mailto:inspirationbyra@gmail.com" className="hover:underline flex items-center gap-1.5">
              <span>inspirationbyra@gmail.com</span>
            </a>
            <span className="opacity-40 hidden sm:inline">•</span>
            <span className="opacity-75 hidden sm:inline">Agadir, Maroc</span>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-12 sm:p-16 border border-neutral-300/60 bg-black/5 backdrop-blur-sm rounded-none space-y-6"
              >
                <div className="w-12 h-12 rounded-full border border-neutral-900 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-neutral-900" />
                </div>
                <h3 className="font-serif-luxury text-3xl font-light">
                  Demande transmise avec succès
                </h3>
                <p className="font-sans-clean text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Notre direction d’atelier a bien pris connaissance de votre projet. Un associé prendra attache avec vous dans les 24 heures en toute discrétion.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs font-mono uppercase tracking-widest underline underline-offset-4 opacity-70 hover:opacity-100"
                >
                  Envoyer une autre demande
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Row 1: Nom & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="quote-name" className={styles.label}>
                      Nom et prénom *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex. Salma El Idrissi"
                      className={styles.input}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-email" className={styles.label}>
                      Adresse e-mail *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="salma@domaine.ma"
                      className={styles.input}
                    />
                  </div>
                </div>

                {/* Row 2: Téléphone & Type de projet */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="quote-phone" className={styles.label}>
                      Téléphone *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+212 6 00 00 00 00"
                      className={styles.input}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-type" className={styles.label}>
                      Type de projet *
                    </label>
                    <select
                      id="quote-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className={styles.select}
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-neutral-900 text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Budget tier */}
                <div>
                  <label htmlFor="quote-budget" className={styles.label}>
                    Budget estimé
                  </label>
                  <select
                    id="quote-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className={styles.select}
                  >
                    {BUDGET_TIERS.map((b) => (
                      <option key={b} value={b} className="bg-neutral-900 text-white">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Row 4: Message */}
                <div>
                  <label htmlFor="quote-message" className={styles.label}>
                    Parlez-nous de votre projet
                  </label>
                  <textarea
                    id="quote-message"
                    rows={2}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Localisation, superficie approximative, calendrier envisagé et vision esthétique..."
                    className={`${styles.input} resize-none`}
                  />
                </div>

                {/* Privacy disclaimer & CTA */}
                <div className="pt-2.5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-current/10">
                  <span className="text-[11px] text-neutral-500 font-sans-clean">
                    Données traitées sous strict secret professionnel.
                  </span>

                  <button
                    id="quote-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className={`cursor-pointer group flex items-center justify-center gap-3 ${styles.btn}`}
                  >
                    <span>{isSubmitting ? 'Transmission...' : 'Envoyer ma demande'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
