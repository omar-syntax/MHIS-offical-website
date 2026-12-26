import type { ReactNode } from "react";

import { DecorativeRuleLink } from "@/components/ui/DecorativeRuleLink";
import { ImageButton, type ImageButtonVariant } from "@/components/ui/ImageButton";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

export type ImageFeatureRowProps = {
  readonly title: string;
  readonly description: ReactNode;
  readonly cardTitle: string;
  readonly cardDescription?: string;
  readonly cardLink: string;
  readonly href: string;
  readonly image: string;
  readonly reverse?: boolean;
  readonly patterned?: boolean;
  readonly cardTone?: "green" | "red" | "yellow";
  readonly cardVariant?: ImageButtonVariant;
  readonly dividerTone?: "brand" | "soft";
  readonly className?: string;
  readonly cms?: CmsBinding;
};

export function ImageFeatureRow({
  title,
  description,
  cardTitle,
  cardDescription,
  cardLink,
  href,
  image,
  reverse = false,
  patterned = false,
  cardTone = "green",
  cardVariant = "explore",
  dividerTone = "brand",
  className = "",
  cms,
}: ImageFeatureRowProps) {
  return (
    <section {...cmsSectionAttrs(cms, "imageFeatureRow", "Image Feature Row")} className={`image-feature-row ${reverse ? "image-feature-row--reverse" : ""} ${className}`.trim()}>
      <ImageButton
        title={cardTitle}
        description={cardDescription ?? cardLink}
        href={href}
        image={image}
        variant={cardVariant}
        className={`image-feature-row__card image-button--${cardTone} ${patterned ? "image-button--patterned" : ""}`}
        cms={cms}
      />
      <div className="image-feature-row__copy">
        <h2 {...cmsFieldAttrs(cms, "title", "text")}>{title}</h2>
        <div {...cmsFieldAttrs(cms, "description", "richText")}>{description}</div>
        <DecorativeRuleLink href={href} tone={dividerTone === "soft" ? "soft" : "brand"}>{cardLink}</DecorativeRuleLink>
      </div>
    </section>
  );
}
