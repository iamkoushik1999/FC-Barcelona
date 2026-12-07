"use client";

/* eslint-disable @next/next/no-img-element -- previewing our own generated PNG */
import { useState } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaRedditAlien, FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { LuCheck, LuDownload, LuLink, LuShare2 } from "react-icons/lu";
import { cn } from "@/lib/utils";

interface Props {
  /** Absolute URL of the match page — what gets shared. */
  url: string;
  text: string;
  /** Same-origin paths of the generated images. */
  image: string;
  squareImage: string;
  fileName: string;
}

const enc = encodeURIComponent;

/**
 * Share a result anywhere. Social links share the match page URL, whose Open
 * Graph image is the generated result card, so previews look right everywhere.
 * On phones, the native share sheet sends the image itself (Instagram, Stories…).
 */
export function SharePanel({ url, text, image, squareImage, fileName }: Props) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  // `hover` is each network's brand colour, applied on hover/focus.
  const networks: { name: string; href: string; Icon: IconType; hover: string }[] = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${enc(`${text} ${url}`)}`,
      Icon: FaWhatsapp,
      hover: "hover:bg-[#25D366] focus-visible:bg-[#25D366]",
    },
    {
      name: "X",
      href: `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}`,
      Icon: FaXTwitter,
      hover: "hover:bg-black hover:border-white/40 focus-visible:bg-black",
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      Icon: FaFacebookF,
      hover: "hover:bg-[#1877F2] focus-visible:bg-[#1877F2]",
    },
    {
      name: "Telegram",
      href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}`,
      Icon: FaTelegram,
      hover: "hover:bg-[#229ED9] focus-visible:bg-[#229ED9]",
    },
    {
      name: "Reddit",
      href: `https://www.reddit.com/submit?url=${enc(url)}&title=${enc(text)}`,
      Icon: FaRedditAlien,
      hover: "hover:bg-[#FF4500] focus-visible:bg-[#FF4500]",
    },
  ];

  async function nativeShare() {
    if (!navigator.share) return copy();
    setBusy(true);
    try {
      // Prefer sharing the image file itself where the platform supports it.
      const blob = await fetch(squareImage).then((r) => r.blob());
      const file = new File([blob], `${fileName}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${text} ${url}` });
      } else {
        await navigator.share({ title: text, text, url });
      }
    } catch {
      /* user cancelled or share failed — nothing to do */
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  const iconBtn =
    "grid h-11 w-11 place-items-center rounded-full border border-white/15 text-chalk transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent";

  return (
    <section
      id="share"
      aria-labelledby="share-title"
      className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
        <img src={image} alt={text} width={1200} height={630} className="block h-auto w-full" />
      </div>
      <div>
        <p className="eyebrow mb-3">Comparteix</p>
        <h2 id="share-title" className="text-5xl font-extrabold">
          Share the result
        </h2>
        <p className="text-mist mt-3 text-sm">
          Links show this card as their preview. On your phone, “Share image” sends the picture
          straight to Instagram, WhatsApp or anywhere else.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={nativeShare}
            disabled={busy}
            className="bg-chalk text-night hover:bg-senyera inline-flex h-11 items-center gap-2 rounded-full px-5 font-mono text-[0.68rem] tracking-[0.15em] uppercase transition-colors disabled:opacity-60"
          >
            <LuShare2 className="h-4 w-4" aria-hidden />
            {busy ? "Preparing…" : "Share image"}
          </button>

          <span aria-hidden className="mx-1 h-6 w-px bg-white/15" />

          {networks.map(({ name, href, Icon, hover }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${name}`}
              title={`Share on ${name}`}
              className={cn(iconBtn, hover)}
            >
              <Icon className="h-4.5 w-4.5" aria-hidden />
            </a>
          ))}

          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Link copied" : "Copy link"}
            title={copied ? "Link copied" : "Copy link"}
            className={cn(
              iconBtn,
              "hover:bg-white/10",
              copied && "border-emerald-400 text-emerald-300 hover:bg-transparent",
            )}
          >
            {copied ? (
              <LuCheck className="h-4.5 w-4.5" aria-hidden />
            ) : (
              <LuLink className="h-4.5 w-4.5" aria-hidden />
            )}
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          {copied ? "Link copied to clipboard" : ""}
        </p>

        <div className="text-mist mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a
            href={image}
            download={`${fileName}.png`}
            className="hover:text-chalk inline-flex items-center gap-2 transition-colors"
          >
            <LuDownload className="h-4 w-4" aria-hidden />
            Landscape <span className="text-mist/60 font-mono text-xs">1200×630</span>
          </a>
          <a
            href={squareImage}
            download={`${fileName}-square.png`}
            className="hover:text-chalk inline-flex items-center gap-2 transition-colors"
          >
            <LuDownload className="h-4 w-4" aria-hidden />
            Square <span className="text-mist/60 font-mono text-xs">1080×1080</span>
          </a>
        </div>
      </div>
    </section>
  );
}
