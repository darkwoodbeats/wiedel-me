import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { heroFontVariables } from "@/components/hero/fonts";
import { Footer } from "@/components/site/Footer";
import { gtmId, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const description =
  "Caleb Wiedel designs and builds fast, custom websites for businesses and agencies in Lincoln and Omaha, NE. Redesigns, fixes, and care plans from $99/month.";

// wiedel.me's metadata, carried over. The icons come from app/icon.svg, app/apple-icon.png and
// app/favicon.ico; robots.txt and sitemap.xml from app/robots.ts and app/sitemap.ts.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Web Design & Development in Lincoln & Omaha, NE | Wiedel.me",
    template: "%s | Wiedel.me",
  },
  description,
  authors: [{ name: "Caleb Wiedel" }],
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
  },
  // The large card, so X shows app/opengraph-image.jpg full width (it falls back to og:image).
  twitter: {
    card: "summary_large_image",
  },
  // Search Console ownership (HTML tag method). Keep it: removing it can drop the verification.
  verification: {
    google: "th48M4WpWsB6RR4LjEG_PiemgYPM29YyDlnj8gYdzuY",
  },
};

export const viewport: Viewport = {
  themeColor: "#030108",
};

// data-scroll-behavior: Next turns off the smooth scrolling (globals.css) while it changes pages, so a
// new page opens at its top instead of visibly scrolling there from the old page's position.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={heroFontVariables}
      data-scroll-behavior="smooth"
      // The browser's default, set inline: React leaves the whole-screen snapshot alone only when the
      // root has its own name, and the page-change wipe (globals.css) cuts that snapshot.
      style={{ viewTransitionName: "root" }}
    >
      {/* Google Tag Manager (GA4 lives inside the container); loads after the page hydrates. */}
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <Footer />
        {/* The horizon line of the page-change wipe (globals.css). Empty and transparent at rest. */}
        <div className="page-wipe" aria-hidden="true" />
      </body>
    </html>
  );
}
