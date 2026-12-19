"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";

import { SectionHeading } from "@/components/ui/SectionHeading";

export type ArticleCardCarouselItem = {
  readonly title: string;
  readonly date: string;
  readonly image: string;
  readonly href: string;
};

type ArticleCardCarouselProps = {
  readonly title: string;
  readonly id: string;
  readonly items: readonly ArticleCardCarouselItem[];
  readonly desktopVisibleCount?: 3 | 4;
  readonly className?: string;
};

export function ArticleCardCarousel({ title, id, items, desktopVisibleCount = 3, className = "" }: ArticleCardCarouselProps) {
  const [visibleCount, setVisibleCount] = useState<number>(desktopVisibleCount);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth < 701 ? 1 : desktopVisibleCount);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [desktopVisibleCount]);

  const maxIndex = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  const cardWidthClass = desktopVisibleCount === 4
    ? "min-[701px]:min-w-[calc((100%_-_60px)/4)]"
    : "min-[701px]:min-w-[calc((100%_-_40px)/3)]";
  const trackStyle = { "--article-visible-count": visibleCount } as CSSProperties;

  return (
    <section className={`mt-20 ${className}`.trim()} aria-labelledby={id}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading id={id} className="text-[clamp(2rem,4vw,2.8rem)]">{title}</SectionHeading>
        <span className="font-ui text-xs uppercase tracking-[0.16em] text-ink-muted">{index + 1} / {maxIndex + 1}</span>
      </div>
      <div className="mt-8 overflow-hidden">
        <motion.div
          className="flex gap-5"
          style={trackStyle}
          animate={{ x: `calc(-${index} * ((100% + 20px) / var(--article-visible-count)))` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((item) => (
            <Link key={item.title} href={item.href} className={`group block min-w-full no-underline ${cardWidthClass}`}>
              <Image src={item.image} alt="" width={900} height={600} className="h-[250px] w-full object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105" />
              <h3 className="mt-4 font-display text-xl font-normal leading-tight text-ink transition-colors group-hover:text-brand group-focus-visible:text-brand">{item.title}</h3>
              <time className="mt-2 block font-ui text-xs text-ink-muted" dateTime={item.date}>{formatDate(item.date)}</time>
            </Link>
          ))}
        </motion.div>
      </div>
      <div className="mt-7 flex items-center justify-center gap-4">
        <button type="button" aria-label={`Previous ${title}`} disabled={index === 0} onClick={() => setIndex((current) => Math.max(0, current - 1))} className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted transition hover:bg-brand-wash hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-brand"><span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 border-b-2 border-l-2 border-current" /></button>
        <div className="flex gap-2" aria-label={`Choose ${title} group`}>
          {Array.from({ length: maxIndex + 1 }, (_, dotIndex) => <button key={dotIndex} type="button" aria-label={`Show ${title} group ${dotIndex + 1}`} aria-current={index === dotIndex ? "true" : undefined} onClick={() => setIndex(dotIndex)} className={`h-2 w-2 rounded-full transition-colors ${index === dotIndex ? "bg-brand" : "bg-line"}`} />)}
        </div>
        <button type="button" aria-label={`Next ${title}`} disabled={index === maxIndex} onClick={() => setIndex((current) => Math.min(maxIndex, current + 1))} className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted transition hover:bg-brand-wash hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-brand"><span aria-hidden="true" className="h-2.5 w-2.5 -rotate-45 border-b-2 border-r-2 border-current" /></button>
      </div>
    </section>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}
