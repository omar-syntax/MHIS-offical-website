import { uid } from "@/lib/cms/format";
import type { PageSection, SectionItem, SectionType } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

export type SectionDefinition = {
  type: SectionType;
  label: string;
  description: string;
  group: "Opening" | "Story" | "Evidence" | "Media" | "Action" | "Dynamic";
  variants: string[];
  content: string;
};

export const SECTION_CATALOG: readonly SectionDefinition[] = [
  {
    type: "hero",
    label: "Hero",
    description: "Full-bleed opening image with the page title and one clear action.",
    group: "Opening",
    variants: ["full-screen", "centered", "split"],
    content: "Title, subtitle, background image, CTA",
  },
  {
    type: "rich-text",
    label: "Rich Text",
    description: "A prose block for the main body of the page.",
    group: "Story",
    variants: ["narrow", "wide", "two-column"],
    content: "Formatted body copy",
  },
  {
    type: "image-text",
    label: "Image + Text",
    description: "A photograph paired with a heading, paragraphs, and an optional link.",
    group: "Story",
    variants: ["image-left", "image-right", "image-top"],
    content: "Title, body, image, CTA",
  },
  {
    type: "stats",
    label: "Stats Row",
    description: "A short row of figures that give the page credibility at a glance.",
    group: "Evidence",
    variants: ["light", "dark", "accent"],
    content: "Repeatable figure + label",
  },
  {
    type: "features",
    label: "Features Grid",
    description: "A grid of short, parallel ideas or offerings.",
    group: "Evidence",
    variants: ["2-col", "3-col", "4-col"],
    content: "Repeatable title + description",
  },
  {
    type: "tabs",
    label: "Tabs Block",
    description: "Switch between related bodies of content without leaving the page.",
    group: "Story",
    variants: ["horizontal", "vertical"],
    content: "Repeatable label + body",
  },
  {
    type: "accordion",
    label: "Accordion",
    description: "Progressive disclosure for processes, policies, and long answers.",
    group: "Story",
    variants: ["default", "compact"],
    content: "Repeatable question + answer",
  },
  {
    type: "gallery",
    label: "Image Gallery",
    description: "A grid of photographs with captions.",
    group: "Media",
    variants: ["grid", "masonry", "carousel"],
    content: "Images + captions",
  },
  {
    type: "video",
    label: "Video Section",
    description: "An embedded YouTube or Vimeo film with a poster frame.",
    group: "Media",
    variants: ["full-width", "contained"],
    content: "Video URL + poster image",
  },
  {
    type: "documents",
    label: "Documents List",
    description: "Downloadable handbooks, policies, and forms from the Documents manager.",
    group: "Action",
    variants: ["default", "compact"],
    content: "Repeatable document",
  },
  {
    type: "cta",
    label: "CTA Banner",
    description: "A closing prompt that points visitors to one next step.",
    group: "Action",
    variants: ["light", "dark", "accent"],
    content: "Title, subtitle, button",
  },
  {
    type: "staff-grid",
    label: "Staff Grid",
    description: "Pulls people from the Staff manager into a grid or list.",
    group: "Dynamic",
    variants: ["grid", "list"],
    content: "From Staff manager",
  },
  {
    type: "latest-news",
    label: "Latest News",
    description: "The most recent published stories, updated automatically.",
    group: "Dynamic",
    variants: ["3-col", "2-col-featured"],
    content: "Count + category filter",
  },
  {
    type: "open-positions",
    label: "Open Positions",
    description: "Live vacancies from the Careers manager.",
    group: "Dynamic",
    variants: ["card-list", "table"],
    content: "Department filter",
  },
];

const byType = new Map(SECTION_CATALOG.map((definition) => [definition.type, definition]));

export function sectionDefinition(type: SectionType): SectionDefinition {
  return byType.get(type) ?? SECTION_CATALOG[0];
}

export function sectionLabel(type: SectionType): string {
  return sectionDefinition(type).label;
}

function item(partial: Partial<SectionItem>): SectionItem {
  return {
    id: uid("item"),
    title: partial.title ?? "New item",
    description: partial.description,
    value: partial.value,
    body: partial.body,
    image: partial.image,
    href: partial.href,
  };
}

export function createSection(type: SectionType): PageSection {
  const definition = sectionDefinition(type);
  const base: PageSection = {
    id: uid("section"),
    type,
    variant: definition.variants[0],
    title: "",
    subtitle: "",
    body: "",
    image: "",
    ctaLabel: "",
    ctaHref: "",
    items: [],
  };

  switch (type) {
    case "hero":
      return {
        ...base,
        title: "A page title that carries the section",
        subtitle: "One supporting sentence that explains why this page matters.",
        image: mediaUrl("/images/student-school-event-smile.jpg"),
        ctaLabel: "Learn more",
        ctaHref: "/join/admissions/",
      };
    case "rich-text":
      return {
        ...base,
        title: "A heading for the body of the page",
        body:
          "<p>Write the main story here. Keep paragraphs short enough to scan, and lead with the fact a family came to find.</p><p>Add context, people, and proof rather than adjectives.</p>",
      };
    case "image-text":
      return {
        ...base,
        title: "A story told in two halves",
        body:
          "<p>Pair one decisive photograph with the words that explain it. This section works best when the image carries as much of the message as the copy.</p>",
        image: mediaUrl("/images/student-ice-cream-event.jpg"),
        ctaLabel: "Read more",
        ctaHref: "/explore/our-school/",
      };
    case "stats":
      return {
        ...base,
        title: "MHIS at a glance",
        items: [
          item({ value: "2016", title: "Founded" }),
          item({ value: "3", title: "IB programmes" }),
          item({ value: "3–18", title: "Ages served" }),
        ],
      };
    case "features":
      return {
        ...base,
        title: "What makes the experience different",
        items: [
          item({
            title: "An IB continuum",
            description: "One coherent learning journey from the early years through the Diploma Programme.",
          }),
          item({
            title: "A global community",
            description: "Students from across Cairo and the world learning in one inclusive school.",
          }),
          item({
            title: "Learning beyond the room",
            description: "Service, athletics, trips, and the arts sit inside the academic week, not beside it.",
          }),
        ],
      };
    case "tabs":
      return {
        ...base,
        title: "Explore the programme",
        items: [
          item({
            title: "Subjects",
            body: "<p>Describe the subject offer and how it builds across the year.</p>",
          }),
          item({
            title: "Approach",
            body: "<p>Explain how the programme teaches, not only what it covers.</p>",
          }),
          item({
            title: "Outcomes",
            body: "<p>Show where learners go next and how the school knows it worked.</p>",
          }),
        ],
      };
    case "accordion":
      return {
        ...base,
        title: "Questions families ask",
        items: [
          item({
            title: "How does the application process work?",
            body: "<p>Walk through the steps in plain language, then link to the full admissions page.</p>",
          }),
          item({
            title: "When should we apply?",
            body: "<p>Name the window and the one date a family should not miss.</p>",
          }),
        ],
      };
    case "gallery":
      return {
        ...base,
        title: "A look inside the school",
        items: [
          item({ image: mediaUrl("/images/elementary-students-play-area.jpg"), description: "Learning in the elementary years" }),
          item({ image: mediaUrl("/images/students-community-heart-activity.jpg"), description: "Languages and diversity" }),
          item({ image: mediaUrl("/images/elementary-ball-pit-play.jpg"), description: "Campus life" }),
        ],
      };
    case "video":
      return {
        ...base,
        title: "See the campus",
        subtitle: "A short film made with the MHIS community.",
        image: mediaUrl("/images/students-sports-bench.png"),
        ctaHref: "",
      };
    case "documents":
      return {
        ...base,
        title: "Documents and handbooks",
        items: [
          item({ title: "School profile", description: "PDF · 1.2 MB" }),
          item({ title: "Admissions guide", description: "PDF · 840 KB" }),
        ],
      };
    case "cta":
      return {
        ...base,
        title: "Ready to see MHIS for yourself?",
        subtitle: "Book a campus visit and meet the people who will teach your child.",
        ctaLabel: "Book a visit",
        ctaHref: "/connect/contact/",
      };
    case "staff-grid":
      return {
        ...base,
        title: "The people behind the school",
        subtitle: "A leadership team with deep international-school experience.",
      };
    case "latest-news":
      return {
        ...base,
        title: "Latest from MHIS",
      };
    case "open-positions":
      return {
        ...base,
        title: "Open positions",
        subtitle: "Join a faculty that is committed to student-centred, international learning.",
      };
    default:
      return base;
  }
}

export function createBlankItem(type: SectionType): SectionItem {
  switch (type) {
    case "stats":
      return item({ value: "00", title: "Label" });
    case "gallery":
      return item({ image: mediaUrl("/images/student-school-event-smile.jpg"), description: "Photo caption" });
    default:
      return item({ title: "New item", description: "Add a short description." });
  }
}
