'use client';

import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'badge-only' | 'compact';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'full', className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 md:gap-3.5 ${className}`}>
      {/* Circular Red-Orange Badge Seal */}
      <div className="relative group cursor-pointer flex-shrink-0">
        <svg
          viewBox="0 0 200 200"
          className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 drop-shadow-md transition-transform duration-300 group-hover:scale-105"
        >
          <defs>
            {/* Red-Orange Gradient */}
            <radialGradient id="badgeBg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C2410C" />
              <stop offset="70%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </radialGradient>
            
            {/* Gold Metallic Border */}
            <linearGradient id="goldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>

            {/* Circular Path for Text */}
            <path
              id="textCircle"
              d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
            />
          </defs>

          {/* Outer Gold Scallop Ring */}
          <circle cx="100" cy="100" r="95" fill="none" stroke="url(#goldBorder)" strokeWidth="3" strokeDasharray="6,3" />

          {/* Main Badge Base */}
          <circle cx="100" cy="100" r="88" fill="url(#badgeBg)" stroke="#FEF3C7" strokeWidth="2.5" />

          {/* Inner Gold Concentric Ring */}
          <circle cx="100" cy="100" r="64" fill="none" stroke="url(#goldBorder)" strokeWidth="1.8" />

          {/* Circular Text */}
          <text fill="#FFFBEB" fontSize="11" fontWeight="700" letterSpacing="2">
            <textPath href="#textCircle" startOffset="50%" textAnchor="middle">
              NELLORE NON VEG PICKLES ★
            </textPath>
          </text>

          {/* Inner Emblem Center */}
          <g transform="translate(100, 100)">
            {/* Chili / Jar Icon Motif */}
            <path
              d="M -12, -8 C -12, -22 12, -22 12, -8 C 14, 10 8, 22 0, 26 C -8, 22 -14, 10 -12, -8 Z"
              fill="#FBBF24"
            />
            {/* Lid line */}
            <rect x="-14" y="-18" width="28" height="6" rx="2" fill="#FEF3C7" />
            {/* Flame/Chili top */}
            <path d="M 0, -22 C 4, -28 10, -26 8, -32 C 4, -30 0, -26 0, -22 Z" fill="#EF4444" />
            {/* Center Star */}
            <path
              d="M 0,-4 L 2.5,-1 L 6,-1 L 3.2,1.8 L 4.5,5.2 L 0,3 L -4.5,5.2 L -3.2,1.8 L -6,-1 L -2.5,-1 Z"
              fill="#7F1D1D"
            />
          </g>

          {/* Bottom Subtext */}
          <text
            x="100"
            y="148"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="9"
            fontWeight="800"
            letterSpacing="1.5"
          >
            PREMIUM QUALITY
          </text>

          <text
            x="100"
            y="162"
            textAnchor="middle"
            fill="#FEF3C7"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="1"
          >
            NELLORE • PARI
          </text>
        </svg>
      </div>

      {/* Typography Text Label */}
      {variant !== 'badge-only' && (
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1 sm:gap-1.5 flex-nowrap">
            <span className="font-serif font-bold text-[15px] sm:text-xl md:text-2xl text-amber-950 tracking-tight leading-tight group-hover:text-amber-800 transition-colors whitespace-nowrap">
              Nellore Non Veg
            </span>
            <span className="bg-amber-100 text-amber-900 font-sans text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded border border-amber-300 uppercase tracking-wide shrink-0">
              Pickles
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] md:text-xs text-amber-800/90 font-medium font-sans tracking-tight sm:tracking-wide whitespace-nowrap truncate">
            <span className="hidden sm:inline">Authentic Homemade Pickles • Handcrafted by Pari</span>
            <span className="sm:hidden">Homemade Non Veg Pickles • Pari</span>
          </span>
        </div>
      )}
    </div>
  );
};
