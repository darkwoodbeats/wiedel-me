import type { ContactCopy } from "./contact";
import type { ServicesCopy } from "./services";
import { siteUrl } from "./site";

/**
 * Copy for the local landing pages (/web-design-lincoln-ne/, /web-design-omaha-ne/). Each city gets
 * its own wording, not the same page with the name swapped: search engines treat near-duplicate
 * city pages as doorway pages. Facts here must stay true to the rest of the site (since 2016, based
 * in Lincoln, care plans from $99/month); keep em dashes, en dashes and double hyphens out.
 */

export interface LocalPoint {
  title: string;
  body: string;
}

export interface LocalFaq {
  q: string;
  a: string;
}

export interface LocalPageCopy {
  /** Route path with slashes, matching next.config's trailingSlash, e.g. "/web-design-lincoln-ne/". */
  path: string;
  city: string;
  meta: { title: string; description: string };
  intro: {
    eyebrow: string;
    heading: { lead: string; accent: string };
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  why: { label: string; title: string[]; lede: string; points: LocalPoint[] };
  services: ServicesCopy;
  faq: { title: string[]; lede: string; items: LocalFaq[] };
  /** The other city's page, linked at the end of the FAQ. */
  sibling: { label: string; href: string };
  contact: ContactCopy;
}

/** The web services both pages list; each page sets its own heading and intro around them. */
const webServices: ServicesCopy["services"] = [
  {
    num: "01 / NEW",
    title: "Custom Websites",
    body: "Designed and built from scratch around your business, fast on phones and easy to grow. Built in custom Next.js, WordPress, Drupal, or Webflow, whichever fits how you want to run it.",
    chips: ["Design", "Development", "Mobile first", "Accessibility"],
  },
  {
    num: "02 / REDESIGN",
    title: "Redesigns",
    body: "Outgrown your current site? I rebuild it with a modern look and carry over the pages and links that already bring you customers, so you don’t lose your place in search.",
    chips: ["Redesign", "Migration", "Search safe"],
  },
  {
    num: "03 / FIX",
    title: "Updates & Fixes",
    body: "Already have a website? I handle updates, fixes, and troubleshooting, no matter who built it.",
    chips: ["WordPress", "Webflow", "Drupal", "Troubleshooting"],
  },
  {
    num: "04 / CARE",
    title: "Hosting & Care Plans",
    body: "One monthly plan covers hosting, maintenance, and support, so your site stays fast, secure, and up to date after launch.",
    chips: ["Hosting", "Maintenance", "Support"],
  },
];

const webServiceOptions = [
  "New website",
  "Redesign",
  "Updates & fixes",
  "Hosting & care plan",
  "Agency / subcontract project",
  "Something else",
];

export const lincoln: LocalPageCopy = {
  path: "/web-design-lincoln-ne/",
  city: "Lincoln",
  meta: {
    title: "Web Design in Lincoln, NE",
    description:
      "Custom website design and development in Lincoln, Nebraska. Work directly with Caleb Wiedel on new sites, redesigns, fixes, and care plans from $99/month.",
  },
  intro: {
    eyebrow: "Lincoln, Nebraska · Web Design & Development",
    heading: { lead: "Web design in", accent: "Lincoln, Nebraska." },
    body: "I’m Caleb Wiedel, a web designer and developer in Lincoln. Since 2016 I’ve designed, built, and looked after websites for Nebraska businesses, agencies, and brands, and you work directly with me from the first call to launch and long after.",
    primaryCta: "Get a quote →",
    secondaryCta: "Book a call",
  },
  why: {
    label: "Why work with me",
    title: ["Lincoln-made,", "not a call center."],
    lede: "Small businesses get the most from a site when the person building it understands the business. Here’s what that looks like.",
    points: [
      {
        title: "You talk to the person doing the work.",
        body: "No account managers or handoffs. The person you call is the person who designs, builds, and fixes your site.",
      },
      {
        title: "Right here in Lincoln.",
        body: "I’m based in Lincoln, so we can meet in person if you’d like, or talk it through on Google Meet, Zoom, or Teams.",
      },
      {
        title: "Built to be found.",
        body: "Every site launches with the search basics done right: page titles and descriptions, a sitemap, share previews, fast pages, and clean structure.",
      },
      {
        title: "Care after launch.",
        body: "Care plans from $99 a month cover hosting, updates, and fixes, so your site keeps working long after it goes live.",
      },
    ],
  },
  services: {
    title: ["Websites for", "Lincoln businesses."],
    intro: "From a first website to a full redesign, here’s how I can help your Lincoln business show up and win customers online.",
    services: webServices,
  },
  faq: {
    title: ["Questions from", "Lincoln businesses."],
    lede: "The things people ask most before starting a website.",
    items: [
      {
        q: "How much does a website cost?",
        a: "It depends on how many pages and features you need. After a short call I send a flat quote that lists exactly what’s included, so there are no surprises. Care plans for hosting and maintenance start at $99 a month.",
      },
      {
        q: "How long does a website take?",
        a: "A small business site usually launches a few weeks after the content is ready. Bigger projects, like product catalogs, take longer, and your quote includes a timeline.",
      },
      {
        q: "Can you update or fix a website someone else built?",
        a: "Yes. I handle updates, fixes, and troubleshooting on existing sites, including WordPress, Drupal, and Webflow, no matter who built them.",
      },
      {
        q: "Will my website show up on Google?",
        a: "Every site I build launches with the search basics in place: unique page titles and descriptions, a sitemap, fast pages, mobile-friendly layouts, and clean structure. Rankings also depend on your Google Business Profile and reviews, and I’m happy to point you in the right direction.",
      },
      {
        q: "Do I own my website?",
        a: "Yes. Once it’s paid for, the design, content, and code are yours, and your domain stays in your name.",
      },
    ],
  },
  sibling: { label: "Web design in Omaha →", href: "/web-design-omaha-ne/" },
  contact: {
    label: "Let’s talk",
    heading: "Let’s build your website.",
    chrome: { title: ["Let’s", "build"], script: "yours." },
    body: "Tell me about your business, what the site needs to do, and your timeline. I’ll get back to you with next steps and a quote.",
    footnote: "Lincoln, Nebraska · In person or remote",
    serviceOptions: webServiceOptions,
    subject: "New Lincoln web design lead from wiedel.me",
  },
};

export const omaha: LocalPageCopy = {
  path: "/web-design-omaha-ne/",
  city: "Omaha",
  meta: {
    title: "Web Design in Omaha, NE",
    description:
      "Website design and development for Omaha businesses and agencies. Custom sites, redesigns, updates, and care plans from $99/month with Caleb Wiedel.",
  },
  intro: {
    eyebrow: "Omaha, Nebraska · Web Design & Development",
    heading: { lead: "Web design for", accent: "Omaha businesses." },
    body: "I’m Caleb Wiedel, a web designer and developer based in Lincoln, about an hour down I-80. Since 2016 I’ve designed, built, and looked after websites for businesses and agencies across Nebraska. Omaha clients can meet with me in person or on Google Meet, Zoom, or Teams, whichever is easier.",
    primaryCta: "Get a quote →",
    secondaryCta: "Book a call",
  },
  why: {
    label: "Why work with me",
    title: ["Big-agency quality,", "one direct line."],
    lede: "Omaha has no shortage of agencies. Here’s what working with an independent designer and developer gets you instead.",
    points: [
      {
        title: "Close enough to meet.",
        body: "Lincoln is about an hour from Omaha, so I’m glad to meet in person if you’d like. Google Meet, Zoom, and Teams work just as well, on your schedule.",
      },
      {
        title: "No layers between you and the work.",
        body: "You deal with one person from quote to launch: the one actually designing and building your site.",
      },
      {
        title: "Ready for Omaha agencies.",
        body: "Hand me your designs and I’ll build them under your name in WordPress, Drupal, Webflow, or custom Next.js, then help maintain them after launch.",
      },
      {
        title: "Looked after once it’s live.",
        body: "Hosting, updates, and fixes in one monthly plan from $99, so nothing falls behind after launch.",
      },
    ],
  },
  services: {
    title: ["Websites for", "Omaha businesses."],
    intro: "New sites, redesigns, and the upkeep in between, for Omaha businesses and the agencies that serve them.",
    services: webServices,
  },
  faq: {
    title: ["Questions from", "Omaha clients."],
    lede: "What Omaha businesses and agencies usually ask first.",
    items: [
      {
        q: "You’re in Lincoln. Do you work with Omaha businesses?",
        a: "Yes. Lincoln is about an hour away, so I’m happy to meet in person if you’d like. Google Meet, Zoom, and Teams calls work just as well.",
      },
      {
        q: "Do you work with Omaha agencies?",
        a: "Yes. I build sites from your agency’s designs under your name, and I can handle updates and maintenance after launch so you can offer it to your clients.",
      },
      {
        q: "How much does a website cost?",
        a: "Every project gets a flat quote after a short call, so you know the price before any work starts. Hosting and maintenance care plans start at $99 a month.",
      },
      {
        q: "What do you build websites with?",
        a: "Whatever fits the project: custom Next.js sites that load fast, WordPress or Webflow when you want to edit pages yourself, and Drupal for larger organizations.",
      },
      {
        q: "Do I own my website?",
        a: "Yes. Once it’s paid for, the design, content, and code are yours, and your domain stays in your name.",
      },
    ],
  },
  sibling: { label: "Web design in Lincoln →", href: "/web-design-lincoln-ne/" },
  contact: {
    label: "Let’s talk",
    heading: "Let’s build your website.",
    chrome: { title: ["Let’s", "build"], script: "yours." },
    body: "Tell me about your business or agency, what the site needs to do, and your timeline. I’ll get back to you with next steps and a quote.",
    footnote: "Omaha · Lincoln · Remote",
    serviceOptions: webServiceOptions,
    subject: "New Omaha web design lead from wiedel.me",
  },
};

/** The business entity every page's structured data points back to (defined on the home page). */
export const businessId = `${siteUrl}/#business`;

/** Structured data for a local page: the service in that city, its breadcrumb, and its FAQ. */
export function localJsonLd(copy: LocalPageCopy) {
  const url = `${siteUrl}${copy.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Web design in ${copy.city}, NE`,
        serviceType: "Web design and development",
        url,
        description: copy.meta.description,
        provider: { "@id": businessId },
        areaServed: {
          "@type": "City",
          name: copy.city,
          containedInPlace: { "@type": "State", name: "Nebraska" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: copy.meta.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
