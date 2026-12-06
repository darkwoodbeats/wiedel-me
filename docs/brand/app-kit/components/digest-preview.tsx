import type { Digest } from "@/lib/alerts/digest";

// The owner's next text, laid out the way it reads on a phone: the summary, then one block per kind of change with the
// amounts lined up, then what's left. The exact characters that get sent are one tap away underneath.

const TONE: Record<string, { label: string; dot: string; amount: string }> = {
  switch: { label: "text-violet", dot: "bg-violet shadow-[0_0_8px_#b69bff]", amount: "text-violet" },
  price_up: { label: "text-magenta", dot: "bg-magenta shadow-[0_0_8px_#ff5cc0]", amount: "text-magenta" },
  price_down: { label: "text-cyan", dot: "bg-cyan shadow-[0_0_8px_#62f2ff]", amount: "text-cyan" },
  deal: { label: "text-sun", dot: "bg-sun shadow-[0_0_8px_#ffc46b]", amount: "text-sun" },
};

export function DigestPreview({ digest }: { digest: Digest }) {
  return (
    <div className="border border-[rgb(98_242_255/0.28)] bg-[rgb(98_242_255/0.035)] shadow-[0_0_28px_rgb(98_242_255/0.06),inset_0_0_24px_rgb(98_242_255/0.03)]">
      <p className="border-b border-hairline px-4 py-3 text-[14.5px] font-medium leading-snug text-ink">{digest.summary}</p>

      <div className="divide-y divide-[rgb(228_218_255/0.08)]">
        {digest.sections.map((s) => {
          const tone = TONE[s.kind] ?? TONE.switch;
          return (
            <section key={s.kind} className="px-4 py-3">
              <h3 className={`mb-2 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] ${tone.label}`}>
                <span aria-hidden className={`h-1.5 w-1.5 ${tone.dot}`} />
                {s.label}
              </h3>
              <ul className="space-y-1.5">
                {s.lines.map((l, i) => (
                  <li key={i} className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-2 text-[13.5px] leading-snug">
                    {l.amount ? <span className={`num pt-px font-mono text-[12px] ${tone.amount}`}>{l.amount}</span> : null}
                    <span className={l.amount ? "text-muted" : "col-span-2 text-muted"}>{l.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {digest.more > 0 || digest.held > 0 ? (
        <div className="space-y-1 border-t border-hairline px-4 py-3 text-[13px]">
          {digest.more > 0 ? <p className="text-faint">+{digest.more} more in the app.</p> : null}
          {digest.held > 0 ? (
            <p className="text-horizon-core">
              {digest.held} price{digest.held > 1 ? "s" : ""} held for you to check.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
