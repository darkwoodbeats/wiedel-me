/**
 * The contact calls to action between the home page's sections (CallOut.tsx). Each one picks up
 * where the section above it left off, and every one leads to the same two paths as the closing
 * section: the inquiry form, or a call booked through Calendly.
 */
export interface CallOutCopy {
  /** Short tag after "Contact //" in the label. */
  tag: string;
  heading: string;
  body: string;
  /** Which path the big button takes. The other one sits beside it, smaller. */
  lead: "inquiry" | "call";
  /**
   * How it's set, so the three on the home page don't read as one template: the framed panel with
   * CONTACT behind it, full width on the horizon and grid floor, or one slim line with the portrait.
   */
  look: "panel" | "horizon" | "portrait";
}

export const afterAudiences: CallOutCopy = {
  tag: "Who I work with",
  heading: "Sound like you?",
  body: "Tell me what you’re working on. You’ll hear back from me, not a sales team.",
  lead: "inquiry",
  look: "panel",
};

export const afterWork: CallOutCopy = {
  tag: "Your project",
  heading: "Want yours up here next?",
  body: "A new site, a redesign, or a fix for the one you have. Tell me about it.",
  lead: "inquiry",
  look: "horizon",
};

export const afterAbout: CallOutCopy = {
  tag: "Let’s meet",
  heading: "Let’s grab a coffee.",
  body: "In Lincoln, in Omaha, or on a video call, whichever is easier. Just a conversation, no pitch.",
  lead: "call",
  look: "portrait",
};
