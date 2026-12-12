import Image from "next/image";

import { DiamondButton } from "@/components/ui/DiamondButton";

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
};

export function PromotionCards({ items, ariaLabel, className = "" }: PromotionCardsProps) {
  return (
    <section className={`promotion-cards ${className}`} aria-label={ariaLabel}>
      {items.map((item) => (
        <article key={item.title} className="promotion-cards__item">
          <Image src={item.image} alt={item.imageAlt ?? ""} width={600} height={400} />
          <DiamondButton href={item.href} variant={item.variant} ariaLabel={item.title}>
            {item.title}
          </DiamondButton>
        </article>
      ))}
    </section>
  );
}
