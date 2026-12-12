import Image from "next/image";
import type { ReactNode } from "react";

type FullBleedImageBannerProps = {
  readonly image: string;
  readonly alt: string;
  readonly ariaLabel: string;
  readonly eyebrow?: ReactNode;
  readonly title?: ReactNode;
  readonly showOverlay?: boolean;
  readonly showRibbon?: boolean;
  readonly className?: string;
};

export function FullBleedImageBanner({ image, alt, ariaLabel, eyebrow, title, showOverlay = false, showRibbon = false, className = "" }: FullBleedImageBannerProps) {
  return (
    <section className={`relative isolate overflow-hidden ${className}`.trim()} aria-label={ariaLabel}>
      <Image src={image} alt={alt} width={1600} height={760} sizes="(min-width: 1200px) 1200px, 100vw" className="h-auto min-h-[220px] w-full object-cover" />
      {showOverlay && title ? (
        <div className="absolute inset-0 flex items-center justify-center bg-ink/30 px-5 text-center">
          <div className="text-white">
            {eyebrow ? <p className="font-ui text-xs font-semibold uppercase tracking-[0.42em]">{eyebrow}</p> : null}
            <div className="mt-3 font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.78] tracking-[-0.055em]">{title}</div>
          </div>
        </div>
      ) : null}
      {showRibbon ? <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-repeat-x [background-size:auto_12px]" /> : null}
    </section>
  );
}
