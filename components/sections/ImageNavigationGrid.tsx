import Image from "next/image";

import { DiamondButton } from "@/components/ui/DiamondButton";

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
};

export function ImageNavigationGrid({ items, ariaLabel, className = "" }: ImageNavigationGridProps) {
  return (
    <section className={`mt-14 grid grid-cols-1 gap-5 min-[751px]:grid-cols-3 ${className}`.trim()} aria-label={ariaLabel}>
      {items.map((item) => (
        <article key={item.href} className="flex flex-col items-center">
          <div className="relative h-[420px] w-full overflow-hidden bg-ink">
            <Image src={item.image} alt={item.alt} fill sizes="(min-width: 751px) 33vw, 100vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-ink/15" />
          </div>
          <DiamondButton href={item.href} variant={item.variant ?? "yellow"} ariaLabel={`Explore ${item.title}`} className="mt-5">
            {item.title}
          </DiamondButton>
        </article>
      ))}
    </section>
  );
}
