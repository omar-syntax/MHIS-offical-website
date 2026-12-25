import Image from "next/image";

export type LogoStripItem = {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly href?: string;
  readonly group?: "primary" | "language" | "partner";
  readonly displaySize?: "medium" | "large" | "extra-large";
  readonly footerOrder?: number;
};

type PartnerLogoStripProps = {
  readonly items: readonly LogoStripItem[];
  readonly className?: string;
  readonly variant?: "default" | "footer";
};

const footerGroups = ["primary", "language", "partner"] as const;

function LogoItem({ item, variant }: { readonly item: LogoStripItem; readonly variant: "default" | "footer" }) {
  const logoHeight = variant === "footer"
    ? item.group === "language"
      ? 54
      : item.displaySize === "extra-large"
        ? 52
        : item.displaySize === "large" || item.group === "primary"
          ? 44
          : 36
    : 42;
  const logoClassName = variant === "footer"
    ? item.group === "language"
      ? "h-[54px]"
      : item.displaySize === "extra-large"
        ? "h-[52px]"
        : item.displaySize === "large" || item.group === "primary"
          ? "h-[44px]"
          : "h-[36px]"
    : "h-[42px]";
  const logo = (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      sizes={`${Math.round((item.width / item.height) * logoHeight)}px`}
      className={`block ${logoClassName} w-auto max-w-full object-contain`}
    />
  );

  return (
    <li key={item.src} className="flex min-h-[40px] items-center justify-center">
      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.alt}
          className="inline-flex cursor-pointer items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2"
        >
          {logo}
        </a>
      ) : (
        logo
      )}
    </li>
  );
}

export function PartnerLogoStrip({ items, className = "", variant = "default" }: PartnerLogoStripProps) {
  if (variant === "footer") {
    return (
      <div className={`space-y-3 ${className}`.trim()}>
        {footerGroups.map((group) => (
          <ul key={group} className={`m-0 flex list-none flex-nowrap items-center justify-start gap-x-2 p-0 ${group === "primary" ? "-translate-x-[5px]" : group === "partner" ? "translate-x-[2px]" : ""}`}>
            {items
              .filter((item) => item.group === group)
              .sort((first, second) => (first.footerOrder ?? Number.MAX_SAFE_INTEGER) - (second.footerOrder ?? Number.MAX_SAFE_INTEGER))
              .map((item) => <LogoItem key={item.src} item={item} variant={variant} />)}
          </ul>
        ))}
      </div>
    );
  }

  return (
    <ul className={`m-0 flex list-none flex-wrap items-center gap-x-[24px] gap-y-4 p-0 ${className}`}>
      {items.map((item) => <LogoItem key={item.src} item={item} variant={variant} />)}
    </ul>
  );
}
