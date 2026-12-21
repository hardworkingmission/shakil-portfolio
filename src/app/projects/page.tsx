import { ProjectGrid } from "@/components/projects/project-grid";
import { Breadcrumbs, PageLead } from "@/components/shared/ui";
import { metadata as pageMetadata } from "@/config/site";

export const metadata = pageMetadata(
  "Projects",
  "Explore Shakil Shaikh’s work in identity, backend engineering, mobile development and AI integration.",
  "/projects",
);

export default function Projects() {
  return (
    <section className="section alt">
      <div className="container-shell">
        <Breadcrumbs items={[{ label: "Projects" }]} />
        <PageLead
          title="Projects"
          description="Case studies from enterprise engineering and personal application development."
        />
        <ProjectGrid />
      </div>
    </section>
  );
}
