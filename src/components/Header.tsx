import React, { useState, useEffect, useRef } from 'react';
import { ProposalId } from '../types';
import { AGENCY_INFO } from '../data/agencyData';
import { BrandLogo } from './BrandLogo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  proposal: ProposalId;
  onOpenQuoteModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ proposal, onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const isHoveringHeaderRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Masquer la navbar s'il n'y a pas de mouvement de curseur pendant 2.5s
  useEffect(() => {
    const INACTIVITY_DELAY_MS = 2500;

    const scheduleHide = () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => {
        if (!isHoveringHeaderRef.current && !mobileMenuOpen) {
          setIsNavVisible(false);
        }
      }, INACTIVITY_DELAY_MS);
    };

    const handleActivity = () => {
      setIsNavVisible(true);
      scheduleHide();
    };

    scheduleHide();
    window.addEventListener('mousemove', handleActivity, { passive: true });
    window.addEventListener('touchstart', handleActivity, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Theme-specific styles
  const getHeaderStyles = () => {
    switch (proposal) {
      case 'editorial':
        return {
          container: isScrolled
            ? 'bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#494E4A]/10 text-[#494E4A] shadow-[0_4px_20px_-10px_rgba(73,78,74,0.08)] py-1.5'
            : 'bg-transparent text-white py-2.5',
          logoFont: 'font-vibes tracking-wide text-2xl',
          navFont: 'font-poppins text-xs uppercase tracking-[0.16em] font-normal text-current hover:text-[#896F4C]',
          cta: isScrolled
            ? 'bg-black text-white border border-black hover:bg-neutral-800 text-[11px] tracking-wider uppercase font-normal px-4 py-1.5 transition-all duration-300'
            : 'bg-white text-black border border-neutral-200 hover:bg-neutral-100 text-[11px] tracking-wider uppercase font-normal px-4 py-1.5 transition-all duration-300',
          indicator: 'bg-[#896F4C]'
        };
      case 'art-object':
        return {
          container: isScrolled
            ? 'bg-[#1D1D1D]/95 backdrop-blur-md border-b border-white/10 text-white shadow-[0_4px_30px_rgba(0,0,0,0.6)] py-3'
            : 'bg-transparent text-white py-5',
          logoFont: 'font-display-art font-extrabold tracking-tight text-lg md:text-xl text-white',
          navFont: 'font-mono text-xs uppercase tracking-[0.22em] text-neutral-300 hover:text-[#896F4C]',
          cta: 'bg-[#FAFAF8] text-[#1D1D1D] hover:bg-[#896F4C] hover:text-white text-xs tracking-wider uppercase font-semibold px-5 py-2.5 transition-all duration-300',
          indicator: 'bg-[#896F4C]'
        };
      case 'quiet-luxury':
      default:
        return {
          container: isScrolled
            ? 'bg-[#F3EEE9]/95 backdrop-blur-md border-b border-[#896F4C]/15 text-[#494E4A] shadow-[0_4px_25px_-10px_rgba(73,78,74,0.08)] py-3'
            : 'bg-transparent text-[#FAFAF8] py-5',
          logoFont: 'font-cinzel tracking-[0.25em] text-base md:text-lg font-medium',
          navFont: 'font-poppins text-xs tracking-[0.18em] uppercase text-current hover:text-[#896F4C]',
          cta: 'bg-[#896F4C] text-[#FAFAF8] hover:bg-[#494E4A] text-xs tracking-[0.18em] uppercase px-5 py-2.5 transition-all duration-300',
          indicator: 'bg-[#896F4C]'
        };
    }
  };

  const styles = getHeaderStyles();
  const isLogoLight = proposal === 'art-object' ? true : !isScrolled;

  return (
    <header
      id="main-header"
      onMouseEnter={() => {
        isHoveringHeaderRef.current = true;
        setIsNavVisible(true);
      }}
      onMouseLeave={() => {
        isHoveringHeaderRef.current = false;
      }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-5 sm:px-8 md:px-12 ${styles.container} ${
        isNavVisible || mobileMenuOpen
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center group focus:outline-none transition-transform hover:opacity-95"
          aria-label="Inspiration by RA - Accueil"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <BrandLogo
            variant={isLogoLight ? 'light' : 'dark'}
            size={isScrolled ? 'xs' : 'sm'}
            withTagline={true}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          <button
            onClick={() => scrollToSection('about')}
            className={`transition-colors py-1 relative group cursor-pointer ${styles.navFont}`}
          >
            À propos
            <span className="absolute bottom-0 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
          </button>

          <button
            onClick={() => scrollToSection('services')}
            className={`transition-colors py-1 relative group cursor-pointer ${styles.navFont}`}
          >
            Services
            <span className="absolute bottom-0 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
          </button>

          <button
            onClick={() => scrollToSection('projects')}
            className={`transition-colors py-1 relative group cursor-pointer ${styles.navFont}`}
          >
            Projets
            <span className="absolute bottom-0 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className={`transition-colors py-1 relative group cursor-pointer ${styles.navFont}`}
          >
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
          </button>
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            id="header-cta-quote"
            onClick={() => {
              if (onOpenQuoteModal) {
                onOpenQuoteModal();
              } else {
                scrollToSection('quote');
              }
            }}
            className={`cursor-pointer group flex items-center gap-2 ${styles.cta}`}
          >
            <span>Demander un devis</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-current focus:outline-none"
          aria-label="Ouvrir le menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 -mx-5 sm:-mx-8 px-6 pt-6 pb-8 bg-[#121214]/95 backdrop-blur-xl text-white border-t border-white/10 shadow-2xl flex flex-col gap-5 animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => scrollToSection('about')}
            className="text-left text-lg font-serif tracking-wider text-neutral-100 hover:text-[#C9A961] transition-colors"
          >
            01. À propos
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="text-left text-lg font-serif tracking-wider text-neutral-100 hover:text-[#C9A961] transition-colors"
          >
            02. Services
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="text-left text-lg font-serif tracking-wider text-neutral-100 hover:text-[#C9A961] transition-colors"
          >
            03. Projets
          </button>
          <button
            onClick={() => scrollToSection('quote')}
            className="text-left text-lg font-serif tracking-wider text-neutral-100 hover:text-[#C9A961] transition-colors"
          >
            04. Parlons de votre projet
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-left text-lg font-serif tracking-wider text-neutral-100 hover:text-[#C9A961] transition-colors"
          >
            05. Contact
          </button>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              scrollToSection('quote');
            }}
            className="w-full text-center py-3 bg-white text-black hover:bg-neutral-200 text-xs tracking-wider uppercase font-normal transition-all duration-300"
          >
            Demander un devis
          </button>
        </div>
      )}
    </header>
  );
};
