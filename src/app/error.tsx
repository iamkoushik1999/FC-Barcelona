"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";

/** Shown only if a page has never rendered successfully and its data source is down. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="flex min-h-[80svh] flex-col items-start justify-center pt-32">
      <p className="eyebrow mb-4">Temps mort</p>
      <h1 className="text-7xl font-extrabold sm:text-9xl">Time-out</h1>
      <p className="text-mist mt-4 max-w-md text-lg">
        The live data feed is catching its breath. Give it a few seconds and try again.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="bg-chalk text-night hover:bg-senyera rounded-full px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="hover:border-chalk rounded-full border border-white/25 px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors"
        >
          Home
        </Link>
      </div>
    </Container>
  );
}
