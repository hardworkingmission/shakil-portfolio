import Link from "next/link";
import {
  Breadcrumbs,
  DownloadResume,
  PageLead,
  SectionHeading,
  Tags,
} from "@/components/shared/ui";
import { Timeline } from "@/components/sections/experience";
import { metadata as pageMetadata } from "@/config/site";
import { education, profile, skills } from "@/content/profile";
import { projects } from "@/content/projects";

export const metadata = pageMetadata(
  "Résumé",
  "Professional experience, education, skills and projects for Shakil Shaikh.",
  "/resume",
);

export default function Resume() {
  return (
    <section className="section resume-page">
      <div className="container-shell">
        <Breadcrumbs items={[{ label: "Résumé" }]} />
        <PageLead title={profile.name} description={profile.summary}>
          <p>
            {profile.title} · {profile.specialization} · {profile.location}
          </p>
          <div className="actions no-print">
            <DownloadResume />
            <Link href="/contact" className="button">
              Contact
            </Link>
          </div>
          <div className="actions">
            <a className="text-link" href={profile.linkedin}>
              LinkedIn
            </a>
            <a className="text-link" href={profile.github}>
              GitHub
            </a>
          </div>
        </PageLead>
        <div className="space-y-10">
          <div>
            <SectionHeading title="Professional Experience" />
            <Timeline />
          </div>
          <div>
            <SectionHeading title="Education" />
            <div className="card pad card-stack">
              <h3>{education.degree}</h3>
              <p>
                {education.institution} · {education.dates}
              </p>
            </div>
          </div>
          <div>
            <SectionHeading title="Technical Skills" />
            <div className="grid-3">
              {skills.map(({ title, items, additional }) => (
                <div key={title} className="card pad stack">
                  <h3 className="!text-base">{title}</h3>
                  <Tags items={[...items, ...additional]} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading title="Personal Projects" />
            <div className="grid-2">
              {projects
                .filter((project) => project.status === "Personal project")
                .map((project) => (
                  <article className="card pad card-stack" key={project.slug}>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </article>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
