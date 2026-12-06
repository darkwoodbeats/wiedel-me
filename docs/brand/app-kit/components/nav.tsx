"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Today", code: "01", icon: "M3 11.5 12 4l9 7.5M5.5 10v10h13V10" },
  { href: "/items", label: "Prices", code: "02", icon: "M4 20h16M7 17v-6m5 6V6m5 11v-8" },
  { href: "/sheets", label: "Sheets", code: "03", icon: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" },
  { href: "/review", label: "Check", code: "04", icon: "M12 3 3 19h18L12 3zM12 10v4M12 17h.01" },
  { href: "/activity", label: "Activity", code: "05", icon: "M3 12h4l3 7 4-14 3 7h4" },
];

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

function Count({ n }: { n: number }) {
  if (n <= 0) return null;
  return (
    <span className="ml-auto inline-flex min-w-5 items-center justify-center bg-horizon px-1.5 font-mono text-[10px] leading-5 text-void shadow-[0_0_12px_rgb(255_42_140/0.7)]">
      {n}
    </span>
  );
}

export function SideNav({ reviewCount }: { reviewCount: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {LINKS.map((l) => {
        const active = isActive(path, l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`group relative flex items-center gap-3 px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors ${
              active ? "text-ink" : "text-faint hover:text-ink"
            }`}
          >
            {active ? (
              <span
                aria-hidden
                className="absolute inset-0 border border-hairline bg-gradient-to-r from-[rgb(56_232_255/0.1)] to-transparent before:absolute before:inset-y-0 before:-left-px before:w-px before:bg-cyan before:shadow-[0_0_10px_#62f2ff]"
              />
            ) : null}
            <span className={`relative font-mono text-[10px] font-normal tracking-[0.2em] ${active ? "text-cyan" : "text-faint/70"}`}>{l.code}</span>
            <span className="relative">{l.label}</span>
            {l.href === "/review" ? <span className="relative ml-auto"><Count n={reviewCount} /></span> : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNav({ reviewCount }: { reviewCount: number }) {
  const path = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-[rgb(5_2_12/0.88)] pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {LINKS.map((l) => {
          const active = isActive(path, l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative flex flex-col items-center gap-1 pb-2 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  active ? "text-ink" : "text-faint"
                }`}
              >
                {active ? <span aria-hidden className="absolute inset-x-5 top-0 h-px bg-cyan shadow-[0_0_10px_#62f2ff]" /> : null}
                <svg viewBox="0 0 24 24" className={`h-5 w-5 ${active ? "text-cyan" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={l.icon} />
                </svg>
                {l.label}
                {l.href === "/review" && reviewCount > 0 ? (
                  <span className="absolute right-[24%] top-1.5 bg-horizon px-1 font-mono text-[9px] leading-4 text-void shadow-[0_0_10px_rgb(255_42_140/0.7)]">
                    {reviewCount}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
