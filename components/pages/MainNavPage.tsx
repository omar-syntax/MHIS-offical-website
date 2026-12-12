import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  BreadcrumbNavigation,
  type BreadcrumbItem,
} from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import {
  ContentDivider,
  StandardParagraph,
} from "@/components/sections/ContentBlocks";
import {
  ImageHeroSlideshow,
  type ImageHeroSlide,
} from "@/components/sections/ImageHeroSlideshow";
import { siteNavigation, type NavigationItem } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const placeholderSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/elementary-block-building.jpg"), alt: "Students at MHIS" },
  { image: mediaUrl("/images/elementary-blocks-learning.jpg"), alt: "Students working together" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "Life on the MHIS campus" },
  { image: mediaUrl("/images/student-school-event-smile.jpg"), alt: "Students on the school grounds" },
  { image: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "The MHIS campus garden" },
];

function findNavigationTrail(
  href: string,
  items: readonly NavigationItem[] = siteNavigation,
  trail: readonly NavigationItem[] = [],
): readonly NavigationItem[] | null {
  for (const item of items) {
    const nextTrail = [...trail, item];

    if (item.href === href) {
      return nextTrail;
    }

    if (item.children) {
      const childTrail = findNavigationTrail(href, item.children, nextTrail);

      if (childTrail) {
        return childTrail;
      }
    }
  }

  return null;
}

export function mainNavMetadata(href: string): Metadata {
  const trail = findNavigationTrail(href);
  const title = trail?.[trail.length - 1]?.label;

  return title ? { title } : {};
}

type MainNavPageProps = {
  readonly href: string;
};

/**
 * Shared scaffold for pages in the main navigation.
 *
 * The page title, breadcrumb trail, and in-section navigation are all derived
 * from `lib/navigation.ts`, so new routes only need to pass their nav href.
 */
export function MainNavPage({ href }: MainNavPageProps) {
  const trail = findNavigationTrail(href);

  if (!trail || trail.length === 0) {
    notFound();
  }

  const current = trail[trail.length - 1];
  const section = trail[0];
  const secondaryItems = section.children ?? [];
  const breadcrumbItems: readonly BreadcrumbItem[] = trail.map((item, index) => ({
    label: item.label,
    href: index === trail.length - 1 ? undefined : item.href,
  }));

  return (
    <main id="main-content" className="bg-brand-wash text-ink">
      <ImageHeroSlideshow
        slides={placeholderSlides}
        ariaLabel={`${current.label} image slideshow`}
      />
      <SecondaryNavigation
        items={secondaryItems}
        label={`${section.label} section navigation`}
      />
      {trail.length >= 2 ? <BreadcrumbNavigation items={breadcrumbItems} /> : null}

      <section
        className="content-section mx-auto max-w-[1180px] px-5 pb-0 pt-[43px] min-[500px]:pt-[60px]"
        aria-labelledby="main-nav-page-title"
      >
        <h1 id="main-nav-page-title" className="page-title">
          {current.label}
        </h1>
        <StandardParagraph>
          This page is currently under development. The main page layout is in
          place and the full content for this section will be added soon.
        </StandardParagraph>
      </section>

      <div className="mx-auto max-w-[1180px] px-5 pb-[45px] min-[500px]:pb-[70px]">
        <ContentDivider className="mt-5" />
      </div>
    </main>
  );
}
