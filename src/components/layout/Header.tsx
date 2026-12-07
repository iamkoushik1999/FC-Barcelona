"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monogram } from "@/components/art/Monogram";
import { cn } from "@/lib/utils";
import { navLinks } from "./nav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <header
        className={cn(
          "ease-out-expo fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open
            ? "bg-night/80 border-b border-white/10 py-3 backdrop-blur-xl"
            : "border-b border-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="group flex items-center gap-3" aria-label="Blaugrana — home">
            <Monogram className="ease-out-expo transition-transform duration-500 group-hover:rotate-[360deg]" />
            <span className="leading-none">
              <span className="font-display block text-2xl font-extrabold tracking-wide uppercase">
                Blaugrana
              </span>
              <span className="text-mist block font-mono text-[0.6rem] tracking-[0.25em] uppercase">
                Culers since 1899
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={cn(
                      "relative px-4 py-2 font-mono text-xs tracking-[0.18em] uppercase transition-colors",
                      isActive(l.href) ? "text-chalk" : "text-mist hover:text-chalk",
                    )}
                  >
                    {l.label}
                    {isActive(l.href) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="from-blau via-grana to-senyera absolute inset-x-4 -bottom-0.5 h-0.5 bg-gradient-to-r"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span
              className={cn(
                "bg-chalk h-0.5 w-6 transition-transform duration-300",
                open && "translate-y-1 rotate-45",
              )}
            />
            <span
              className={cn(
                "bg-chalk h-0.5 w-6 transition-transform duration-300",
                open && "-translate-y-1 -rotate-45",
              )}
            />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="bg-night fixed inset-0 z-40 flex h-dvh flex-col justify-center px-6 md:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div aria-hidden className="stripes absolute inset-y-0 right-0 w-1/3 opacity-10" />
            <ul className="relative space-y-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                >
                  <Link href={l.href} className="group flex items-baseline gap-4">
                    <span className="font-display text-6xl font-extrabold uppercase">
                      {l.label}
                    </span>
                    <span className="text-senyera font-mono text-xs tracking-widest uppercase opacity-70">
                      {l.catalan}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
