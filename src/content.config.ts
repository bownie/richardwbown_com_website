import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    summary: z.string().max(160),
    category: z
      .enum([
        "Architecture",
        "Platform engineering",
        "Delivery & systems thinking",
        "People & teams"
      ])
      .optional(),
    tags: z.array(z.string()).optional(),
    // Kept out of the writing index, homepage and RSS feed, but still built and
    // listed in the sitemap so the old WordPress URL keeps ranking.
    unlisted: z.boolean().optional(),
    // Drafts are not published in listings, feeds, routes, or the sitemap.
    draft: z.boolean().optional(),
    // Which end-of-article call to show; defaults to the consulting CTA.
    callout: z.enum(["consulting", "fiction"]).optional(),
    // Square image used for the post preview and article hero.
    image: z.string().optional(),
    // Landscape image used for Open Graph and Twitter previews.
    ogImage: z.string().optional(),
    originalUrl: z.url()
  })
});

export const collections = { posts };
