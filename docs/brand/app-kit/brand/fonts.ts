import localFont from "next/font/local";

// The Wiedel.me faces, self-hosted (copied from ~/Projects/wiedel-me/components/hero/font-files; licenses in
// font-files/OFL.txt). Same roles as on wiedel.me:
//   display  Wiedel Display (Hubot Sans Expanded Black Italic, renamed): page titles, big numbers, the wordmark
//   brush    Mr Dafoe: only the wordmark's ".me" and the odd hand-painted accent
//   sans     Mona Sans: everything people read
//   mono     IBM Plex Mono: labels, eyebrows, table heads, timestamps (the HUD)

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

export const monoFont = localFont({
  src: [
    { path: "./font-files/IBMPlexMono-Regular-Latin.woff2", weight: "400", style: "normal" },
    { path: "./font-files/IBMPlexMono-Medium-Latin.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-wiedel-mono",
  display: "swap",
});

export const brandFontVariables = `${displayFont.variable} ${brushFont.variable} ${sansFont.variable} ${monoFont.variable}`;
