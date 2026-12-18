import hero from "@/components/hero/OutrunHero.module.css";
import type { CallOutCopy } from "@/lib/callouts";
import { BookCallLink } from "./BookCallLink";
import styles from "./CallOut.module.css";
import { HorizonArt } from "./HorizonArt";
import panel from "./panel.module.css";
import { Reveal } from "./Reveal";
import s from "./section.module.css";

/**
 * A contact call to action between two home page sections: one line that picks up where the
 * section above left off, and the two ways to reach out (the inquiry form, or a call). Each one
 * on the page is set its own way (`look`), so they read as stops along the way, not one banner
 * repeated:
 *  - panel: the framed panel with the horizon along its foot and CONTACT behind it in the hero's
 *    hollow neon letters
 *  - horizon: full width, centered, standing on the hero's horizon and grid floor
 *  - portrait: one slim line between hairlines, with Caleb's photo beside it
 */
export function CallOut({ copy, index }: { copy: CallOutCopy; index: number }) {
  const id = `callout-${index}`;
  const inquiry = (
    <a href="#inquiry" className={copy.lead === "inquiry" ? `${hero.primary} ${styles.lead}` : hero.secondary}>
      {copy.lead === "inquiry" ? "Start a project →" : "Send a message"}
    </a>
  );
  const call = (
    <BookCallLink
      className={copy.lead === "call" ? `${hero.primary} ${styles.lead}` : hero.secondary}
      fallbackHref="#inquiry"
    >
      {copy.lead === "call" ? "Book an intro call →" : "Book a call"}
    </BookCallLink>
  );
  const actions = (
    <div className={styles.actions}>
      {copy.lead === "inquiry" ? inquiry : call}
      {copy.lead === "inquiry" ? call : inquiry}
    </div>
  );
  const words = (
    <div className={styles.copy}>
      <p className={`${s.eyebrow} ${styles.tagline}`}>
        Contact <b>{"//"}</b> {copy.tag}
      </p>
      <h2 id={id} className={styles.heading}>
        {copy.heading}
      </h2>
      <p className={styles.body}>{copy.body}</p>
    </div>
  );

  if (copy.look === "horizon") {
    return (
      <aside className={`${styles.callout} ${styles.horizon}`} aria-labelledby={id}>
        <HorizonArt />
        <Reveal className={`${s.container} ${styles.center}`}>
          {words}
          {actions}
        </Reveal>
      </aside>
    );
  }

  if (copy.look === "portrait") {
    return (
      <aside className={`${styles.callout} ${styles.portrait}`} aria-labelledby={id}>
        <div className={s.container}>
          <Reveal className={styles.line}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a 7 KB file served as is (static export). */}
            <img src="/img/CalebWiedel_192.webp" alt="" width={96} height={96} loading="lazy" className={styles.avatar} />
            {words}
            {actions}
          </Reveal>
        </div>
      </aside>
    );
  }

  return (
    <aside className={styles.callout} aria-labelledby={id}>
      <div className={s.container}>
        <Reveal className={`${panel.panel} ${styles.panel}`}>
          <span className={styles.ghost} aria-hidden="true">
            Contact
          </span>
          {words}
          {actions}
        </Reveal>
      </div>
    </aside>
  );
}
