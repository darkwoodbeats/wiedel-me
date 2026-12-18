import Link from "next/link";
import hero from "@/components/hero/OutrunHero.module.css";
import { BookCallLink } from "@/components/site/BookCallLink";
import { Contact } from "@/components/site/Contact";
import { HorizonArt, PhoneArt } from "@/components/site/HorizonArt";
import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { CarePlan, Process, Services } from "@/components/site/Services";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StickyHeader } from "@/components/site/StickyHeader";
import { Work } from "@/components/site/Work";
import s from "@/components/site/section.module.css";
import { localJsonLd, type LocalPageCopy } from "@/lib/local";
import styles from "./LocalPage.module.css";

/**
 * A city landing page (Lincoln, Omaha): the /music/ page's opening, then why work with me, the web
 * services with the process and care plan, the recent work, a FAQ, and the contact form.
 * All copy comes from lib/local.ts.
 */
export function LocalPage({ copy }: { copy: LocalPageCopy }) {
  const jsonLd = localJsonLd(copy);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <StickyHeader always>
        <SiteHeader />
      </StickyHeader>
      <main id="main" tabIndex={-1}>
        <section className={styles.intro} aria-labelledby="local-title">
          <HorizonArt art="orb" />
          <Reveal className={s.container}>
            <PhoneArt art="orb" />
            <p className={s.eyebrow}>{copy.intro.eyebrow}</p>
            <h1 id="local-title" className={styles.heading}>
              {copy.intro.heading.lead} <span className={styles.accent}>{copy.intro.heading.accent}</span>
            </h1>
            <p className={s.lede}>{copy.intro.body}</p>
            <div className={styles.actions}>
              <a className={hero.primary} href="#contact">
                {copy.intro.primaryCta}
              </a>
              <BookCallLink className={hero.secondary}>{copy.intro.secondaryCta}</BookCallLink>
            </div>
          </Reveal>
        </section>

        <section className={`${s.section} ${s.ruled}`} aria-labelledby="why-title">
          <div className={s.container}>
            <SectionHead id="why-title" label={copy.why.label} title={copy.why.title} lede={copy.why.lede} split />
            <ul className={styles.points}>
              {copy.why.points.map((point, i) => (
                <Reveal as="li" key={point.title} className={styles.point} delay={i * 60}>
                  <span className={styles.pointNum} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.pointTitle}>{point.title}</h3>
                  <p className={styles.pointBody}>{point.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <Services copy={copy.services} split>
          <Process />
          <CarePlan />
        </Services>

        <Work />

        <section className={`${s.section} ${s.ruled}`} aria-labelledby="faq-title">
          <div className={s.container}>
            <SectionHead id="faq-title" label="FAQ" title={copy.faq.title} lede={copy.faq.lede} split />
            <div className={styles.faq}>
              {copy.faq.items.map((item) => (
                <details key={item.q} className={styles.faqItem}>
                  <summary className={styles.faqQ}>{item.q}</summary>
                  <p className={styles.faqA}>{item.a}</p>
                </details>
              ))}
            </div>
            <p className={styles.sibling}>
              <Link href={copy.sibling.href}>{copy.sibling.label}</Link>
            </p>
          </div>
        </section>

        <Contact copy={copy.contact} />
      </main>
    </>
  );
}
