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
  readonly titlePlacement?: "column" | "above";
  readonly showTitle?: boolean;
  readonly leftClassName?: string;
  readonly rightClassName?: string;
};

export function TwoColumnContentSection({
  title,
  id,
  left,
  right,
  className = "",
  divider = false,
  showTitle = true,
  leftClassName = "",
  rightClassName = "min-[751px]:justify-self-end",
  titlePlacement = "column",
}: TwoColumnContentSectionProps) {
  const columns = "grid gap-10 min-[751px]:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] min-[751px]:gap-14";

  return (
    <>
      <section className={`${columns} ${className}`.trim()} aria-labelledby={id}>
        {titlePlacement === "above" ? <SectionHeading id={id} className="col-span-full mb-10">{title}</SectionHeading> : null}
        {titlePlacement === "above" ? (
          <>
            <div>
              <div className={`space-y-5 font-ui text-base leading-[1.7] text-ink ${leftClassName}`.trim()}>{left}</div>
            </div>
            <div className={rightClassName}>{right}</div>
          </>
        ) : (
          <>
            <div>
              {showTitle ? <SectionHeading id={id}>{title}</SectionHeading> : <h2 id={id} className="sr-only">{title}</h2>}
              <div className={`${showTitle ? "mt-6" : ""} space-y-5 font-ui text-base leading-[1.7] text-ink ${leftClassName}`.trim()}>{left}</div>
            </div>
            <div className={rightClassName}>{right}</div>
          </>
        )}
      </section>
      {divider ? <ContentDivider /> : null}
    </>
  );
}
