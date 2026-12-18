import Link from "next/link";
import nav from "@/components/hero/MobileNav.module.css";
import { FOOTER_LINKS } from "@/lib/site";
import styles from "./Footer.module.css";
import s from "./section.module.css";
import { Wordmark } from "./SiteHeader";

/**
 * The wiedel.me footer: wordmark, where the work happens, and the secondary links, signed off with
 * the brand mark centered beneath, as at the foot of the phone menu.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Wordmark />
          <p className={styles.note}>
            <span>Web · Design · Sound · Tech</span>
            <span>© {new Date().getFullYear()} Caleb Wiedel | Lincoln &{"\u00a0"}Omaha,{"\u00a0"}NE</span>
          </p>
        </div>
        <nav aria-label="Footer" className={styles.links}>
          {FOOTER_LINKS.map((link) => {
            // Pages on the site go through Link, so they change in place with the horizon wipe;
            // outside links (LinkedIn) open in a new tab.
            if (!link.href.startsWith("http")) {
              return (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              );
            }
            return (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className={s.srOnly}> (opens in a new tab)</span>
              </a>
            );
          })}
        </nav>
      </div>
      <span className={`${nav.mark} ${styles.mark}`} aria-hidden="true" />
    </footer>
  );
}
