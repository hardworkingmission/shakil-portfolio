"use client";

import { useState, type ReactNode } from "react";
import { matchesSearch } from "@/lib/search";
import { EmptyState } from "@/components/shared/ui";
import type { Article } from "@/content/blog";

export function BlogList({
  items,
  cards,
}: {
  items: Article[];
  cards: Record<string, ReactNode>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState("");
  const categories = [...new Set(items.map((item) => item.category))].sort();
  const tags = [...new Set(items.flatMap((item) => item.tags))].sort();
  const matches = items.filter(
    (item) =>
      (!category || item.category === category) &&
      (!tag || item.tags.includes(tag)) &&
      matchesSearch(query, [
        item.title,
        item.description,
        item.category,
        ...item.tags,
      ]),
  );
  if (!items.length)
    return (
      <EmptyState
        title="Articles are in preparation"
        description="Future articles will cover identity, backend architecture and application development."
      />
    );

  return (
    <div className="stack">
      <div className="filters">
        <div className="field grow">
          <label htmlFor="article-search">Search articles</label>
          <input
            className="control"
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="article-category">Category</label>
          <select
            className="control"
            id="article-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="article-tag">Tag</label>
          <select
            className="control"
            id="article-tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          >
            <option value="">All tags</option>
            {tags.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <p className="mono" role="status">
        {matches.length} {matches.length === 1 ? "article" : "articles"}
      </p>
      {matches.length ? (
        <div className="grid-3">
          {matches.map((item) => (
            <div key={item.slug} className="grid">
              {cards[item.slug]}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No matching articles"
          description="Try a different query, category or tag."
        />
      )}
    </div>
  );
}
