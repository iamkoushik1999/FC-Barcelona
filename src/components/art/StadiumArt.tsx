import { cn } from "@/lib/utils";

/**
 * Stylised Camp Nou at night: tiers full of blaugrana, floodlights, the pitch below.
 * Drawn once in SVG so the hero needs no heavy photography.
 */
export function StadiumArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      aria-hidden
    >
      <defs>
        <radialGradient id="sky" cx="50%" cy="10%" r="90%">
          <stop offset="0" stopColor="#16205a" />
          <stop offset="0.55" stopColor="#0a1030" />
          <stop offset="1" stopColor="#070b1f" />
        </radialGradient>
        <radialGradient
          id="flood-l"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(160 60) scale(900 700)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff6d6" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#fff6d6" stopOpacity="0.08" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="flood-r"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(1440 60) scale(900 700)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff6d6" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#fff6d6" stopOpacity="0.08" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
        <pattern id="crowd" width="14" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#0a4fa0" />
          <circle cx="10" cy="4" r="1.7" fill="#a8123e" />
          <circle cx="6" cy="8" r="1.3" fill="#f4f1ea" opacity="0.25" />
        </pattern>
        <pattern id="crowd-far" width="9" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#0a4fa0" />
          <circle cx="6.5" cy="3" r="1.1" fill="#a8123e" />
        </pattern>
        <linearGradient id="pitch" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1f6b3a" />
          <stop offset="1" stopColor="#0f3f22" />
        </linearGradient>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.55" stopColor="#070b1f" stopOpacity="0" />
          <stop offset="1" stopColor="#070b1f" stopOpacity="1" />
        </linearGradient>
        <clipPath id="pitch-clip">
          <path d="M420 640 L1180 640 L1420 900 L180 900 Z" />
        </clipPath>
      </defs>

      <rect width="1600" height="900" fill="url(#sky)" />

      {/* Upper tier (far) */}
      <ellipse cx="800" cy="660" rx="860" ry="420" fill="url(#crowd-far)" />
      <ellipse cx="800" cy="660" rx="860" ry="420" fill="#070b1f" opacity="0.35" />
      {/* roof edge */}
      <path
        d="M-60 520 Q800 170 1660 520"
        fill="none"
        stroke="#f4f1ea"
        strokeOpacity="0.12"
        strokeWidth="3"
      />

      {/* Middle tier */}
      <ellipse cx="800" cy="690" rx="740" ry="300" fill="#0d1330" />
      <ellipse cx="800" cy="690" rx="740" ry="300" fill="url(#crowd)" />
      <path
        d="M60 690 Q800 330 1540 690"
        fill="none"
        stroke="#f2c230"
        strokeOpacity="0.5"
        strokeWidth="2"
      />

      {/* Lower tier */}
      <ellipse cx="800" cy="720" rx="620" ry="190" fill="#0a0f28" />
      <ellipse cx="800" cy="720" rx="620" ry="190" fill="url(#crowd)" opacity="0.9" />

      {/* Pitch */}
      <path d="M420 640 L1180 640 L1420 900 L180 900 Z" fill="url(#pitch)" />
      <g clipPath="url(#pitch-clip)" opacity="0.18">
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x="0" y={640 + i * 28} width="1600" height="14" fill="#fff" />
        ))}
      </g>
      <g fill="none" stroke="#f4f1ea" strokeOpacity="0.55" strokeWidth="2">
        <path d="M440 652 L1160 652 L1380 900 L220 900 Z" />
        <line x1="800" y1="652" x2="800" y2="900" />
        <ellipse cx="800" cy="760" rx="120" ry="38" />
        <path d="M640 652 L650 690 L950 690 L960 652" />
      </g>

      {/* Floodlight glows */}
      <rect width="1600" height="900" fill="url(#flood-l)" />
      <rect width="1600" height="900" fill="url(#flood-r)" />

      {/* Mosaic in the stand */}
      <text
        x="800"
        y="470"
        textAnchor="middle"
        fontFamily="var(--font-display), sans-serif"
        fontSize="58"
        fontWeight="800"
        letterSpacing="14"
        fill="#f2c230"
        opacity="0.09"
      >
        MÉS QUE UN CLUB
      </text>

      <rect width="1600" height="900" fill="url(#fade)" />
    </svg>
  );
}
