# QuoteSheet

The Wiedel.me quote on the letterhead: black print wordmark, the 2px rule, the display title, the Prepared for / Prepared by block, and the document tables.

- Built with `docs/doc-template/` in the wiedel-me repo: copy `example-quote.html`, fill it in, run `md2html.py` then `pdf.mjs`.
- Uses the `print-*` tokens only. Title in `doc-title`, section heads in `doc-h2`, body in `doc-body`.
- No byline, no parties table; the quote number and issue date right-aligned beside the details; the expiry in Terms.
- This preview is a faithful sketch of page one; the PDF itself comes from the template.
