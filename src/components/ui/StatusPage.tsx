import Link from "next/link";
import { Container } from "./Container";

export interface StatusLink {
  href: string;
  label: string;
  hint?: string;
}

/**
 * Shared layout for 404 / error / offline states: big display headline, a plain
 * explanation, actions, and optional quick links so nobody hits a dead end.
 */
export function StatusPage({
  eyebrow,
  title,
  children,
  actions,
  links,
  linksLabel = "Or head to",
  size = "words",
}: {
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  links?: StatusLink[];
  linksLabel?: string;
  /** "digits" for 404-style numerals; "words" (smaller) for text headlines. */
  size?: "digits" | "words";
}) {
  return (
    <section className="grain relative overflow-hidden">
      <div
        aria-hidden
        className="stripes absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,black,transparent)] opacity-[0.06]"
      />
      <Container className="relative flex min-h-[85svh] flex-col justify-center pt-32 pb-16">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1
          className={
            size === "digits"
              ? "text-[clamp(4.5rem,16vw,13rem)] leading-[0.85] font-extrabold"
              : "text-[clamp(3.25rem,9vw,8rem)] leading-[0.9] font-extrabold"
          }
        >
          {title}
        </h1>
        <div className="text-mist mt-6 max-w-xl text-lg leading-relaxed">{children}</div>
        {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}

        {links && links.length > 0 && (
          <nav aria-label="Suggestions" className="mt-14">
            <p className="text-mist mb-4 font-mono text-[0.65rem] tracking-[0.18em] uppercase">
              {linksLabel}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group hover:border-senyera/40 flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.05]"
                  >
                    <span className="font-display group-hover:text-senyera flex items-center justify-between text-2xl font-bold uppercase transition-colors">
                      {l.label}
                      <span
                        aria-hidden
                        className="text-mist transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                    {l.hint && <span className="text-mist mt-1 text-sm">{l.hint}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </section>
  );
}

export const primaryBtn =
  "bg-chalk text-night hover:bg-senyera inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors disabled:opacity-60";
export const secondaryBtn =
  "hover:border-chalk inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors";

export const SECTION_LINKS: StatusLink[] = [
  { href: "/fixtures/", label: "Fixtures", hint: "Live scores, results & the table" },
  { href: "/squad/", label: "Squad", hint: "Every player this season" },
  { href: "/stats/", label: "Stats", hint: "Goals & assists leaderboard" },
  { href: "/news/", label: "News", hint: "Latest Barça headlines" },
];
