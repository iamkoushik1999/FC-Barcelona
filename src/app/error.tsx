"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { primaryBtn, secondaryBtn, StatusPage } from "@/components/ui/StatusPage";

const AUTO_RETRY_SECONDS = 20;

/**
 * Shown when a page can't render, usually because the data feed is rate-limited
 * or down and there's no cached copy yet. Retries automatically (feeds recover
 * within a minute), and straight away when an offline visitor reconnects.
 */
export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const [offline, setOffline] = useState(false);
  const [seconds, setSeconds] = useState(AUTO_RETRY_SECONDS);
  const [retrying, setRetrying] = useState(false);

  const doRetry = useCallback(() => {
    setRetrying(true);
    retry(); // re-fetches the server data and re-renders the page
  }, [retry]);

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Track connectivity: offline visitors get a different message and an instant retry on reconnect.
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    const back = () => {
      setOffline(false);
      doRetry();
    };
    const t = setTimeout(update, 0);
    window.addEventListener("offline", update);
    window.addEventListener("online", back);
    return () => {
      clearTimeout(t);
      window.removeEventListener("offline", update);
      window.removeEventListener("online", back);
    };
  }, [doRetry]);

  // Count down to an automatic retry; paused while offline or the tab is hidden.
  const remaining = useRef(AUTO_RETRY_SECONDS);
  useEffect(() => {
    if (offline || retrying) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      remaining.current -= 1;
      if (remaining.current <= 0) {
        clearInterval(id);
        doRetry();
      } else {
        setSeconds(remaining.current);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [offline, retrying, doRetry]);

  return offline ? (
    <StatusPage
      eyebrow="Sense connexió"
      title="Offline"
      actions={
        <button type="button" onClick={doRetry} className={primaryBtn}>
          Try again
        </button>
      }
    >
      You&apos;re not connected to the internet. The page will load as soon as you&apos;re back
      online.
    </StatusPage>
  ) : (
    <StatusPage
      eyebrow="Temps mort"
      title="Time-out"
      actions={
        <>
          <button type="button" onClick={doRetry} disabled={retrying} className={primaryBtn}>
            {retrying ? "Retrying…" : "Try again"}
          </button>
          <Link href="/" className={secondaryBtn}>
            Home
          </Link>
          {!retrying && (
            <span
              className="text-mist font-mono text-[0.65rem] tracking-widest uppercase"
              aria-live="polite"
            >
              Retrying automatically in {seconds}s
            </span>
          )}
        </>
      }
    >
      The live data feed is catching its breath. This usually clears up within a minute.
      {error.digest && (
        <span className="text-mist/60 mt-3 block font-mono text-xs">Ref: {error.digest}</span>
      )}
    </StatusPage>
  );
}
