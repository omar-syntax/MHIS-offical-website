import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { NewsStoriesGridSection } from "@/components/sections/NewsStoriesGrid";
import { getNewsStoryHref, getPublishedNewsStories, getNewsStorySlug } from "@/lib/news";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const connectNavigation = siteNavigation.find((item) => item.href === "/connect/");
const secondaryItems = connectNavigation?.children ?? [];

const newsHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS community event" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "Students learning together at MHIS" },
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus exterior" },
];

export async function NewsStoriesPage({ path = "/connect/news-stories/" }: { readonly path?: string } = {}) {
  const items = (await getPublishedNewsStories()).map((story) => ({
    title: story.title,
    date: story.date,
    image: story.cover,
    href: getNewsStoryHref(story),
    excerpt: <p>{story.excerpt}</p>,
    slug: getNewsStorySlug(story),
  }));

  return (
    <PublishedPageMain path={path} className="news-stories-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={newsHeroSlides}
        ariaLabel="MHIS news and stories"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Connect section navigation" />
      <BreadcrumbNavigation
        items={[
          { label: "Connect", href: "/connect/" },
          { label: "School News" },
        ]}
      />
      <section className="news-stories-page__shell">
        <NewsStoriesGridSection title="MHIS Spotlight News" titleId="news-stories-title" items={items} />
      </section>
    </PublishedPageMain>
  );
}
