import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

// Building blocks in the Wiedel.me language. Classes like .panel, .eyebrow, .chip and .btn live in globals.css.

export function Panel({
  children,
  className = "",
  horizon = false,
  brackets = false,
}: {
  children: ReactNode;
  className?: string;
  horizon?: boolean;
  brackets?: boolean;
}) {
  return (
    <section className={`panel ${horizon ? "horizon" : ""} ${brackets ? "brackets" : ""} ${className}`}>
      {brackets ? (
        <>
          <span className="bracket-tl" aria-hidden />
          <span className="bracket-br" aria-hidden />
        </>
      ) : null}
      {children}
    </section>
  );
}

export function PageHead({ eyebrow, title, sub, action }: { eyebrow: ReactNode; title: string; sub?: ReactNode; action?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="display text-[clamp(2.1rem,5.5vw,3.6rem)] leading-[0.95] text-balance">
          <span className="chrome">{title}</span>
        </h1>
        {sub ? <p className="mt-4 max-w-2xl text-[15px] text-muted">{sub}</p> : null}
      </div>
      {action}
    </header>
  );
}

export function SectionHead({ children, href, linkText, className = "" }: { children: ReactNode; href?: string; linkText?: string; className?: string }) {
  return (
    <div className={`mb-3 mt-10 flex items-center justify-between gap-3 ${className}`}>
      <h2 className="eyebrow">{children}</h2>
      {href ? (
        <Link href={href} className="hud hover:text-cyan">
          {linkText ?? "See all"} →
        </Link>
      ) : null}
    </div>
  );
}

// Status colors: magenta = costs more, cyan = costs less, sun = deal, violet = cheaper elsewhere, horizon = check.
const TONE: Record<string, { label: string; color: string }> = {
  price_up: { label: "Up", color: "text-magenta" },
  price_down: { label: "Down", color: "text-cyan" },
  deal: { label: "Deal", color: "text-sun" },
  switch: { label: "Cheaper", color: "text-violet" },
  price_check: { label: "Check", color: "text-horizon" },
  held: { label: "Held", color: "text-horizon" },
  best: { label: "Best", color: "text-cyan" },
  error: { label: "Error", color: "text-horizon" },
  neutral: { label: "", color: "text-muted" },
};

export const toneColor = (kind: string) => (TONE[kind] ?? TONE.neutral).color;

export function Chip({ kind, children }: { kind: string; children?: ReactNode }) {
  const tone = TONE[kind] ?? TONE.neutral;
  return <span className={`chip ${tone.color}`}>{children ?? tone.label}</span>;
}

export function StatTile({ label, value, note, kind = "neutral", href }: { label: string; value: ReactNode; note?: string; kind?: string; href?: string }) {
  const body = (
    <div className={`panel lit-top h-full px-4 pb-4 pt-3.5 transition-colors hover:border-[rgb(228_218_255/0.28)] ${toneColor(kind)}`}>
      <p className="hud">{label}</p>
      <p className="display num mt-3 text-[2.6rem] leading-none text-ink">{value}</p>
      {note ? <p className="hud mt-2 normal-case tracking-[0.08em]">{note}</p> : null}
    </div>
  );
  return href ? <Link href={href} className="block h-full">{body}</Link> : body;
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="border border-dashed border-hairline px-5 py-10 text-center text-sm text-faint">{children}</div>
  );
}

export function Meter({ value, max, style }: { value: number; max: number; style?: CSSProperties }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(max, 0.0001)) * 100));
  return (
    <div className="h-1.5 w-full bg-[rgb(228_218_255/0.08)]" style={style}>
      <div
        className="h-full bg-gradient-to-r from-cyan to-magenta shadow-[0_0_12px_rgb(255_92_192/0.5)]"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
