# Button

Square uppercase buttons: the primary carries the cyan and magenta corner brackets; the ghost is a quiet hairline box.

- `.btn` for the one main action in a view ("Get a quote", "Read sheets", "Use this price"); `.btn-ghost` for the rest ("Book a call", "Ignore this line").
- Label in sentence case in the markup; the style sets caps and 0.16em tracking. Add the arrow only when the action moves forward.
- On hover the brackets spread 3px and the wash brightens (`glow-button`). Focus: a 1px `cyan` outline 4px out.
- While working, swap the label for a short present-tense line with a pulsing `cyan` square ("Reading…").
