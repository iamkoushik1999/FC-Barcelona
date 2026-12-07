/* eslint-disable @next/next/no-img-element -- Satori renders plain <img>, not next/image */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getMatch } from "@/lib/football-data";
import { outcome, scoreline } from "@/lib/fixtures";
import { formatDate } from "@/lib/utils";

/**
 * Match card image, used for link previews (Open Graph) and for the "download
 * image" share option. `?format=square` gives a 1080×1080 version for Instagram.
 */

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
const fontsPromise = Promise.all([
  font("BigShoulders-ExtraBold.ttf"),
  font("JetBrainsMono-Medium.ttf"),
  font("Manrope-SemiBold.ttf"),
]);

const C = {
  night: "#070b1f",
  ink: "#0d1330",
  blau: "#0a4fa0",
  grana: "#a8123e",
  senyera: "#f2c230",
  chalk: "#f4f1ea",
  mist: "#a9b0c9",
};

/** Inline remote crests so a slow/missing image can't break the render. */
async function inline(url?: string) {
  if (!url) return undefined;
  try {
    const res = await fetch(url, { next: { revalidate: 60 * 60 * 24 * 30 } });
    if (!res.ok) return undefined;
    const type =
      res.headers.get("content-type") ?? (url.endsWith(".svg") ? "image/svg+xml" : "image/png");
    return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
  } catch {
    return undefined;
  }
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const square = new URL(req.url).searchParams.get("format") === "square";
  const [res, fonts] = await Promise.all([getMatch(id), fontsPromise]);
  const f = res.ok ? res.data : undefined;
  if (!f) return new Response("Match not found", { status: 404 });

  const s = scoreline(f);
  const [homeCrest, awayCrest] = await Promise.all([inline(s.homeCrest), inline(s.awayCrest)]);
  const finished = f.status === "finished";
  const live = f.status === "live";
  const won = outcome(f) === "W";

  const W = square ? 1080 : 1200;
  const H = square ? 1080 : 630;
  const crest = square ? 200 : 150;
  const scoreSize = square ? 260 : 190;
  const nameSize = square ? 56 : 46;

  const badge = finished ? "FULL TIME" : live ? "LIVE" : "MATCHDAY";
  const badgeBg = finished ? C.senyera : live ? "#ff3b6b" : C.blau;
  const badgeFg = finished ? C.night : C.chalk;
  const scoreText = finished || live ? `${s.homeGoals}–${s.awayGoals}` : "VS";
  const ht = f.halfTimeScore ? scoreline({ ...f, score: f.halfTimeScore }) : undefined;

  const Team = ({ name, img }: { name: string; img?: string }) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: square ? 300 : 300,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: crest,
          height: crest,
          borderRadius: crest,
          background: "rgba(255,255,255,0.06)",
          border: name === "Barça" ? `4px solid ${C.senyera}` : "2px solid rgba(255,255,255,0.15)",
        }}
      >
        {img ? (
          <img
            src={img}
            width={crest * 0.62}
            height={crest * 0.62}
            style={{ objectFit: "contain" }}
            alt=""
          />
        ) : (
          <div
            style={{
              display: "flex",
              fontFamily: "Display",
              fontSize: crest * 0.3,
              color: C.chalk,
            }}
          >
            {name.slice(0, 3).toUpperCase()}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 22,
          fontFamily: "Display",
          fontSize: nameSize,
          color: name === "Barça" ? C.senyera : C.chalk,
          textTransform: "uppercase",
          textAlign: "center",
          lineHeight: 1,
        }}
      >
        {name}
      </div>
    </div>
  );

  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: `radial-gradient(circle at 50% 0%, #16205a 0%, ${C.ink} 45%, ${C.night} 100%)`,
        color: C.chalk,
        fontFamily: "Sans",
        overflow: "hidden",
      }}
    >
      {/* blaugrana stripes, faded */}
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: W * 0.42,
          opacity: 0.16,
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} style={{ display: "flex", flex: 1, background: i % 2 ? C.grana : C.blau }} />
        ))}
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          inset: 0,
          background: `linear-gradient(90deg, ${C.night} 35%, rgba(7,11,31,0.2) 100%)`,
        }}
      />
      {/* bottom stripe bar */}
      <div
        style={{ display: "flex", position: "absolute", left: 0, right: 0, bottom: 0, height: 12 }}
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} style={{ display: "flex", flex: 1, background: i % 2 ? C.grana : C.blau }} />
        ))}
      </div>

      {/* header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: square ? "60px 64px 0" : "44px 56px 0",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: 999,
              background: badgeBg,
              color: badgeFg,
              fontFamily: "Mono",
              fontSize: 22,
              letterSpacing: 3,
            }}
          >
            {badge}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Mono",
              fontSize: 22,
              color: C.mist,
              letterSpacing: 2,
            }}
          >
            {`${f.competition} · ${f.round}`.toUpperCase()}
          </div>
        </div>
      </div>

      {/* scoreline — Satori needs explicit containers (no fragments) for layout */}
      {square ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "center",
              alignItems: "flex-start",
              gap: 120,
            }}
          >
            <Team name={s.homeName} img={homeCrest} />
            <Team name={s.awayName} img={awayCrest} />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontFamily: "Display",
              fontSize: scoreSize,
              lineHeight: 1,
            }}
          >
            {scoreText}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flex: 1,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            position: "relative",
          }}
        >
          <Team name={s.homeName} img={homeCrest} />
          <div
            style={{
              display: "flex",
              fontFamily: "Display",
              fontSize: scoreSize,
              lineHeight: 1,
              margin: "0 24px",
              minWidth: 330,
              justifyContent: "center",
            }}
          >
            {scoreText}
          </div>
          <Team name={s.awayName} img={awayCrest} />
        </div>
      )}

      {/* footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: square ? "0 64px 60px" : "0 56px 40px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Mono",
              fontSize: 22,
              color: C.mist,
              letterSpacing: 1,
            }}
          >
            {[
              formatDate(f.date, { weekday: "short" }),
              f.stadium,
              ht ? `HT ${ht.homeGoals}–${ht.awayGoals}` : undefined,
            ]
              .filter(Boolean)
              .join("  ·  ")
              .toUpperCase()}
          </div>
          {won && (
            <div style={{ display: "flex", fontFamily: "Display", fontSize: 40, color: C.senyera }}>
              FORÇA BARÇA!
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              width: 44,
              height: 44,
              borderRadius: 44,
              border: `3px solid ${C.senyera}`,
              background: `linear-gradient(90deg, ${C.blau} 0%, ${C.blau} 25%, ${C.grana} 25%, ${C.grana} 50%, ${C.blau} 50%, ${C.blau} 75%, ${C.grana} 75%)`,
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Display",
              fontSize: 26,
            }}
          >
            B
          </div>
          <div style={{ display: "flex", fontFamily: "Display", fontSize: 32, letterSpacing: 1 }}>
            BLAUGRANA
          </div>
        </div>
      </div>
    </div>,
    {
      width: W,
      height: H,
      fonts: [
        { name: "Display", data: fonts[0], weight: 800, style: "normal" },
        { name: "Mono", data: fonts[1], weight: 500, style: "normal" },
        { name: "Sans", data: fonts[2], weight: 600, style: "normal" },
      ],
      headers: {
        // Finished results never change; live/upcoming cards refresh quickly.
        "Cache-Control": finished
          ? "public, max-age=3600, s-maxage=31536000, immutable"
          : "public, max-age=30, s-maxage=30",
      },
    },
  );
  return image;
}
