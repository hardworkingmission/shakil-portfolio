import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/button";

export function DownloadResume({ compact = false }: { compact?: boolean }) {
  return (
    <Button asChild className="resume-action">
      <a href={profile.resume} download>
        {compact ? (
          <>
            <span className="short-resume-label">Résumé</span>
            <span className="full-resume-label items-center gap-2">
              <ArrowDownToLine size={16} /> Download Résumé
            </span>
          </>
        ) : (
          <>
            <ArrowDownToLine size={16} /> Download Résumé
          </>
        )}
      </a>
    </Button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li className="tag" key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: readonly { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs no-print">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map(({ label, href }) => (
          <li className="flex items-center gap-2" key={label}>
            <ChevronRight size={14} aria-hidden />
            {href ? (
              <Link href={href}>{label}</Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageLead({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-lead">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="card pad stack">
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight size={15} aria-hidden />
    </Link>
  );
}

export function TableOfContents({
  entries,
}: {
  entries: readonly (readonly [string, string])[];
}) {
  return (
    <aside>
      <nav className="toc card pad" aria-label="On this page">
        <p className="eyebrow mb-2">On this page</p>
        <ol>
          {entries.map(([id, title]) => (
            <li key={id}>
              <a href={`#${id}`}>{title}</a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
