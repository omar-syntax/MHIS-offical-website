import type { FieldSchema, RegistrySectionDefinition } from "./types";

const text = (key: string, label: string, required = false, multiline = false): FieldSchema => ({
  kind: "text",
  key,
  label,
  required,
  multiline,
});
const richText = (key: string, label: string, required = false): FieldSchema => ({
  kind: "richText",
  key,
  label,
  required,
});
const numberField = (key: string, label: string, min?: number, max?: number): FieldSchema => ({
  kind: "number",
  key,
  label,
  min,
  max,
});
const booleanField = (key: string, label: string): FieldSchema => ({
  kind: "boolean",
  key,
  label,
});
const media = (
  key: string,
  label: string,
  mediaKinds: Array<"image" | "video" | "document" | "other"> = ["image"],
  required = false,
): FieldSchema => ({ kind: "media", key, label, mediaKinds, required });
const select = (
  key: string,
  label: string,
  options: Array<{ label: string; value: string }>,
  required = false,
): FieldSchema => ({ kind: "select", key, label, options, required });
const list = (
  key: string,
  label: string,
  itemFields: FieldSchema[],
  itemLabel?: string,
  minItems?: number,
): FieldSchema => ({ kind: "list", key, label, itemFields, itemLabel, minItems });

const toneOptions = [
  { label: "Brand", value: "bg-brand" },
  { label: "Brand soft", value: "bg-brand-soft" },
  { label: "Brand wash", value: "bg-brand-wash" },
];
const diamondVariantOptions = [
  { label: "Red", value: "red" },
  { label: "Yellow", value: "yellow" },
  { label: "Green", value: "green" },
  { label: "Blue", value: "blue" },
];

/**
 * Single source of truth for editable sections.
 * Every `rendererKey` maps to a real React renderer in
 * `components/cms-editor/CmsSectionRenderer.tsx`. No schema field exists
 * unless the corresponding renderer actually consumes it.
 */
export const sectionRegistry = {
  heroVideo: {
    type: "heroVideo",
    label: "Video Hero",
    category: "Hero",
    description: "Full-width hero with poster image and optional background video.",
    schema: {
      fields: [
        text("ariaLabel", "Section label", true),
        media("poster", "Poster image", ["image"], true),
        media("video", "Background video", ["video"]),
      ],
    },
    defaults: {
      ariaLabel: "Manaret Heliopolis International School",
      poster: { key: "images/students-sports-bench.png", alt: "" },
      video: { key: "videos/mhis-video.mp4" },
    },
    rendererKey: "HomepageHero",
  },
  introText: {
    type: "introText",
    label: "Intro Text",
    category: "Content",
    description: "Centered welcome heading and supporting text.",
    schema: {
      fields: [
        text("eyebrow", "Eyebrow", true),
        text("title", "Heading", true),
        richText("body", "Body", true),
      ],
    },
    defaults: {
      eyebrow: "Welcome to",
      title: "Manaret Heliopolis International School",
      body: "MHIS is an IB World School in Nasr City, Cairo.",
    },
    rendererKey: "HomepageIntro",
  },
  factsGrid: {
    type: "factsGrid",
    label: "Facts & Figures",
    category: "Content",
    description: "Heading and diamond fact carousel.",
    schema: {
      fields: [
        text("eyebrow", "Eyebrow", true),
        text("title", "Heading", true),
        list(
          "items",
          "Facts",
          [
            text("title", "Title", true),
            text("titleLines", "Display lines (one per line)", true, true),
            text("description", "Description"),
            select("icon", "Icon", [
              { label: "School", value: "school" },
              { label: "Students", value: "students" },
              { label: "Graduation", value: "graduation" },
              { label: "Inquiry", value: "inquiry" },
              { label: "Pathways", value: "pathways" },
              { label: "Globe (IB)", value: "globe" },
              { label: "Location", value: "location" },
              { label: "Community", value: "community" },
              { label: "Partnership", value: "partnership" },
              { label: "Leadership", value: "leadership" },
              { label: "Growth", value: "growth" },
              { label: "Impact", value: "impact" },
              { label: "Activities", value: "activities" },
              { label: "Service", value: "service" },
              { label: "Balance", value: "balance" },
              { label: "Events", value: "events" },
              { label: "Heart", value: "heart" },
              { label: "Health", value: "health" },
              { label: "Money", value: "money" },
              { label: "Savings", value: "savings" },
              { label: "City", value: "city" },
              { label: "Flight", value: "flight" },
              { label: "Backpack", value: "backpack" },
              { label: "Robot", value: "robot" },
              { label: "Jersey", value: "jersey" },
              { label: "Lantern", value: "lantern" },
            ]),
            media("image", "Image", ["image"]),
            text("href", "Link"),
            select("tone", "Tone", toneOptions),
          ],
          "Fact",
          1,
        ),
      ],
    },
    defaults: {
      eyebrow: "Discover MHIS",
      title: "MHIS at a Glance",
      items: [
        {
          title: "IB World School",
          titleLines: "IB\nWORLD\nSCHOOL",
          description: "Offering the PYP, MYP, and Diploma Programme",
          icon: "globe",
          image: { key: "images/early-years-group-activity.jpg", alt: "" },
          href: "/learn/ib/",
          tone: "bg-brand",
        },
      ],
    },
    rendererKey: "FactsAndFigures",
  },
  schoolExperience: {
    type: "schoolExperience",
    label: "School Experience Tabs",
    category: "Content",
    description: "Tabbed school experience categories with images.",
    schema: {
      fields: [
        text("eyebrow", "Eyebrow", true),
        text("title", "Heading", true),
        list(
          "items",
          "Categories",
          [
            text("id", "Stable ID", true),
            text("label", "Tab label", true),
            text("description", "Description", false, true),
            media("image", "Image", ["image"], true),
            text("href", "Link"),
            select("variant", "Button tone", [
              { label: "Yellow", value: "yellow" },
              { label: "Red", value: "red" },
              { label: "Green", value: "green" },
            ]),
          ],
          "Category",
          1,
        ),
      ],
    },
    defaults: {
      eyebrow: "The MHIS",
      title: "School Experience",
      items: [
        {
          id: "learning",
          label: "Learning",
          description: "MHIS offers the IB PYP, MYP, and Diploma Programme.",
          image: { key: "images/elementary-student-play-area.jpg", alt: "" },
          href: "/learn/",
          variant: "yellow",
        },
      ],
    },
    rendererKey: "SchoolExperience",
  },
  campusSlideshow: {
    type: "campusSlideshow",
    label: "Campus Slideshow",
    category: "Media",
    description: "Full-width campus slideshow with captions and virtual tour button.",
    schema: {
      fields: [
        text("ariaLabel", "Section label", true),
        list(
          "items",
          "Slides",
          [
            text("title", "Title", true),
            text("description", "Description", false, true),
            media("image", "Image", ["image"], true),
            text("alt", "Alt text"),
            select("accentClassName", "Caption accent", toneOptions),
          ],
          "Slide",
          1,
        ),
      ],
    },
    defaults: {
      ariaLabel: "Our Campus",
      items: [
        {
          title: "Welcome to MHIS",
          description: "A school community in Nasr City, Cairo.",
          image: { key: "images/mhis-campus-exterior.jpg", alt: "" },
          alt: "The Manaret Heliopolis International School campus",
          accentClassName: "bg-brand",
        },
      ],
    },
    rendererKey: "CampusSlideshow",
  },
  activityTiles: {
    type: "activityTiles",
    label: "Athletics & Activities",
    category: "Content",
    description: "Heading and staggered activity tiles.",
    schema: {
      fields: [
        text("title", "Heading", true),
        text("subtitle", "Subtitle"),
        list(
          "items",
          "Tiles",
          [
            text("title", "Title", true),
            text("description", "Description"),
            media("image", "Image", ["image"], true),
            text("href", "Link"),
            booleanField("video", "Display as video tile"),
          ],
          "Tile",
          1,
        ),
      ],
    },
    defaults: {
      title: "Athletics & Activities",
      subtitle: "Beyond the Classroom",
      items: [
        {
          title: "After School Activities",
          description: "English, Arabic, French, and German learning opportunities",
          image: { key: "images/elementary-building-blocks.jpg", alt: "" },
          href: "/experience/activities/",
          video: false,
        },
      ],
    },
    rendererKey: "AthleticsActivities",
  },
  testimonials: {
    type: "testimonials",
    label: "Testimonials",
    category: "Content",
    description: "Community testimonial carousel.",
    schema: {
      fields: [
        text("title", "Heading", true),
        text("subtitle", "Subtitle"),
        list(
          "items",
          "Testimonials",
          [
            text("name", "Name", true),
            text("grade", "Grade / role"),
            text("quote", "Quote", true, true),
            media("image", "Image", ["image"], true),
          ],
          "Testimonial",
          1,
        ),
      ],
    },
    defaults: {
      title: "Testimonials",
      subtitle: "Hear from our community",
      items: [
        {
          name: "Mina",
          grade: "Grade 6",
          quote: "I like how my teachers make learning feel like an adventure.",
          image: { key: "images/elementary-student-play-area.jpg", alt: "" },
        },
      ],
    },
    rendererKey: "Testimonials",
  },
  partnersMarquee: {
    type: "partnersMarquee",
    label: "Partners Marquee",
    category: "Media",
    description: "Scrolling accreditation and partner logos.",
    schema: {
      fields: [
        text("ariaLabel", "Section label", true),
        numberField("secondsPerLogo", "Seconds per logo", 2, 60),
      ],
    },
    defaults: { ariaLabel: "Our partners", secondsPerLogo: 9 },
    rendererKey: "PartnersMarquee",
  },
  socialNews: {
    type: "socialNews",
    label: "Social & News Panel",
    category: "News",
    description: "Official social links and published news overlay.",
    schema: { fields: [] },
    defaults: {},
    rendererKey: "HomeSocialNews",
  },
  newsStoriesGrid: {
    type: "newsStoriesGrid",
    label: "News Stories Grid",
    category: "News",
    description: "Published news stories from the news feed.",
    schema: {
      fields: [
        text("title", "Heading", true),
        text("titleId", "Heading ID", true),
        text("moreLabel", "More link label"),
        text("moreHref", "More link destination"),
      ],
    },
    defaults: {
      title: "School News",
      titleId: "school-news-title",
      moreLabel: "View all news",
      moreHref: "/connect/news-stories/",
    },
    rendererKey: "NewsStoriesGridSection",
  },
  imageFeatureRow: {
    type: "imageFeatureRow",
    label: "Image Feature Row",
    category: "Content",
    description: "Two-column image and text feature row.",
    schema: {
      fields: [
        text("title", "Heading", true),
        richText("description", "Description", true),
        text("cardTitle", "Card title", true),
        text("cardDescription", "Card description"),
        text("cardLink", "Card link label", true),
        text("href", "Card destination", true),
        media("image", "Image", ["image"], true),
        booleanField("reverse", "Reverse columns"),
        booleanField("patterned", "Patterned background"),
        select("cardTone", "Card tone", [
          { label: "Green", value: "green" },
          { label: "Red", value: "red" },
          { label: "Yellow", value: "yellow" },
        ]),
        select("dividerTone", "Divider tone", [
          { label: "Brand", value: "brand" },
          { label: "Soft", value: "soft" },
        ]),
      ],
    },
    defaults: {
      title: "Discover MHIS",
      description: "Add a description for this feature.",
      cardTitle: "Explore",
      cardDescription: "",
      cardLink: "Learn more",
      href: "/explore/",
      image: { key: "images/mhis-campus-exterior.jpg", alt: "" },
      reverse: false,
      patterned: false,
      cardTone: "green",
      dividerTone: "brand",
    },
    rendererKey: "ImageFeatureRow",
  },
  imageNavigationGrid: {
    type: "imageNavigationGrid",
    label: "Image Navigation Grid",
    category: "Navigation",
    description: "Grid of image cards with diamond navigation buttons.",
    schema: {
      fields: [
        text("ariaLabel", "Section label", true),
        list(
          "items",
          "Cards",
          [
            text("title", "Title", true),
            text("href", "Destination", true),
            media("image", "Image", ["image"], true),
            text("alt", "Alt text"),
            select("variant", "Button tone", diamondVariantOptions),
          ],
          "Card",
          1,
        ),
      ],
    },
    defaults: {
      ariaLabel: "Explore MHIS",
      items: [
        {
          title: "Our School",
          href: "/explore/our-school/",
          image: { key: "images/mhis-campus-exterior.jpg", alt: "" },
          alt: "MHIS campus",
          variant: "yellow",
        },
      ],
    },
    rendererKey: "ImageNavigationGrid",
  },
  accordion: {
    type: "accordion",
    label: "Accordion",
    category: "Content",
    description: "Expandable questions or details.",
    schema: {
      fields: [
        text("ariaLabel", "Section label", true),
        text("idPrefix", "Stable ID prefix", true),
        list(
          "items",
          "Items",
          [text("id", "Stable ID", true), text("title", "Title", true), richText("content", "Answer", true)],
          "Item",
          1,
        ),
      ],
    },
    defaults: {
      ariaLabel: "Frequently asked questions",
      idPrefix: "cms-accordion",
      items: [{ id: "item-1", title: "Question", content: "Answer" }],
    },
    rendererKey: "AccordionSection",
  },
  responsiveTabs: {
    type: "responsiveTabs",
    label: "Content Tabs",
    category: "Content",
    description: "Responsive tabbed text content.",
    schema: {
      fields: [
        text("title", "Heading", true),
        text("ariaLabel", "Section label", true),
        list(
          "items",
          "Tabs",
          [text("id", "Stable ID", true), text("title", "Tab label", true), richText("content", "Content", true)],
          "Tab",
          1,
        ),
      ],
    },
    defaults: {
      title: "Our Programmes",
      ariaLabel: "Our programmes",
      items: [{ id: "tab-1", title: "Overview", content: "Add tab content." }],
    },
    rendererKey: "ResponsiveContentTabs",
  },
  promotionCards: {
    type: "promotionCards",
    label: "Promotion Cards",
    category: "CTA",
    description: "Image cards with diamond call-to-action buttons.",
    schema: {
      fields: [
        text("ariaLabel", "Section label", true),
        list(
          "items",
          "Cards",
          [
            text("title", "Title", true),
            text("href", "Destination", true),
            media("image", "Image", ["image"], true),
            select("variant", "Button tone", diamondVariantOptions),
            text("imageAlt", "Alt text"),
          ],
          "Card",
          1,
        ),
      ],
    },
    defaults: {
      ariaLabel: "Discover more",
      items: [
        {
          title: "Admissions",
          href: "/join/admissions/",
          image: { key: "images/mhis-campus-exterior.jpg", alt: "" },
          variant: "red",
          imageAlt: "MHIS campus",
        },
      ],
    },
    rendererKey: "PromotionCards",
  },
} as const satisfies Record<string, RegistrySectionDefinition>;

export type SectionType = keyof typeof sectionRegistry;
export type SectionRegistry = typeof sectionRegistry;

export function getSectionDefinition(type: string) {
  return (sectionRegistry as Record<string, RegistrySectionDefinition | undefined>)[type];
}

export function listSectionDefinitions() {
  return Object.values(sectionRegistry);
}
