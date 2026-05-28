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
            {/* Rounded hexagon path template */}
            <path
              id="hex-shape"
              d="M 100,16 
                 C 107,16 112,19 116,22
                 L 174,56
                 C 179,59 184,65 184,72
                 L 184,140
                 C 184,147 179,153 174,156
                 L 116,190
                 C 112,193 107,196 100,196
                 C 93,196 88,193 84,190
                 L 26,156
                 C 21,153 16,147 16,140
                 L 16,72
                 C 16,65 21,59 26,56
                 L 84,22
                 C 88,19 93,16 100,16 Z"
            />
            {/* Inward shadow for text container */}
            <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* BACKGROUND LAYERS - Overlapping Rotated and Colored Hexagons at 45° intervals for perfect symmetry */}
          {/* 0° (Top) - Orange */}
          <use href="#hex-shape" fill="#ee7d22" opacity="0.85" transform="translate(100, 110) rotate(0) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 45° (Top-Right) - Lime Green */}
          <use href="#hex-shape" fill="#a5d236" opacity="0.85" transform="translate(100, 110) rotate(45) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 90° (Right) - Teal */}
          <use href="#hex-shape" fill="#21b19f" opacity="0.85" transform="translate(100, 110) rotate(90) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 135° (Bottom-Right) - Blue */}
          <use href="#hex-shape" fill="#0082c8" opacity="0.85" transform="translate(100, 110) rotate(135) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 180° (Bottom) - Dark Navy/Royal */}
          <use href="#hex-shape" fill="#1d3f94" opacity="0.85" transform="translate(100, 110) rotate(180) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 225° (Bottom-Left) - Indigo/Deep Navy */}
          <use href="#hex-shape" fill="#122a61" opacity="0.85" transform="translate(100, 110) rotate(225) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 270° (Left) - Purple */}
          <use href="#hex-shape" fill="#7c5cb4" opacity="0.85" transform="translate(100, 110) rotate(270) translate(0, -12) scale(0.96) translate(-100, -110)" />
          
          {/* 315° (Top-Left) - Magenta/Plum */}
          <use href="#hex-shape" fill="#bc3c8e" opacity="0.85" transform="translate(100, 110) rotate(315) translate(0, -12) scale(0.96) translate(-100, -110)" />

          {/* FRONT LAYER - Solid White Rounded Hexagon container */}
          <use 
            href="#hex-shape" 
            fill="#ffffff" 
            filter="url(#soft-shadow)"
            transform="translate(100, 110) scale(0.72) translate(-100, -110)" 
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
