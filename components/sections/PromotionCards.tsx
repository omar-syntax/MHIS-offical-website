import Image from "next/image";

import { DiamondButton } from "@/components/ui/DiamondButton";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

export type PromotionCardItem = {
  readonly title: string;
  readonly href: string;
  readonly image: string;
  readonly variant: "red" | "yellow" | "green" | "blue";
  readonly imageAlt?: string;
};

type PromotionCardsProps = {
  readonly items: readonly PromotionCardItem[];
  readonly ariaLabel: string;
  readonly className?: string;
  readonly cms?: CmsBinding;
};

export function PromotionCards({ items, ariaLabel, className = "", cms }: PromotionCardsProps) {
  return (
    <section {...cmsSectionAttrs(cms, "promotionCards", "Promotion Cards")} className={`promotion-cards ${className}`} aria-label={ariaLabel}>
      {items.map((item, index) => {
        const binding = cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined;
        return (
          <article key={`${item.title}-${index}`} className="promotion-cards__item">
            <Image src={item.image} alt={item.imageAlt ?? ""} width={600} height={400} {...cmsFieldAttrs(binding, "image", "media")} />
            <DiamondButton href={item.href} variant={item.variant} ariaLabel={item.title} cmsAttrs={cmsFieldAttrs(binding, "title", "text")}>
              {item.title}
            </DiamondButton>
          </article>
        );
      })}
    </section>
  );
}
