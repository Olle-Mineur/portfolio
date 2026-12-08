import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per project in src/content/projects.
// Lower `order` shows first.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    year: z.coerce.string(),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    tech: z.array(z.string()).default([]),
    order: z.number().default(100),
  }),
});

export const collections = { projects };
