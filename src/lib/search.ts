export function matchesSearch(query: string, values: readonly string[]) {
  const text = values.join(" ").toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function filterProjects<
  T extends {
    title: string;
    summary: string;
    category: string;
    stack: string[];
  },
>(items: readonly T[], query: string, category: string, technology: string) {
  return items.filter(
    (project) =>
      (!category || project.category === category) &&
      (!technology || project.stack.includes(technology)) &&
      matchesSearch(query, [
        project.title,
        project.summary,
        project.category,
        ...project.stack,
      ]),
  );
}
