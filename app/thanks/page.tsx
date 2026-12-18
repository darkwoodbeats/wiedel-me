import type { Metadata } from "next";
import Link from "next/link";
import hero from "@/components/hero/OutrunHero.module.css";
import { BookCallLink } from "@/components/site/BookCallLink";
import local from "@/components/site/LocalPage.module.css";
import s from "@/components/site/section.module.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StickyHeader } from "@/components/site/StickyHeader";

export const metadata: Metadata = {
  title: "Thanks",
  description: "Your message to Wiedel.me is in. Caleb usually replies within a day or two.",
  robots: { index: false, follow: true },
};

/**
 * Where the contact form sends visitors after a successful submission. Google Ads (and GA4) count a
 * quote request as a load of this page, so keep the path /thanks/ and keep it out of the sitemap.
 */
export default function Thanks() {
  return (
    <>
      <StickyHeader always>
        <SiteHeader />
      </StickyHeader>
      <main id="main" tabIndex={-1}>
        <section className={local.intro} aria-labelledby="thanks-title">
          <div className={s.container}>
            <p className={s.eyebrow}>Message received</p>
            <h1 id="thanks-title" className={local.heading}>
              Thanks for <span className={local.accent}>reaching out.</span>
            </h1>
            <p className={s.lede}>
              Your message is in. I read everything myself and usually reply within a day or two. Check
              your inbox, and your spam folder just in case.
            </p>
            <div className={local.actions}>
              <Link className={hero.primary} href="/">
                Back to home
              </Link>
              <BookCallLink className={hero.secondary}>Book a call</BookCallLink>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
