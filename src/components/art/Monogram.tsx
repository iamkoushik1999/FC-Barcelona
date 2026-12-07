import { cn } from "@/lib/utils";

/** The site's own mark — a split roundel. Deliberately not the club crest. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-9 w-9", className)} aria-hidden>
      <defs>
        <clipPath id="mono-c">
          <circle cx="20" cy="20" r="18" />
        </clipPath>
      </defs>
      <g clipPath="url(#mono-c)">
        <rect width="40" height="40" fill="#0a4fa0" />
        {[8, 24].map((x) => (
          <rect key={x} x={x} y="0" width="8" height="40" fill="#a8123e" />
        ))}
      </g>
      <circle cx="20" cy="20" r="18" fill="none" stroke="#f2c230" strokeWidth="2" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontFamily="var(--font-display), sans-serif"
        fontWeight="800"
        fontSize="20"
        fill="#f4f1ea"
      >
        B
      </text>
    </svg>
  );
}
