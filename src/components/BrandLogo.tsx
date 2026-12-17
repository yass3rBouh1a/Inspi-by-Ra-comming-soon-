import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light' | 'taupe';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  withTagline?: boolean;
  className?: string;
}

/**
 * Official Brand Logo for "Inspiration by RA"
 * Based on the Brand Guidelines (Juillet 2026):
 * - Wordmark: "Inspiration" in Vibes Regular / modern high-contrast glyphs
 * - Baseline: "décoration, design d'intérieur, ameublement" in Poppins
 * - Signature: "by RA" in cursive Warm Taupe (#896F4C)
 * - Primary colors: Charcoal Green (#494E4A), Warm Taupe (#896F4C), Off White (#FAFAF8)
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  withTagline = true,
  className = ''
}) => {
  const isLight = variant === 'light';

  // Responsive height based on size prop
  const heightClass =
    size === 'xs'
      ? 'h-9'
      : size === 'sm'
      ? 'h-11'
      : size === 'lg'
      ? 'h-16'
      : size === 'xl'
      ? 'h-20'
      : 'h-13';

  return (
    <div
      className={`inline-flex items-center select-none transition-all duration-300 ${className}`}
      aria-label="Inspiration by RA — décoration, design d'intérieur, ameublement"
    >
      <img
        src="/assets/logo.png"
        alt="Inspiration by RA — décoration, design d'intérieur, ameublement"
        className={`${heightClass} w-auto object-contain transition-all duration-300 ${
          isLight ? 'brightness-0 invert' : ''
        }`}
      />
    </div>
  );
};

interface BrandSealProps {
  size?: number;
  variant?: 'charcoal' | 'slate' | 'richBlack' | 'ivory' | 'transparent';
  interactive?: boolean;
  spinText?: boolean;
  spinDurationSec?: number;
  className?: string;
}

/**
 * Circular Medallion / Cachet Officiel as presented on pages 3, 7, 10, 14, 18 of Brand Guidelines:
 * - Circular text: "INSPIRATION • BY RA • DÉCORATION • DESIGN D'INTÉRIEUR • AMEUBLEMENT •"
 * - Two lateral Warm Taupe rivets/dots (#896F4C)
 * - Central "IN" monogram in Vibes font interlocked with cursive "by RA" in Warm Taupe
 */
export const BrandSeal: React.FC<BrandSealProps> = ({
  size = 120,
  variant = 'charcoal',
  interactive = false,
  spinText = false,
  spinDurationSec = 20,
  className = ''
}) => {
  const isDarkBg =
    variant === 'charcoal' || variant === 'slate' || variant === 'richBlack';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none rounded-full ${
        interactive ? 'hover:scale-105 transition-transform duration-500 cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      title="Inspiration by RA — Sceau d'authenticité & label d'atelier"
    >
      <img
        src="/assets/seal.png"
        alt="Inspiration by RA — Cachet officiel"
        className={`w-full h-full object-contain ${isDarkBg ? 'brightness-0 invert' : ''}`}
        style={
          spinText
            ? { animation: `brand-seal-spin ${spinDurationSec}s linear infinite` }
            : undefined
        }
      />
    </div>
  );
};
