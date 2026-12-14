import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface ParallaxPropProps {
  children: ReactNode;
  className?: string;
  offsetY?: number;
  rotateRange?: [number, number];
}

export function ParallaxProp({
  children,
  className = '',
  offsetY = 60,
  rotateRange = [-6, 6],
}: ParallaxPropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const y = useTransform(smoothProgress, [0, 1], [offsetY, -offsetY]);
  const rotate = useTransform(smoothProgress, [0, 1], rotateRange);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, rotate }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Tapered Pro Blending & Contour Brush — editorial linework in mauve, ink & rose */
export function ArtisanBrushProp({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="rotate(-38 90 90)">
        {/* Tapered Handle */}
        <path
          d="M84 82 L96 82 L93 168 C92.8 172 87.2 172 87 168 Z"
          fill="#1B1314"
          fillOpacity="0.08"
          stroke="#1B1314"
          strokeWidth="1.5"
        />
        {/* Brushed Gold Ferrule */}
        <rect
          x="83"
          y="54"
          width="14"
          height="28"
          rx="2"
          fill="#C46300"
          fillOpacity="0.16"
          stroke="#C46300"
          strokeWidth="1.5"
        />
        <line x1="83" y1="62" x2="97" y2="62" stroke="#C46300" strokeWidth="1.2" />
        <line x1="83" y1="74" x2="97" y2="74" stroke="#C46300" strokeWidth="1.2" />
        {/* Soft Domed Bristles */}
        <path
          d="M83 54 C76 34 80 12 90 8 C100 12 104 34 97 54 Z"
          fill="#A57EB1"
          fillOpacity="0.28"
          stroke="#A57EB1"
          strokeWidth="1.6"
        />
        {/* Bristle Highlight Lines */}
        <path d="M90 12 C88 26 88 40 88 52" stroke="#F6005E" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M93 18 C94 30 94 42 93 52" stroke="#A57EB1" strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Beauty After Hours Prop — Wine Glass & 9-Pan Editorial Palette (from @makeupbymanasichipra) */
export function BeautyAfterHoursProp({ className = 'w-40 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* 9-Pan Soft Glam Eyeshadow Palette */}
      <g transform="translate(88, 76) rotate(8)">
        <rect
          x="0"
          y="0"
          width="86"
          height="86"
          rx="8"
          fill="#FFFFFF"
          fillOpacity="0.75"
          stroke="#1B1314"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        {/* Row 1 Pans */}
        <rect x="10" y="10" width="18" height="18" rx="3" fill="#FFE7E9" stroke="#E3DADB" strokeWidth="1" />
        <rect x="34" y="10" width="18" height="18" rx="3" fill="#E8D2D6" stroke="#E3DADB" strokeWidth="1" />
        <rect x="58" y="10" width="18" height="18" rx="3" fill="#C9A2D4" fillOpacity="0.65" stroke="#A57EB1" strokeWidth="1" />
        {/* Row 2 Pans */}
        <rect x="10" y="34" width="18" height="18" rx="3" fill="#D4A383" fillOpacity="0.55" stroke="#C46300" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="34" y="34" width="18" height="18" rx="3" fill="#F6005E" fillOpacity="0.24" stroke="#F6005E" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="58" y="34" width="18" height="18" rx="3" fill="#A57EB1" fillOpacity="0.45" stroke="#A57EB1" strokeWidth="1" />
        {/* Row 3 Pans */}
        <rect x="10" y="58" width="18" height="18" rx="3" fill="#8C5E58" fillOpacity="0.45" stroke="#1B1314" strokeOpacity="0.2" strokeWidth="1" />
        <rect x="34" y="58" width="18" height="18" rx="3" fill="#C46300" fillOpacity="0.28" stroke="#C46300" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="58" y="58" width="18" height="18" rx="3" fill="#1B1314" fillOpacity="0.25" stroke="#1B1314" strokeOpacity="0.35" strokeWidth="1" />
      </g>

      {/* Stemmed Wine Glass ("good wine + good makeup + good company") */}
      <g transform="translate(22, 14) rotate(-6)">
        <path
          d="M20 12 H66 L64 46 C63 66 54 78 43 78 C32 78 23 66 22 46 L20 12 Z"
          fill="#FFFFFF"
          fillOpacity="0.55"
          stroke="#1B1314"
          strokeOpacity="0.38"
          strokeWidth="1.6"
        />
        {/* Wine Pour */}
        <path
          d="M23 44 C31 40 53 48 63 43 L62 49 C61 65 53 75 43 75 C33 75 25 65 24 49 Z"
          fill="#F6005E"
          fillOpacity="0.28"
        />
        {/* Stem & Base */}
        <line x1="43" y1="78" x2="43" y2="140" stroke="#1B1314" strokeOpacity="0.38" strokeWidth="1.6" />
        <ellipse cx="43" cy="142" rx="22" ry="5" fill="#A57EB1" fillOpacity="0.18" stroke="#1B1314" strokeOpacity="0.35" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** Luxury Glass Serum Dropper — Skin Prep & Glow Prop */
export function SerumDropperProp({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="rotate(14 75 85)">
        {/* Dropper Bulb */}
        <path
          d="M65 24 C65 14 85 14 85 24 L85 40 H65 Z"
          fill="#1B1314"
          fillOpacity="0.16"
          stroke="#1B1314"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        {/* Gold Collar */}
        <rect
          x="61"
          y="40"
          width="28"
          height="13"
          rx="2.5"
          fill="#C46300"
          fillOpacity="0.2"
          stroke="#C46300"
          strokeWidth="1.4"
        />
        {/* Frosted Glass Bottle */}
        <rect
          x="45"
          y="56"
          width="60"
          height="90"
          rx="12"
          fill="#FFFFFF"
          fillOpacity="0.7"
          stroke="#1B1314"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        {/* Luminous Serum Level */}
        <path
          d="M49 86 C64 82 86 90 101 86 V136 C101 140 98 142 94 142 H56 C52 142 49 140 49 136 Z"
          fill="#FFE7E9"
          fillOpacity="0.9"
        />
        {/* Minimalist MC Label */}
        <rect x="57" y="78" width="36" height="44" rx="4" fill="#FFFFFF" fillOpacity="0.88" stroke="#E3DADB" strokeWidth="1" />
        <text
          x="75"
          y="102"
          textAnchor="middle"
          fill="#A57EB1"
          fontSize="13"
          fontFamily="serif"
          letterSpacing="1.5"
        >
          MC
        </text>
        <line x1="65" y1="110" x2="85" y2="110" stroke="#1B1314" strokeOpacity="0.35" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Velvet Rose Lipstick Bullet — Signature Soft Glam Prop */
export function VelvetLipstickProp({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="rotate(24 70 80)">
        {/* Angled Velvet Bullet */}
        <path
          d="M58 58 V30 C58 20 72 12 82 22 V58 Z"
          fill="#F6005E"
          fillOpacity="0.32"
          stroke="#F6005E"
          strokeWidth="1.5"
        />
        <ellipse cx="70" cy="23" rx="10" ry="4" transform="rotate(-24 70 23)" fill="#FFE7E9" fillOpacity="0.7" />
        {/* Metallic Mid Tube */}
        <rect
          x="55"
          y="58"
          width="30"
          height="24"
          fill="#A57EB1"
          fillOpacity="0.28"
          stroke="#A57EB1"
          strokeWidth="1.5"
        />
        {/* Obsidian Base Case */}
        <rect
          x="52"
          y="82"
          width="36"
          height="62"
          rx="4"
          fill="#1B1314"
          fillOpacity="0.1"
          stroke="#1B1314"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <line x1="52" y1="94" x2="88" y2="94" stroke="#C46300" strokeOpacity="0.5" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** Compact Powder & Mirror — Bridal Touch-up Prop */
export function CompactMirrorProp({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="rotate(-14 80 80)">
        {/* Top Open Mirror Lid */}
        <circle
          cx="80"
          cy="48"
          r="34"
          fill="#FFFFFF"
          fillOpacity="0.7"
          stroke="#A57EB1"
          strokeWidth="1.6"
        />
        <circle cx="80" cy="48" r="27" fill="#F4EFEF" stroke="#E3DADB" strokeWidth="1" />
        {/* Diagonal Mirror Sheen */}
        <line x1="64" y1="62" x2="94" y2="32" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="72" y1="66" x2="96" y2="42" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        {/* Hinge */}
        <rect x="72" y="80" width="16" height="5" rx="2" fill="#C46300" fillOpacity="0.4" />
        {/* Bottom Pressed Powder Pan */}
        <circle
          cx="80"
          cy="116"
          r="34"
          fill="#1B1314"
          fillOpacity="0.06"
          stroke="#1B1314"
          strokeOpacity="0.34"
          strokeWidth="1.6"
        />
        <circle cx="80" cy="116" r="26" fill="#E8D2D6" fillOpacity="0.7" stroke="#C46300" strokeOpacity="0.35" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
