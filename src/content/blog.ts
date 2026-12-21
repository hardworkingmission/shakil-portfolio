import type { ComponentType } from "react";
import { z } from "zod";

const articleSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)),
  published: z.iso.date(),
  wordCount: z.number().int().positive(),
  headings: z.array(z.string().min(1)),
});

type ArticleDetails = z.infer<typeof articleSchema>;
export type Article = ArticleDetails & { readingMinutes: number };
const approved: { details: ArticleDetails; Body: ComponentType }[] = [];
const collection = approved.map(({ details, Body }) => {
  const article = articleSchema.parse(details);
  return {
    article: { ...article, readingMinutes: Math.ceil(article.wordCount / 225) },
    Body,
  };
});
if (
  new Set(collection.map(({ article }) => article.slug)).size !==
  collection.length
) {
  throw new Error("Duplicate article slug");
}

export const articles = collection.map(({ article }) => article);
export const getArticle = (slug: string) =>
  collection.find(({ article }) => article.slug === slug);
export const headingId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
