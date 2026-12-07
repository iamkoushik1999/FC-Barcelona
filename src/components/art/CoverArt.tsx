import type { Article } from "@/types";
import { cn } from "@/lib/utils";
import { StadiumArt } from "./StadiumArt";

type Cover = Article["cover"];

/** Generated editorial covers for news articles — one look per category of story. */
export function CoverArt({ cover, className }: { cover: Cover; className?: string }) {
  return (
    <div className={cn("bg-ink relative overflow-hidden", className)} aria-hidden>
      {cover === "stadium" && <StadiumArt />}
      {cover === "night" && <Night />}
      {cover === "stripes" && <Stripes />}
      {cover === "trophy" && <Trophy />}
      {cover === "pitch" && <Pitch />}
    </div>
  );
}

function Stripes() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <g transform="rotate(-14 400 250)">
        {Array.from({ length: 16 }).map((_, i) => (
          <rect
            key={i}
            x={-300 + i * 90}
            y="-200"
            width="90"
            height="900"
            fill={i % 2 ? "#a8123e" : "#0a4fa0"}
          />
        ))}
      </g>
      <text
        x="40"
        y="460"
        fontFamily="var(--font-display), sans-serif"
        fontSize="300"
        fontWeight="800"
        fill="#f4f1ea"
        opacity="0.9"
      >
        26/27
      </text>
    </svg>
  );
}

function Trophy() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id="tg" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#3a2a05" />
          <stop offset="1" stopColor="#070b1f" />
        </radialGradient>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#a07a12" />
          <stop offset="0.5" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#a07a12" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#tg)" />
      {Array.from({ length: 40 }).map((_, i) => (
        <rect
          key={i}
          x={(i * 137) % 800}
          y={(i * 71) % 500}
          width="6"
          height="12"
          fill={i % 3 ? "#a8123e" : i % 2 ? "#0a4fa0" : "#f2c230"}
          transform={`rotate(${(i * 47) % 360} ${(i * 137) % 800} ${(i * 71) % 500})`}
          opacity="0.8"
        />
      ))}
      <g fill="url(#gold)" transform="translate(400 250)">
        <path d="M-70 -150 L70 -150 Q75 -60 20 -20 L12 40 L40 70 L-40 70 L-12 40 L-20 -20 Q-75 -60 -70 -150 Z" />
        <path
          d="M-70 -130 Q-130 -120 -105 -70 Q-90 -45 -55 -50"
          fill="none"
          stroke="url(#gold)"
          strokeWidth="10"
        />
        <path
          d="M70 -130 Q130 -120 105 -70 Q90 -45 55 -50"
          fill="none"
          stroke="url(#gold)"
          strokeWidth="10"
        />
        <rect x="-60" y="70" width="120" height="30" rx="3" />
      </g>
    </svg>
  );
}

function Pitch() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="800" height="500" fill="#14532d" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={i * 80} y="0" width="40" height="500" fill="#fff" opacity="0.05" />
      ))}
      <g fill="none" stroke="#f4f1ea" strokeOpacity="0.7" strokeWidth="3">
        <rect x="40" y="40" width="720" height="420" />
        <line x1="400" y1="40" x2="400" y2="460" />
        <circle cx="400" cy="250" r="70" />
        <rect x="40" y="140" width="110" height="220" />
        <rect x="650" y="140" width="110" height="220" />
      </g>
      {/* a little tactics board: 4-2-3-1 */}
      {[
        [90, 250],
        [190, 110],
        [180, 205],
        [180, 295],
        [190, 390],
        [270, 200],
        [270, 300],
        [340, 110],
        [340, 250],
        [340, 390],
        [420, 250],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x + 120}
          cy={y}
          r="13"
          fill={i === 0 ? "#f2c230" : "#a8123e"}
          stroke="#f4f1ea"
          strokeWidth="3"
        />
      ))}
      <path
        d="M460 250 Q560 180 620 210"
        fill="none"
        stroke="#f2c230"
        strokeWidth="3"
        strokeDasharray="8 8"
      />
    </svg>
  );
}

function Night() {
  return (
    <div className="relative h-full w-full">
      <StadiumArt />
      <div className="from-blau-deep/70 to-grana/40 absolute inset-0 bg-gradient-to-tr via-transparent mix-blend-multiply" />
    </div>
  );
}
