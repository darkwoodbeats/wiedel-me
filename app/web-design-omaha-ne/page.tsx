import type { Metadata } from "next";
import { LocalPage } from "@/components/site/LocalPage";
import { omaha } from "@/lib/local";

export const metadata: Metadata = {
  title: omaha.meta.title,
  description: omaha.meta.description,
  alternates: { canonical: omaha.path },
};

/** Web design in Omaha, NE: the local landing page (copy in lib/local.ts). */
export default function WebDesignOmaha() {
  return <LocalPage copy={omaha} />;
}
