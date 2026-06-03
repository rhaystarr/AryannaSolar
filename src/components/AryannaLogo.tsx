import React from 'react';

interface AryannaLogoProps {
  className?: string;
  size?: number | string;
  variant?: 'full' | 'icon-only' | 'text-only' | 'dark-bg' | 'light-bg';
}

export default function AryannaLogo({ className = '', size = 'auto', variant = 'full' }: AryannaLogoProps) {
  // Brand colors:
  // Navy: #103260 (Deep Blue)
  // Yellow/Orange: #fca511 (A bright gold/amber)
  // Orange: #ff8c00
  
  const showIcon = variant === 'full' || variant === 'icon-only' || variant === 'dark-bg' || variant === 'light-bg';
  const showText = variant === 'full' || variant === 'text-only' || variant === 'dark-bg' || variant === 'light-bg';

  return (
    <div id="aryanna-logo-wrapper" className={`flex items-center gap-3 select-none ${className}`}>
      {showIcon && (
        <svg
          id="aryanna-logo-svg-icon"
          viewBox="0 0 320 220"
          className="shrink-0 transition-transform duration-300"
          style={{ height: size === 'auto' ? '48px' : size, width: 'auto' }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DEFINITIONS for Gradients */}
          <defs>
            <linearGradient id="sunGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="60%" stopColor="#ffea36" />
              <stop offset="100%" stopColor="#fff89a" />
            </linearGradient>
            
            <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>

            <linearGradient id="panelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f2a4a" />
              <stop offset="50%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>

            <linearGradient id="swooshGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fca511" />
            </linearGradient>
          </defs>

          {/* RAYS & RISING SUN */}
          <g transform="translate(0, 10)">
            {/* Outer Sun Rays */}
            <path
              d="M 125 125 L 85 85 L 105 80 L 125 125 Z 
                 M 125 125 L 105 50 L 125 50 L 125 125 Z 
                 M 125 125 L 145 40 L 160 55 L 125 125 Z 
                 M 125 125 L 180 35 L 190 55 L 125 125 Z 
                 M 125 125 L 215 45 L 220 65 L 125 125 Z 
                 M 125 125 L 245 70 L 245 90 L 125 125 Z 
                 M 125 125 L 265 105 L 260 125 L 125 125 Z"
              fill="url(#sunGradient)"
            />
            
            {/* Main Sun Semi-Circle */}
            <circle cx="125" cy="125" r="48" fill="url(#sunGradient)" />
            
            {/* Inner Sun Accent Glow */}
            <path 
              d="M 80 125 A 45 45 0 0 1 170 125 Z" 
              fill="#ffffff" 
              opacity="0.32" 
            />
          </g>

          {/* BLUE TILTED SOLAR CELL PERSPECTIVE */}
          <g>
            {/* Solar Cell Base Panel */}
            <polygon 
              points="110,140 280,140 250,195 70,195" 
              fill="url(#panelGradient)" 
              stroke="#ffffff" 
              strokeWidth="2.5" 
              strokeLinejoin="round"
            />
            
            {/* Grid Dividers (Longitudinal Perspective Lines) */}
            <line x1="144" y1="140" x2="115" y2="195" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
            <line x1="178" y1="140" x2="160" y2="195" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
            <line x1="212" y1="140" x2="205" y2="195" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
            <line x1="246" y1="140" x2="250" y2="195" stroke="#ffffff" strokeWidth="2" opacity="0.85" />

            {/* Grid Dividers (Latitudinal Lines) */}
            <line x1="102" y1="154" x2="272" y2="154" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
            <line x1="91" y1="168" x2="265" y2="168" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
            <line x1="81" y1="182" x2="257" y2="182" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
          </g>

          {/* THE GOLDEN swooping curve */}
          <path
            d="M 50,195 Q 120,165 290,178 Q 305,179 320,181 Q 190,192 105,210 Z"
            fill="url(#swooshGradient)"
          />
        </svg>
      )}

      {showText && (
        <div id="aryanna-logo-text-col" className="flex flex-col">
          <div className="flex items-baseline font-sans">
            <span className="text-2xl font-black tracking-tight text-white" style={{ color: '#ffffff' }}>
              <span className="text-indigo-100" style={{ color: '#0f2d59', WebkitTextStroke: '0.5px text-white' }}>Aryanna</span>
              <span className="text-amber-400" style={{ color: '#fca511' }}>Solar</span>
            </span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <div className="h-[1px] w-4 bg-brand-gold"></div>
            <span className="text-[8px] font-bold tracking-[0.16em] text-slate-300 uppercase whitespace-nowrap font-sans">
              Powering Homes, Brightening Futures
            </span>
            <div className="h-[1px] w-4 bg-brand-gold"></div>
          </div>
        </div>
      )}
    </div>
  );
}
