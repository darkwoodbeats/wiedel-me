import hero from "@/components/hero/OutrunHero.module.css";
import type { CallOutCopy } from "@/lib/callouts";
import { BookCallLink } from "./BookCallLink";
import styles from "./CallOut.module.css";
import panel from "./panel.module.css";
import { Reveal } from "./Reveal";
import s from "./section.module.css";

/**
 * A contact call to action between two home page sections: one line that picks up where the
 * section above left off, and the two ways to reach out (the inquiry form, or a call). It sits in
 * the framed panel with the horizon along its foot, and "CONTACT" runs behind it in the hero's
 * hollow neon letters, so the page keeps coming back to the same door.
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

  return (
    <aside className={styles.callout} aria-labelledby={id}>
      <div className={s.container}>
        <Reveal className={`${panel.panel} ${styles.panel}`}>
          <span className={styles.ghost} aria-hidden="true">
            Contact
          </span>
          <div className={styles.copy}>
            <p className={s.eyebrow}>
              Contact <b>{"//"}</b> {copy.tag}
            </p>
            <h2 id={id} className={styles.heading}>
              {copy.heading}
            </h2>
            <p className={styles.body}>{copy.body}</p>
          </div>
          <div className={styles.actions}>
            {copy.lead === "inquiry" ? inquiry : call}
            {copy.lead === "inquiry" ? call : inquiry}
          </div>
        </Reveal>
      </div>
    </aside>
  );
}
