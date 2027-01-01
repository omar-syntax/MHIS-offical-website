import type { PageDocument, SectionInstance } from "./types";
import { cmsRoutes } from "./routes";

/**
 * Initial editable documents seeded from the current public website content.
 * No fabricated placeholder data: every value here matches the live sections
 * in `app/page.tsx` and `components/sections/*`.
 *
 * Future milestones load drafts from Firestore keyed by page id; this module
 * remains the fallback baseline for unedited pages.
 */
const homeSections: SectionInstance[] = [
  {
    id: "home-hero",
    type: "heroVideo",
    data: {
      ariaLabel: "Manaret Heliopolis International School",
      poster: { key: "images/students-sports-bench.png", alt: "" },
      video: { key: "videos/mhis-video.mp4" },
    },
  },
  {
    id: "home-intro",
    type: "introText",
    data: {
      eyebrow: "Welcome to",
      title: "Manaret Heliopolis International School",
      body: "MHIS is an IB World School in Nasr City, Cairo, serving students from Pre-K to Grade 12. Our community is guided by inquiry, integrity, and learning for life.",
    },
  },
  {
    id: "home-facts",
    type: "factsGrid",
    data: {
      eyebrow: "Discover MHIS",
      title: "MHIS at a Glance",
      items: [
        { title: "Pre-K to Grade 12", titleLines: "PRE-K TO\nGRADE 12", description: "A continuous school journey", icon: "school", image: { key: "", alt: "" }, href: "", tone: "bg-brand-soft" },
        { title: "IB World School", titleLines: "IB\nWORLD\nSCHOOL", description: "Offering the PYP, MYP, and Diploma Programme", icon: "globe", image: { key: "images/early-years-group-activity.jpg", alt: "" }, href: "/learn/ib/", tone: "bg-brand" },
        { title: "Nasr City, Cairo", titleLines: "NASR CITY\nCAIRO", description: "A school community rooted in Egypt", icon: "location", image: { key: "images/mhis-campus-exterior.jpg", alt: "" }, href: "/experience/our-campus/", tone: "bg-brand" },
        { title: "Student-centred learning", titleLines: "STUDENT-\nCENTRED\nLEARNING", description: "Inquiry, integrity, and growth", icon: "inquiry", image: { key: "images/students-collaborative-learning.jpg", alt: "" }, href: "/explore/our-values/", tone: "bg-brand" },
        { title: "Community partnerships", titleLines: "COMMUNITY\nPARTNERSHIPS", description: "Families and staff working together", icon: "partnership", image: { key: "images/family-sports-bench.jpg", alt: "" }, href: "/experience/parent-community/", tone: "bg-brand" },
        { title: "Learning for life", titleLines: "LEARNING\nFOR LIFE", description: "Preparing learners for tomorrow", icon: "graduation", image: { key: "images/student-school-event-smile.jpg", alt: "" }, href: "/join/admissions/", tone: "bg-brand" },
      ],
    },
  },
  {
    id: "home-school-experience",
    type: "schoolExperience",
    data: {
      eyebrow: "The MHIS",
      title: "School Experience",
      items: [
        { id: "learning", label: "Learning", description: "MHIS offers the IB PYP, MYP, and Diploma Programme in a connected Pre-K to Grade 12 journey.", image: { key: "images/elementary-student-play-area.jpg", alt: "" }, href: "/learn/", variant: "yellow" },
        { id: "community", label: "Community", description: "Families, students, and staff work together in a welcoming school community in Nasr City, Cairo.", image: { key: "images/family-sports-bench.jpg", alt: "" }, href: "/experience/parent-community/", variant: "red" },
        { id: "campus", label: "Campus", description: "MHIS provides learning spaces, outdoor areas, and student life across one Cairo campus.", image: { key: "images/mhis-campus-exterior.jpg", alt: "" }, href: "/experience/our-campus/", variant: "green" },
        { id: "support", label: "Support", description: "Student support, admissions guidance, and a strong sense of belonging help every learner thrive.", image: { key: "images/students-community-heart-activity.jpg", alt: "" }, href: "/learn/student-support/", variant: "yellow" },
      ],
    },
  },
  {
    id: "home-campus-slideshow",
    type: "campusSlideshow",
    data: {
      ariaLabel: "Our Campus",
      items: [
        { title: "Welcome to MHIS", description: "A school community in Nasr City, Cairo where students learn, grow, and belong.", image: { key: "images/mhis-campus-exterior.jpg", alt: "" }, alt: "The Manaret Heliopolis International School campus", accentClassName: "bg-brand" },
        { title: "Learning Spaces", description: "Flexible classrooms support inquiry, collaboration, and student-centred learning.", image: { key: "images/elementary-block-building.jpg", alt: "" }, alt: "Learning spaces at MHIS", accentClassName: "bg-brand" },
        { title: "Student Life", description: "Students participate in activities, arts, and service across the year.", image: { key: "images/elementary-friends-event.jpg", alt: "" }, alt: "Student life at MHIS", accentClassName: "bg-brand-soft" },
        { title: "Community Moments", description: "Families and staff come together for celebrations and everyday learning.", image: { key: "images/family-sports-bench.jpg", alt: "" }, alt: "Community moments at MHIS", accentClassName: "bg-brand-wash" },
        { title: "Outdoor Learning", description: "Outdoor play and movement are part of a balanced school day.", image: { key: "images/student-school-event-smile.jpg", alt: "" }, alt: "Outdoor learning at MHIS", accentClassName: "bg-brand" },
        { title: "Supportive Environment", description: "MHIS provides a supportive environment for students from Pre-K to Grade 12.", image: { key: "images/students-collaborative-learning.jpg", alt: "" }, alt: "Supportive environment at MHIS", accentClassName: "bg-brand" },
        { title: "Growing Together", description: "Our school life is shaped by learning, care, and shared purpose.", image: { key: "images/student-school-event-green-shirt.jpg", alt: "" }, alt: "Growing together at MHIS", accentClassName: "bg-brand-wash" },
      ],
    },
  },
  {
    id: "home-activities",
    type: "activityTiles",
    data: {
      title: "Athletics & Activities",
      subtitle: "Beyond the Classroom",
      items: [
        { title: "After School Activities", description: "English, Arabic, French, and German learning opportunities", image: { key: "images/elementary-building-blocks.jpg", alt: "" }, href: "/experience/activities/", video: false },
        { title: "Activities", description: "Explore student life", image: { key: "images/elementary-ball-pit-play.jpg", alt: "" }, href: "", video: true },
        { title: "Performing & Visual Arts", description: "Get creative with", image: { key: "images/family-sports-bench.jpg", alt: "" }, href: "/experience/activities/", video: false },
        { title: "Athletics", description: "Train and compete in", image: { key: "images/field-day-student.png", alt: "" }, href: "/experience/activities/", video: false },
        { title: "Trips & Travel", description: "Unique, impactful", image: { key: "images/student-school-event-smile.jpg", alt: "" }, href: "/experience/trips/", video: false },
        { title: "Service Projects", description: "Local and global", image: { key: "images/elementary-blocks-learning.jpg", alt: "" }, href: "/experience/activities/", video: false },
      ],
    },
  },
  {
    id: "home-testimonials",
    type: "testimonials",
    data: {
      title: "Testimonials",
      subtitle: "Hear from our community",
      items: [
        { name: "Mina", grade: "Grade 6", quote: "I like how my teachers make learning feel like an adventure.", image: { key: "images/elementary-student-play-area.jpg", alt: "" } },
        { name: "Sara", grade: "Grade 8", quote: "There's always something new to try, inside and outside the classroom.", image: { key: "images/elementary-students-event.jpg", alt: "" } },
        { name: "Youssef", grade: "Grade 4", quote: "I feel happy when I work with my friends on projects.", image: { key: "images/students-collaborative-learning.jpg", alt: "" } },
        { name: "Lina", grade: "Grade 10", quote: "The school helps me grow with confidence and curiosity.", image: { key: "images/family-sports-bench.jpg", alt: "" } },
        { name: "Adam", grade: "Grade 3", quote: "My favorite days are the ones with activities and games.", image: { key: "images/elementary-student-inflatable-play.jpg", alt: "" } },
        { name: "Nour", grade: "Grade 12", quote: "MHIS gives me space to learn, lead, and dream bigger.", image: { key: "images/student-school-event-smile.jpg", alt: "" } },
        { name: "Omar", grade: "Grade 5", quote: "I like sharing ideas and learning in a friendly community.", image: { key: "images/elementary-friends-play-area.jpg", alt: "" } },
        { name: "Maya", grade: "Grade 7", quote: "There are so many ways to be involved and make a difference.", image: { key: "images/students-community-heart-activity.jpg", alt: "" } },
      ],
    },
  },
  {
    id: "home-partners",
    type: "partnersMarquee",
    data: { ariaLabel: "Our partners", secondsPerLogo: 9 },
  },
  {
    id: "home-social-news",
    type: "socialNews",
    data: {},
  },
];

const baselineDocuments: Record<string, PageDocument> = {
  "/": {
    id: "home",
    slug: "/",
    title: "Home",
    template: "home",
    seo: { title: "Manaret Heliopolis International School | IB World School in Cairo" },
    sections: homeSections,
  },
};

export function normalizeCmsPath(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/** Returns null when a route has not yet been mapped to an editable document. */
export function getInitialPageDocument(path: string): PageDocument | null {
  const document = baselineDocuments[normalizeCmsPath(path)];
  return document ? structuredClone(document) : null;
}

export function listMappedPaths(): string[] {
  return Object.keys(baselineDocuments);
}

export function createBlankPageDocument(path: string): PageDocument {
  const route = cmsRoutes.find((entry) => entry.path === normalizeCmsPath(path));
  return {
    id: (route?.id ?? normalizeCmsPath(path).replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "")) || "page",
    slug: normalizeCmsPath(path),
    title: route?.label ?? "Untitled page",
    template: "standard",
    seo: { title: route?.label ?? "Untitled page" },
    sections: [],
  };
}
