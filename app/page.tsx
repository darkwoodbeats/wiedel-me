import type { Metadata } from "next";
import OutrunHero from "@/components/hero/OutrunHero";
import { About } from "@/components/site/About";
import { Audiences } from "@/components/site/Audiences";
import { CallOut } from "@/components/site/CallOut";
import { ClientLogos } from "@/components/site/ClientLogos";
import { Contact } from "@/components/site/Contact";
import { Process, Services } from "@/components/site/Services";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StickyHeader } from "@/components/site/StickyHeader";
import { Work } from "@/components/site/Work";
import { afterAbout, afterAudiences, afterWork } from "@/lib/callouts";
import { homeContact } from "@/lib/contact";
import { homeServices } from "@/lib/services";
import { businessId } from "@/lib/local";
import { linkedinUrl, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Structured data so search engines can tie the business to Lincoln and Omaha (from wiedel.me).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": businessId,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/img/wiedel-me-logo.svg`,
  // The crafted share image (app/opengraph-image.jpg), not the headshot: apps and search engines show this one.
  image: `${siteUrl}/opengraph-image.jpg`,
  description:
    "Web design and development for businesses and agencies in Lincoln and Omaha, Nebraska: custom websites, redesigns, updates and fixes, and hosting and care plans. Also graphic design, IT help, and DJ and music services.",
  slogan: "From dreams to seen since 2016",
  foundingDate: "2016",
  priceRange: "$$",
  founder: { "@type": "Person", name: "Caleb Wiedel", jobTitle: "Web Designer & Developer", sameAs: [linkedinUrl] },
  address: { "@type": "PostalAddress", addressLocality: "Lincoln", addressRegion: "NE", addressCountry: "US" },
  areaServed: [
    { "@type": "City", name: "Lincoln, Nebraska" },
    { "@type": "City", name: "Omaha, Nebraska" },
    { "@type": "State", name: "Nebraska" },
  ],
  knowsAbout: ["Web design", "Web development", "Next.js", "WordPress", "Drupal", "Webflow", "Search engine optimization", "Graphic design"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web design and development", url: `${siteUrl}/web-design-lincoln-ne/` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website hosting and care plans" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Graphic and logo design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT help and tech support" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "DJ and music production", url: `${siteUrl}/music/` } },
    ],
  },
  sameAs: [linkedinUrl],
};

/**
 * The home page, one continuous sequence: the 3D hero as the opening shot, the client logos and
 * who the work is for, then the work, the person, the services and the call to action. A contact
 * call to action (CallOut) follows each of the middle sections; the hero already opens on the two
 * contact buttons, and Services leads straight into the contact section itself.
 */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <StickyHeader>
        <SiteHeader />
      </StickyHeader>
      <main id="main" tabIndex={-1}>
        <OutrunHero />
        <ClientLogos />
        <Audiences />
        <CallOut copy={afterAudiences} index={1} />
        <Work />
        <CallOut copy={afterWork} index={2} />
        <About />
        <CallOut copy={afterAbout} index={3} />
        <Services num="03" copy={homeServices} split>
          <Process />
        </Services>
        <Contact num="04" copy={homeContact} />
      </main>
    </>
  );
}
