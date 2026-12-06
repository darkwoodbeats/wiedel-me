import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import "./globals.css";
import { brandFontVariables } from "@/brand/fonts";
import { Credit } from "@/brand/wordmark";
import { config } from "@/lib/config";
import { isOwner } from "@/lib/kit/auth";
import { pendingReviewCount } from "@/lib/alerts/digest";
import { BottomNav, SideNav } from "@/components/nav";

export const metadata: Metadata = {
  title: `${config.businessName} · Price watch`,
  description: "Distributor price changes, deals and cheaper sources, read from the sheets they send.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#030108", colorScheme: "dark" };

function AiStatus() {
  const live = config.ai.live;
  return (
    <p className="hud flex items-center gap-2.5">
      <span
        aria-hidden
        className={`h-1.5 w-1.5 ${live ? "bg-cyan shadow-[0_0_8px_#62f2ff]" : "bg-sun shadow-[0_0_8px_#ffc46b]"}`}
      />
      <span>
        AI <b className="mx-1 font-normal opacity-50">{"//"}</b>
        <span className={live ? "text-cyan" : "text-sun"}>{live ? config.ai.model.replace("claude-", "").replace(/-/g, " ") : "demo mode"}</span>
      </span>
    </p>
  );
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Render per request: the nav reads the database, which must never be touched at build time.
  await connection();
  const owner = await isOwner();
  const reviewCount = owner ? await pendingReviewCount() : 0;

  return (
    <html lang="en" className={`${brandFontVariables} h-full`}>
      <body className="min-h-full">
        <div className="night" aria-hidden />
        <div className={owner ? "lg:grid lg:min-h-dvh lg:grid-cols-[264px_minmax(0,1fr)]" : ""}>
          {owner ? (
            <aside className="sticky top-0 hidden h-dvh flex-col border-r border-hairline bg-[rgb(5_2_12/0.55)] px-5 py-8 lg:flex">
              <div className="px-3">
                <p className="eyebrow mb-4">Price watch</p>
                <p className="display text-[28px] leading-[0.95]">
                  <span className="chrome">{config.businessName}</span>
                </p>
              </div>
              <div className="mx-3 my-8 h-px [background:var(--hud-rule)]" />
              <SideNav reviewCount={reviewCount} />
              <div className="mt-auto space-y-5 px-3">
                <AiStatus />
                <div className="h-px [background:var(--hud-rule)]" />
                <Credit />
              </div>
            </aside>
          ) : null}

          <div className="min-w-0">
            {owner ? (
              <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-hairline bg-[rgb(5_2_12/0.85)] px-4 py-3.5 backdrop-blur-md sm:px-8 lg:hidden">
                <div className="min-w-0">
                  <p className="hud text-cyan">Price watch</p>
                  <p className="display mt-1 truncate text-[20px]">
                    <span className="chrome">{config.businessName}</span>
                  </p>
                </div>
                <AiStatus />
              </header>
            ) : null}

            {owner && !config.ai.live ? (
              <div className="border-b border-[rgb(255_196_107/0.25)] bg-[rgb(255_196_107/0.05)] px-4 py-2.5 sm:px-8 lg:px-12">
                <p className="font-mono text-[11px] leading-relaxed tracking-[0.06em] text-sun">
                  DEMO MODE <b className="mx-1 font-normal opacity-60">{"//"}</b> Sample sheets are read from saved answers. Add{" "}
                  <code className="text-ink">ANTHROPIC_API_KEY</code> to read real sheets with Claude.
                </p>
              </div>
            ) : null}

            <main className={owner ? "mx-auto w-full max-w-6xl px-4 pb-10 pt-8 sm:px-8 lg:px-12 lg:pb-16 lg:pt-12" : "px-4"}>
              {children}
            </main>

            {owner ? <Credit className="px-4 pb-28 sm:px-8 lg:hidden" /> : null}
          </div>
        </div>
        {owner ? <BottomNav reviewCount={reviewCount} /> : null}
      </body>
    </html>
  );
}
