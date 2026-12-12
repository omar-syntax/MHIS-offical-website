"use client";



type FeaturedTitleProps = {
  readonly title: string;
  readonly subtitle: string;
  readonly titleId: string;
  readonly className?: string;
};

export function FeaturedTitle({ title, subtitle, titleId, className = "" }: FeaturedTitleProps) {


  return (
    <section className={`featured-title ${className}`.trim()}>
      <header>
        <p className="featured-title__label">{subtitle}</p>
        <h1 id={titleId}>{title}</h1>
      </header>
    </section>
  );
}
