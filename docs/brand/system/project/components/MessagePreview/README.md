# MessagePreview

A text message shown the way it reads on a phone: the summary, grouped sections with the amounts lined up, then what needs a person.

- Provide the summary line and the sections (cheaper elsewhere, up, down, deals), each a list of lines with an optional amount.
- Each section label is HUD caps in its status color behind a glowing square; amounts sit in a fixed 3.75rem mono column.
- Under it, "+ Exact text" opens the plain characters that get sent, with the SMS segment count.
- Put it on a `.horizon` panel in the dashboard's side column.
