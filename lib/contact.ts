/** Contact section copy, migrated from wiedel.me. Each page passes its own set to <Contact>. */

export interface ContactCopy {
  label: string;
  heading: string;
  /**
   * The heading set like the hero's title: short chrome lines, then a brush-script word trailing
   * the last one. Says what `heading` says in fewer words; `heading` is the plain fallback.
   */
  chrome?: { title: string[]; script: string };
  body: string;
  /** The role under Caleb's name beside the form. Defaults to "Web engineer, Owner". */
  role?: string;
  /** Small line under the booking option, e.g. where the work happens. */
  footnote: string;
  /** Choices for the "What can I help with?" dropdown. */
  serviceOptions: string[];
  /** Email subject Formspree uses, so leads from each page are easy to tell apart. */
  subject: string;
  /** The message box's prompt for each service, so the form asks the right question once one is picked. */
  prompts?: Record<string, string>;
  /** What happens after someone reaches out, shown beside the form. */
  steps?: string[];
}

/** The three steps beside every form. The reply time is the one the thank-you message already promises. */
export const contactSteps = [
  "You tell me what you need, here or on a call.",
  "I’ll get back to you, within a day or two.",
  "We talk it through and I send next steps and a quote.",
];

export const homeContact: ContactCopy = {
  label: "Let’s talk",
  heading: "Your dream, done.",
  chrome: { title: ["Your", "dream"], script: "done." },
  body: "Tell me about the project, the deadline, and what you need from me. I’ll get back to you with next steps and a quote.",
  footnote: "Lincoln · Omaha · Remote",
  serviceOptions: [
    "Web design / development",
    "Graphic / logo design",
    "Updates & fixes",
    "IT help",
    "DJ / music",
    "Agency / subcontract project",
    "Something else",
  ],
  subject: "New lead from wiedel.me",
  steps: contactSteps,
  prompts: {
    "Web design / development": "What’s the business, do you have a site now, and when would you like to launch?",
    "Graphic / logo design": "What’s it for, and do you have anything now (a logo, colors, a rough idea)?",
    "Updates & fixes": "What’s the site’s address, and what’s broken or needs changing?",
    "IT help": "What’s going on, and how many people or devices does it affect?",
    "DJ / music": "What’s the date, the venue, and the kind of event?",
    "Agency / subcontract project": "What’s the project, what are you handing off (designs, a build, upkeep), and what’s the timeline?",
  },
};

export const musicContact: ContactCopy = {
  label: "Let’s talk",
  heading: "Let’s make some noise.",
  role: "DJ, Producer",
  chrome: { title: ["Make", "some"], script: "noise." },
  body: "Tell me the date, the venue, or the project, and I’ll get back to you with availability and a quote.",
  footnote: "DJ · Lessons · Recording · Mixing · Mastering",
  serviceOptions: ["Wedding / Event DJ", "DJ Lessons", "Music Production", "Something else"],
  subject: "New music inquiry from wiedel.me",
  steps: contactSteps,
  prompts: {
    "Wedding / Event DJ": "What’s the date, the venue, and roughly how many guests?",
    "DJ Lessons": "What gear do you have, and have you mixed before?",
    "Music Production": "What are you working on, and where is it at right now?",
  },
};
