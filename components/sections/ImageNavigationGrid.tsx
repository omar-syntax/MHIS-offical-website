import Image from "next/image";

import { DiamondButton } from "@/components/ui/DiamondButton";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

export type ImageNavigationItem = {
  readonly title: string;
  readonly href: string;
  readonly image: string;
  readonly alt: string;
  readonly variant?: "red" | "yellow" | "green" | "blue";
};

type ImageNavigationGridProps = {
  readonly items: readonly ImageNavigationItem[];
  readonly ariaLabel: string;
  readonly className?: string;
  readonly cms?: CmsBinding;
};

export function ImageNavigationGrid({ items, ariaLabel, className = "", cms }: ImageNavigationGridProps) {
  return (
    <section {...cmsSectionAttrs(cms, "imageNavigationGrid", "Image Navigation Grid")} className={`mt-14 grid grid-cols-1 gap-5 min-[751px]:grid-cols-3 ${className}`.trim()} aria-label={ariaLabel}>
      {items.map((item, index) => {
        const binding = cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined;
        return (
          <article key={`${item.href}-${index}`} className="flex flex-col items-center">
            <div className="relative h-[420px] w-full overflow-hidden bg-ink">
              <Image src={item.image} alt={item.alt} fill sizes="(min-width: 751px) 33vw, 100vw" className="object-cover" {...cmsFieldAttrs(binding, "image", "media")} />
              <div aria-hidden="true" className="absolute inset-0 bg-ink/15" />
            </div>
            <DiamondButton href={item.href} variant={item.variant ?? "yellow"} ariaLabel={`Explore ${item.title}`} className="mt-5" cmsAttrs={cmsFieldAttrs(binding, "title", "text")}>
              {item.title}
            </DiamondButton>
          </article>
        );
      })}
    </section>
  );
}
