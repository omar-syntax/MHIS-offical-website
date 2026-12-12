import Image from "next/image";

type MediaTextMedia =
  | {
      readonly type: "image";
      readonly src: string;
      readonly alt: string;
    }
  | {
      readonly type: "video";
      readonly src: string;
      readonly poster: string;
      readonly ariaLabel?: string;
    };

type MediaTextSectionProps = {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
  readonly media: MediaTextMedia;
  readonly reverse?: boolean;
  readonly mobileMediaFirst?: boolean;
  readonly spacing?: "default" | "wide";
  readonly className?: string;
};

export function MediaTextSection({
  title,
  paragraphs,
  list = [],
  media,
  reverse = false,
  mobileMediaFirst = false,
  spacing = "default",
  className = "",
}: MediaTextSectionProps) {
  const classNames = [
    "media-text-section",
    media.type === "video" ? "media-text-section--video" : "media-text-section--image",
    reverse ? "media-text-section--reverse" : "",
    mobileMediaFirst ? "media-text-section--mobile-media-first" : "",
    spacing === "wide" ? "media-text-section--wide" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classNames}>
      <div className="media-text-section__content">
        <h2>{title}</h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {list.length > 0 ? (
          <ul>
            {list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="media-text-section__media">
        {media.type === "image" ? (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="(min-width: 900px) 52vw, 100vw"
            className="object-cover object-center"
          />
        ) : (
          <video controls poster={media.poster} preload="metadata" aria-label={media.ariaLabel ?? title}>
            <source src={media.src} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        )}
      </div>
    </section>
  );
}
