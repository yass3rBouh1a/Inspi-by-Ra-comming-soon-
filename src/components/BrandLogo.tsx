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
  
  // Official colors from page 5 of Brand Guidelines
  const charcoalGreen = '#494E4A';
  const warmTaupe = '#896F4C';
  const offWhite = '#FAFAF8';

  const textColor = isLight ? offWhite : charcoalGreen;
  const taglineColor = isLight ? '#DDD9D2' : '#494E4A';
  const signatureColor = isLight ? '#C9AD88' : warmTaupe;

  // Responsive scale multipliers
  const scale = size === 'xs' ? 0.65 : size === 'sm' ? 0.8 : size === 'lg' ? 1.3 : size === 'xl' ? 1.6 : 1;
  const width = Math.round(240 * scale);
  const height = withTagline ? Math.round(70 * scale) : Math.round(52 * scale);

  return (
    <div
      className={`inline-flex flex-col items-start select-none transition-all duration-300 ${className}`}
      style={{ minWidth: width }}
      aria-label="Inspiration by RA — décoration, design d'intérieur, ameublement"
    >
      <svg
        viewBox="0 0 245 72"
        width={width}
        height={height}
        className="w-auto h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="inspiration-wordmark">
          {/* "Inspiration" in Vibes font with fallback */}
          <text
            x="2"
            y="36"
            fill={textColor}
            fontFamily="'Vibes', 'Cormorant Garamond', 'Cinzel', serif"
            fontSize="43"
            fontWeight="400"
            letterSpacing="0.02em"
            style={{ textRendering: 'geometricPrecision' }}
          >
            Inspiration
          </text>
        </g>

        {/* Subtitle / Baseline: "décoration, design d'intérieur, ameublement" in Poppins */}
        {withTagline && (
          <text
            x="2"
            y="50"
            fill={taglineColor}
            fontFamily="'Poppins', sans-serif"
            fontSize="7.2"
            fontWeight="400"
            letterSpacing="0.01em"
            opacity="0.95"
            style={{ textRendering: 'geometricPrecision' }}
          >
            décoration, design d'intérieur, ameublement
          </text>
        )}

        {/* Cursive Signature "by RA" in Warm Taupe (#896F4C) */}
        <text
          x="166"
          y="60"
          fill={signatureColor}
          fontFamily="'Alex Brush', 'Marck Script', cursive"
          fontSize="30"
          fontWeight="400"
          style={{ textRendering: 'geometricPrecision' }}
        >
          by RA
        </text>
      </svg>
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
  // Official Brand Guidelines Colors
  const charcoalGreen = '#494E4A';
  const warmTaupe = '#896F4C';
  const softIvory = '#F3EEE9';
  const richBlack = '#1D1D1D';
  const offWhite = '#FAFAF8';

  const bgColor =
    variant === 'charcoal' || variant === 'slate'
      ? charcoalGreen
      : variant === 'richBlack'
      ? richBlack
      : variant === 'transparent'
      ? 'transparent'
      : softIvory;

  const circleStroke =
    variant === 'charcoal' || variant === 'slate' || variant === 'richBlack'
      ? '#636A64'
      : variant === 'transparent'
      ? warmTaupe
      : '#DDD6CC';

  const textColor =
    variant === 'charcoal' || variant === 'slate' || variant === 'richBlack' ? offWhite : charcoalGreen;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        interactive ? 'hover:scale-105 transition-transform duration-500 cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      title="Inspiration by RA — Sceau d'authenticité & label d'atelier"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-sm"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <path
            id="brand-seal-path"
            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>

        {/* Outer Circle Ring */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill={bgColor}
          stroke={circleStroke}
          strokeWidth="1.5"
        />

        {/* Inner Concentric Hairline Ring */}
        <circle
          cx="100"
          cy="100"
          r="59"
          fill="none"
          stroke={warmTaupe}
          strokeWidth="0.8"
          opacity="0.8"
        />

        {/* Outer Circular Text in Poppins uppercase */}
        <g
          style={
            spinText
              ? {
                  transformOrigin: '100px 100px',
                  animation: `brand-seal-spin ${spinDurationSec}s linear infinite`,
                }
              : undefined
          }
        >
          <text
            fill={textColor}
            fontSize="8.2"
            letterSpacing="0.16em"
            fontFamily="'Poppins', sans-serif"
            fontWeight="500"
          >
            <textPath
              href="#brand-seal-path"
              startOffset="0%"
              textAnchor="middle"
            >
              • INSPIRATION • BY RA • DÉCORATION • DESIGN D'INTÉRIEUR • AMEUBLEMENT
            </textPath>
          </text>
        </g>

        {/* Left and Right Accent Dots in Warm Taupe (#896F4C) */}
        <circle cx="25" cy="100" r="2.8" fill={warmTaupe} />
        <circle cx="175" cy="100" r="2.8" fill={warmTaupe} />

        {/* Center Monogram: "IN" in Vibes + cursive "by RA" in Warm Taupe */}
        <g transform="translate(100, 95)">
          {/* Letter I */}
          <text
            x="-20"
            y="15"
            fill={textColor}
            fontFamily="'Vibes', 'Cormorant Garamond', serif"
            fontSize="48"
            fontWeight="400"
            textAnchor="middle"
          >
            I
          </text>

          {/* Letter N */}
          <text
            x="14"
            y="15"
            fill={textColor}
            fontFamily="'Vibes', 'Plus Jakarta Sans', sans-serif"
            fontSize="46"
            fontWeight="400"
            textAnchor="middle"
          >
            N
          </text>

          {/* Cursive Signature "by RA" layered across */}
          <text
            x="12"
            y="28"
            fill={warmTaupe}
            fontFamily="'Alex Brush', 'Marck Script', cursive"
            fontSize="30"
            fontStyle="italic"
            fontWeight="400"
            textAnchor="middle"
          >
            by RA
          </text>
        </g>
      </svg>
    </div>
  );
};
