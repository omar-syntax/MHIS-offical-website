import type { ReactNode } from "react";

import { ImageInfoCardGrid, type ImageInfoCard } from "@/components/sections/ImageInfoCardGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

type IntroCardGridSectionProps = {
  readonly title: ReactNode;
  readonly id: string;
  readonly intro: ReactNode;
  readonly items: readonly ImageInfoCard[];
  readonly columns?: "three" | "four";
  readonly className?: string;
  readonly outro?: ReactNode;
};

export function IntroCardGridSection({ title, id, intro, items, columns = "four", className = "", outro }: IntroCardGridSectionProps) {
  return (
    <section className={className} aria-labelledby={id}>
      <header className="mx-auto max-w-[850px] text-center">
        <SectionHeading id={id}>{title}</SectionHeading>
        <div className="mt-5 font-ui text-base leading-[1.7] text-ink">{intro}</div>
      </header>
      <ImageInfoCardGrid items={items} columns={columns} className="mt-9" />
      {outro ? <div className="mx-auto mt-9 max-w-[850px] text-center font-ui text-base leading-[1.7] text-ink">{outro}</div> : null}
    </section>
  );
}
