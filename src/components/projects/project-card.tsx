import Image from "next/image";
import { Tags, TextLink } from "@/components/shared/ui";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project-card">
      <div className="project-thumb">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="project-body">
        <span className="eyebrow">
          {project.category} · {project.status}
        </span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Tags items={project.stack} />
        <TextLink href={`/projects/${project.slug}`}>
          View Case Study<span className="sr-only"> for {project.title}</span>
        </TextLink>
      </div>
    </article>
  );
}
