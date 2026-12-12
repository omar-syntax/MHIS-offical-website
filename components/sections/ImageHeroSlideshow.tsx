"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowIcon";

export type ImageHeroSlide = {
  readonly image: string;
  readonly alt: string;
  readonly video?: string;
};

type ImageHeroSlideshowProps = {
  readonly slides: readonly ImageHeroSlide[];
  readonly ariaLabel: string;
  readonly autoplayMs?: number;
  readonly showControls?: boolean;
  readonly showArrows?: boolean;
  readonly showDots?: boolean;
  readonly pauseSide?: "left" | "right";
  readonly fullViewport?: boolean;
  readonly staticAspectRatio?: number;
};

function HeroArrow({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const previous = direction === "previous";

  return (
    <ArrowButton
      direction={direction}
      ariaLabel={`${previous ? "Previous" : "Next"} hero slide`}
      onClick={onClick}
      className="!relative !top-auto !left-auto !right-auto !bottom-auto !block !h-[50px] !w-[50px] !translate-x-0 !translate-y-0 !transform-none !flex-[0_0_auto] !shrink-0 !border-0 !rounded-none !bg-transparent !p-0 !ml-[6px] !mr-0 !mt-0 !mb-0 !text-transparent appearance-none cursor-pointer !pointer-events-auto transition-[border,background] duration-[300ms]"
      iconClassName="!h-[43px] !w-[38px]"
    />
  );
}

export function ImageHeroSlideshow({
  slides,
  ariaLabel,
  autoplayMs = 10000,
  showControls = true,
  showArrows = true,
  showDots = false,
  pauseSide = "left",
  fullViewport = true,
  staticAspectRatio = 2.057,
}: ImageHeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [autoplayMs, paused, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const move = (direction: number) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section
      className={`relative z-[1] min-h-[280px] w-full overflow-hidden bg-ink ${
        fullViewport
          ? "h-[calc(100vh_-_73px)] min-[800px]:h-[calc(100vh_-_117px)] min-[800px]:min-h-[480px]"
          : "min-[545px]:min-h-0"
      }`}
      style={!fullViewport ? { aspectRatio: staticAspectRatio } : undefined}
      aria-label={ariaLabel}
    >
      <div className={`relative h-full min-h-[280px] ${fullViewport ? "min-[800px]:min-h-[480px]" : ""}`}>
        {slides.map((slide, index) => (
          <article
            key={slide.video ?? slide.image}
            className={`absolute inset-0 transition-[opacity,visibility] duration-[600ms] ease-out ${index === activeIndex ? "visible opacity-100" : "invisible opacity-0"}`}
            aria-hidden={index !== activeIndex}
          >
            {slide.video && index === activeIndex ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={slide.image}
                className="h-full w-full object-cover object-center"
                aria-label={slide.alt}
              >
                <source src={slide.video} />
              </video>
            ) : (
              <Image
                src={slide.image}
                alt={index === activeIndex ? slide.alt : ""}
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover object-center"
              />
            )}
          </article>
        ))}

        {showControls ? (
          <div className="pointer-events-none absolute inset-0 z-[5]">
            <button
              type="button"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused((current) => !current)}
              className={`pointer-events-auto absolute bottom-3 ${
                pauseSide === "right" ? "right-5 left-auto" : "left-5 right-auto"
              } grid h-10 w-10 place-items-center rounded-full border-0 bg-white text-ink shadow-md outline-none transition-colors duration-fast hover:bg-brand-soft focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink min-[550px]:bottom-5 ${
                pauseSide === "right" ? "min-[550px]:right-9" : "min-[550px]:left-9"
              }`}
            >
              <span className="sr-only">{paused ? "Play slideshow" : "Pause slideshow"}</span>
              {paused ? (
                <svg className="h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5 3.5v9l7-4.5-7-4.5Z" />
                </svg>
              ) : (
                <svg className="h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                </svg>
              )}
            </button>

            {showArrows ? (
              <div className="pointer-events-auto absolute bottom-3 right-5 flex items-center gap-0 min-[550px]:bottom-5 min-[550px]:right-9">
                <HeroArrow direction="previous" onClick={() => move(-1)} />
                <HeroArrow direction="next" onClick={() => move(1)} />
              </div>
            ) : null}

            {showDots ? (
              <div className="hero-slide-dots pointer-events-auto absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 min-[550px]:bottom-5" aria-label="Choose slide">
                {slides.map((slide, index) => {
                  const isCurrent = index === activeIndex;

                  return (
                    <button
                      key={slide.image}
                      type="button"
                      aria-label={`Show slide ${index + 1}`}
                      aria-current={isCurrent ? "true" : undefined}
                      className={`hero-slide-dot h-2 w-2 rounded-full border-0 p-0 transition-[background-color,transform] duration-fast ${
                        isCurrent ? "scale-125 bg-ink" : "bg-[#cfcfcf]"
                      }`}
                      onClick={() => setActiveIndex(index)}
                    />
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
