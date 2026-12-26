import type { ReactNode } from "react";
import type { CmsDataAttributes } from "@/lib/cms/markers";

type SectionHeadingProps = {
  readonly children: ReactNode;
  readonly id?: string;
  readonly className?: string;
  readonly cmsAttrs?: CmsDataAttributes;
};

export function SectionHeading({ children, id, className = "", cmsAttrs }: SectionHeadingProps) {
  return (
    <h2 id={id} {...cmsAttrs} className={`font-display text-[clamp(2.5rem,6vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink ${className}`.trim()}>
      {children}
    </h2>
  );
}
