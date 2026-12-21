import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";
import { ProjectFilters } from "./project-filters";

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  const selected = featured
    ? projects.filter((project) => project.featured)
    : projects;
  const cards = Object.fromEntries(
    selected.map((project) => [
      project.slug,
      <ProjectCard key={project.slug} project={project} />,
    ]),
  );
  return <ProjectFilters items={selected} cards={cards} featured={featured} />;
}
