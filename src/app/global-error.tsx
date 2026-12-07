"use client";

import "./globals.css";

/**
 * Last-resort boundary for errors in the root layout itself. It replaces the
 * whole document, so it brings its own <html>/<body> and uses system fonts.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-night text-chalk">
        <title>Something went wrong · Blaugrana</title>
        <main className="flex min-h-dvh flex-col items-start justify-center gap-6 px-6 sm:px-16">
          <p className="font-mono text-xs tracking-[0.2em] text-[#f2c230] uppercase">Temps mort</p>
          <h1 className="text-6xl font-extrabold tracking-tight uppercase sm:text-8xl">
            Something broke
          </h1>
          <p className="max-w-lg text-lg text-[#a9b0c9]">
            The site hit an unexpected error. Try again, and if it keeps happening, come back in a
            minute.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => retry()}
              className="rounded-full bg-[#f4f1ea] px-7 py-3.5 font-mono text-xs tracking-[0.18em] text-[#070b1f] uppercase"
            >
              Try again
            </button>
            {/* A plain <a> on purpose: forces a full reload when the app shell itself failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="rounded-full border border-white/25 px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase"
            >
              Home
            </a>
          </div>
          {error.digest && (
            <p className="font-mono text-xs text-[#a9b0c9]/60">Ref: {error.digest}</p>
          )}
        </main>
      </body>
    </html>
  );
}
