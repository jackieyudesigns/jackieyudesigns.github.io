import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/* Projects are plain JSON files in src/content/projects/.
 * To add a project: copy an existing .json file, rename it, edit the fields.
 * The schema below is enforced at build time — a typo in a field name or a
 * missing required field fails the build with a clear message rather than
 * silently rendering an empty card. */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    // One-line hook shown on the landing scroller.
    summary: z.string(),
    // Longer text, shown under the summary. Optional.
    description: z.string().optional(),
    year: z.number().int(),
    // Jackie's role, e.g. "Brand identity", "Product design".
    role: z.string().optional(),
    // Path relative to public/, e.g. "/projects/foo.jpg".
    image: z.string().optional(),
    // Alt text for the image. Required whenever `image` is set — enforced below.
    imageAlt: z.string().optional(),
    // External link to a case study, Behance, Figma, etc.
    link: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    // Lower numbers appear first in the landing scroller.
    order: z.number().int().default(999),
  })
  .refine((p) => !p.image || !!p.imageAlt, {
    message: "imageAlt is required when image is set (screen-reader accessibility)",
    path: ["imageAlt"],
  }),
});

export const collections = { projects };
