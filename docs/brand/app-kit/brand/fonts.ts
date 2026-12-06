import localFont from "next/font/local";

// The Wiedel.me faces, self-hosted (copied from ~/Projects/wiedel-me/components/hero/font-files; licenses in
// font-files/OFL.txt). Same roles as on wiedel.me:
//   display  Wiedel Display (Hubot Sans Expanded Black Italic, renamed): page titles, big numbers, the wordmark
//   brush    Mr Dafoe: only the wordmark's ".me" and the odd hand-painted accent
//   sans     Mona Sans: everything people read
//   label    Hubot Sans Expanded Medium: labels, eyebrows, table heads, timestamps, chips (the HUD). Chosen
//            2026-12-06 over IBM Plex Mono: wider, more readable on every screen, the title's own family.

export const displayFont = localFont({
  src: "./font-files/WiedelDisplay-BlackItalic.woff2",
  weight: "900",
  style: "italic",
  variable: "--font-wiedel-display",
  display: "block",
  fallback: ["Arial Black", "Arial", "sans-serif"],
});

export const brushFont = localFont({
  src: "./font-files/MrDafoe-Latin.woff2",
  weight: "400",
  variable: "--font-wiedel-brush",
  display: "block",
});

export const sansFont = localFont({
  src: "./font-files/MonaSans-Latin.woff2",
  weight: "400 600",
  variable: "--font-wiedel-sans",
  display: "swap",
});

// One static cut (Google Fonts' file for wdth 125, wght 500): every label renders at 500. Has tabular figures.
export const labelFont = localFont({
  src: "./font-files/HubotSansExpanded-Medium-Latin.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-wiedel-label",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const brandFontVariables = `${displayFont.variable} ${brushFont.variable} ${sansFont.variable} ${labelFont.variable}`;
