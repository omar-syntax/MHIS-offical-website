import type { ReactNode } from "react";

import { ContentDivider } from "@/components/sections/ContentBlocks";
import { ImageButton } from "@/components/ui/ImageButton";

type ImageFeatureRowProps = {
  readonly title: string;
  readonly description: ReactNode;
  readonly cardTitle: string;
  readonly cardLink: string;
  readonly href: string;
  readonly image: string;
  readonly reverse?: boolean;
  readonly patterned?: boolean;
};

export function ImageFeatureRow({
  title,
  description,
  cardTitle,
  cardLink,
  href,
  image,
  reverse = false,
  patterned = false,
}: ImageFeatureRowProps) {
  return (
    <section className={`image-feature-row ${reverse ? "image-feature-row--reverse" : ""}`}>
      <ImageButton
        title={cardTitle}
        description={cardLink}
        href={href}
        image={image}
        variant="explore"
        className={`image-feature-row__card image-button--green ${patterned ? "image-button--patterned" : ""}`}
      />
      <div className="image-feature-row__copy">
        <h2>{title}</h2>
        {description}
        <ContentDivider className="image-feature-row__divider image-feature-row__divider--yellow" />
      </div>
    </section>
  );
}
