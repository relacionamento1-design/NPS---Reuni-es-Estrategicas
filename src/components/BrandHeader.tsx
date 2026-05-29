/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface BrandHeaderProps {
  compact?: boolean;
}

export default function BrandHeader({ compact = false }: BrandHeaderProps) {
  return (
    <div className={`flex flex-col items-center text-center ${compact ? 'gap-1' : 'gap-4'}`}>
      {/* CSC Beautiful "Cidade CSC" overlapping hexagons logo */}
      <div className={`relative ${compact ? 'h-10 w-10 sm:h-14 sm:w-14' : 'h-14 w-14 sm:h-20 md:h-24 lg:h-28'} transition-all duration-300`}>
        {/* Subtle dynamic background glow */}
        <div className="absolute inset-0 bg-csc-blue/10 blur-xl rounded-full" />
        
        <svg
          viewBox="0 0 200 220"
          className="w-full h-full relative z-10 drop-shadow-[0_4px_10px_rgba(245,130,32,0.15)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Rounded hexagon path template centered at (0,0) */}
            <path
              id="hex-shape"
              d="M 0,-90
                 C 7,-90 12,-87 16,-84
                 L 74,-50
                 C 79,-47 84,-41 84,-34
                 L 84,34
                 C 84,41 79,47 74,50
                 L 16,84
                 C 12,87 7,90 0,90
                 C -7,90 -12,87 -16,84
                 L -74,50
                 C -79,47 -84,41 -84,34
                 L -84,-34
                 C -84,-41 -79,-47 -74,-50
                 L -16,-84
                 C -12,-87 -7,-90 0,-90 Z"
            />
            {/* Inward shadow for text container */}
            <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="120%">
               <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* BACKGROUND LAYERS - Overlapping Rotated and Colored Hexagons centered at (0,0) then translated to center (100, 110) */}
          {/* 0° (Top) - Orange */}
          <use href="#hex-shape" fill="#ee7d22" opacity="0.85" transform="translate(100, 110) rotate(0) translate(0, -14) scale(0.96)" />
          
          {/* 45° (Top-Right) - Lime Green */}
          <use href="#hex-shape" fill="#a5d236" opacity="0.85" transform="translate(100, 110) rotate(45) translate(0, -14) scale(0.96)" />
          
          {/* 90° (Right) - Teal */}
          <use href="#hex-shape" fill="#16b4a3" opacity="0.85" transform="translate(100, 110) rotate(90) translate(0, -14) scale(0.96)" />
          
          {/* 135° (Bottom-Right) - Light Blue */}
          <use href="#hex-shape" fill="#009fe3" opacity="0.85" transform="translate(100, 110) rotate(135) translate(0, -14) scale(0.96)" />
          
          {/* 180° (Bottom) - Dark Royal Blue */}
          <use href="#hex-shape" fill="#1b4096" opacity="0.85" transform="translate(100, 110) rotate(180) translate(0, -14) scale(0.96)" />
          
          {/* 225° (Bottom-Left) - Deep Indigo */}
          <use href="#hex-shape" fill="#122a61" opacity="0.85" transform="translate(100, 110) rotate(225) translate(0, -14) scale(0.96)" />
          
          {/* 270° (Left) - Purple */}
          <use href="#hex-shape" fill="#76509f" opacity="0.85" transform="translate(100, 110) rotate(270) translate(0, -14) scale(0.96)" />
          
          {/* No 315° shape since the real logo has a white background gap here (between orange top and purple left) */}

          {/* FRONT LAYER - Solid White Rounded Hexagon container */}
          <use 
            href="#hex-shape" 
            fill="#ffffff" 
            filter="url(#soft-shadow)"
            transform="translate(100, 110) scale(0.72)" 
          />

          {/* BRAND TYPOGRAPHY INSIDE THE WHITE HEXAGON */}
          {/* "Cidade" label */}
          <text 
            x="100" 
            y="94" 
            textAnchor="middle" 
            fill="#e87a14" 
            style={{ 
              fontFamily: '"Outfit", "Inter", "Helvetica Neue", sans-serif', 
              fontWeight: '700', 
              fontSize: '25px', 
              letterSpacing: '-0.02em',
              userSelect: 'none'
            }}
          >
            Cidade
          </text>
          
          {/* "CSC" chunky label */}
          <text 
            x="100" 
            y="138" 
            textAnchor="middle" 
            fill="#e87a14" 
            style={{ 
              fontFamily: '"Space Grotesk", "Outfit", "Inter", "Helvetica Neue", sans-serif', 
              fontWeight: '900', 
              fontSize: '44px', 
              letterSpacing: '-0.04em',
              userSelect: 'none'
            }}
          >
            CSC
          </text>
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col items-center w-full max-w-full px-2">
        <h1 className={`font-heading font-black tracking-tight text-white leading-tight uppercase bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent text-center ${compact ? 'text-xs sm:text-base md:text-lg' : 'text-[15px] xse:text-[17px] sm:text-2xl md:text-3xl lg:text-4xl'}`}>
          Reuniões Estratégicas 2026
        </h1>
        <p className={`font-semibold tracking-widest text-csc-blue uppercase mt-1 text-center ${compact ? 'text-[7px] sm:text-[10px]' : 'text-[9px] sm:text-xs md:text-sm'}`}>
          Plataforma Cidade CSC
        </p>
      </div>
    </div>
  );
}
