Wiedel.me is Caleb Wiedel, a designer and developer in Lincoln, Nebraska: web, design, sound and tech since 2016. One look and one voice run through everything that carries the name: wiedel.me, the credit on client sites, quotes and invoices, email, text messages, and the apps and dashboards built for clients. Tools can produce a page; people hire Wiedel.me for the person who listens, tells their story and stands behind the work. Everything here should feel made by that person.

## Voice

Write the way Caleb talks: first person, plain words, short sentences.

- **Say "I", talk to "you".** "I'm Caleb Wiedel, a web designer and developer in Lincoln." "You talk to the person doing the work." Never "we" for a one-person studio, never "our team".
- **No em dashes, en dashes or double hyphens** in anything a client or prospect reads. Use periods, colons or commas.
- **Only what Caleb has confirmed.** No invented numbers, results, clients or case studies. If it isn't on wiedel.me or confirmed by Caleb, it doesn't go in.
- **Specific beats impressive.** Name the actual problem, tool and price: "Care plans from $99 a month cover hosting, updates and fixes."
- **One real detail per person** in outreach: something they launched, said or built, checked against its source.
- **Sentence case** for copy and buttons in text; caps come from styling (`eyebrow`, `button`, the display face), not from typing in capitals. No emoji, no exclamation marks in client copy.

Real lines to calibrate by:

> Lincoln-made, not a call center.
>
> You talk to the person doing the work. No account managers or handoffs.
>
> Prices that looked wrong are held here instead of texted. Nothing here counts until you say so.

## Color

The brand is the night: `void` behind everything, `ink` for text, `muted` for secondary text. Light appears only on paper (`print-*`).

- Set the page on `void`. Panels run `night` to `dusk` with a `halo` haze in one top corner.
- Text: `ink` first, `muted` second. `faint` (3.2:1) is for HUD labels and timestamps only, never for anything a person has to read to act.
- `cyan` is the voice of the interface: eyebrows, lit rules, focus, the active item, "costs less". `magenta` and `horizon` are the warmth: the title's extrusion, the horizon line, "costs more", "needs a person".
- In apps, status has five colors and each one means one thing: `magenta` up or bad, `cyan` down or good, `sun` deal or demo, `violet` a better option, `horizon` held for a person. Every status also carries a word ("Up", "Deal", "Held"), never color alone.
- `hairline` (1.3:1) is decoration. Borders that mark a control's edge also get the bracket treatment, a label or a fill.

## Type

Four faces, each with one job, three of them from GitHub's type family (Hubot Sans, Mona Sans). All are self-hosted (`fonts/`); never load them from Google Fonts at build time.

- **Wiedel Display** (`hero`, `page-title`, `stat`, `sidebar-name`, `doc-title`): titles and big numbers, uppercase, leading 0.92 to 0.95. One chrome title per view; section headings use the face plain.
- **Mona Sans** (`lead`, `body`, `row-title`, `button`): everything people read. 400 for copy, 500 for row titles, 600 for buttons and navigation (uppercase, 0.16em tracking).
- **Hubot Sans Expanded Medium**, the label face (`eyebrow`, `hud`, `chip`, `data`): labels, timestamps, chips and lined-up amounts. Eyebrows are 11px with 0.3em tracking in `cyan` behind a 28px lit rule; HUD labels 10.5px with 0.22em tracking in `faint`. A dimmed `//` separates parts: `TODAY // SUNDAY, DECEMBER 6`. It's the title's own family in its text weight: wide, calm and readable on every screen.
- **Mr Dafoe** (`brush`): only the wordmark's ".me" and the odd hand-painted line. Anywhere else it stops being an accent.
- Wiedel Display and Hubot Sans draw the zero with a slash. Fine for titles, labels and counts; prices in long tables use tabular figures, and Mona Sans where a client must read them at a glance.

## Shape and depth

- **Square.** `radius-none` everywhere: panels, buttons, fields, chips, dots. No rounded cards, no pills.
- **Hairlines, not shadows.** Panels are a 1px `hairline` box. Depth comes from glows: `glow-cyan` on lit rules and active items, `glow-horizon` on the horizon line, `glow-button` on hover.
- **The horizon** glows along the foot of a featured panel (the thing to act on). Use it on one or two panels per view.
- **Corner brackets** (cyan top-left, magenta bottom-right) mark the primary button and the single most important panel. They spread 3px on hover.
- **The chrome title**: white at the cap line warming to `horizon-core`, with the `magenta` / `halo` / `sky-low` extrusion. Reserve it for the one title that names the view.
- **Glows are gradients.** Never a blurred element inside a clipped or rounded panel: Safari leaks it past the edge.
- **Motion** is slow and small: 0.35s color and border fades, the bracket spread, a pulsing dot while something works. Respect reduced motion.

## Marks and icons

- **Wordmark**: "WIEDEL" in chrome Wiedel Display with ".me" in the cyan brush script laid over the foot of the L. On screen it's live text (the `Wordmark` component); in print it's `wiedel-me-wordmark-print` in solid black.
- **W mark** (`wiedel-mark-light`, `wiedel-mark-black`): the credit on client sites and apps, about 0.6rem tall, on the text baseline.
- **App icon** (`wiedel-me-app-icon`): favicon and home-screen icon for wiedel.me and the apps Wiedel.me builds.
- **Icons** are simple line drawings: 24px box, 1.6px stroke, round caps and joins, `currentColor` (the tab bar's set). No emoji, no filled icon packs.
- Never redraw the marks. Never use the old flat `wiedel-me-logo.svg` (schema.org data only).

## Where each part lives

- **Apps and dashboards**: the app kit, `assets/Code/app-theme.css` plus the components here. See "Apps and dashboards".
- **Client websites**: the client's own brand, with the Wiedel.me credit in the footer. See "Client websites".
- **Quotes, invoices, reports**: the letterhead template, black on white. See "Documents".
- **Email and texts**: the letterhead signature, plain-text outreach, grouped text messages. See "Email and texts".

Before anything ships: it looks like Wiedel.me (night palette, one chrome title, HUD labels, square hairline panels), it reads like Caleb, it has been checked at 390px wide and on desktop (and in Safari where there are glows), the credit is in place, and no client data sits in a public repo.
