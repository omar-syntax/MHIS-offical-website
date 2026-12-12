import Image from "next/image";
import { ContentDivider } from "@/components/sections/ContentBlocks";

export type ImageQuoteSectionProps = {
  readonly image: string;
  readonly imageAlt?: string;
  readonly quote: string;
  readonly attribution: string;
  readonly role: string;
  readonly ariaLabel: string;
  readonly className?: string;
};

export function ImageQuoteSection({ image, imageAlt = "", quote, attribution, role, ariaLabel, className = "" }: ImageQuoteSectionProps) {
  return (
    <section className={`principal-section ${className}`.trim()} aria-label={ariaLabel}>
      <div className="principal-image-column">
        <div className="principal-image-content">
          <p className="principal-image-line">
            <Image src={image} alt={imageAlt} role={imageAlt ? undefined : "presentation"} width={257} height={257} />
          </p>
          <p>&nbsp;</p>
        </div>
      </div>
      <div className="principal-quote-column">
        <div className="principal-card">
          <div className="principal-card-content">
          <blockquote className="principal-card__quote">
              <p className="content-quote__text"><span className="blockquote-red">&quot;{quote}&quot;</span></p>
              <p><cite className="content-quote__author">{attribution}</cite></p>
              <p><cite className="content-quote__author">{role}</cite></p>
            </blockquote>
            <ContentDivider className="principal-card__divider" />
            <p>&nbsp;</p>
          </div>
          </div>
        </div>
    </section>
  );
}
