"use client";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/ui";
import { filterProjects } from "@/lib/search";
import type { Project } from "@/content/projects";

type SearchItem = Pick<
  Project,
  "slug" | "title" | "summary" | "category" | "stack"
>;

export function ProjectFilters({
  items,
  cards,
  featured = false,
}: {
  items: SearchItem[];
  cards: Record<string, ReactNode>;
  featured?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [technology, setTechnology] = useState("");
  const categories = [...new Set(items.map((project) => project.category))];
  const technologies = [
    ...new Set(items.flatMap((project) => project.stack)),
  ].sort();
  const results = filterProjects(items, query, category, technology);
  function reset() {
    setQuery("");
    setCategory("");
    setTechnology("");
  }

  return (
    <div className="project-area">
      {!featured && (
        <div className="filters">
          <div className="field grow">
            <label htmlFor="project-search">Search projects</label>
            <input
              type="search"
              className="control"
              id="project-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, description or technology"
            />
          </div>
          <div className="field">
            <label htmlFor="technology">Technology</label>
            <select
              className="control"
              id="technology"
              value={technology}
              onChange={(event) => setTechnology(event.target.value)}
            >
              <option value="">All technologies</option>
              {technologies.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      )}
      <div className="filters" role="group" aria-label="Project category">
        {["", ...categories].map((item) => (
          <Button
            key={item}
            type="button"
            aria-pressed={item === category}
            variant={item === category ? "primary" : "secondary"}
            onClick={() => setCategory(item)}
          >
            {item || "All Projects"}
          </Button>
        ))}
      </div>
      <p className={featured ? "sr-only" : "mono"} role="status">
        {results.length} {results.length === 1 ? "project" : "projects"}
      </p>
      {results.length ? (
        <div
          className={featured ? "project-grid featured-grid" : "project-grid"}
          data-all={category === ""}
        >
          {results.map((project) => (
            <div key={project.slug} className="grid">
              {cards[project.slug]}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No matching projects"
          description="Try another search or reset the filters."
        >
          <div>
            <Button type="button" onClick={reset}>
              Reset filters
            </Button>
          </div>
        </EmptyState>
      )}
    </div>
  );
}
