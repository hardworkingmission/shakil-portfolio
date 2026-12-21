import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import {
  Breadcrumbs,
  PageLead,
  SectionHeading,
  TableOfContents,
  Tags,
} from "@/components/shared/ui";
import { getProject, projects, caseSections } from "@/content/projects";
import { metadata as pageMetadata } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const entry = getProject(slug);
  if (!entry) notFound();
  return pageMetadata(
    entry.project.title,
    entry.project.summary,
    `/projects/${slug}`,
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const entry = getProject(slug);
  if (!entry) notFound();
  const { project, Study } = entry;
  const related = projects
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === project.category) -
        Number(a.category === project.category),
    )
    .slice(0, 3);

  return (
    <section className="section">
      <div className="container-shell">
        <Breadcrumbs
          items={[
            { href: "/projects", label: "Projects" },
            { label: project.title },
          ]}
        />
        <PageLead title={project.title} description={project.summary}>
          <p className="eyebrow !text-xs">
            {project.category} · {project.status}
          </p>
          <Tags items={project.stack} />
          {(project.github || project.demo) && (
            <div className="actions">
              {project.github && (
                <a className="button" href={project.github}>
                  View GitHub Repository
                </a>
              )}
              {project.demo && (
                <a className="button" href={project.demo}>
                  Open Live Demo
                </a>
              )}
            </div>
          )}
        </PageLead>
        <div className="detail-layout">
          <TableOfContents
            entries={[
              ["overview", "Executive summary"],
              ["diagram", "Architecture diagram"],
              ...caseSections,
              ["related", "Related projects"],
            ]}
          />
          <article className="prose">
            <h2 id="overview">Executive summary</h2>
            <p>{project.summary}</p>
            <figure className="flow card pad" id="diagram">
              <figcaption className="eyebrow">
                Representative Architecture
              </figcaption>
              <ol aria-label="Conceptual system flow">
                {project.flow.map((step, index) => (
                  <li key={step}>
                    {index > 0 && <ArrowRight size={15} aria-hidden />}
                    <span className="tag">{step}</span>
                  </li>
                ))}
              </ol>
            </figure>
            <Study />
          </article>
        </div>
        <div className="mt-12" id="related">
          <SectionHeading title="Related Projects" />
          <div className="grid-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
