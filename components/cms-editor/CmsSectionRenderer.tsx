"use client";

import type { ReactNode } from "react";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { AthleticsActivities, type ActivityTileItem } from "@/components/sections/AthleticsActivities";
import { CampusSlideshow, type CampusSlideshowItem } from "@/components/sections/CampusSlideshow";
import type { DiamondCardIconName } from "@/components/sections/DiamondCardCarousel";
import { FactsAndFigures, type FactItem } from "@/components/sections/FactsAndFigures";
import { HomeSocialNews } from "@/components/sections/HomeSocialNews";
import { HomepageHero } from "@/components/sections/HomepageHero";
import { HomepageIntro } from "@/components/sections/HomepageIntro";
import { ImageFeatureRow } from "@/components/sections/ImageFeatureRow";
import { ImageNavigationGrid, type ImageNavigationItem } from "@/components/sections/ImageNavigationGrid";
import { NewsStoriesGridSection, type NewsStoriesGridItem } from "@/components/sections/NewsStoriesGrid";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import { PromotionCards, type PromotionCardItem } from "@/components/sections/PromotionCards";
import { ResponsiveContentTabs, type ResponsiveContentTabItem } from "@/components/sections/ResponsiveContentTabs";
import { SchoolExperience } from "@/components/sections/SchoolExperience";
import { Testimonials, type TestimonialItem } from "@/components/sections/Testimonials";
import { getByPath } from "@/lib/cms/editor-bridge";
import type { CmsBinding } from "@/lib/cms/markers";
import type { MediaRef, SectionInstance } from "@/lib/cms/types";
import { getNewsStoryHref, getNewsStorySlug } from "@/lib/news-helpers";
import { usePublishedNews } from "./usePublishedNews";
import { mediaUrl } from "@/lib/media";

function readString(data: Record<string, unknown>, key: string, fallback = ""): string {
  const value = getByPath(data, key);
  return typeof value === "string" ? value : fallback;
}

function readNumber(data: Record<string, unknown>, key: string, fallback: number): number {
  const value = getByPath(data, key);
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function readBoolean(data: Record<string, unknown>, key: string, fallback = false): boolean {
  const value = getByPath(data, key);
  return typeof value === "boolean" ? value : fallback;
}

function readList(data: Record<string, unknown>, key: string): Array<Record<string, unknown>> {
  const value = getByPath(data, key);
  return Array.isArray(value) ? value.filter((entry): entry is Record<string, unknown> => Boolean(entry) && typeof entry === "object") : [];
}

function readMedia(data: Record<string, unknown>, key: string, fallbackKey = ""): MediaRef {
  const value = getByPath(data, key);
  if (value && typeof value === "object") {
    const ref = value as MediaRef;
    return { key: typeof ref.key === "string" ? ref.key : fallbackKey, alt: typeof ref.alt === "string" ? ref.alt : "" };
  }
  return { key: fallbackKey, alt: "" };
}

function toUrl(ref: MediaRef, fallback = ""): string {
  return mediaUrl(ref.key || fallback);
}

function renderRichText(value: string): ReactNode {
  if (/<(?:p|ul|ol|li|div)\b/i.test(value)) {
    return <div dangerouslySetInnerHTML={{ __html: value }} />;
  }
  return <p dangerouslySetInnerHTML={{ __html: value }} />;
}

/**
 * Maps registry `rendererKey` values to real website React components.
 * Public pages continue rendering the same components directly with their
 * original defaults; editor preview supplies live `PageDocument` data.
 */
export function CmsSectionRenderer({ section }: { section: SectionInstance }) {
  const publishedNews = usePublishedNews();
  if (section.settings?.hidden) return null;

  const cms: CmsBinding = { sectionId: section.id };
  const data = section.data ?? {};

  switch (section.type) {
    case "heroVideo":
      return (
        <HomepageHero
          cms={cms}
          ariaLabel={readString(data, "ariaLabel", "Manaret Heliopolis International School")}
          poster={readMedia(data, "poster", "images/students-sports-bench.png")}
          video={readMedia(data, "video", "videos/mhis-video.mp4")}
        />
      );

    case "introText":
      return (
        <HomepageIntro
          cms={cms}
          eyebrow={readString(data, "eyebrow", "Welcome to")}
          title={readString(data, "title", "Manaret Heliopolis International School")}
          body={readString(data, "body", "MHIS is an IB World School in Nasr City, Cairo.")}
        />
      );

    case "factsGrid": {
      const items: FactItem[] = readList(data, "items").map((item) => ({
        title: readString(item, "title"),
        titleLines: readString(item, "titleLines", readString(item, "title")),
        description: readString(item, "description"),
        icon: (readString(item, "icon") || undefined) as DiamondCardIconName | undefined,
        image: readMedia(item, "image"),
        href: readString(item, "href"),
        tone: readString(item, "tone", "bg-brand"),
      }));
      return <FactsAndFigures cms={cms} eyebrow={readString(data, "eyebrow")} title={readString(data, "title")} items={items} />;
    }

    case "schoolExperience": {
      const items = readList(data, "items").map((item) => ({
        id: readString(item, "id", `tab-${Math.random().toString(36).slice(2, 8)}`),
        label: readString(item, "label"),
        description: readString(item, "description"),
        image: toUrl(readMedia(item, "image"), "/images/mhis-campus-exterior.jpg"),
        href: readString(item, "href", "/"),
        variant: (["red", "yellow", "green"].includes(readString(item, "variant")) ? readString(item, "variant") : "yellow") as "red" | "yellow" | "green",
      }));
      return (
        <SchoolExperience
          cms={cms}
          id={section.settings?.anchorId || "school-experience"}
          eyebrow={readString(data, "eyebrow", "The MHIS")}
          title={readString(data, "title", "School Experience")}
          items={items}
        />
      );
    }

    case "campusSlideshow": {
      const items: CampusSlideshowItem[] = readList(data, "items").map((item) => ({
        title: readString(item, "title"),
        description: readString(item, "description"),
        image: readMedia(item, "image", "images/mhis-campus-exterior.jpg"),
        alt: readString(item, "alt"),
        accentClassName: readString(item, "accentClassName", "bg-brand"),
      }));
      return <CampusSlideshow cms={cms} ariaLabel={readString(data, "ariaLabel", "Our Campus")} items={items} />;
    }

    case "activityTiles": {
      const tiles: ActivityTileItem[] = readList(data, "items").map((item) => ({
        title: readString(item, "title"),
        description: readString(item, "description"),
        image: readMedia(item, "image"),
        href: readString(item, "href"),
        video: readBoolean(item, "video"),
      }));
      return (
        <AthleticsActivities
          cms={cms}
          title={readString(data, "title", "Athletics & Activities")}
          subtitle={readString(data, "subtitle", "Beyond the Classroom")}
          tiles={tiles}
        />
      );
    }

    case "testimonials": {
      const items: TestimonialItem[] = readList(data, "items").map((item) => ({
        name: readString(item, "name"),
        grade: readString(item, "grade"),
        quote: readString(item, "quote"),
        image: readMedia(item, "image", "images/elementary-student-play-area.jpg"),
      }));
      return (
        <Testimonials
          cms={cms}
          title={readString(data, "title", "Testimonials")}
          subtitle={readString(data, "subtitle", "Hear from our community")}
          items={items}
        />
      );
    }

    case "partnersMarquee":
      return (
        <PartnersMarquee
          cms={cms}
          ariaLabel={readString(data, "ariaLabel", "Our partners")}
          secondsPerLogo={readNumber(data, "secondsPerLogo", 9)}
        />
      );

    case "socialNews":
      return <HomeSocialNews cms={cms} />;

    case "newsStoriesGrid": {
      const newsItems: NewsStoriesGridItem[] = publishedNews.map((story) => ({
        title: story.title,
        date: story.date,
        image: story.cover,
        href: getNewsStoryHref(story),
        excerpt: story.excerpt,
        slug: getNewsStorySlug(story),
      }));
      return (
        <NewsStoriesGridSection
          cms={cms}
          title={readString(data, "title", "School News")}
          titleId={readString(data, "titleId", "school-news-title")}
          items={newsItems}
          moreLabel={readString(data, "moreLabel", "View all news")}
          moreHref={readString(data, "moreHref", "/connect/news-stories/")}
        />
      );
    }

    case "imageFeatureRow":
      return (
        <ImageFeatureRow
          cms={cms}
          title={readString(data, "title", "Discover MHIS")}
          description={renderRichText(readString(data, "description"))}
          cardTitle={readString(data, "cardTitle", "Explore")}
          cardDescription={readString(data, "cardDescription") || undefined}
          cardLink={readString(data, "cardLink", "Learn more")}
          href={readString(data, "href", "/explore/")}
          image={toUrl(readMedia(data, "image", "images/mhis-campus-exterior.jpg"))}
          reverse={readBoolean(data, "reverse")}
          patterned={readBoolean(data, "patterned")}
          cardTone={(["green", "red", "yellow"].includes(readString(data, "cardTone")) ? readString(data, "cardTone") : "green") as "green" | "red" | "yellow"}
          dividerTone={readString(data, "dividerTone") === "soft" ? "soft" : "brand"}
        />
      );

    case "imageNavigationGrid": {
      const items: ImageNavigationItem[] = readList(data, "items").map((item) => ({
        title: readString(item, "title"),
        href: readString(item, "href", "/"),
        image: toUrl(readMedia(item, "image"), "/images/mhis-campus-exterior.jpg"),
        alt: readString(item, "alt"),
        variant: (["red", "yellow", "green", "blue"].includes(readString(item, "variant")) ? readString(item, "variant") : "yellow") as ImageNavigationItem["variant"],
      }));
      return <ImageNavigationGrid cms={cms} ariaLabel={readString(data, "ariaLabel", "Explore MHIS")} items={items} />;
    }

    case "accordion": {
      const items: AccordionSectionItem[] = readList(data, "items").map((item) => ({
        id: readString(item, "id"),
        title: readString(item, "title"),
        content: renderRichText(readString(item, "content")),
      }));
      return (
        <AccordionSection
          cms={cms}
          ariaLabel={readString(data, "ariaLabel", "Frequently asked questions")}
          idPrefix={readString(data, "idPrefix", "cms-accordion")}
          items={items}
        />
      );
    }

    case "responsiveTabs": {
      const items: ResponsiveContentTabItem[] = readList(data, "items").map((item) => ({
        id: readString(item, "id"),
        title: readString(item, "title"),
        content: renderRichText(readString(item, "content")),
      }));
      return (
        <ResponsiveContentTabs
          cms={cms}
          title={readString(data, "title", "Our Programmes")}
          ariaLabel={readString(data, "ariaLabel", "Our programmes")}
          items={items}
        />
      );
    }

    case "promotionCards": {
      const items: PromotionCardItem[] = readList(data, "items").map((item) => ({
        title: readString(item, "title"),
        href: readString(item, "href", "/"),
        image: toUrl(readMedia(item, "image"), "/images/mhis-campus-exterior.jpg"),
        variant: (["red", "yellow", "green", "blue"].includes(readString(item, "variant")) ? readString(item, "variant") : "red") as PromotionCardItem["variant"],
        imageAlt: readString(item, "imageAlt") || undefined,
      }));
      return <PromotionCards cms={cms} ariaLabel={readString(data, "ariaLabel", "Discover more")} items={items} />;
    }

    default:
      return null;
  }
}

export async function renderCmsSection(section: SectionInstance) {
  return <CmsSectionRenderer key={section.id} section={section} />;
}
