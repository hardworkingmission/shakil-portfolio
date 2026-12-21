import { ArticleCard } from "@/components/blog/article-card";
import { BlogList } from "@/components/blog/blog-list";
import { Breadcrumbs, PageLead } from "@/components/shared/ui";
import { metadata as pageMetadata } from "@/config/site";
import { articles } from "@/content/blog";

export const metadata = pageMetadata(
  "Engineering Blog",
  "Articles on identity, backend architecture, full-stack engineering and application integration.",
  "/blog",
);

export default function Blog() {
  const entries = [...articles].sort((a, b) =>
    b.published.localeCompare(a.published),
  );
  const cards = Object.fromEntries(
    entries.map((article) => [
      article.slug,
      <ArticleCard key={article.slug} article={article} />,
    ]),
  );
  return (
    <section className="section alt">
      <div className="container-shell">
        <Breadcrumbs items={[{ label: "Blog" }]} />
        <PageLead
          title="Engineering Blog"
          description="Writing on identity, backend architecture and full-stack development."
        />
        <BlogList items={entries} cards={cards} />
      </div>
    </section>
  );
}
