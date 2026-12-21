import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: z.enum(["IAM", "Backend", "AI", "Mobile"]),
  status: z.enum(["Professional work", "Personal project"]),
  image: z.string().regex(/^\/images\/[a-z-]+\.webp$/),
  stack: z.array(z.string().min(1)).min(1),
  flow: z.array(z.string().min(1)).min(2),
  featured: z.boolean(),
  github: z.url({ protocol: /^https$/ }).optional(),
  demo: z.url({ protocol: /^https$/ }).optional(),
});

export type Project = z.infer<typeof projectSchema>;
export const projectCollectionSchema = z
  .array(projectSchema)
  .refine(
    (items) => new Set(items.map(({ slug }) => slug)).size === items.length,
    "Duplicate project slug",
  );
