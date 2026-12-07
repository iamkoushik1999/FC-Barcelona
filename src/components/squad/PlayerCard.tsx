import Link from "next/link";
import type { Player } from "@/types";
import { ShirtArt } from "@/components/art/ShirtArt";
import { currentSeasonYear } from "@/lib/config";
import { nationTag } from "@/lib/utils";

export function PlayerCard({ player: p }: { player: Player }) {
  return (
    <Link
      href={`/squad/${p.slug}/`}
      className="group from-ink to-night ease-out-expo hover:border-senyera/40 relative block overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(168,18,62,0.45)]"
    >
      <span
        aria-hidden
        className="font-display group-hover:text-senyera/10 absolute top-2 left-4 text-8xl font-extrabold text-white/[0.04] transition-colors duration-500"
      >
        {p.number}
      </span>
      <div className="ease-out-expo relative mx-auto aspect-[10/11] w-4/5 pt-6 transition-transform duration-700 group-hover:scale-[1.06] group-hover:-rotate-2">
        <ShirtArt
          name={p.shirtName}
          number={p.number}
          variant={p.position === "Goalkeeper" ? "keeper" : "home"}
        />
      </div>
      <div className="bg-night/60 relative border-t border-white/10 px-5 py-4 backdrop-blur">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl leading-none font-bold uppercase">{p.name}</h3>
            <p className="text-mist mt-1.5 font-mono text-[0.68rem] tracking-[0.15em] uppercase">
              {p.role}
            </p>
          </div>
          <abbr
            title={p.nationality}
            className="text-mist mt-0.5 rounded border border-white/15 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-widest no-underline"
          >
            {nationTag(p.nationality)}
          </abbr>
        </div>
        <div className="mt-3 flex gap-1.5">
          {p.captain && <Chip tone="gold">Captain</Chip>}
          {p.fromAcademy && <Chip>La Masia</Chip>}
          {p.joined === currentSeasonYear() && !p.fromAcademy && <Chip tone="grana">New</Chip>}
        </div>
      </div>
    </Link>
  );
}

function Chip({ children, tone }: { children: React.ReactNode; tone?: "gold" | "grana" }) {
  const t =
    tone === "gold"
      ? "bg-senyera/15 text-senyera"
      : tone === "grana"
        ? "bg-grana/25 text-[#ff8aa8]"
        : "bg-blau/25 text-[#9cc4ff]";
  return (
    <span className={`rounded px-2 py-0.5 font-mono text-[0.6rem] tracking-widest uppercase ${t}`}>
      {children}
    </span>
  );
}
