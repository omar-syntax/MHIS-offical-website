import type { ReactNode } from "react";

import { SectionHeading } from "@/components/ui/SectionHeading";

export type ColorCardItem = {
  readonly title: ReactNode;
  readonly description: ReactNode;
  readonly variant: "red" | "yellow" | "green";
};

export type ColorCardGridProps = {
  readonly title: ReactNode;
  readonly id: string;
  readonly items: readonly ColorCardItem[];
  readonly showHeading?: boolean;
  readonly className?: string;
};

const cardColors = {
  red: "after:bg-brand",
  green: "after:bg-brand",
  yellow: "after:bg-brand-soft",
} as const;

export function ColorCardGrid({ title, id, items, showHeading = true, className = "" }: ColorCardGridProps) {
  return (
    <section className={`mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:py-24 ${className}`.trim()} aria-labelledby={showHeading ? id : undefined}>
      {showHeading ? <SectionHeading id={id} className="mb-10 text-center">{title}</SectionHeading> : null}
      <div className="grid gap-6 min-[701px]:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={`${index}-${String(item.title)}`}
            className={`relative isolate h-full min-h-[19rem] overflow-hidden border-b-[7px] border-transparent text-ink before:absolute before:inset-x-10 before:bottom-0 before:z-[-1] before:h-[100px] before:shadow-[0_0_44px_rgb(0_0_0_/_45%)] after:absolute after:inset-0 after:z-[-1] ${cardColors[item.variant]}`}
            style={{ borderImage: "url('/assets/ce8271cc6dc055.svg') 9% round" }}
          >
            <div className="relative z-10 overflow-hidden px-5 pb-[30px] pt-[30px] min-[800px]:px-[30px] min-[800px]:pb-[37px]">
              <h3 className="mb-[19px] font-display text-[31px] font-normal leading-[1.4] text-ink">{item.title}</h3>
              <div className="font-ui text-[15px] leading-[1.6] text-ink">{item.description}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
