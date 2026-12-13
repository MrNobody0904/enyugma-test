import type { ReactNode } from 'react';
import { RETRO_SIGNAGE } from '../../content/site';

// 1. Rotating Sunburst Radial Rays (inspired by vintage stamp & Bollywood posters)
const RAY_COUNT = 24;
const SUNBURST_WEDGES = Array.from({ length: RAY_COUNT }, (_, i) => {
  const a1 = ((i * 2) * Math.PI) / RAY_COUNT;
  const a2 = ((i * 2 + 1) * Math.PI) / RAY_COUNT;
  const r = 900;
  return `0,0 ${(Math.cos(a1) * r).toFixed(1)},${(Math.sin(a1) * r).toFixed(1)} ${(Math.cos(a2) * r).toFixed(1)},${(Math.sin(a2) * r).toFixed(1)}`;
});

export function SunburstRaysBg({
  color = '#8F1514',
  opacity = 0.22,
  className = '',
}: {
  color?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="-600 -600 1200 1200"
        className="h-[170%] w-[170%] max-w-none animate-spin-slow"
        style={{ opacity }}
      >
        {SUNBURST_WEDGES.map((pts, idx) => (
          <polygon key={idx} points={pts} fill={color} />
        ))}
      </svg>
    </div>
  );
}

// 2. Oversized Drifting Hindi Poster Watermark (inspired by giant Devanagari screen-print type)
export function HindiPosterWatermark({
  text,
  tone = 'on-red',
  className = '',
}: {
  text: string;
  tone?: 'on-red' | 'on-cream';
  className?: string;
}) {
  const ink = tone === 'on-cream' ? 'text-crimson/[0.07]' : 'text-cream/[0.09]';
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <p
        lang="hi"
        className={`animate-drift-x whitespace-nowrap font-display text-[72px] sm:text-[130px] lg:text-[175px] leading-none tracking-[0.08em] uppercase ${ink}`}
      >
        {text} · {text}
      </p>
    </div>
  );
}

// 3. Indian Truck-Art Scalloped Crown & Painted Signboard Crest (SVG vector motif, not a photo)
export function TruckArtCrown({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full max-w-3xl mx-auto select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 760 132" className="w-full h-auto block drop-shadow-[4px_4px_0_var(--charcoal)]">
        {/* Scalloped truck crown */}
        <path
          d="M24,62 C24,36 74,32 104,40 C130,18 190,18 220,34 C252,10 318,6 380,6 C442,6 508,10 540,34 C570,18 630,18 656,40 C686,32 736,36 736,62 L736,124 L24,124 Z"
          fill="#F5CB20"
          stroke="#25211F"
          strokeWidth="4"
        />
        <path
          d="M36,66 C36,44 82,42 110,48 C134,28 192,28 220,42 C252,20 318,16 380,16 C442,16 508,20 540,42 C568,28 626,28 650,48 C678,42 724,44 724,66 L724,114 L36,114 Z"
          fill="#D92F24"
          stroke="#25211F"
          strokeWidth="3"
        />

        {/* Center geometric lotus emblem */}
        <g transform="translate(380, 44)">
          <circle r="20" fill="#F1DFC0" stroke="#25211F" strokeWidth="2.5" />
          <path d="M0,-14 C7,-5 7,6 0,14 C-7,6 -7,-5 0,-14 Z" fill="#D92F24" stroke="#25211F" strokeWidth="1.5" />
          <path d="M0,12 C-12,4 -16,-4 -10,-10 C-4,-6 -2,2 0,12 Z" fill="#F5CB20" stroke="#25211F" strokeWidth="1.5" />
          <path d="M0,12 C12,4 16,-4 10,-10 C4,-6 2,2 0,12 Z" fill="#F5CB20" stroke="#25211F" strokeWidth="1.5" />
        </g>

        {/* Left & Right Hindi slogans */}
        <text
          x="195"
          y="54"
          textAnchor="middle"
          fontFamily="'Yatra One', Georgia, serif"
          fontSize="21"
          fill="#F5CB20"
        >
          {RETRO_SIGNAGE.truckCrownTopLeft}
        </text>
        <text
          x="565"
          y="54"
          textAnchor="middle"
          fontFamily="'Yatra One', Georgia, serif"
          fontSize="21"
          fill="#F5CB20"
        >
          {RETRO_SIGNAGE.truckCrownTopRight}
        </text>

        {/* Painted HORN OK banner */}
        <rect x="52" y="72" width="656" height="32" fill="#25211F" stroke="#F1DFC0" strokeWidth="2" />
        <text
          x="380"
          y="94"
          textAnchor="middle"
          fontFamily="'Josefin Sans', sans-serif"
          fontWeight="700"
          fontSize="17"
          letterSpacing="5"
          fill="#F5CB20"
        >
          {RETRO_SIGNAGE.truckHornLine} · {RETRO_SIGNAGE.truckPermitLine}
        </text>

        {/* Truck-art mirror lights along outer frame */}
        {[70, 120, 640, 690].map((cx) => (
          <circle key={cx} cx={cx} cy="88" r="5" fill="#D92F24" stroke="#F5CB20" strokeWidth="2" />
        ))}
      </svg>
    </div>
  );
}

// 4. Vintage Transistor Radio & Soundwave Dial Motif (pure geometric vector, no hands)
export function TransistorDialMotif({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none opacity-20 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 260" className="w-full h-auto animate-retro-bob">
        {/* Handle */}
        <path
          d="M90,68 L90,34 L270,34 L270,68"
          fill="none"
          stroke="#F5CB20"
          strokeWidth="10"
          strokeLinejoin="miter"
        />
        {/* Radio Body */}
        <rect x="44" y="68" width="272" height="154" fill="#8F1514" stroke="#F5CB20" strokeWidth="5" />
        <rect x="58" y="82" width="244" height="126" fill="none" stroke="#F1DFC0" strokeWidth="2.5" />

        {/* Speaker Grille Dots */}
        {Array.from({ length: 6 }, (_, r) =>
          Array.from({ length: 8 }, (_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={80 + c * 16}
              cy={102 + r * 16}
              r="3.2"
              fill="#F5CB20"
            />
          )),
        )}

        {/* Tuning Window */}
        <rect x="218" y="96" width="68" height="32" fill="#25211F" stroke="#F1DFC0" strokeWidth="2" />
        <line x1="250" y1="96" x2="250" y2="128" stroke="#D92F24" strokeWidth="3" />

        {/* Rotating Dial Wheel */}
        <g transform="translate(252, 168)">
          <g className="animate-spin-slow">
            <circle r="24" fill="#F5CB20" stroke="#25211F" strokeWidth="3.5" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#25211F" strokeWidth="3" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#25211F" strokeWidth="3" />
          </g>
          <circle r="8" fill="#25211F" />
        </g>

        {/* Radiating printed soundwave arcs */}
        <path d="M22,120 A60,60 0 0,0 22,175" fill="none" stroke="#F5CB20" strokeWidth="4" />
        <path d="M10,104 A80,80 0 0,0 10,190" fill="none" stroke="#F1DFC0" strokeWidth="3" />
      </svg>
    </div>
  );
}

// 5. Perforated Postage-Stamp Poster Wrapper (inspired by Image 3 stamp edge)
export function StampFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative bg-mustard border-[3px] border-charcoal p-3 sm:p-4 shadow-poster ${className}`}>
      {/* Stamp tooth notches along top and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-3 right-3 flex justify-between overflow-hidden"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className="h-3 w-3 bg-cream border-2 border-charcoal rotate-45 shrink-0" />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 left-3 right-3 flex justify-between overflow-hidden"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className="h-3 w-3 bg-cream border-2 border-charcoal rotate-45 shrink-0" />
        ))}
      </div>

      <div className="relative z-10 border-[3px] border-charcoal bg-cream">{children}</div>
    </div>
  );
}
