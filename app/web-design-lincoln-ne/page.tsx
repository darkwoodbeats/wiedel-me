import type { Metadata } from "next";
import { LocalPage } from "@/components/site/LocalPage";
import { lincoln } from "@/lib/local";

export const metadata: Metadata = {
  title: lincoln.meta.title,
  description: lincoln.meta.description,
  alternates: { canonical: lincoln.path },
};

/** Web design in Lincoln, NE: the local landing page (copy in lib/local.ts). */
export default function WebDesignLincoln() {
  return <LocalPage copy={lincoln} />;
}
