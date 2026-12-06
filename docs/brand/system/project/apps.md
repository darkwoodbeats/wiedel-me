# Apps and dashboards

Anything Wiedel.me builds that a client signs into (ops tools, AI systems, demos) starts in the Wiedel.me look as a dark dashboard. Never ship default framework styling; re-skin for a client only when the client asks for their own brand.

Screens of the reference build (the price-watch demo) are under Assets, in Screens.

## The shell

- **Desktop**: a `sidebar`-wide column on `void` with a faint `night` wash. Top: the app's name as an `eyebrow`, then the client's name in chrome `sidebar-name`. A `hud-rule`, then the `SideNav`. At the foot: the AI or system status line and the `Credit`.
- **Phones**: a sticky header (the app name in `hud` `cyan`, the client's name in chrome) and the `TabBar` fixed to the bottom. The credit moves to the page foot.
- **Content**: max width about 72rem, `space-12` gutters on desktop, `space-4` on phones.
- Any demo or setup state shows as a thin strip under the header in `sun` HUD text, never as a pop-up.

## A page

1. **Page head**: `eyebrow` (`TODAY // SUNDAY, DECEMBER 6`), one chrome `page-title`, one `lead` sentence.
2. **Stat row**: four `StatTile`s (two across on phones), each with a lit top rule in its status color.
3. **Two columns**: the feed or table on the left; a `side-column` on the right for the next thing to act on (a message preview, a form), on a `horizon` panel. On phones the action column comes first.
4. **Feeds and tables** sit in one panel with `hairline` rows: a status `Chip`, a `row-title`, a `hud` timestamp line.
5. **Empty states**: a dashed `hairline` box with one plain sentence ("No alerts yet. They show up here when a sheet changes a price.").

## Rules

- Summary before detail; whatever needs a person (held items, errors) is visible at a glance as a count in `horizon`.
- Every status carries a word as well as a color.
- Prices and amounts line up: tabular figures, right-aligned in tables, a fixed amount column in message previews.
- Forms are square `Field`s with a `hud` label above; the result of an action shows under the form as a short note with a `cyan` (done) or `horizon-core` (problem) left rule.
- Check every page at 390px wide and on desktop, in Safari and Chrome.
- New apps start from `assets/Code/app-theme.css` (Tailwind v4) and these components; the reference build is the Wiedel.me ops kit.
