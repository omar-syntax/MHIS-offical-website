import { DecorativeRuleLink } from "@/components/ui/DecorativeRuleLink";
import { ImageButton } from "@/components/ui/ImageButton";
import { mediaUrl } from "@/lib/media";
type ConnectPromoRowProps = {
  readonly imageSide: "left" | "right";
  readonly image: string;
  readonly imageAlt: string;
  readonly imageTitle: string;
  readonly imageHref: string;
  readonly imageVariant?: "explore" | "athletics";
  readonly textTitle: string;
  readonly text: string;
};

function ConnectPromoRow({
  imageSide,
  image,
  imageAlt,
  imageTitle,
  imageHref,
  imageVariant = "explore",
  textTitle,
  text,
}: ConnectPromoRowProps) {
  const imageColumn = (
    <div className="connect-promo-row__image-column">
      <ImageButton
        title={imageTitle}
        image={image}
        href={imageHref}
        variant={imageVariant}
        className="connect-promo-row__image-button"
      />
      <span className="sr-only">{imageAlt}</span>
    </div>
  );

  const textColumn = (
    <section className="connect-promo-row__text-column" aria-labelledby={`${imageTitle.toLowerCase().replaceAll(" ", "-")}-text-title`}>
      <h2 id={`${imageTitle.toLowerCase().replaceAll(" ", "-")}-text-title`}>{textTitle}</h2>
      <p>{text}</p>
      <DecorativeRuleLink href={imageHref}>{imageTitle}</DecorativeRuleLink>
    </section>
  );

  return (
    <section className={`connect-promo-row connect-promo-row--${imageSide}`}>
      {imageSide === "left" ? imageColumn : textColumn}
      {imageSide === "left" ? textColumn : imageColumn}
    </section>
  );
}

export function ConnectPageSections() {
  return (
    <div className="connect-page-sections">
      <ConnectPromoRow
        imageSide="left"
        image={mediaUrl("/images/school-community-event.jpg")}
        imageAlt="MHIS community members connecting"
        imageTitle="Get in Touch"
        imageHref="/connect/contact/"
        textTitle="Contact Information"
        text="Get in touch with MHIS via phone, email, or social media."
      />
      <ConnectPromoRow
        imageSide="right"
        image={mediaUrl("/images/family-sports-bench.jpg")}
        imageAlt="MHIS alumni and community members"
        imageTitle="MHIS Alumni"
        imageHref="/connect/alumni/"
        imageVariant="athletics"
        textTitle="Alumni Network"
        text="With 60 years of history, our alumni network extends around the world. Find out more."
      />
      <ConnectPromoRow
        imageSide="left"
        image={mediaUrl("/images/elementary-students-event.jpg")}
        imageAlt="MHIS students celebrating together"
        imageTitle="Spotlight News"
        imageHref="/connect/news-stories/"
        textTitle="The Latest from MHIS"
        text="Check out recent achievements, celebrations, and news from the MHIS community!"
      />
      <ConnectPromoRow
        imageSide="right"
        image={mediaUrl("/images/students-community-heart-activity.jpg")}
        imageAlt="MHIS students sharing a community moment"
        imageTitle="Follow Us"
        imageHref="/connect/social-media/"
        imageVariant="athletics"
        textTitle="MHIS on Social Media"
        text="Connect with MHIS, and explore photos and videos from our Instagram feeds!"
      />
    </div>
  );
}
