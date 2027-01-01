import { siteNavigation, type NavigationItem } from "@/lib/navigation";
import type { NewsStory } from "@/lib/news";
import { getNewsStoryHref } from "@/lib/news";
import { absoluteUrl, canonicalPath, siteSeo } from "@/lib/seo/config";
import { createPageMetadata } from "@/lib/seo/metadata";

export type RouteSeo = {
  readonly title: string;
  readonly description: string;
  /** Accessible H1 for routes whose visual template renders its heading as a non-H1 element. */
  readonly srOnlyH1?: string;
  readonly ogImage?: string;
  readonly robots?: { index?: boolean; follow?: boolean };
};

/**
 * Page-specific metadata for every public static route in the App Router.
 * Titles are absolute to avoid double brand suffixes; descriptions are unique
 * and describe the actual purpose of each page.
 */
export const routeSeoMap: Record<string, RouteSeo> = {
  "/": {
    title: `${siteSeo.name} | IB World School in Nasr City, Cairo`,
    description:
      "Manaret Heliopolis International School is an IB World School in Nasr City, Cairo, offering the Primary Years, Middle Years and Diploma Programmes for students from age 3 to Grade 12.",
    srOnlyH1: `${siteSeo.name} — IB World School in Nasr City, Cairo`,
  },
  "/explore/": {
    title: "Explore Our School, Mission & History | MHIS",
    description:
      "Discover the story, mission, leadership and values of Manaret Heliopolis International School in Nasr City, Cairo.",
  },
  "/explore/our-school/": {
    title: "Our School | Manaret Heliopolis International School, Cairo",
    description:
      "Learn about MHIS, a private IB World School in Nasr City, Cairo, serving an international community of families with children from age 3 to Grade 12.",
    srOnlyH1: "Our School",
  },
  "/explore/our-values/": {
    title: "Mission, Vision & Values | MHIS",
    description:
      "Read the mission, vision and strategic priorities that guide learning, inclusion and global citizenship at Manaret Heliopolis International School.",
    srOnlyH1: "Mission, Vision & Values",
  },
  "/explore/history/": {
    title: "Our History | MHIS",
    description:
      "Explore the history of the MHIS campus and how Manaret Heliopolis International School grew into an IB World School in Cairo.",
  },
  "/explore/leadership/": {
    title: "School Leadership | MHIS",
    description:
      "Meet the Head of School and leadership team guiding academic programmes and community life at Manaret Heliopolis International School.",
    srOnlyH1: "School Leadership",
  },
  "/explore/governance/": {
    title: "Governance & Board | MHIS",
    description:
      "Understand the governance structure, association membership and policies that support Manaret Heliopolis International School.",
    srOnlyH1: "Governance & Board",
  },
  "/explore/safeguarding/": {
    title: "Safeguarding & Child Protection | MHIS",
    description:
      "Find MHIS safeguarding policies, reporting channels, safe recruitment practices and campus safety information for families.",
  },
  "/join/": {
    title: "Join MHIS | Admissions & Careers",
    description:
      "Start your journey with Manaret Heliopolis International School: explore admissions, tuition and career opportunities in Cairo.",
  },
  "/join/admissions/": {
    title: "Admissions | Manaret Heliopolis International School, Cairo",
    description:
      "Learn how to apply to MHIS in Nasr City, Cairo, including eligibility, application steps, required documents and admissions contact details.",
    srOnlyH1: "Admissions",
  },
  "/join/admissions/tuition/": {
    title: "Tuition & Fees | MHIS Admissions",
    description:
      "Review published MHIS tuition and fee schedules, payment terms, inclusions and key dates for families considering enrollment in Cairo.",
    srOnlyH1: "Tuition & Fees",
  },
  "/join/careers/": {
    title: "Careers at MHIS | Teaching & Staff Opportunities in Cairo",
    description:
      "Explore teaching and staff career opportunities at Manaret Heliopolis International School and learn how to contact the school about open positions.",
    srOnlyH1: "Careers at MHIS",
  },
  "/learn/": {
    title: "Learn at MHIS | IB Programmes & Academic Life",
    description:
      "Explore the IB continuum, academic divisions, student support and service learning at Manaret Heliopolis International School in Cairo.",
  },
  "/learn/elementary/": {
    title: "Elementary School & IB PYP | MHIS Cairo",
    description:
      "Discover the MHIS Elementary School from Early Years to Grade 5, where the IB Primary Years Programme supports curiosity and belonging.",
    srOnlyH1: "Elementary School",
  },
  "/learn/middle-school/": {
    title: "Middle School & IB MYP | MHIS Cairo",
    description:
      "Learn how the IB Middle Years Programme shapes inquiry, independence and community life at MHIS Middle School in Nasr City, Cairo.",
    srOnlyH1: "Middle School",
  },
  "/learn/high-school/": {
    title: "High School & IB Diploma | MHIS Cairo",
    description:
      "Explore MHIS High School pathways, including the IB Diploma, university guidance and preparation for higher education.",
    srOnlyH1: "High School",
  },
  "/learn/high-school/university-representative/": {
    title: "University Guidance | MHIS High School",
    description:
      "Information for university representatives and MHIS families about campus visits and higher education guidance at Manaret Heliopolis International School.",
    srOnlyH1: "University Guidance",
  },
  "/learn/ib/": {
    title: "International Baccalaureate at MHIS | IB World School in Cairo",
    description:
      "Find out how Manaret Heliopolis International School implements the IB Primary Years, Middle Years and Diploma Programmes in Cairo.",
  },
  "/learn/student-support/": {
    title: "Student Support Services | MHIS",
    description:
      "Learn about inclusive learning support, well-being and specialist services available to students at Manaret Heliopolis International School.",
  },
  "/learn/service-learning/": {
    title: "Service Learning | MHIS",
    description:
      "See how students at Manaret Heliopolis International School turn classroom inquiry into meaningful community service in Cairo and beyond.",
    srOnlyH1: "Service Learning",
  },
  "/learn/scholarship/": {
    title: "Scholarships | MHIS",
    description:
      "Information about scholarship opportunities and community support for students at Manaret Heliopolis International School.",
    srOnlyH1: "Scholarships",
  },
  "/experience/": {
    title: "School Experience | Life at MHIS",
    description:
      "Explore campus life, activities, trips, the parent community and Cairo through the eyes of the Manaret Heliopolis International School community.",
  },
  "/experience/activities/": {
    title: "Activities, Athletics & Arts | MHIS",
    description:
      "Discover after-school activities, sports teams, student-led clubs and performing and visual arts at Manaret Heliopolis International School.",
  },
  "/experience/our-campus/": {
    title: "Our Campus | Manaret Heliopolis International School",
    description:
      "Take a look at the MHIS campus in Nasr City, Cairo, including learning hubs, arts spaces, fields and student facilities.",
  },
  "/experience/parent-community/": {
    title: "Parent Community | MHIS",
    description:
      "Learn how parents connect with Manaret Heliopolis International School through the PTO, education sessions, events and volunteer programmes.",
  },
  "/experience/host-country/": {
    title: "Living in Egypt | Host Country Guide for MHIS Families",
    description:
      "A practical introduction to life in Cairo and Egypt for families joining Manaret Heliopolis International School, with local links and guides.",
  },
  "/experience/trips/": {
    title: "Trips & Travel | MHIS",
    description:
      "Explore Week Without Walls, class excursions and international trips that extend learning beyond the classroom at MHIS.",
  },
  "/connect/": {
    title: "Connect with MHIS | News, Alumni & Contact",
    description:
      "Keep in touch with Manaret Heliopolis International School: read school news, join the alumni network, follow our social channels or contact the campus.",
  },
  "/connect/alumni/": {
    title: "MHIS Alumni Network",
    description:
      "Connect with the Manaret Heliopolis International School alumni community, share updates and support current students through internships and visits.",
  },
  "/connect/news-stories/": {
    title: "School News & Stories | MHIS",
    description:
      "Read the latest news, stories and announcements from across the Manaret Heliopolis International School community in Cairo.",
    srOnlyH1: "School News & Stories",
  },
  "/connect/news-stories/school-news/": {
    title: "School News | MHIS Latest Announcements",
    description:
      "Browse recent MHIS news and community updates covering academic life, events and achievements at Manaret Heliopolis International School.",
    srOnlyH1: "School News",
  },
  "/connect/social-media/": {
    title: "MHIS Social Media Channels",
    description:
      "Follow Manaret Heliopolis International School on social media for campus photos, school news and community updates.",
    srOnlyH1: "MHIS Social Media Channels",
  },
  "/connect/contact/": {
    title: "Contact MHIS | Campus Location & Visits in Nasr City, Cairo",
    description:
      "Find the Manaret Heliopolis International School address, email, office hours and guidance on arranging a campus visit in Nasr City, Cairo.",
  },
  "/calendar/": {
    title: "School Calendar & Key Dates | MHIS Cairo",
    description:
      "Browse the MHIS community calendar for November 2026: school events, athletics, exams, holidays, parent sessions and community activities in Cairo, with month, week and day views.",
  },
  "/newfamilyexperience/": {
    title: "New Family Experience | Welcome to MHIS",
    description:
      "A welcome hub for new MHIS families with orientation steps, account setup guidance, forms and key contacts for a smooth start at school.",
    srOnlyH1: "New Family Experience",
  },
  "/parentportal/": {
    title: "Parent Portal & Family Resources | MHIS",
    description:
      "Resources and key links for MHIS families, including school news, policies, learning information and ways to reach the school.",
    srOnlyH1: "Parent Portal & Family Resources",
  },
  "/search-results/": {
    title: "Search MHIS",
    description: "Search pages and information across the Manaret Heliopolis International School website.",
    robots: { index: false, follow: true },
  },
};

export function getRouteSeo(path: string): RouteSeo | undefined {
  return routeSeoMap[canonicalPath(path)];
}

export function getRouteMetadata(path: string) {
  const seo = getRouteSeo(path);
  if (!seo) return undefined;
  return createPageMetadata({
    path,
    title: seo.title,
    description: seo.description,
    ogImage: seo.ogImage,
    robots: seo.robots ? { index: seo.robots.index ?? true, follow: seo.robots.follow ?? true } : undefined,
  });
}

export async function getNewsStoryMetadata(story: NewsStory) {
  const path = getNewsStoryHref(story);
  return createPageMetadata({
    path,
    title: `${story.title} | MHIS News`,
    description: story.excerpt,
    ogType: "article",
    article: {
      publishedTime: story.date,
      modifiedTime: story.updatedAt,
      authors: story.author ? [story.author] : undefined,
      section: story.category,
    },
  });
}

function findNavigationTrail(
  href: string,
  items: readonly NavigationItem[] = siteNavigation,
  trail: readonly NavigationItem[] = [],
): readonly NavigationItem[] | null {
  for (const item of items) {
    const nextTrail = [...trail, item];
    if (item.href === href) return nextTrail;
    if (item.children) {
      const childTrail = findNavigationTrail(href, item.children, nextTrail);
      if (childTrail) return childTrail;
    }
  }
  return null;
}

export function getBreadcrumbTrail(path: string): readonly NavigationItem[] {
  const normalized = canonicalPath(path);
  return findNavigationTrail(normalized) ?? [];
}

export function createBreadcrumbList(path: string): Record<string, unknown> | null {
  const trail = getBreadcrumbTrail(path);
  if (trail.length < 2) return null;

  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(canonicalPath(path))}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(canonicalPath(item.href)),
    })),
  };
}
