import Link from "next/link";

import { ImageButton } from "@/components/ui/ImageButton";

export type ImageButtonPostGridItem = {
  readonly title: string;
  readonly image: string;
  readonly href: string;
  readonly description?: string;
  readonly external?: boolean;
};

type ImageButtonPostGridProps = {
  readonly title: string;
  readonly titleId: string;
  readonly items: readonly ImageButtonPostGridItem[];
  readonly moreLabel?: string;
  readonly moreHref?: string;
  readonly className?: string;
};

export function ImageButtonPostGrid({
  title,
  titleId,
  items,
  moreLabel = "More News",
  moreHref,
  className = "",
}: ImageButtonPostGridProps) {
  return (
    <section className={`image-button-post-grid ${className}`.trim()} aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <div className="image-button-post-grid__grid">
        {items.map((item) => (
          <article key={item.title}>
            <ImageButton
              title={item.title}
              description={item.description}
              image={item.image}
              href={item.href}
              external={item.external}
              className="image-button-post-grid__card"
            />
          </article>
        ))}
      </div>
      {moreHref ? (
        <Link href={moreHref} className="image-button-post-grid__more">
          {moreLabel}
        </Link>
      ) : null}
    </section>
  );
}
