import type { ReactNode } from "react";

import { ContentDivider } from "@/components/sections/ContentBlocks";
import { SectionHeading } from "@/components/ui/SectionHeading";

type TwoColumnContentSectionProps = {
  readonly title: ReactNode;
  readonly id: string;
  readonly left: ReactNode;
  readonly right: ReactNode;
  readonly className?: string;
  readonly divider?: boolean;
};

export function TwoColumnContentSection({ title, id, left, right, className = "", divider = false }: TwoColumnContentSectionProps) {
  return (
    <>
      <section className={`grid gap-10 min-[751px]:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] min-[751px]:gap-14 ${className}`.trim()} aria-labelledby={id}>
        <div>
          <SectionHeading id={id}>{title}</SectionHeading>
          <div className="mt-6 space-y-5 font-ui text-base leading-[1.7] text-ink">{left}</div>
        </div>
        <div className="min-[751px]:justify-self-end">{right}</div>
      </section>
      {divider ? <ContentDivider /> : null}
    </>
  );
}
