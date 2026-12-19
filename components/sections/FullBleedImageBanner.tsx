"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type FullBleedImageBannerProps = {
  readonly image: string;
  readonly alt: string;
  readonly ariaLabel: string;
  readonly eyebrow?: ReactNode;
  readonly title?: ReactNode;
  readonly showOverlay?: boolean;
  readonly showBottomRibbon?: boolean;
  readonly revealOnScroll?: boolean;
  readonly fullWidth?: boolean;
  readonly className?: string;
};

export function FullBleedImageBanner({
  image,
  alt,
  ariaLabel,
  eyebrow,
  title,
  showOverlay = false,
  showBottomRibbon = false,
  revealOnScroll = false,
  fullWidth = false,
  className = "",
}: FullBleedImageBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(!revealOnScroll);

  useEffect(() => {
    if (!revealOnScroll || !sectionRef.current) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [revealOnScroll]);

  return (
    <section
      ref={sectionRef}
      className={`full-bleed-image-banner ${fullWidth ? "full-bleed-image-banner--full-width" : ""} ${showBottomRibbon ? "full-bleed-image-banner--ribbon" : ""} ${revealOnScroll ? "full-bleed-image-banner--reveal" : ""} ${visible ? "is-visible" : ""} ${className}`.trim()}
      aria-label={ariaLabel}
    >
      <Image
        src={image}
        alt={alt}
        width={1600}
        height={760}
        sizes="(min-width: 1200px) 1200px, 100vw"
        className="full-bleed-image-banner__image h-auto min-h-[220px] w-full object-cover"
      />
      {showOverlay && title ? (
        <div className="absolute inset-0 flex items-center justify-center bg-ink/30 px-5 text-center">
          <div className="text-white">
            {eyebrow ? <p className="font-ui text-xs font-semibold uppercase tracking-[0.42em]">{eyebrow}</p> : null}
            <div className="mt-3 font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.78] tracking-[-0.055em]">{title}</div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
