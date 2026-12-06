# Documents

Quotes, invoices and reports are Letter PDFs on the Wiedel.me letterhead, built with `docs/doc-template/` in the wiedel-me repo. Paper is the one light context: `print-ink` on `print-paper`, in the brand's own fonts.

## The page

- **Header, every page**: the print wordmark (`wiedel-me-wordmark-print`, 1.5 in wide) on the left, the document's name in italic Mona Sans on the right ("Client Name · Website Quote"), and a 2px `print-ink` rule under both, as wide as the text.
- **Footer**: "Page X of Y" in `print-muted`.
- **Title**: `doc-title`, Wiedel Display, uppercase ("WEBSITE QUOTE").
- **Section heads**: `doc-h2`, Mona Sans ExtraBold, in the case typed ("What's included").
- **Small heads**: `doc-h3`, Wiedel Display, uppercase ("START NOW").
- **Body**: `doc-body`, Mona Sans 10.5pt.
- **Tables**: a `print-ink` header row with white text; every other body row in `print-zebra`; price tables right-align the price column and end on a total row in `print-total` under a 1.5px `print-ink` rule.
- **Notes** under tables in 9pt `print-muted`.

## Quotes

- No byline and no parties table. Under the title, a plain details block (`.quote-meta`): **Prepared for** (client name, business, email) and **Prepared by** (Caleb Wiedel, Wiedel.me, caleb@wiedel.me) side by side on the left, the quote number and issue date right-aligned on the right.
- Sections in this order: Summary, What's included (`table.scope`), Pricing (`table.price`), Not included, What I need from you, Timeline (`table.timeline`), Terms, signature lines (`table.sign`).
- The expiry date lives in Terms ("This quote is good for 30 days, through ...").
- The optional care plan is a line in Pricing: "Optional: hosting and care plan. I host the site and keep it updated, fixed and running. Starts at launch."
- Write the scope in the client's terms, in first person ("I host the site"), with no dashes.

## Before sending

- No page ends on a lonely table row or a signature block on its own (`.keep` holds a section together).
- No em dashes, en dashes or double hyphens in the prose.
- Client documents live in the client's own project, in a gitignored `docs/`, never in the public wiedel-me repo.
