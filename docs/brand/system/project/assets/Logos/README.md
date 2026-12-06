# Logos

Copied from the wiedel-me repo, never redrawn. Pictures show through `<img>`, so each file's ink is fixed: pick the one that fits the ground.

- `wiedel-me-wordmark-print.svg` / `.pdf`: the print wordmark in solid black (#000), for letterhead, quotes, invoices and reports. 2.5 in wide at its native size; the doc template sets it at 1.5 in. A thin knockout gap where ".me" crosses the L.
- `wiedel-me-wordmark-print-transparent.png`, `-white-bg.png`: the same at 600 dpi, for tools that won't take SVG or PDF.
- `wiedel-me-email-logo.png`: the email signature logo, 450 x 67 (shown at 150 x 22), black on white. Sent mail loads it from https://wiedel.me/email/wiedel-me-logo-black.png.
- `wiedel-mark-light.svg`: the W mark in `ink` (#f3eeff), for the credit on dark grounds.
- `wiedel-mark-black.svg`: the W mark in `print-ink` (#1c1c1c), for the credit on light client sites. In code, prefer the inline SVG with `fill="currentColor"` (`public/brand/wiedel-mark.svg` in the repo).
- `wiedel-me-app-icon.svg` / `.png`: the app icon (W mark in a near-black disc), for favicons and home screens.

On screen the wordmark is live text (the `Wordmark` component), not a file.
