import type { ReactNode } from "react";

type SectionHeadingProps = {
  readonly children: ReactNode;
  readonly id?: string;
  readonly className?: string;
};

export function SectionHeading({ children, id, className = "" }: SectionHeadingProps) {
  return (
    <h2 id={id} className={`font-display text-[clamp(2.5rem,6vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink ${className}`.trim()}>
      {children}
    </h2>
  );
}
