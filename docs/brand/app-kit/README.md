# Wiedel.me app kit: the dashboard look

The reference build of the Wiedel.me dashboard design, copied from the first app that used it (the price-watch demo in
the Wiedel.me ops kit, 2026-12-06). Start every new app, internal tool or client demo from here so it looks like
Wiedel.me from the first screen. The rules behind it are in [`../STANDARDS.md`](../STANDARDS.md) (section 7).

| Today (desktop) | Phone |
|---|---|
| ![Today](screens/desktop-today.png) | ![Phone](screens/phone-today.png) |

More: [prices](screens/desktop-prices.png), [item detail](screens/desktop-item.png), [check](screens/desktop-check.png),
[activity](screens/desktop-activity.png), [phone prices](screens/phone-prices.png).

## Start a new app with it

For Next.js 16 + Tailwind v4 with a `src/` folder and the `@/*` alias pointing at `src/*`:

1. **Theme:** use [`../app-theme.css`](../app-theme.css) as `src/app/globals.css`.
2. **Fonts:** copy `components/hero/font-files/` (in this repo) to `src/brand/font-files/`, then copy `brand/fonts.ts`
   and `brand/wordmark.tsx` here to `src/brand/`. Labels use Hubot Sans Expanded Medium; the Tailwind class is still
   `font-mono`.
3. **Components:** copy `components/ui.tsx`, `nav.tsx` and `sparkline.tsx` to `src/components/`. These are generic.
4. **Shell:** use `app/layout.tsx` as the pattern for the root layout (sidebar on desktop, sticky header and tab bar on
   phones, the credit at the foot). Swap its data calls (`config`, `isOwner`, `pendingReviewCount`) for the new app's.
5. **Pages:** `app/page.tsx` is a full dashboard page: page head, four stat tiles, a feed beside a side column.

The other files are patterns from the price-watch app, kept so the same treatments are reused rather than reinvented:

| File | Pattern |
|---|---|
| `components/alert-list.tsx` | A feed: status chip column, one line of copy, a HUD timestamp line |
| `components/digest-preview.tsx` | A message preview: summary, sections with lined-up amounts, then the exact text behind a toggle |
| `components/forms.tsx` | Submit buttons with a pending state, file picker, the inline result note under a form |

These files import paths from that app (`@/lib/...`, `@/app/actions`), so they're excluded from this repo's type
check and lint (`tsconfig.json`, `eslint.config.mjs`). Adapt the imports when you copy them.

## The pieces

| Piece | Class or component |
|---|---|
| Page head: eyebrow, one chrome title, one plain sentence | `PageHead` |
| Section label with its lit rule | `SectionHead`, `.eyebrow` |
| Square hairline panel; horizon glow on featured ones; corner brackets on the one that matters most | `Panel` (`horizon`, `brackets`), `.panel` |
| Stat tile: mono label, big Wiedel Display number, lit top rule in its status color | `StatTile` |
| Status chip | `Chip` (`price_up`, `price_down`, `deal`, `switch`, `price_check`, `best`, `error`) |
| Buttons | `.btn` (cyan and magenta corner brackets), `.btn-ghost` |
| Inputs | `.field`, `.file-field` |
| Tables | `.data-table` inside a `Panel` |
| Meter | `Meter` (cyan to magenta) |
| Sparkline | `Sparkline` (magenta when a value rose, cyan when it fell) |
| Wordmark, W mark, credit | `Wordmark`, `WMark`, `Credit` |
