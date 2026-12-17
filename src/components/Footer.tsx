import React from 'react';
import { ProposalId } from '../types';
import { AGENCY_INFO } from '../data/agencyData';
import { BrandLogo, BrandSeal } from './BrandLogo';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  proposal: ProposalId;
}

export const Footer: React.FC<FooterProps> = ({ proposal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getFooterStyles = () => {
    switch (proposal) {
      case 'editorial':
        return {
          bg: 'bg-[#121212] text-neutral-300',
          border: 'border-neutral-800',
          logoFont: 'font-serif-luxury text-2xl font-light tracking-widest text-white',
          link: 'text-xs uppercase tracking-[0.2em] font-mono text-neutral-400 hover:text-white transition-colors',
          mutedText: 'text-neutral-500 text-xs font-sans-clean',
          btnTop: 'border border-neutral-700 text-neutral-400 hover:text-white hover:border-white'
        };
      case 'art-object':
        return {
          bg: 'bg-[#050506] text-neutral-300',
          border: 'border-neutral-900',
          logoFont: 'font-display-art text-2xl sm:text-3xl font-black uppercase text-white',
          link: 'text-xs uppercase tracking-[0.25em] font-mono text-neutral-400 hover:text-amber-400 transition-colors',
          mutedText: 'text-neutral-500 text-xs font-mono',
          btnTop: 'border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-400'
        };
      case 'quiet-luxury':
      default:
        return {
          bg: 'bg-[#1B1917] text-[#D4CBC0]',
          border: 'border-[#2C2824]',
          logoFont: 'font-cinzel text-xl tracking-[0.25em] text-[#FAF7F2]',
          link: 'text-xs font-serif-luxury tracking-widest uppercase text-[#B5A99B] hover:text-[#FAF7F2] transition-colors',
          mutedText: 'text-[#8A8073] text-xs font-sans-clean',
          btnTop: 'border border-[#38332D] text-[#B5A99B] hover:text-[#FAF7F2] hover:border-[#8C7355]'
        };
    }
  };

  const styles = getFooterStyles();

  return (
    <footer
      id="contact"
      aria-label="Informations et contacts du studio"
      className={`snap-end py-16 md:py-24 ${styles.bg} border-t ${styles.border}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Top row: Brand & Locations */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-current/10 items-start">
          <div className="md:col-span-5 space-y-5">
            <BrandLogo variant="light" size="lg" withTagline={true} />
            <p className={styles.mutedText}>
              Maison dédiée à la décoration, au design d’intérieur et à l’ameublement de haute facture. Créations résidentielles confidentielles et mobilier d’exception.
            </p>
            <div className="pt-2">
              <BrandSeal size={96} variant="slate" interactive={true} />
            </div>
          </div>

          {/* Coordinates & Founder */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest opacity-40 block mb-2">
              Bureaux & Salons Privés
            </span>
            <p className="text-sm font-sans-clean font-medium text-amber-200/90">
              {AGENCY_INFO.founder} — <span className="font-normal opacity-80">{AGENCY_INFO.founderRole}</span>
            </p>
            <p className="text-sm font-sans-clean">{AGENCY_INFO.address}</p>
            <p className="text-xs text-neutral-400 font-sans-clean">{AGENCY_INFO.officeAddress}</p>
            <p className="text-xs text-neutral-400 font-mono tracking-wider pt-1">{AGENCY_INFO.locations}</p>
            <div className="pt-2 space-y-1">
              <p className="text-sm font-sans-clean">
                <a href={`mailto:${AGENCY_INFO.email}`} className="hover:underline text-amber-200/90 font-medium">
                  {AGENCY_INFO.email}
                </a>
              </p>
              <p className="text-sm font-sans-clean">
                <a href={`tel:${AGENCY_INFO.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline">
                  {AGENCY_INFO.phone}
                </a>
              </p>
              <p className="text-xs font-mono opacity-70">
                <a href={`https://${AGENCY_INFO.website}`} target="_blank" rel="noreferrer" className="hover:underline">
                  {AGENCY_INFO.website}
                </a>
              </p>
            </div>
          </div>

          {/* Socials & Studio links */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest opacity-40 block mb-2">
              Archives & Réseaux
            </span>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`https://${AGENCY_INFO.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  {AGENCY_INFO.website}
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${AGENCY_INFO.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  @Inspiration-by-ra
                </a>
              </li>
              <li>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Mentions (from administrative stamp and letterhead) */}
        <div className="pt-8 pb-4 border-b border-current/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono opacity-50">
          <span>Capital : {AGENCY_INFO.legalInfo.capital}</span>
          <span>•</span>
          <span>RC : {AGENCY_INFO.legalInfo.rc}</span>
          <span>•</span>
          <span>IF : {AGENCY_INFO.legalInfo.if}</span>
          <span>•</span>
          <span>ICE : {AGENCY_INFO.legalInfo.ice}</span>
          <span>•</span>
          <span>TP : {AGENCY_INFO.legalInfo.tp}</span>
          <span>•</span>
          <span>Agadir, Maroc</span>
        </div>

        {/* Bottom row: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={styles.mutedText}>
            © 2026 Inspiration by RA. Tous droits réservés.
          </p>

          <button
            onClick={scrollToTop}
            className={`cursor-pointer px-4 py-2 rounded-full flex items-center gap-2 text-xs transition-colors ${styles.btnTop}`}
            aria-label="Retourner en haut de la page"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
