import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import Image from "next/image";

import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

export type HistoryPageContent = {
  readonly heroSlides: readonly ImageHeroSlide[];
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly historicalPhoto: {
    readonly image: string;
    readonly alt: string;
  };
  readonly anniversaryLogo: {
    readonly image: string;
    readonly alt: string;
    readonly width: number;
  };
};

const defaultContent: HistoryPageContent = {
  heroSlides: [
    { image: mediaUrl("/images/student-school-event-smile.jpg"), alt: "The MHIS campus" },
    { image: mediaUrl("/images/elementary-friends-play-area.jpg"), alt: "A historical MHIS school photograph" },
    { image: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "The MHIS campus garden" },
  ],
  heading: "Our History",
  paragraphs: [
    "In 1964, Emperor Haile Selassie I donated the campus to a small school with the purpose of supporting international and diplomatic communities and stimulating growth throughout Egypt.",
    "Formerly the American Community School with ties to the US Embassy, the school was established to support diplomacy and contribute to the development of Egypt and the African continent.",
    "Since its founding, MHIS has continued to thrive as an international school serving a diverse community.",
    "The school continues to support international and diplomatic communities and remains an important part of the city's history.",
    "Our vision ensures that we continue to partner with, learn from, and contribute to Egypt, Africa, and our world.",
  ],
  historicalPhoto: {
    image: mediaUrl("/images/elementary-friends-play-area.jpg"),
    alt: "",
  },
  anniversaryLogo: {
    image: mediaUrl("/images/mhis-logo.png"),
    alt: "",
    width: 335,
  },
};

type HistoryPageProps = {
  readonly content?: HistoryPageContent;
};

export function HistoryPage({ content = defaultContent }: HistoryPageProps) {
  const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
  const secondaryItems = exploreNavigation?.children ?? [];

  return (
    <PublishedPageMain path="/explore/history/" className="our-school-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={content.heroSlides}
        ariaLabel="History image slideshow"
        showControls={false}
        fullViewport={false}
      />

      <SecondaryNavigation items={secondaryItems} label="Explore section navigation" />

      <BreadcrumbNavigation
        items={[
          { label: "Explore", href: "/explore/" },
          { label: "History" },
        ]}
      />

      <div className="school-page__body">

        <section className="history-introduction" aria-labelledby="history-title">
          <article className="history-introduction__content">
            <h2 id="history-title">{content.heading}</h2>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>

          <aside className="history-introduction__media">
            <figure className="history-introduction__photo">
              <Image
                src={content.historicalPhoto.image}
                alt={content.historicalPhoto.alt}
                width={1200}
                height={900}
                sizes="(min-width: 800px) 50vw, 100vw"
                className="block h-auto w-full object-cover"
              />
            </figure>

            <div className="history-introduction__anniversary">
              <Image
                src={content.anniversaryLogo.image}
                alt={content.anniversaryLogo.alt}
                width={content.anniversaryLogo.width}
                height={Math.round(content.anniversaryLogo.width * 0.5625)}
                sizes={`${content.anniversaryLogo.width}px`}
                className="inline-block h-auto max-w-full"
                style={{ width: content.anniversaryLogo.width }}
              />
            </div>
          </aside>
        </section>
      </div>
    </PublishedPageMain>
  );
}
