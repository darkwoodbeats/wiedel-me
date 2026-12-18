@AGENTS.md

## Brand standards: everything Wiedel.me makes

`docs/brand/STANDARDS.md` is the reference for the Wiedel.me look and voice across the site, client-site credits,
quotes, invoices, reports, email, text messages and the apps and dashboards built for clients. Read it before making
anything that carries the Wiedel.me name. New apps and demos start from `docs/brand/app-kit/` (reference components, page shell and
screenshots of the dashboard), `docs/brand/app-theme.css` (its theme) and the fonts in `components/hero/font-files/`, never
from default framework styling. When a standard changes,
update that file in the same commit.

## Quotes, invoices and reports

Wiedel.me client documents (Letter PDFs on the wiedel.me letterhead, in the site's fonts) are built with
`docs/doc-template/`. Read its `README.md` first. The quote layout is in `example-quote.html`. Client documents go
in the client's own project folder, never in this public repo.

## Email signatures

`docs/email-signature/signatures.html` has the caleb@wiedel.me signature with copy buttons; see its `README.md`. Its
logo loads from `https://wiedel.me/email/wiedel-me-logo-black.png` (`public/email/`). Sent emails point at that URL,
so never move, rename or delete it.

## Local landing pages (SEO)

`/web-design-lincoln-ne/` and `/web-design-omaha-ne/` (live 2026-12-01) share
`components/site/LocalPage.tsx`; all their copy, FAQ and structured data live in `lib/local.ts`. Each city keeps its own
wording (near-duplicate city pages read as doorway pages to Google). The home page's h1 is now the keyword line
"Web Design & Development // Lincoln & Omaha, NE" (styled as the eyebrow); the "From Dreams to Seen" lockup is a `<p>`
with the same classes, so it looks unchanged. The home JSON-LD has `@id` `https://wiedel.me/#business`, which the local
pages' Service schema points to. Footer links and the sitemap list both pages.

## Contact calls to action and form (live 2026-12-18)

The home page runs a CONTACT call to action after Audiences, Work and About (`components/site/CallOut.tsx`,
copy and look in `lib/callouts.ts`: `panel`, `horizon` or `portrait`, so the three bands differ). The contact form
(`components/site/ContactForm.tsx`) has multi-select service checkboxes, sent to Formspree as one comma-separated
`service` field, and a three-light meter that turns `#39ff6a` once name, email and message are filled. Inner-page
openers draw `HorizonArt` (the orb on the city pages, the outrun sun on /music/; `PhoneArt` above the heading on
phones), and the home hero shows the same drawn orb (`StaticFallback`) while three.js loads.

## Planned work

- **Case studies for the top sites in the portfolio.** Which sites count as "top" is still to be
  chosen. The portfolio is the Work section (`components/site/Work.tsx`), fed by `lib/projects.ts`;
  each card now links straight out to the live site. `Project` already has an unused `description`
  field that the card renders once it's set.
