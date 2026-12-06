import { Chip, Empty } from "@/components/ui";
import { dateTime } from "@/lib/format";

export interface AlertItem {
  id: number;
  kind: string;
  title: string;
  body: string | null;
  created_at: Date;
  sent_at: Date | null;
  sent_via: string | null;
}

// Alert titles start with "Up $1.50: ", "Deal: " and so on for the text message; the chip says that here.
const stripLead = (title: string) => title.replace(/^(Up|Down) \$[\d,.]+: |^(Deal|Cheaper elsewhere): /, "");

export function AlertList({ alerts, timeZone }: { alerts: AlertItem[]; timeZone: string }) {
  if (alerts.length === 0) return <Empty>No alerts yet. They show up here when a sheet changes a price.</Empty>;
  return (
    <ul className="panel rows">
      {alerts.map((a) => {
        const amount = a.title.match(/^(?:Up|Down) (\$[\d,.]+)/)?.[1];
        return (
          <li key={a.id} className="flex flex-col gap-2 px-4 py-3.5 sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-3 sm:px-5">
            <div className="sm:pt-0.5">
              <Chip kind={a.kind}>
                {a.kind === "price_up" ? `+${amount}` : a.kind === "price_down" ? `−${amount}` : undefined}
              </Chip>
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-medium leading-snug">{stripLead(a.title)}</p>
              {a.body ? <p className="mt-0.5 text-sm text-muted">{a.body}</p> : null}
              <p className="hud mt-1.5 tracking-[0.14em]">
                {dateTime(a.created_at, timeZone)}
                <b className="mx-2 font-normal opacity-50">{"//"}</b>
                {a.sent_at
                  ? a.sent_via === "preview"
                    ? "in a saved preview"
                    : `sent by ${a.sent_via === "sms" ? "text" : "email"}`
                  : <span className="text-cyan/80">not sent yet</span>}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
