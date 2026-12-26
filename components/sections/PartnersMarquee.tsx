"use client";

import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState, type Ref } from "react";

import { partnerLogos, type PartnerLogo } from "@/lib/constants/partners";
import { cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

type PartnersMarqueeProps = {
  readonly partners?: readonly PartnerLogo[];
  /**
   * Time, in seconds, for one logo to advance past the viewport.
   * Mirrors the original Slick configuration (`speed: 9000`).
   */
  readonly secondsPerLogo?: number;
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly backgroundClassName?: string;
  readonly cms?: CmsBinding;
};

function PartnerItem({ partner }: { partner: PartnerLogo }) {
  return (
    <article className="flex h-[60px] w-auto shrink-0 flex-col justify-center px-[30px]">
      <figure className="m-auto block">
        <Image
          src={partner.src}
          alt={partner.alt}
          width={partner.width}
          height={partner.height}
          sizes={`${partner.width}px`}
          draggable={false}
          className="block h-auto w-auto max-h-[60px] max-w-none object-contain"
        />
      </figure>
    </article>
  );
}

function PartnerSet({
  partners,
  setId,
  setRef,
}: {
  partners: readonly PartnerLogo[];
  setId: string;
  setRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={setRef}
      aria-hidden={setId === "clone" ? true : undefined}
      className="flex h-[60px] shrink-0 flex-nowrap"
    >
      {partners.map((partner, index) => (
        <PartnerItem key={`${setId}-${partner.src}-${index}`} partner={partner} />
      ))}
    </div>
  );
}

export function PartnersMarquee({
  partners = partnerLogos,
  secondsPerLogo = 9,
  ariaLabel = "Our partners",
  className = "",
  backgroundClassName = "bg-brand-wash",
  cms,
}: PartnersMarqueeProps) {
  const measureRef = useRef<HTMLDivElement>(null);
  const trackX = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();
  const [setWidth, setSetWidth] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const hasPartners = partners.length > 0;
  const isVisible = !hasPartners || isReady;

  useEffect(() => {
    const set = measureRef.current;

    if (!set) {
      return undefined;
    }

    const measure = () => {
      const width = set.getBoundingClientRect().width;

      setSetWidth(width);
      if (width > 0) {
        setIsReady(true);
      }
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(set);

    return () => observer.disconnect();
  }, [partners]);

  useAnimationFrame((_, delta) => {
    if (!hasPartners || prefersReducedMotion || setWidth <= 0) {
      return;
    }

    // One full, duplicated set is one loop. Spreading it over
    // secondsPerLogo * logoCount keeps the original "9s per logo" pace.
    const loopDuration = secondsPerLogo * partners.length * 1000;
    const distance = (setWidth / loopDuration) * delta;
    const next = trackX.get() - distance;

    // Wrap before the first set leaves the viewport. The cloned set makes
    // the reset visually seamless.
    trackX.set(-((-next) % setWidth));
  });

  return (
    <section
      {...cmsSectionAttrs(cms, "partnersMarquee", "Partners Marquee")}
      aria-label={ariaLabel}
      className={`relative z-[1] w-full ${backgroundClassName} pt-[max(88px,calc(88px_+_(98_-_88)_*_(100vw_-_393px)_/_(800_-_393)))] pb-[max(88px,calc(88px_+_(98_-_88)_*_(100vw_-_393px)_/_(800_-_393)))] min-[800px]:pt-[calc(98px_+_(109_-_98)_*_(100vw_-_800px)_/_(1220_-_800))] min-[800px]:pb-[calc(98px_+_(109_-_98)_*_(100vw_-_800px)_/_(1220_-_800))] min-[1220px]:pt-[109px] min-[1220px]:pb-[109px] ${className}`}
    >
      <div className={isVisible ? "opacity-100" : "opacity-0"}>
        <div className="flex h-[60px] w-full overflow-hidden">
          <motion.div
            style={{ x: trackX }}
            className="flex h-[60px] w-max flex-nowrap will-change-transform"
          >
            {hasPartners ? (
              <>
                <PartnerSet
                  partners={partners}
                  setId="original"
                  setRef={measureRef}
                />
                <PartnerSet partners={partners} setId="clone" />
                <PartnerSet partners={partners} setId="clone-2" />
              </>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
