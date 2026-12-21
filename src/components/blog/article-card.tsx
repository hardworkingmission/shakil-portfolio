import { Tags, TextLink } from "@/components/shared/ui";
import type { Article } from "@/content/blog";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card pad card-stack">
      <span className="eyebrow">{article.category}</span>
      <h3>{article.title}</h3>
      <p className="mono">
        <time dateTime={article.published}>{article.published}</time> ·{" "}
        {article.readingMinutes} min read
      </p>
      <p>{article.description}</p>
      <Tags items={article.tags} />
      <TextLink href={`/blog/${article.slug}`}>
        Read Article<span className="sr-only"> · {article.title}</span>
      </TextLink>
    </article>
  );
}
