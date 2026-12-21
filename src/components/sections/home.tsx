import Link from "next/link";
import { ArrowRight, Code, ExternalLink, Mail } from "lucide-react";
import {
  biography,
  philosophy,
  profile,
  services,
  skills,
} from "@/content/profile";
import { articles } from "@/content/blog";
import { Button } from "@/components/ui/button";
import {
  DownloadResume,
  EmptyState,
  SectionHeading,
  Tags,
  TextLink,
} from "@/components/shared/ui";
import { icons } from "@/components/shared/icons";
import { Portrait } from "@/components/shared/portrait";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Timeline } from "./experience";
import { ArticleCard } from "@/components/blog/article-card";

const highlights = [
  [
    "activity",
    "6+ Years of Experience",
    "Professional technology experience across software development and support.",
  ],
  [
    "layers",
    "Full Stack Engineering",
    "React interfaces, backend services and APIs.",
  ],
  [
    "shield",
    "Enterprise Identity & Security",
    "Authentication, account lifecycle and identity orchestration.",
  ],
  [
    "network",
    "Scalable Software Architecture",
    "Distributed services, messaging and enterprise integrations.",
  ],
] as const;

export function Hero() {
  return (
    <section className="section">
      <div className="container-shell hero-layout">
        <div className="hero-copy">
          <div className="identity">
            {profile.availability && (
              <span className="status">
                <i aria-hidden />
                {profile.availability}
              </span>
            )}
            <p className="mono">{profile.name} · USA, AU, CA, EU</p>
          </div>
          <h1>
            {profile.headline.map((line, index) => (
              <span key={line}>
                {line}
                {index < profile.headline.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <h2>
            {profile.title} <span aria-hidden>/</span> {profile.specialization}
          </h2>
          <p>{profile.summary}</p>
          <div className="hero-actions">
            <Button asChild variant="primary">
              <Link href="#projects">
                Explore Projects <ArrowRight size={17} />
              </Link>
            </Button>
            <DownloadResume />
            <Button asChild variant="icon">
              <a href={profile.github} aria-label="GitHub">
                <Code size={19} />
              </a>
            </Button>
            <Button asChild variant="icon">
              <a href={profile.linkedin} aria-label="LinkedIn">
                <svg
                  aria-hidden="true"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 6v8h2V9H7zm1-3a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 8 6zm3 3v8h2v-4.3c0-2 3-2.2 3 0V17h2v-4.8c0-3.4-3.5-3.7-5-2V9h-2z" />
                </svg>
              </a>
            </Button>
            <Button asChild variant="icon">
              <Link href="/contact" aria-label="Contact">
                <Mail size={18} />
              </Link>
            </Button>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}

export function PhilosophyCards() {
  return (
    <div className="about-cards">
      {philosophy.map(({ icon, title, description }) => {
        const Icon = icons[icon];
        return (
          <article key={title} className="card p-4 card-stack">
            <Icon className="card-icon" size={22} aria-hidden />
            <h3 className="!text-base">{title}</h3>
            <p>{description}</p>
          </article>
        );
      })}
    </div>
  );
}

export function HomeSections() {
  return (
    <>
      <section
        className="section alt highlights"
        aria-label="Professional highlights"
      >
        <div className="container-shell grid-4">
          {highlights.map(([icon, title, description]) => {
            const Icon = icons[icon];
            return (
              <div className="card p-4 card-stack" key={title}>
                <Icon className="card-icon" size={21} aria-hidden />
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section id="about" className="section">
        <div className="container-shell split">
          <SectionHeading
            eyebrow="About Me"
            title="Engineering with clarity, security, and business intent."
          />
          <div className="stack">
            {biography.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <PhilosophyCards />
            <div>
              <TextLink href="/about">More About Me</TextLink>
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="section alt">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Enterprise identity, distributed services and personal applications."
          />
          <ProjectGrid featured />
          <div className="mt-4">
            <TextLink href="/projects">View All Projects</TextLink>
          </div>
        </div>
      </section>
      <section id="experience" className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Career Timeline"
            title="Professional Experience"
          />
          <Timeline compact />
          <div className="mt-4">
            <TextLink href="/resume">View Full Résumé</TextLink>
          </div>
        </div>
      </section>
      <section id="skills" className="section alt">
        <div className="container-shell">
          <SectionHeading eyebrow="Capabilities" title="Technical Expertise" />
          <div className="grid-3">
            {skills.map(({ icon, title, focus, items, additional }) => {
              const Icon = icons[icon];
              return (
                <article key={title} className="card pad card-stack">
                  <Icon className="card-icon" size={22} aria-hidden />
                  <h3>{title}</h3>
                  <p className="eyebrow">{focus}</p>
                  <Tags items={items} />
                  {additional.length > 0 && (
                    <>
                      <p className="mt-2">Additional skills and interests</p>
                      <Tags items={additional} />
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section id="services" className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Ways to Work Together"
            title="Engineering Services"
          />
          <div className="grid-3">
            {services.map(({ icon, title, description, deliverables }) => {
              const Icon = icons[icon];
              return (
                <article key={title} className="card pad card-stack">
                  <Icon className="card-icon" size={22} aria-hidden />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <p>{deliverables}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section id="articles" className="section alt">
        <div className="container-shell">
          <SectionHeading eyebrow="Engineering Blog" title="Latest Articles" />
          {articles.length ? (
            <div className="grid-3">
              {articles.slice(0, 3).map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Articles are in preparation"
              description="Future articles will cover identity, backend architecture and application development."
            />
          )}
          <TextLink href="/blog">Visit the Engineering Blog</TextLink>
        </div>
      </section>
      <section className="section" id="contact">
        <div className="container-shell">
          <ContactPanel />
        </div>
      </section>
    </>
  );
}

export function ContactPanel() {
  return (
    <div className="contact-panel card">
      <div className="stack">
        <span className="eyebrow">Contact</span>
        <h2>Let’s Build Something Meaningful Together.</h2>
        <p>
          Engineering roles, freelance projects and technical consultation for
          teams in the {profile.markets}.
        </p>
      </div>
      <div className="actions">
        <Button asChild variant="primary">
          <Link href="/contact">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </Button>
        <Button asChild>
          <Link href="/resume">Résumé</Link>
        </Button>
        <Button asChild>
          <a href={profile.linkedin}>
            LinkedIn <ExternalLink size={15} />
          </a>
        </Button>
      </div>
    </div>
  );
}
