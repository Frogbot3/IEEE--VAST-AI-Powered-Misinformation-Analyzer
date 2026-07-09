import React from "react";

type VastLogoProps = {
  className?: string;
  compact?: boolean;
};

export default function VastLogo({ className = "", compact = false }: VastLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-label="IEEE VAST logo">
      <svg
        viewBox="0 0 160 160"
        role="img"
        className={compact ? "h-12 w-12 shrink-0" : "h-16 w-16 shrink-0 sm:h-20 sm:w-20"}
      >
        <defs>
          <linearGradient id="vastGlobe" x1="35" x2="125" y1="38" y2="124" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="0.55" stopColor="#0f766e" />
            <stop offset="1" stopColor="#032b44" />
          </linearGradient>
          <linearGradient id="vastBook" x1="36" x2="126" y1="110" y2="142" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f8fafc" />
            <stop offset="1" stopColor="#94a3b8" />
          </linearGradient>
          <filter id="vastGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="80" cy="80" r="72" fill="#f8fafc" opacity="0.98" />
        <circle cx="80" cy="80" r="68" fill="none" stroke="#7dd3fc" strokeWidth="4" />
        <path
          d="M30 71c7-21 25-35 50-35s43 14 50 35"
          fill="none"
          stroke="#ef4444"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="10 13"
          opacity="0.95"
        />
        <text
          x="80"
          y="30"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontSize="18"
          fontWeight="900"
          letterSpacing="3"
          fill="#ef4444"
        >
          IEEE VAST
        </text>
        <circle cx="80" cy="84" r="39" fill="url(#vastGlobe)" />
        <path d="M48 83h64M80 45c-13 18-13 59 0 78M80 45c13 18 13 59 0 78" stroke="#bae6fd" strokeWidth="1.5" opacity="0.55" />
        <path d="M49 69c20 8 42 8 62 0M49 98c20-8 42-8 62 0" stroke="#bae6fd" strokeWidth="1.5" opacity="0.45" />
        <path d="M39 118c16-9 32-9 48 0v21c-16-8-32-8-48 0z" fill="url(#vastBook)" />
        <path d="M87 118c16-9 32-9 48 0v21c-16-8-32-8-48 0z" fill="url(#vastBook)" opacity="0.92" />
        <path d="M45 118c15 6 27 6 38 0M93 118c12 6 25 6 37 0" stroke="#334155" strokeWidth="2" opacity="0.45" />
        <g filter="url(#vastGlow)">
          <path d="M73 119V85h-11l19-25 19 25H89v34z" fill="#47b63f" />
          <path d="M55 120V96h-9l16-21 16 21h-9v24z" fill="#238a39" opacity="0.92" />
          <path d="M101 120V94h-9l16-22 16 22h-9v26z" fill="#64c445" opacity="0.94" />
        </g>
        <path d="M54 64c9-18 23-20 34-9 11-12 28-9 34 9" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
        <circle cx="63" cy="56" r="5" fill="#ef4444" />
        <circle cx="97" cy="56" r="5" fill="#ef4444" />
      </svg>

      {!compact && (
        <div className="min-w-0">
          <p className="font-display text-sm font-black uppercase tracking-[0.24em] text-white sm:text-base">
            IEEE VAST
          </p>
          <p className="mt-1 max-w-[260px] text-[10px] font-semibold uppercase leading-4 tracking-[0.18em] text-slate-400">
            Vidya Academy of Science and Technology
          </p>
        </div>
      )}
    </div>
  );
}
