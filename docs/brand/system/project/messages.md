# Email and texts

## Email

- **Send from caleb@wiedel.me.**
- **Signature**: the letterhead layout (`EmailSignature`). The black print wordmark over a 2px `print-ink` rule, then "Caleb Wiedel" in bold with "Founder · Web Developer & Designer", then caleb@wiedel.me, LinkedIn and "Lincoln, Nebraska" on one line. The logo loads from `https://wiedel.me/email/wiedel-me-logo-black.png`; every sent email points at that URL, so it never moves. The signature is a table with inline styles in Arial, because mail apps drop stylesheets and web fonts.
- **Outreach** is plain text: no attachments, no tracking pixel, a link to wiedel.me instead. One real personal line per person, in Caleb's voice.
- **Cold email** carries the real postal address and a one-line opt-out: "If now isn't a good time, just reply and let me know and I won't follow up." It stops the moment someone says no.

## Text messages from apps

An app's text to its owner reads like a note from a person who did the reading for them.

- **Summary first**, naming the business: "Demo Tavern price watch: 7 up, 2 down, 3 deals, 1 cheaper elsewhere."
- **Grouped by what the owner acts on**, in this order: cheaper elsewhere, up, down, deals. Biggest changes first inside each group, the amount leading the line: "+$1.50 Tito's Handmade Vodka 1.75L, now $33.49 at Prairie".
- **Every kind of change gets room**: up to three lines each before any group gets more, about ten lines in all, then "+3 more in the app."
- **Then what needs a person**: "1 price held for you to check." Then a link back to the app.
- **Plain characters only.** An accent or emoji switches a text to UCS-2, which halves the characters per segment and doubles the cost: send "Patron", show "Patrón" in the app.
- In the app, the `MessagePreview` shows the message the way it reads on a phone, with the exact characters and the SMS segment count behind "+ Exact text".
