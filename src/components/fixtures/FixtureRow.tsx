import type { Fixture } from "@/types";
import { getOutcome } from "@/data/fixtures";
import { cn, formatDate, formatKickoff } from "@/lib/utils";
import { CompetitionTag } from "./CompetitionTag";
import { TeamBadge } from "./TeamBadge";

const outcomeStyle = {
  W: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
  D: "bg-white/10 text-chalk ring-white/20",
  L: "bg-grana/20 text-[#ff8aa8] ring-grana/40",
};

export function FixtureRow({ fixture: f, pending }: { fixture: Fixture; pending?: boolean }) {
  const outcome = getOutcome(f);
  const home = f.venue === "home";
  const [left, right] = home
    ? [
        { name: "Barça", code: "FCB", barca: true },
        { name: f.opponent, code: f.opponentShort, barca: false },
      ]
    : [
        { name: f.opponent, code: f.opponentShort, barca: false },
        { name: "Barça", code: "FCB", barca: true },
      ];
  const score = f.score ? (home ? f.score : [f.score[1], f.score[0]]) : null;

  return (
    <article className="group ease-out-expo relative grid grid-cols-1 gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05] sm:grid-cols-[180px_1fr_auto] sm:items-center sm:p-6">
      <div className="flex items-center gap-3 sm:block">
        <time dateTime={f.date} className="font-display block text-2xl font-bold uppercase">
          {formatDate(f.date, { weekday: "short", year: undefined })}
        </time>
        <p className="text-mist font-mono text-xs tracking-widest uppercase">
          {f.timeTbc ? "Time TBC" : `${formatKickoff(f.date)} CET`}
        </p>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
        <div className="flex items-center justify-end gap-3 text-right">
          <span
            className={cn(
              "font-display text-xl font-bold uppercase sm:text-2xl",
              left.barca && "text-senyera",
            )}
          >
            {left.name}
          </span>
          <TeamBadge code={left.code} barca={left.barca} className="hidden sm:grid" />
        </div>
        <div className="min-w-20 text-center">
          {score ? (
            <span className="font-display text-4xl font-extrabold tabular-nums">
              {score[0]}
              <span className="text-mist mx-1">–</span>
              {score[1]}
            </span>
          ) : pending ? (
            <span className="text-mist font-mono text-[0.6rem] leading-tight tracking-widest uppercase">
              Score
              <br />
              pending
            </span>
          ) : (
            <span className="text-mist font-mono text-xs tracking-widest uppercase">vs</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <TeamBadge code={right.code} barca={right.barca} className="hidden sm:grid" />
          <span
            className={cn(
              "font-display text-xl font-bold uppercase sm:text-2xl",
              right.barca && "text-senyera",
            )}
          >
            {right.name}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
        <CompetitionTag competition={f.competition} />
        <div className="flex items-center gap-2">
          <span className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
            {f.round}
          </span>
          {outcome && (
            <span
              className={cn(
                "grid h-6 w-6 place-items-center rounded-full font-mono text-[0.7rem] font-bold ring-1",
                outcomeStyle[outcome],
              )}
            >
              {outcome}
            </span>
          )}
        </div>
      </div>

      {f.note && <p className="text-mist text-sm sm:col-span-3">{f.note}</p>}
    </article>
  );
}
