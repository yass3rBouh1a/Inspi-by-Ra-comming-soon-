import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { BrandSeal } from './BrandLogo';

/* ============================================================================
 * CONFIGURATION — Timing & Couleurs ajustables
 * ========================================================================== */
export const SCROLL_THRESHOLD = 300;

export const TIMING = {
  collapseMs: 500,
  flipMs: 500,
  easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
  sealSpinSec: 20,
  arcsCycleSec: 1.8,
  arcsHoverCycleSec: 0.9,
  arcsStaggerMs: 150,
} as const;

export const COLORS = {
  gold: '#C9A961',
  goldBorder: 'rgba(201, 169, 97, 0.45)',
  goldBorderHover: 'rgba(201, 169, 97, 0.85)',
  goldGlow: '0 0 18px rgba(201, 169, 97, 0.38)',
  glassBg: 'rgba(10, 10, 12, 0.58)',
  textPrimary: 'rgba(255, 255, 255, 0.92)',
  textSubtitle: '#C9A961',
} as const;

interface BackToTopBadgeProps {
  /** Affiche la pilule d'origine dans le Hero (masquée si mode slides) */
  showInHero?: boolean;
}

export const BackToTopBadge: React.FC<BackToTopBadgeProps> = ({ showInHero = true }) => {
  const [isFloating, setIsFloating] = useState(false);
  const [isTextHidden, setIsTextHidden] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstRectRef = useRef<DOMRect | null>(null);
  const wasFloatingRef = useRef(false);
  const collapseTimerRef = useRef<number | null>(null);

  // Détection mobile & prefers-reduced-motion
  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMedia = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };
    updateMedia();

    mobileQuery.addEventListener('change', updateMedia);
    motionQuery.addEventListener('change', updateMedia);
    return () => {
      mobileQuery.removeEventListener('change', updateMedia);
      motionQuery.removeEventListener('change', updateMedia);
    };
  }, []);

  // Écoute du scroll optimisée via requestAnimationFrame
  useEffect(() => {
    let rafId: number | null = null;

    const checkScroll = () => {
      rafId = null;
      const shouldFloat = window.scrollY > SCROLL_THRESHOLD;

      if (shouldFloat !== wasFloatingRef.current) {
        if (collapseTimerRef.current) {
          window.clearTimeout(collapseTimerRef.current);
          collapseTimerRef.current = null;
        }

        if (shouldFloat) {
          // ÉTAPE 1 : Réduction du texte puis capture FLIP vers le coin bas-droit
          setIsTextHidden(true);

          const delay = prefersReducedMotion || isMobile || !showInHero ? 0 : 180;
          collapseTimerRef.current = window.setTimeout(() => {
            if (buttonRef.current && !prefersReducedMotion && !isMobile && showInHero) {
              firstRectRef.current = buttonRef.current.getBoundingClientRect();
            } else {
              firstRectRef.current = null;
            }
            wasFloatingRef.current = true;
            setIsFloating(true);
          }, delay);
        } else {
          // RETOUR EN HAUT : capture FLIP depuis fixed vers la position Hero puis redéploiement
          if (buttonRef.current && !prefersReducedMotion && !isMobile && showInHero) {
            firstRectRef.current = buttonRef.current.getBoundingClientRect();
          } else {
            firstRectRef.current = null;
          }
          wasFloatingRef.current = false;
          setIsFloating(false);

          collapseTimerRef.current = window.setTimeout(() => {
            setIsTextHidden(false);
          }, prefersReducedMotion ? 0 : 150);
        }
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(checkScroll);
      }
    };

    checkScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (collapseTimerRef.current) window.clearTimeout(collapseTimerRef.current);
    };
  }, [isMobile, prefersReducedMotion, showInHero]);

  // ÉTAPE 2 : Animation FLIP entre la position Hero et fixed bottom-right
  useLayoutEffect(() => {
    const el = buttonRef.current;
    const firstRect = firstRectRef.current;
    if (!el || !firstRect || prefersReducedMotion) return;

    const lastRect = el.getBoundingClientRect();
    if (lastRect.width === 0 || lastRect.height === 0) {
      firstRectRef.current = null;
      return;
    }

    const dx = firstRect.left - lastRect.left;
    const dy = firstRect.top - lastRect.top;

    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
      firstRectRef.current = null;
      return;
    }

    el.style.transition = 'none';
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;

    // Force reflow pour appliquer l'état initial avant la transition
    el.getBoundingClientRect();

    el.style.transition = `transform ${TIMING.flipMs}ms ${TIMING.easing}`;
    el.style.transform = 'translate3d(0, 0, 0)';

    const cleanup = window.setTimeout(() => {
      if (buttonRef.current) {
        buttonRef.current.style.transition = '';
        buttonRef.current.style.transform = '';
      }
      firstRectRef.current = null;
    }, TIMING.flipMs + 30);

    return () => window.clearTimeout(cleanup);
  }, [isFloating, prefersReducedMotion]);

  const handleBackToTop = () => {
    if (!isFloating) return;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  // Sur mobile ou si masqué dans le Hero (ex: mode slides), n'afficher que lorsqu'on a scrollé
  if (!isFloating && (!showInHero || isMobile)) {
    return null;
  }

  const sealSize = isFloating ? (isMobile ? 42 : 48) : 64;
  const arcDuration = isHovered ? TIMING.arcsHoverCycleSec : TIMING.arcsCycleSec;

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleBackToTop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={isFloating ? 'Revenir en haut de la page' : 'Inspiration by RA — Label d’Atelier'}
      tabIndex={isFloating ? 0 : -1}
      title={isFloating ? 'Revenir en haut de la page' : 'Inspiration by RA • Sceau d’authenticité'}
      style={{
        backgroundColor: COLORS.glassBg,
        borderColor: isHovered && isFloating ? COLORS.goldBorderHover : COLORS.goldBorder,
        boxShadow:
          isHovered && isFloating
            ? COLORS.goldGlow
            : '0 20px 35px -12px rgba(0, 0, 0, 0.55)',
        transition: prefersReducedMotion
          ? 'opacity 200ms ease'
          : `width ${TIMING.collapseMs}ms ${TIMING.easing}, padding ${TIMING.collapseMs}ms ${TIMING.easing}, border-color 300ms ease, box-shadow 300ms ease, opacity 300ms ease`,
      }}
      className={`group backdrop-blur-md border rounded-full flex items-center select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
        isFloating
          ? 'fixed bottom-6 right-6 z-50 w-12 h-12 md:w-14 md:h-14 justify-center p-0 cursor-pointer'
          : 'absolute bottom-8 right-6 sm:right-12 z-20 p-2 cursor-default'
      } ${isTextHidden && !isFloating ? 'gap-0' : isFloating ? 'gap-0' : 'gap-3'}`}
    >
      {/* ÉTAPE 3 : 3 arcs concentriques vers le haut (visibles en mode bouton fixe) */}
      {isFloating && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center"
        >
          <svg
            width="40"
            height="24"
            viewBox="0 0 40 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            {/* Arc du bas (le plus large) — stagger 0ms */}
            <path
              d="M 6 21 Q 20 13 34 21"
              stroke={COLORS.gold}
              strokeWidth="1.5"
              strokeLinecap="round"
              className="motion-safe-only"
              style={
                prefersReducedMotion
                  ? { opacity: 0.9 }
                  : {
                      animation: `back-to-top-arc ${arcDuration}s ease-in-out infinite`,
                      animationDelay: '0ms',
                    }
              }
            />
            {/* Arc du milieu — stagger 150ms */}
            <path
              d="M 10 14 Q 20 7 30 14"
              stroke={COLORS.gold}
              strokeWidth="1.5"
              strokeLinecap="round"
              className="motion-safe-only"
              style={
                prefersReducedMotion
                  ? { opacity: 0.9 }
                  : {
                      animation: `back-to-top-arc ${arcDuration}s ease-in-out infinite`,
                      animationDelay: `${TIMING.arcsStaggerMs}ms`,
                    }
              }
            />
            {/* Arc du haut (le plus petit) — stagger 300ms */}
            <path
              d="M 14 7 Q 20 2 26 7"
              stroke={COLORS.gold}
              strokeWidth="1.5"
              strokeLinecap="round"
              className="motion-safe-only"
              style={
                prefersReducedMotion
                  ? { opacity: 0.9 }
                  : {
                      animation: `back-to-top-arc ${arcDuration}s ease-in-out infinite`,
                      animationDelay: `${TIMING.arcsStaggerMs * 2}ms`,
                    }
              }
            />
          </svg>
        </span>
      )}

      {/* Logo rond IN existant (BrandSeal) */}
      <span
        className="flex items-center justify-center transition-transform duration-300"
        style={{
          transform: isFloating && isHovered && !prefersReducedMotion ? 'scale(1.06)' : 'scale(1)',
        }}
      >
        <BrandSeal
          size={sealSize}
          variant="slate"
          interactive={false}
          spinText={isFloating && !prefersReducedMotion}
          spinDurationSec={TIMING.sealSpinSec}
        />
      </span>

      {/* Bloc texte de la pilule (disparaît au scroll lors de l'étape 1) */}
      {!isFloating && (
        <span
          style={{
            opacity: isTextHidden ? 0 : 1,
            transform: isTextHidden ? 'translateX(-8px)' : 'translateX(0)',
            maxWidth: isTextHidden ? '0px' : '220px',
            paddingRight: isTextHidden ? '0px' : '12px',
            transition: prefersReducedMotion
              ? 'opacity 200ms ease'
              : `opacity ${TIMING.collapseMs * 0.6}ms ${TIMING.easing}, transform ${TIMING.collapseMs * 0.7}ms ${TIMING.easing}, max-width ${TIMING.collapseMs}ms ${TIMING.easing}, padding-right ${TIMING.collapseMs}ms ${TIMING.easing}`,
          }}
          className="text-left hidden lg:block overflow-hidden whitespace-nowrap"
        >
          <span
            style={{ color: COLORS.textPrimary }}
            className="block text-[9px] uppercase tracking-[0.25em] font-mono"
          >
            Label d’Atelier
          </span>
          <span
            style={{ color: COLORS.textSubtitle }}
            className="block text-[11px] font-serif-luxury italic"
          >
            Décoration · Intérieur · Mobilier
          </span>
        </span>
      )}
    </button>
  );
};
