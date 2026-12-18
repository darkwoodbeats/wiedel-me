# Wiedel.me brand standards

One look and one voice for everything Wiedel.me makes: this site, the credit on client sites, quotes, invoices and
reports, email, text messages, and the apps and dashboards built for clients. This file is the portable reference: clone
this repo on any machine and everything here (rules, fonts, marks, templates) comes with it.

Wiedel.me is Caleb Wiedel, a designer and developer in Lincoln, Nebraska (caleb@wiedel.me). It is not Wetware Labs.

## 1. The human part comes first

Tools can produce a page; people hire Wiedel.me because there's a person who listens, tells their story and stands
behind the work. Everything should feel made by that person.

- **Write like Caleb talks.** First person, plain words, short sentences. "I build", "you work directly with me".
- **No em dashes, en dashes or double hyphens** in anything a client or prospect reads. Use periods, colons or commas.
- **Only claims Caleb has confirmed.** No invented numbers, results, clients or case studies. If it isn't on the site or
  confirmed by Caleb, it doesn't go in.
- **One real, specific detail per person** in outreach (something they launched, said or built), checked against its source.
- **Specific beats impressive.** Name the actual problem, the actual tool and the actual price.

## 2. Marks

| Mark | Where it lives | Use |
|---|---|---|
| **Wordmark** (screen) | CSS: `components/site/SiteHeader.tsx` + `.logoWord` / `.logoBrush` in `components/hero/OutrunHero.module.css` | "WIEDEL" in the chrome display face with ".me" in the cyan brush script, tilted over the foot of the L |
| **Wordmark** (print) | `docs/brand/wiedel-me-wordmark-print.{svg,pdf}`, `-transparent.png`, `-white-bg.png` | Solid black, for letterhead, quotes, invoices, email signature |
| **W mark** | `public/brand/wiedel-mark.svg` | The credit on client sites and apps; small, `currentColor` |
| **App icon** | `app/icon.svg`, `app/apple-icon.png` | Favicon for the site and Wiedel.me-built apps |

`public/img/wiedel-me-logo.svg` is an old flat wordmark kept only for schema.org data. Don't use it anywhere people look.

## 3. Color

The night palette from the site (`app/globals.css`). Dark is the brand; print is the only light context.

| Token | Value | Role |
|---|---|---|
| `--bg` / void | `#030108` | Page background |
| night / dusk | `#07030f` / `#0d0419` | Panel gradient |
| `--ink` | `#f3eeff` | Text |
| `--muted` | `rgba(228, 218, 255, 0.7)` | Secondary text |
| `--faint` | `rgba(228, 218, 255, 0.56)` | Labels, metadata. 0.56 is the lowest that still reads at 4.5:1 on the void; don't go fainter for text |
| `--hairline` | `rgba(228, 218, 255, 0.14)` | Borders and rules |
| `--cyan` / cyan deep | `#62f2ff` / `#38e8ff` | Eyebrows, focus, the brush script, "good" |
| ready | `#39ff6a` | Neon green, clearly apart from cyan, for "done, good to go" (the contact form's meter when every field is filled). Never pink for a finished state: it reads as an error |
| `--magenta` | `#ff5cc0` | Extrusion edge, button bracket, "costs more" |
| `--horizon` / core | `#ff2a8c` / `#ffc2ea` | The glowing horizon line, alerts that need a person |
| `--halo` / sky low | `#4a1670` / `#1c0729` | Violet haze and depth |
| sun (apps only) | `#ffc46b` | Deals, demo mode, warnings |
| violet (apps only) | `#b69bff` | A fourth status color when a dashboard needs one |

## 4. Type

All self-hosted from `components/hero/font-files/` (SIL OFL; license in that folder). Never load them from Google
Fonts at build time.

| Face | Role |
|---|---|
| **Wiedel Display** (Hubot Sans Expanded Black Italic, overlaps merged, renamed) | Titles and big numbers, all caps, tight leading (0.92) |
| **Mr Dafoe** | Only the wordmark's ".me" and the odd hand-painted line. Anywhere else it stops being an accent |
| **Mona Sans** (400 to 600) | Everything people read |
| **Hubot Sans Expanded Medium** (500) | Labels, eyebrows, table heads, timestamps, chips: the HUD. Chosen 2026-12-06 over IBM Plex Mono: wider, readable on every screen, the same family as the titles |

Wiedel Display and Hubot Sans both draw the zero with a slash. That's on brand for titles, labels and counts; when a
figure must be read at a glance by a client (prices in a long table), Mona Sans with tabular numbers is the safer choice.

## 5. Signature treatments

- **Chrome title**: fill `linear-gradient(180deg, #fff 8%, #f3eeff 46%, #ffc2ea 76%, #ff5cc0 122%)` clipped to the text,
  with the extrusion `drop-shadow(0.012em 0.012em 0 #ff5cc0) drop-shadow(0.024em 0.03em 0 #4a1670)
  drop-shadow(0.02em 0.026em 0 #1c0729) drop-shadow(0 0.02em 0.24em rgb(255 42 140 / 0.3))`. Pad the box so the
  italic's overhang isn't clipped. One chrome title per view; section heads are the display face set plain.
- **Brush script after a title** ("Since 2016", "for you.", "done."): it always touches the last word, its first stroke
  overlapping that word's last letter a little, the way ".me" crosses the foot of the L in the wordmark. Never a gap
  between the two faces, at any width. After a multi-line title it trails the last line (`ChromeHeading`).
- **Eyebrow**: mono caps, 11px, `letter-spacing: 0.3em`, cyan, behind a 28 to 32px lit rule (1px, `box-shadow: 0 0 8px`).
  A dimmed `//` separates parts: `TODAY // SUNDAY, DECEMBER 6`.
- **HUD rule**: a hairline that's brightest at its ends: `linear-gradient(90deg, hairline, transparent 35%,
  transparent 65%, hairline)`.
- **Panel**: square corners, 1px hairline border, violet gradient fill, and on featured panels the horizon glowing
  along the bottom edge (pink to `#ffc2ea` and back, with a soft pink glow).
- **Buttons**: uppercase Mona Sans 600, 12px, `letter-spacing: 0.16em`, 44 to 48px tall. Primary has the cyan-to-magenta
  wash and **corner brackets** (cyan top-left, magenta bottom-right) that spread on hover. Secondary is a hairline box
  in muted text.
- **Fields**: square, hairline, near-black fill, 16px text; mono caps label above; cyan border and glow on focus.
- **Status chips** (apps): mono caps in the status color with a 10% fill and a 45% border of the same color.
- **Glows are gradients.** Never put a blurred `div` inside a rounded or clipped panel: Safari leaks it past the corners.
- **Square, not rounded.** No pill buttons, no rounded cards, no default gray or white UI.

## 6. Client websites

Client sites follow the client's own brand. Wiedel.me appears only in the footer credit, at the end of the small
note opposite the copyright: the **W mark** (about 0.6rem, `currentColor`, slightly brighter than the text, on the
text baseline), then "Designed and built by **Wiedel.me**", with Wiedel.me bold and linking to https://wiedel.me in a
new tab. Keep the mark and words together (`white-space: nowrap`).

## 7. Apps, dashboards and demos

Anything Wiedel.me builds that a client logs into (ops tools, AI systems, demos) starts in the Wiedel.me look as a
sleek dark dashboard, never default framework styling. Re-skin for a client only when the client asks for their own
brand.

**Start from the app kit:** [`app-kit/`](app-kit/README.md) has the reference components, the page shell, screenshots
of every screen, and the steps to set up a new app. [`app-theme.css`](app-theme.css) is its `globals.css`: the Tailwind v4
tokens and every component class (`.panel`, `.horizon`, `.brackets`, `.eyebrow`, `.hud`, `.chrome`, `.display`, `.btn`,
`.btn-ghost`, `.field`, `.chip`, `.data-table`, the wordmark).

![The dashboard](app-kit/screens/desktop-today.png)

- **Shell.** Desktop: a 264px sidebar with the app's name in a mono eyebrow, the client's name in chrome Wiedel
  Display, numbered links (`01 TODAY`, mono number + Mona Sans caps; the active one boxed with a cyan edge glow), then
  status and the credit at the foot. Phones: a sticky header with the client's name, and a dark glass tab bar with a
  cyan lit line over the active tab. Content max width about 72rem.
- **Page head.** Eyebrow (`TODAY // SUNDAY, DECEMBER 6`), then one chrome title in caps, then one plain sentence.
- **Stat row.** Four tiles (two across on phones): mono label, the number in Wiedel Display, a short mono note, and a lit
  top rule in the tile's status color.
- **Two columns on desktop:** the main feed or table on the left, a 380px side column on the right for the thing the
  person acts on next (a message preview, a form). On phones, the action column comes first.
- **Feeds and tables** sit in one panel with hairline rows: a status chip, one line of copy, and a mono timestamp line
  with dimmed `//` separators.
- **Status colors:** magenta = costs more or bad, cyan = costs less or good, sun = deal or demo, violet = a better
  option, horizon pink = needs a person.
- **Big numbers** in Wiedel Display; prices in long tables in tabular figures.
- **Message previews** show the message the way it reads on a phone (summary, grouped sections, amounts lined up), with
  the exact characters that get sent behind a "+ Exact text" toggle and the SMS segment count.
- **Demo or setup states** use a thin sun-colored HUD strip under the header, never a pop-up.
- **Empty states** are a dashed hairline box with one plain sentence.
- **The Wiedel.me credit** (W mark + "Designed and built by Wiedel.me") in the sidebar foot, and at the page foot on
  phones.
- Check every page at 390px wide and on desktop, in Safari as well as Chrome.

## 8. Quotes, invoices and reports

Printed Letter PDFs on the letterhead, built with [`docs/doc-template/`](../doc-template/README.md) (read its README).
Print is the one light context: black on white.

- **Header, every page:** the black print wordmark (1.5 in) left, the document title in italic Mona Sans right, a 2px
  rule under both. **Footer:** "Page X of Y".
- **Title** in Wiedel Display, caps. **Section heads** in Mona Sans ExtraBold, in the case typed. **Small heads** in
  Wiedel Display caps.
- **Tables:** near-black header row with white text, every other body row shaded.
- **Quotes:** no byline and no parties table. Under the title a plain details block: "Prepared for" (client name,
  business, email) and "Prepared by" (Caleb Wiedel, Wiedel.me, caleb@wiedel.me) side by side on the left, the quote
  number and issue date right-aligned on the right. The expiry date goes in Terms. Components: `.quote-meta`,
  `table.scope`, `table.price` (+ `tr.total`), `table.timeline`, `.note`, `.check`, `table.sign`, `.keep`
  (see `example-quote.html`).
- **Before sending:** no page ends on a lonely table row or a signature block on its own; no dashes in the prose.
- **Client documents never go in this repo** (it's public). They live in the client's own project, in a gitignored `docs/`.

## 9. Email

- **Signature:** the "Letterhead" layout from [`docs/email-signature/`](../email-signature/README.md): the black print
  wordmark over a 2px rule, then name, title, email, LinkedIn and city. The logo is hosted at
  `https://wiedel.me/email/wiedel-me-logo-black.png`; sent mail points at it, so never move or rename it.
- **Send from caleb@wiedel.me.** Plain text for outreach, no attachments, no tracking pixel; link to wiedel.me instead.
- **Cold email** carries the real postal address and a one-line opt-out ("If now isn't a good time, just reply and let me
  know and I won't follow up."), and stops the moment someone says no.

## 10. Text messages from apps

- Short lines, grouped by what the reader acts on (what needs checking, what got cheaper, what went up, what went down,
  deals), with a one-line summary first and "+N more in the app" instead of a wall of text.
- Plain characters only: accents and emoji switch a text to UCS-2, which halves the characters per segment and doubles
  the cost. Write "Patron", not "Patrón", in the SMS; the app can show the accent.
- Name the business that's texting on the first line, and link back to the app at the end.

## 11. Before anything ships

- [ ] Looks like Wiedel.me (night palette, chrome title, mono labels, square hairline panels), not a framework default
- [ ] Reads like Caleb: plain, first person, no dashes, nothing unconfirmed
- [ ] Checked on a phone (390px) and on desktop, and in Safari when there are glows
- [ ] The credit is there on client sites and apps
- [ ] Client documents and data stay out of this public repo
