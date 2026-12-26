import Image from "next/image";
import Link from "next/link";
import { cmsFieldAttrs, type CmsBinding } from "@/lib/cms/markers";

export type ImageButtonVariant = "explore" | "athletics";

type ImageButtonProps = {
  readonly title: string;
  readonly description?: string;
  readonly image: string;
  readonly href?: string;
  readonly variant?: ImageButtonVariant;
  readonly className?: string;
  readonly showBorder?: boolean;
  readonly external?: boolean;
  readonly cms?: CmsBinding;
};

export function ImageButton({
  title,
  description,
  image,
  href,
  variant = "explore",
  className = "",
  showBorder = true,
  external = false,
  cms,
}: ImageButtonProps) {
  const content = (
    <>
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1000px) 50vw, 100vw"
        className="image-button__background"
        {...cmsFieldAttrs(cms, "image", "media")}
      />
      <span className="image-button__wrapper">
        <span className="image-button__inner">
          <span className="image-button__content">
            <span className="image-button__title-line">
              <span className="image-button__title" {...cmsFieldAttrs(cms, "title", "text")}>{title}</span>
            </span>
            {description ? <span className="image-button__description" {...cmsFieldAttrs(cms, "description", "text")}>{description}</span> : null}
          </span>
        </span>
      </span>
    </>
  );

  const classNames = [
    "image-button",
    `image-button--${variant}`,
    showBorder ? "" : "image-button--no-border",
    className,
  ].filter(Boolean).join(" ");

  if (!href) {
    return <div className={classNames}>{content}</div>;
  }

  if (external) {
    return (
      <a className={classNames} href={href} target="_blank" rel="noopener noreferrer" aria-label={title}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classNames} href={href} aria-label={title}>
      {content}
    </Link>
  );
}
