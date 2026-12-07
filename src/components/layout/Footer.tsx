import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { Monogram } from "@/components/art/Monogram";
import { Container } from "@/components/ui/Container";
import { AUTHOR } from "@/lib/utils";
import { navLinks } from "./nav";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/10">
      <div aria-hidden className="stripes h-1.5 w-full" />
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Monogram className="h-11 w-11" />
            <span className="font-display text-3xl font-extrabold uppercase">Blaugrana</span>
          </div>
          <p className="text-mist mt-5 max-w-sm text-sm leading-relaxed">
            A fan-made corner of the internet for FC Barcelona&apos;s men&apos;s first team. Built
            by a culer, for culers — fixtures, squad, transfers, history and the occasional
            over-emotional match report.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4">Navega</p>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-mist hover:text-chalk text-sm transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Cant del Barça</p>
          <blockquote className="font-display text-chalk/90 text-2xl leading-tight uppercase">
            “Tot el camp
            <br />
            és un clam,
            <br />
            som la gent blaugrana.”
          </blockquote>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="text-mist/80 flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            Unofficial fan site. Not affiliated with, endorsed by or connected to FC Barcelona. All
            club names and marks belong to their owners.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:justify-end">
            <span>
              Made by{" "}
              <a
                href={AUTHOR.url}
                target="_blank"
                rel="noopener noreferrer author"
                className="group text-chalk hover:text-senyera inline-flex items-center gap-1.5 font-medium transition-colors"
              >
                <FaGithub className="h-3.5 w-3.5 opacity-80 group-hover:opacity-100" aria-hidden />
                {AUTHOR.name}
              </a>
            </span>
            <span aria-hidden className="hidden text-white/20 sm:inline">
              ·
            </span>
            <span className="font-mono tracking-widest uppercase">
              Visca el Barça · {new Date().getFullYear()}
            </span>
          </p>
        </Container>
      </div>

      <p
        aria-hidden
        className="font-display pointer-events-none text-center text-[18vw] leading-[0.8] font-extrabold text-white/[0.035] uppercase select-none"
      >
        Força Barça
      </p>
    </footer>
  );
}
