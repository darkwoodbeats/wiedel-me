/**
 * Writes the smaller copies of each project screenshot that <ProjectCard> serves through srcset:
 * public/screenshots/<slug>-800.webp and <slug>-1600.webp, next to the <slug>.jpg original.
 * The site is a static export with no image optimizer, so without these every phone downloads the
 * full-size JPEG. Runs after `npm run screenshots`; run it alone after replacing a screenshot.
 *
 *   node scripts/make-screenshot-variants.mts
 */
import path from "node:path";
import sharp from "sharp";
import { projects } from "../lib/projects.ts";

export const SCREENSHOT_WIDTHS = [800, 1600] as const;

const dir = path.join(process.cwd(), "public", "screenshots");
// Only the projects on the site: a screenshot left in the folder after its project came off the list stays unpublished.
for (const { slug } of projects) {
  const file = `${slug}.jpg`;
  for (const width of SCREENSHOT_WIDTHS) {
    const out = path.join(dir, `${slug}-${width}.webp`);
    const info = await sharp(path.join(dir, file)).resize({ width }).webp({ quality: 78 }).toFile(out);
    console.log(`${slug}-${width}.webp  ${Math.round(info.size / 1024)} KB`);
  }
}
