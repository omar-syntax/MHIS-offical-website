"use client";

import { useEffect, useRef, useState } from "react";

type FeaturedTitleProps = {
  readonly title: string;
  readonly subtitle: string;
  readonly titleId: string;
  readonly className?: string;
};

export function FeaturedTitle({ title, subtitle, titleId, className = "" }: FeaturedTitleProps) {
  const patternRef = useRef<HTMLSpanElement>(null);
  const [patternShown, setPatternShown] = useState(false);

  useEffect(() => {
    const pattern = patternRef.current;

    if (!pattern) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      setPatternShown(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPatternShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );

    observer.observe(pattern);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`featured-title ${className}`.trim()}>
      <header>
        <p className="featured-title__label">{subtitle}</p>
        <h2 id={titleId}>{title}</h2>
      </header>
      <div className="fsElementContent">
        <p>
          <span
            ref={patternRef}
            className={`horizontal-rule-pattern ${patternShown ? "horizontal-rule-pattern--shown" : ""}`}
            aria-hidden="true"
          >
            {"\u00a0"}
          </span>
        </p>
      </div>
    </section>
  );
}
