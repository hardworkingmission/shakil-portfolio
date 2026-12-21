import { expect, it } from "vitest";
import {
  projectSchema,
  projectCollectionSchema,
} from "@/content/project-schema";

const project = {
  slug: "example",
  title: "Example",
  summary: "Example project",
  category: "Backend",
  status: "Personal project",
  image: "/images/example.webp",
  stack: ["REST APIs"],
  flow: ["Application", "Database"],
  featured: true,
};

it("allows projects without external links and requires HTTPS when supplied", () => {
  expect(projectSchema.safeParse(project).success).toBe(true);
  expect(
    projectSchema.safeParse({ ...project, demo: "http://example.com" }).success,
  ).toBe(false);
});

it("rejects duplicate or malformed public project slugs", () => {
  expect(projectCollectionSchema.safeParse([project, project]).success).toBe(
    false,
  );
  expect(
    projectSchema.safeParse({ ...project, slug: "../example" }).success,
  ).toBe(false);
});
