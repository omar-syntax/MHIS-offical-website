import type { ReactNode } from "react";

import { SectionHeading } from "@/components/ui/SectionHeading";

type TextContentSectionProps = {
  readonly title: ReactNode;
  readonly id: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly contentClassName?: string;
};

export function TextContentSection({ title, id, children, className = "", contentClassName = "" }: TextContentSectionProps) {
  return (
    <section className={className} aria-labelledby={id}>
      <SectionHeading id={id} className="mb-[25px] text-[clamp(30px,4vw,44px)] leading-[1.15]">
        {title}
      </SectionHeading>
      <div className={`font-ui text-[18px] leading-[1.75] text-ink max-[500px]:text-[16px] max-[500px]:leading-[1.65] ${contentClassName}`.trim()}>
        {children}
      </div>
    </section>
  );
}
