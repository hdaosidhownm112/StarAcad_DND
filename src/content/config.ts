import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    image: z.string().optional(),
    badge: z.string().optional(),
    draft: z.boolean().default(false),
    categories: z
      .array(z.string())
      .refine((items: string[]) => new Set(items).size === items.length, {
        message: "categories must be unique",
      })
      .optional(),
    tags: z
      .array(z.string())
      .refine((items: string[]) => new Set(items).size === items.length, {
        message: "tags must be unique",
      })
      .optional(),
  }),
});

const chapter = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    number: z.number(),
    category: z.string(),
    categoryLabel: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const setting = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    section: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    summary: z.string().optional(),
    image: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
  works: chapter,
  mainstory: chapter,
  setting,
};
