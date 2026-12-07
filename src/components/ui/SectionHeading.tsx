import Link from "next/link";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeading({ eyebrow, title, href, linkLabel = "See all" }: Props) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="text-5xl font-extrabold sm:text-6xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group text-mist hover:text-chalk inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase transition-colors"
        >
          {linkLabel}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      )}
    </Reveal>
  );
}
