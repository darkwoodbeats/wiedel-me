import hero from "@/components/hero/OutrunHero.module.css";
import { contactSteps, type ContactCopy } from "@/lib/contact";
import { BookCallLink } from "./BookCallLink";
import { ChromeHeading } from "./ChromeHeading";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";
import { Jets } from "./Jets";
import { Landscape } from "./Landscape";
import panel from "./panel.module.css";
import { Reveal } from "./Reveal";
import s from "./section.module.css";

/**
 * The closing call to action, set in the framed panel: the question, what happens next, the person
 * who answers and the booking path on the left, the inquiry form in its own card on the right. Two
 * clear paths, a call booked through Calendly or an inquiry through Formspree. The panel stands in
 * the hero's world (Landscape): its glowing foot is the horizon, with the sky and mountains behind
 * it, the grid floor beneath, and the hero's jets lapping it, closing the sequence the hero opened.
 */
export function Contact({ copy, num }: { copy: ContactCopy; num?: string }) {
  const steps = copy.steps ?? contactSteps;
  return (
    <section id="contact" className={`${s.section} ${s.ruled} ${styles.contact}`} aria-labelledby="contact-title">
      <Landscape />
      <div className={s.container}>
        {/* The panel clips its own overflow, so the jets fly in this wrapper, which is exactly its size. */}
        <div className={styles.stage}>
          <Reveal className={`${panel.panel} ${styles.panel}`}>
            <div className={styles.intro}>
              <p className={s.eyebrow}>
                {num && (
                  <>
                    {num} <b>{"//"}</b>{" "}
                  </>
                )}
                {copy.label}
              </p>
              {copy.chrome ? (
                <ChromeHeading
                  id="contact-title"
                  title={copy.chrome.title}
                  script={copy.chrome.script}
                  trailLast
                  className={styles.heading}
                />
              ) : (
                <h2 id="contact-title" className={s.subheading}>
                  {copy.heading}
                </h2>
              )}
              <p className={styles.body}>{copy.body}</p>

              <ol className={styles.steps}>
                {steps.map((step, i) => (
                  <li key={step}>
                    <span className={styles.stepNum} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <div className={styles.person}>
                {/* eslint-disable-next-line @next/next/no-img-element -- a 7 KB file served as is (static export). */}
                <img src="/img/CalebWiedel_192.webp" alt="" width={56} height={56} loading="lazy" className={styles.avatar} />
                <p>
                  <strong>Caleb Wiedel</strong>
                  <span className={styles.role}>{copy.role ?? "Web engineer, Owner"}</span>
                  <span>{copy.footnote}</span>
                </p>
              </div>

              <div className={styles.book}>
                <BookCallLink className={`${hero.primary} ${styles.bookButton}`} fallbackHref="#inquiry">
                  Book an intro call →
                </BookCallLink>
                <span className={styles.or}>or send a message</span>
              </div>
            </div>

            <div id="inquiry" className={styles.inquiry}>
              <ContactForm serviceOptions={copy.serviceOptions} subject={copy.subject} prompts={copy.prompts} />
            </div>
          </Reveal>
          <Jets />
        </div>
      </div>
    </section>
  );
}
