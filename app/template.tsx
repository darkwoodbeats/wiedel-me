import { ViewTransition } from "react";

/**
 * Next remounts a template on every page change, so this boundary mounts fresh each time. That is
 * what makes React run the change as a view transition. It animates nothing itself
 * (`default="none"`), so the browser snapshots the whole screen (its `root`), and globals.css
 * plays that as the horizon wipe: a neon horizon line rises up the screen, the new page below it,
 * the old one above it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition default="none">{children}</ViewTransition>;
}
