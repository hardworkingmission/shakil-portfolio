import { notFound } from "next/navigation";
import {
  Breadcrumbs,
  PageLead,
  SectionHeading,
  TableOfContents,
  Tags,
} from "@/components/shared/ui";
import { ArticleCard } from "@/components/blog/article-card";
import { JsonLd } from "@/components/shared/json-ld";
import { metadata as pageMetadata, siteUrl } from "@/config/site";
import { articles, getArticle, headingId } from "@/content/blog";
import { profile } from "@/content/profile";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const result = getArticle((await params).slug);
  if (!result) notFound();
  const { article } = result;
  const base = pageMetadata(
    article.title,
    article.description,
    `/blog/${article.slug}`,
  );
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article" as const,
      publishedTime: article.published,
      authors: [profile.name],
      tags: article.tags,
    },
  };
}

export default async function BlogArticle({ params }: Props) {
  const result = getArticle((await params).slug);
  if (!result) notFound();
  const { article, Body } = result;
  const url = siteUrl && new URL(`/blog/${article.slug}`, siteUrl).href;
  const related = articles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        (item.category === article.category ||
          item.tags.some((tag) => article.tags.includes(tag))),
    )
    .slice(0, 3);
  return (
    <section className="section">
      <div className="container-shell">
        <Breadcrumbs
          items={[{ label: "Blog", href: "/blog" }, { label: article.title }]}
        />
        <PageLead title={article.title} description={article.description}>
          <p className="mono">
            <time dateTime={article.published}>{article.published}</time> ·{" "}
            {article.readingMinutes} min read
          </p>
          <Tags items={article.tags} />
          {url && (
            <a
              className="button"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            >
              Share on LinkedIn
            </a>
          )}
        </PageLead>
        <div className="detail-layout">
          {article.headings.length > 0 && (
            <TableOfContents
              entries={article.headings.map((heading) => [
                headingId(heading),
                heading,
              ])}
            />
          )}
          <article className="prose">
            <Body />
          </article>
        </div>
        {related.length > 0 && (
          <div className="mt-12">
            <SectionHeading title="Related Articles" />
            <div className="grid-3">
              {related.map((item) => (
                <ArticleCard article={item} key={item.slug} />
              ))}
            </div>
          </div>
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.description,
            datePublished: article.published,
            author: { "@type": "Person", name: profile.name },
            ...(url ? { url, mainEntityOfPage: url } : {}),
          }}
        />
      </div>
    </section>
  );
}
