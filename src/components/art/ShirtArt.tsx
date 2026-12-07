import { cn } from "@/lib/utils";

interface ShirtArtProps {
  name: string;
  number?: number;
  variant?: "home" | "keeper";
  className?: string;
}

const SHIRT =
  "M62 22 L86 12 Q100 24 114 12 L138 22 L186 50 L168 92 L148 82 L150 206 Q100 214 50 206 L52 82 L32 92 L14 50 Z";

/**
 * Back of a match shirt with name and number — our stand-in for player photos.
 * Pure SVG, so it is razor sharp at any size and weighs nothing.
 */
export function ShirtArt({ name, number, variant = "home", className }: ShirtArtProps) {
  const id = `shirt-${number ?? name.replace(/\W/g, "")}-${variant}`;
  const keeper = variant === "keeper";
  const label = name.toUpperCase();
  const nameSize = label.length > 11 ? 10 : label.length > 8 ? 12 : 14;

  return (
    <svg
      viewBox="0 0 200 220"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={number ? `${name}, number ${number}` : name}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={SHIRT} />
        </clipPath>
        <linearGradient id={`${id}-shade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.35" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`${id}-fold`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${id}-clip)`}>
        {keeper ? (
          <>
            <rect width="200" height="220" fill="#151a2e" />
            {Array.from({ length: 14 }).map((_, i) => (
              <rect
                key={i}
                x={i * 16 - 10}
                y="0"
                width="2"
                height="220"
                fill="#f2c230"
                opacity="0.12"
                transform="skewX(-12)"
              />
            ))}
          </>
        ) : (
          Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              x={i * 24 - 8}
              y="0"
              width="24"
              height="220"
              fill={i % 2 ? "#a8123e" : "#0a4fa0"}
            />
          ))
        )}
        <rect width="200" height="220" fill={`url(#${id}-shade)`} />
        <rect width="200" height="110" fill={`url(#${id}-fold)`} />
        {/* sleeve cuffs */}
        <path
          d="M14 50 L32 92 L38 89 L20 47 Z M186 50 L168 92 L162 89 L180 47 Z"
          fill={keeper ? "#f2c230" : "#062b5e"}
          opacity="0.9"
        />
      </g>

      {/* collar */}
      <path
        d="M86 12 Q100 24 114 12"
        fill="none"
        stroke="#f2c230"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <text
        x="100"
        y="66"
        textAnchor="middle"
        fill={keeper ? "#f2c230" : "#f4f1ea"}
        fontFamily="var(--font-display), sans-serif"
        fontWeight="700"
        fontSize={nameSize}
        letterSpacing="1.5"
      >
        {label}
      </text>
      <text
        x="100"
        y="160"
        textAnchor="middle"
        fill={keeper ? "#f2c230" : "#f4f1ea"}
        fontFamily="var(--font-display), sans-serif"
        fontWeight="800"
        fontSize="84"
        stroke="#070b1f"
        strokeOpacity="0.25"
        strokeWidth="1"
      >
        {number ?? ""}
      </text>
    </svg>
  );
}
