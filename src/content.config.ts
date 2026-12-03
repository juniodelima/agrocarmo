import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60).optional(),
    description: z.string().max(150),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(["banho-e-tosa", "saude-e-cuidados", "alimentacao", "agropecuaria", "aquarismo", "aves"]),
    cover: z.string(),
    coverAlt: z.string(),
    tags: z.array(z.string()).default([]),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).default([]),
  }),
});

export const collections = { blog };
