import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate, sanitizeHtml, stripHtml } from "@/lib/cms/format";
import type { NewsStory } from "@/lib/news";

type NewsStoryArticleProps = {
  readonly post: NewsStory;
};

export function NewsStoryArticle({ post }: NewsStoryArticleProps) {
  return (
    <article className="news-story-article">
      <header className="news-story-article__header">
        <Link href="/connect/news-stories/" className="news-story-article__back">
          Back to news stories
        </Link>
        <p className="news-story-article__meta">
          {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <SectionHeading className="news-story-article__title text-[clamp(2.5rem,5vw,4rem)] leading-[1.05]">{post.title}</SectionHeading>
        <p className="news-story-article__excerpt">{post.excerpt}</p>
      </header>

      <div className="news-story-article__cover">
        <Image src={post.cover} alt={post.title} fill sizes="(max-width: 899px) 100vw, 1180px" className="news-story-article__cover-image" priority />
      </div>

      <div
        className="news-story-article__body"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.body) }}
      />

      {post.gallery.length ? (
        <section className="news-story-article__gallery" aria-label="Story gallery">
          {post.gallery.map((image, index) => (
            <figure key={`${image}-${index}`} className="news-story-article__gallery-item">
              <Image src={image} alt={`${stripHtml(post.title)} image ${index + 1}`} fill sizes="(max-width: 899px) 50vw, 33vw" className="news-story-article__gallery-image" />
            </figure>
          ))}
        </section>
      ) : null}
    </article>
  );
}
