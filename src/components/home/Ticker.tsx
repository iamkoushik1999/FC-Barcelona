interface TickerProps {
  items: string[];
}

/** Infinite scrolling news/score strip, like the LED boards round the pitch. */
export function Ticker({ items }: TickerProps) {
  const loop = [...items, ...items];
  return (
    <div className="bg-grana-deep/40 relative overflow-hidden border-y border-white/10 py-4">
      <div className="animate-marquee flex w-max gap-12 hover:[animation-play-state:paused]">
        {loop.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="font-display flex items-center gap-12 text-xl font-bold tracking-wide whitespace-nowrap uppercase"
          >
            {item}
            <span className="text-senyera">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
