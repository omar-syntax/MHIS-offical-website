"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type CascadingMediaItem = {
  readonly id: string;
  readonly image: string;
  readonly label: string;
  readonly description: string;
  readonly video?: string;
};

type CascadingMediaCarouselProps = {
  readonly items: readonly CascadingMediaItem[];
  readonly title: string;
  readonly ariaLabel: string;
  readonly className?: string;
};

export function CascadingMediaCarousel({ items, title, ariaLabel, className = "" }: CascadingMediaCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playerIndex, setPlayerIndex] = useState<number | null>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const count = items.length;

  useEffect(() => {
    const updateViewport = () => setViewportWidth(window.innerWidth);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  if (count === 0) return null;

  const visibleDepth = viewportWidth >= 1024 ? 2 : viewportWidth >= 700 ? 1 : 0;
  const containerWidth = viewportWidth > 0 ? Math.min(viewportWidth - 40, 1180) : 1180;
  const layoutScale = viewportWidth >= 1024 ? Math.min(1, containerWidth / 1130) : viewportWidth >= 700 ? Math.min(1, containerWidth / 740) : 1;
  const getOffset = (index: number) => {
    const rawOffset = (index - activeIndex + count) % count;
    return rawOffset > count / 2 ? rawOffset - count : rawOffset;
  };
  const previous = () => setActiveIndex((index) => (index - 1 + count) % count);
  const next = () => setActiveIndex((index) => (index + 1) % count);

  return (
    <section className={`relative mt-24 overflow-x-clip overflow-y-visible pb-[108px] ${className}`.trim()} aria-label={ariaLabel}>
      <div className="text-left"><SectionHeading>{title}</SectionHeading></div>
      <div className="relative mx-auto mt-10 h-[594px] w-full max-w-[1200px] overflow-x-clip overflow-y-visible" style={{ perspective: "1200px" }}>
        <div className="absolute inset-0 flex items-center justify-center">
          {items.map((item, index) => {
            const offset = getOffset(index);
            const distance = Math.abs(offset);
            const isActive = offset === 0;
            const visible = distance <= visibleDepth;
            const textPlacement = isActive ? "inset-x-0 text-left" : offset < 0 ? "left-0 w-[160px] text-left" : "right-0 w-[160px] text-right";

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={`${isActive && item.video ? "Play" : "View"} ${item.label}`}
                onClick={() => {
                  if (!isActive) setActiveIndex(index);
                  else if (item.video) setPlayerIndex(index);
                }}
                className={`group absolute left-1/2 top-0 h-[594px] w-[min(350px,calc(100vw-40px))] -translate-x-1/2 overflow-hidden bg-ink text-left shadow-[0_9px_17.3px_rgb(0_0_0_/_37%)] outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${visible ? "" : "pointer-events-none"}`}
                initial={false}
                animate={{ x: (offset === 0 ? 0 : Math.sign(offset) * (distance === 1 ? 205 : 400)) * layoutScale, scale: layoutScale * (isActive ? 1 : distance === 1 ? 0.86 : 0.72), rotateY: offset * -12, opacity: visible ? 1 : 0, filter: isActive ? "saturate(1) contrast(1.04)" : "grayscale(1) contrast(1.25)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex: isActive ? 50 : 40 - distance }}
              >
                <Image src={item.image} alt="" fill sizes="350px" className="object-cover transition-transform duration-500 group-hover:scale-[1.014]" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-transparent opacity-80" />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-[14px] bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-repeat-x [background-size:auto_14px]" />
                {isActive && item.video ? <span aria-hidden="true" className="absolute left-1/2 top-1/2 z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-soft text-brand"><PlayIcon /></span> : null}
                <span className={`absolute bottom-0 z-20 p-5 pb-8 ${textPlacement}`}>
                  <span className="block font-ui text-xs font-extrabold uppercase tracking-[0.08em] text-brand-soft">{item.description}</span>
                  <span className="mt-2 block font-display text-[clamp(2rem,4vw,2.125rem)] font-normal leading-none tracking-[0.02em] text-white">{item.label}</span>
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute bottom-[-82px] left-[14px] z-[120] flex h-[46px] w-[94px] justify-between min-[1024px]:bottom-auto min-[1024px]:left-1/2 min-[1024px]:top-1/2 min-[1024px]:w-[650px] min-[1024px]:-translate-x-1/2 min-[1024px]:-translate-y-1/2" style={{ width: viewportWidth >= 1024 ? `${650 * layoutScale}px` : undefined }}>
          <span className="pointer-events-auto"><ArrowButton direction="previous" ariaLabel={`Previous ${title}`} onClick={previous} /></span>
          <span className="pointer-events-auto"><ArrowButton direction="next" ariaLabel={`Next ${title}`} onClick={next} /></span>
        </div>
      </div>
      <AnimatePresence>
        {playerIndex !== null && items[playerIndex].video ? (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-5" role="dialog" aria-modal="true" aria-label={`${items[playerIndex].label} video`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPlayerIndex(null)}>
            <motion.div className="relative w-full max-w-[820px] bg-surface p-4 shadow-overlay" initial={{ y: 24, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, scale: 0.96 }} onClick={(event) => event.stopPropagation()}>
              <button type="button" aria-label={`Close ${title} video`} onClick={() => setPlayerIndex(null)} className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-ink text-xl text-white hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand-soft">×</button>
              <video className="aspect-video w-full bg-ink object-cover" controls autoPlay playsInline poster={items[playerIndex].image}><source src={items[playerIndex].video} /></video>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function PlayIcon() {
  return <svg aria-hidden="true" className="ml-1 h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="m6 4 10 6-10 6V4Z" /></svg>;
}
