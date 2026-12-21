import { describe, expect, it } from "vitest";
import { filterProjects, matchesSearch } from "@/lib/search";

const projects = [
  {
    title: "Identity",
    summary: "Lifecycle workflows",
    category: "IAM",
    stack: ["REST APIs"],
  },
  {
    title: "Distributed services",
    summary: "Migration",
    category: "Backend",
    stack: ["RabbitMQ", "REST APIs"],
  },
];

describe("project search", () => {
  it("matches every term across fields and normalises whitespace and case", () => {
    expect(
      filterProjects(projects, "   RABBITmq   migration ", "", ""),
    ).toEqual([projects[1]]);
    expect(matchesSearch("migration missing", ["Migration"])).toBe(false);
  });
  it("combines category and technology filters", () => {
    expect(filterProjects(projects, "", "IAM", "REST APIs")).toEqual([
      projects[0],
    ]);
    expect(filterProjects(projects, "", "IAM", "RabbitMQ")).toEqual([]);
  });
});
