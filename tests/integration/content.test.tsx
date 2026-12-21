// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { articles, getArticle, headingId } from "@/content/blog";
import { metadata } from "@/config/site";
import { Breadcrumbs } from "@/components/shared/ui";

it("keeps draft outlines out of the published collection", () => {
  expect(articles).toEqual([]);
  expect(getArticle("oauth-vs-oidc")).toBeUndefined();
  expect(headingId("Identity & Security")).toBe("identity-security");
});

it("creates social metadata and renders a current breadcrumb", () => {
  const result = metadata("Projects", "Selected work", "/projects");
  expect(result.openGraph).toMatchObject({
    title: "Projects",
    description: "Selected work",
    images: ["/images/social-card.png"],
  });
  render(<Breadcrumbs items={[{ label: "Projects" }]} />);
  expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeTruthy();
  expect(screen.getByText("Projects").getAttribute("aria-current")).toBe(
    "page",
  );
});
