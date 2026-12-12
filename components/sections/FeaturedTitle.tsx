"use client";

import { useEffect, useState } from "react";

import { DecorativePattern } from "@/components/ui/DecorativePattern";

type FeaturedTitleProps = {
  readonly title: string;
  readonly subtitle: string;
  readonly titleId: string;
  readonly className?: string;
};

export function FeaturedTitle({ title, subtitle, titleId, className = "" }: FeaturedTitleProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsRevealed(true));

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={`featured-title ${className}`.trim()}>
      <header>
        <p className="featured-title__label">{subtitle}</p>
        <h1 id={titleId}>{title}</h1>
      </header>
      <DecorativePattern shown={isRevealed} />
    </section>
  );
}
