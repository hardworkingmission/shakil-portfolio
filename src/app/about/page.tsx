import { ContactPanel, PhilosophyCards } from "@/components/sections/home";
import { Timeline } from "@/components/sections/experience";
import { Portrait } from "@/components/shared/portrait";
import {
  Breadcrumbs,
  DownloadResume,
  PageLead,
  SectionHeading,
} from "@/components/shared/ui";
import { icons } from "@/components/shared/icons";
import { metadata as pageMetadata } from "@/config/site";
import { biography, profile, skills } from "@/content/profile";

export const metadata = pageMetadata("About", profile.summary, "/about");

const values = [
  [
    "End-to-End Ownership",
    "Follow a change through implementation, verification and the team’s ability to support it.",
  ],
  [
    "Pragmatic Trade-Offs",
    "Choose designs the team can operate, and record the constraints behind those decisions.",
  ],
  [
    "Clear Communication",
    "Share the context, decision and next action so teammates can work across time zones.",
  ],
  [
    "Continuous Learning",
    "Use testing and production feedback to improve the design as requirements become clearer.",
  ],
] as const;

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "About" }]} />
          <div className="hero-layout">
            <PageLead
              title="Engineering Systems Built for Scale, Security, and Longevity."
              description={profile.summary}
            >
              <DownloadResume />
            </PageLead>
            <Portrait />
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container-shell split">
          <SectionHeading
            eyebrow="Engineering Philosophy"
            title="Managing complexity and earning trust."
          />
          <div className="stack">
            {biography.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <PhilosophyCards />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Career Journey"
            title="From full-stack delivery to enterprise identity."
          />
          <Timeline />
        </div>
      </section>
      <section className="section alt">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Core Specialisations"
            title="Where I Can Contribute"
          />
          <div className="grid-2">
            {[skills[0], skills[1], skills[2], skills[4]].map(
              ({ icon, title, items }) => {
                const Icon = icons[icon];
                return (
                  <article className="card pad card-stack" key={title}>
                    <Icon className="card-icon" size={22} aria-hidden />
                    <h3>{title}</h3>
                    <p>{items.join(" · ")}</p>
                  </article>
                );
              },
            )}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Professional Values"
            title="Working With Engineering Teams"
          />
          <div className="grid-4">
            {values.map(([title, description]) => (
              <article className="card pad card-stack" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <ContactPanel />
        </div>
      </section>
    </>
  );
}
