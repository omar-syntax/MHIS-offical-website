import { DiamondButton } from "@/components/ui/DiamondButton";
import { ImageButton } from "@/components/ui/ImageButton";
import Image from "next/image";
import type { ReactNode } from "react";
export type SchoolVideoSource = {
  readonly src: string;
  readonly type: string;
};

export type SchoolImageButton = {
  readonly title: string;
  readonly href: string;
  readonly image: string;
  readonly variant: "green" | "yellow";
};

export function SchoolHero({
  image,
  alt,
  ariaLabel = "Our School",
}: {
  readonly image: string;
  readonly alt: string;
  readonly ariaLabel?: string;
}) {
  return (
    <section className="school-hero" aria-label={ariaLabel}>
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover object-center" />
    </section>
  );
}

export function SchoolLetter({ paragraphs, portrait, caption }: { readonly paragraphs: readonly string[]; readonly portrait: string; readonly caption: string }) {
  return (
    <section className="school-two-column school-letter" aria-labelledby="head-letter-title">
      <div className="school-two-column__content">
        <h2 id="head-letter-title">A Letter from our Head of School</h2>
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <figure className="school-two-column__aside school-letter__portrait">
        <Image src={portrait} alt="" width={720} height={900} sizes="(min-width: 600px) 30vw, 100vw" />
        <figcaption>{caption}</figcaption>
      </figure>
    </section>
  );
}

export function SchoolCampusVideo({ poster, source }: { readonly poster: string; readonly source?: SchoolVideoSource }) {
  return (
    <section className="school-campus-video" aria-labelledby="campus-video-title">
      <h2 id="campus-video-title" className="sr-only">Our campus</h2>
      <video autoPlay loop muted playsInline poster={poster} aria-label="Our campus video">
        {source ? <source src={source.src} type={source.type} /> : null}
      </video>
    </section>
  );
}

export function SchoolImageButtonGrid({ title, items }: { readonly title: string; readonly items: readonly SchoolImageButton[] }) {
  return (
    <section className="school-link-section" aria-labelledby={`${title.toLowerCase().replaceAll(" ", "-")}-title`}>
      <h2 id={`${title.toLowerCase().replaceAll(" ", "-")}-title`} className="sr-only">{title}</h2>
      <div className="school-image-button-grid">
        {items.map((item) => (
          <ImageButton
            key={item.title}
            title={item.title}
            href={item.href}
            image={item.image}
            variant="explore"
            className={item.variant === "green" ? "image-button--green" : ""}
          />
        ))}
      </div>
    </section>
  );
}

export function SchoolAccreditations({ children, logos }: { readonly children: ReactNode; readonly logos: readonly { label: string; image: string; href?: string }[] }) {
  return (
    <section className="school-two-column school-accreditations" aria-labelledby="accreditations-title">
      <div className="school-two-column__content">
        <h2 id="accreditations-title">Accreditations &amp; Authorizations</h2>
        <div className="school-rich-copy">{children}</div>
      </div>
      <nav className="school-two-column__aside school-accreditations__logos" aria-label="Accreditations">
        {logos.map((logo) => {
          const content = <Image src={logo.image} alt={logo.label} width={240} height={100} sizes="(min-width: 600px) 20vw, 42vw" />;
          return logo.href ? <a key={logo.label} href={logo.href} target="_blank" rel="noopener noreferrer">{content}</a> : <span key={logo.label}>{content}</span>;
        })}
      </nav>
    </section>
  );
}

export function AnnualReport({ title, src }: { readonly title: string; readonly src: string }) {
  return (
    <section className="school-annual-report" aria-labelledby="annual-report-title">
      <h2 id="annual-report-title">{title}</h2>
      <div className="school-annual-report__frame">
        <iframe src={src} title={title} allowFullScreen />
      </div>
    </section>
  );
}

export function SchoolCtas({ items }: { readonly items: readonly { label: string; href: string; variant: "yellow" | "green" }[] }) {
  return (
    <nav className="school-ctas" aria-label="Our School actions">
      {items.map((item) => (
        <DiamondButton key={item.label} href={item.href} variant={item.variant} className="school-cta">
          {item.label}
        </DiamondButton>
      ))}
    </nav>
  );
}
