import Link from "next/link";
import { config } from "@/lib/config";
import { buildDigest, digestChannel, digestText, pendingReviewCount, smsSegments, unsentAlerts } from "@/lib/alerts/digest";
import { recentAlerts, stats } from "@/lib/recipes/price-watch/queries";
import { resetDemo } from "@/app/actions";
import { AlertList } from "@/components/alert-list";
import { DigestPreview } from "@/components/digest-preview";
import { DigestButton, SampleWeekButtons, SubmitButton } from "@/components/forms";
import { PageHead, Panel, SectionHead, StatTile } from "@/components/ui";

export const maxDuration = 300;

export default async function Today() {
  const [s, alerts, unsent, pending] = await Promise.all([stats(), recentAlerts(30), unsentAlerts(), pendingReviewCount()]);
  const channel = digestChannel();
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: config.timezone });
  const digest = unsent.length > 0 ? buildDigest(unsent, pending) : null;
  const sent = digest ? digestText(digest, { plain: channel.channel !== "email" }) : "";
  const sms = smsSegments(sent);
  const count = (kind: string) => unsent.filter((a) => a.kind === kind).length;
  const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: config.timezone });

  return (
    <>
      <PageHead
        eyebrow={<>Today <b>{"//"}</b> {today}</>}
        title="Price watch"
        sub={`${s.items} items watched across ${s.distributors} distributor${s.distributors === 1 ? "" : "s"}, from ${s.sheets} sheet${s.sheets === 1 ? "" : "s"} read so far.`}
      />

      {s.sheets === 0 ? (
        <Panel brackets horizon className="mb-8 p-6 sm:p-8">
          <p className="eyebrow mb-4">How it works</p>
          <p className="max-w-3xl text-[17px] leading-relaxed text-muted">
            Your distributors send price sheets. Forward them here or upload them, and every price gets read, compared with
            what each distributor charged before, and turned into one short text:{" "}
            <span className="text-ink">what went up, what went down, which deals are running and where something just got cheaper.</span>
          </p>
          {config.demoTools ? <p className="hud mt-5">To see it work, load week 1 of the sample sheets, then week 2.</p> : null}
        </Panel>
      ) : null}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatTile label="Prices up" value={count("price_up")} note="since last text" kind="price_up" />
        <StatTile label="Prices down" value={count("price_down")} note="since last text" kind="price_down" />
        <StatTile label="Deals" value={count("deal") + count("switch")} note="incl. cheaper sources" kind="deal" />
        <StatTile label="To check" value={s.reviews} note={s.reviews ? "held, not counted" : "all clear"} kind="price_check" href="/review" />
      </div>

      <div className="mt-2 grid gap-x-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <SectionHead>Latest alerts</SectionHead>
          <AlertList alerts={alerts} timeZone={config.timezone} />
        </div>

        {/* On phones the next text comes first; on wide screens it sits beside the alerts. */}
        <div className="order-first min-w-0 lg:order-none">
          <SectionHead>Your next text</SectionHead>
          <Panel horizon className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="hud">
                {channel.channel === "sms" ? "Text" : channel.channel === "email" ? "Email" : "Preview"}
                <b className="mx-2 font-normal opacity-50">{"//"}</b>
                {config.businessName}
              </p>
              <p className="hud">{time}</p>
            </div>
            {digest ? (
              <>
                <DigestPreview digest={digest} />
                <details className="group mt-3">
                  <summary className="hud flex cursor-pointer list-none items-center justify-between gap-3 tracking-[0.16em] hover:text-cyan">
                    <span className="whitespace-nowrap">
                      <span className="group-open:hidden">+ Exact text</span>
                      <span className="hidden group-open:inline">− Exact text</span>
                    </span>
                    {channel.channel !== "email" ? (
                      <span className="whitespace-nowrap tracking-[0.1em]">
                        {sms.segments} SMS <b className="mx-1 font-normal opacity-50">{"//"}</b> {sms.length} chars
                      </span>
                    ) : null}
                  </summary>
                  <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap border-l border-[rgb(98_242_255/0.4)] pl-3 font-mono text-[11.5px] leading-relaxed text-muted">
                    {sent}
                  </pre>
                </details>
                <p className="mt-4 text-[13px] leading-relaxed text-muted">
                  {channel.channel === "sms"
                    ? `Goes out by text to ${channel.to} with the morning digest.`
                    : channel.channel === "email"
                      ? `Goes out by email to ${channel.to} with the morning digest.`
                      : "No phone or email is set up yet, so this stays a preview."}
                  {pending > 0 ? (
                    <>
                      {" "}
                      <Link href="/review" className="link text-horizon-core">
                        {pending} held for you to check
                      </Link>{" "}
                      won&apos;t count until you do.
                    </>
                  ) : null}
                </p>
                <div className="mt-5">
                  <DigestButton label={channel.channel === "preview" ? "Mark as previewed" : "Send it now"} />
                </div>
              </>
            ) : (
              <p className="py-6 text-center text-sm text-faint">Nothing new since the last text.</p>
            )}
          </Panel>

          {config.demoTools ? (
            <>
              <SectionHead>Demo</SectionHead>
              <Panel brackets className="p-5">
                <p className="text-sm leading-relaxed text-muted">
                  Sample sheets from three made-up distributors: a PDF price book, a CSV export and plain emails. Week 2
                  raises some prices, cuts others, adds deals and has one misprinted price.
                </p>
                <div className="mt-5">
                  <SampleWeekButtons />
                </div>
                <form action={resetDemo} className="mt-5 border-t border-hairline pt-4">
                  <SubmitButton ghost pending="Clearing…">Start over</SubmitButton>
                </form>
              </Panel>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
