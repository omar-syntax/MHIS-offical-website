import type { MetadataRoute } from "next";

import { getPublishedNewsStories, getNewsStoryHref } from "@/lib/news";
import { mediaUrl } from "@/lib/media";
import { absoluteUrl, canonicalPath } from "@/lib/seo/config";
import { routeSeoMap } from "@/lib/seo/routes";

/**
 * Curated image associations for the XML image sitemap.
 * Every filename below has been verified to return HTTP 200 from the
 * production Cloudflare R2 CDN (https://cdn.rabta-eg.app).
 */
const routeImages: Record<string, readonly string[]> = {
  "/": ["/images/mhis-campus-exterior.jpg", "/images/students-sports-bench.png"],
  "/explore/": ["/images/mhis-campus-exterior.jpg"],
  "/explore/our-school/": ["/images/mhis-campus-exterior.jpg"],
  "/explore/our-values/": ["/images/students-community-heart-activity.jpg"],
  "/explore/history/": ["/images/mhis-campus-exterior.jpg", "/images/mhis-logo.png"],
  "/explore/leadership/": ["/images/mhis-campus-exterior.jpg"],
  "/explore/governance/": ["/images/mhis-campus-exterior.jpg"],
  "/explore/safeguarding/": ["/images/students-collaborative-learning.jpg"],
  "/join/": ["/images/mhis-campus-exterior.jpg"],
  "/join/admissions/": ["/images/students-collaborative-learning.jpg"],
  "/join/admissions/tuition/": ["/images/mhis-campus-exterior.jpg"],
  "/join/careers/": ["/images/students-collaborative-learning.jpg"],
  "/learn/": ["/images/students-collaborative-learning.jpg"],
  "/learn/elementary/": [
    "/images/elementary-building-blocks.jpg",
    "/images/elementary-ball-pit-play.jpg",
    "/images/elementary-block-building.jpg",
    "/images/elementary-blocks-learning.jpg",
  ],
  "/learn/middle-school/": ["/images/middle-school-students-group.jpg"],
  "/learn/high-school/": [
    "/images/grade-eight-graduate-male.jpg",
    "/images/grade-eight-graduate-female.jpg",
  ],
  "/learn/high-school/university-representative/": ["/images/grade-eight-graduate-female.jpg"],
  "/learn/ib/": [
    "/images/ib-world-school-logo.png",
    "/images/ib-pyp-programme-logo.png",
    "/images/ib-myp-programme-logo.png",
    "/images/ib-dp-programme-logo.png",
  ],
  "/learn/student-support/": ["/images/students-collaborative-learning.jpg"],
  "/learn/service-learning/": ["/images/students-community-heart-activity.jpg"],
  "/learn/scholarship/": ["/images/student-school-event-smile.jpg"],
  "/experience/": ["/images/mhis-campus-exterior.jpg"],
  "/experience/activities/": ["/images/students-sports-bench.png", "/images/family-sports-bench.jpg"],
  "/experience/our-campus/": [
    "/images/mhis-campus-exterior.jpg",
    "/images/student-school-event-green-shirt.jpg",
  ],
  "/experience/parent-community/": ["/images/family-sports-bench.jpg"],
  "/experience/host-country/": ["/images/mhis-campus-exterior.jpg"],
  "/experience/trips/": ["/images/student-school-event-smile.jpg"],
  "/connect/": ["/images/mhis-campus-exterior.jpg"],
  "/connect/alumni/": ["/images/pyp8-graduates-group-0957.jpg", "/images/pyp8-graduates-group-0986.jpg"],
  "/connect/news-stories/": ["/images/students-community-heart-activity.jpg"],
  "/connect/news-stories/school-news/": ["/images/school-community-event.jpg"],
  "/connect/social-media/": ["/images/student-ice-cream-event.jpg"],
  "/connect/contact/": ["/images/mhis-campus-exterior.jpg"],
  "/calendar/": ["/images/students-collaborative-learning.jpg", "/images/mhis-campus-exterior.jpg"],
  "/newfamilyexperience/": ["/images/students-collaborative-learning.jpg"],
  "/parentportal/": ["/images/mhis-campus-exterior.jpg"],
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = Object.keys(routeSeoMap)
    .filter((path) => routeSeoMap[path].robots?.index !== false && path !== "/search-results/")
    .sort()
    .map((path) => {
      const images = (routeImages[path] ?? []).map((src) => mediaUrl(src));
      return {
        url: absoluteUrl(canonicalPath(path)),
        ...(images.length ? { images } : {}),
      };
    });

  const storyEntries: MetadataRoute.Sitemap = (await getPublishedNewsStories()).map((story) => {
    const images: string[] = [];
    if (story.cover) images.push(story.cover);
    for (const galleryImage of story.gallery ?? []) {
      if (!images.includes(galleryImage)) images.push(galleryImage);
    }

    return {
      url: absoluteUrl(getNewsStoryHref(story)),
      ...(images.length ? { images } : {}),
    };
  });

  return [...staticEntries, ...storyEntries];
}
