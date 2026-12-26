export type LocaleCode = "en";

export type MediaKind = "image" | "video" | "document" | "other";

export type MediaRef = {
  /** Canonical R2 object key (preferred). */
  key: string;
  /** Optional CDN URL (derived from key in app code/config). */
  url?: string;
  alt?: string;
  kind?: MediaKind;
  mimeType?: string;
  width?: number;
  height?: number;
  size?: number;
  /** Optional human label for admin UI. */
  label?: string;
};

export type LinkRef = {
  label: string;
  href: string;
  external?: boolean;
  /** Optional style hint mapped by existing UI components. */
  variant?: "primary" | "secondary" | "text";
};

export type RichTextValue = string;

export type SeoFields = {
  title: string;
  description?: string;
  ogImage?: MediaRef;
  canonicalPath?: string;
  noIndex?: boolean;
};

export type SectionSettings = {
  hidden?: boolean;
  anchorId?: string;
  /** Approved visual variant key (mapped by component). */
  variant?: string;
};

export type SectionInstance<TType extends string = string, TData = Record<string, unknown>> = {
  id: string;
  type: TType;
  data: TData;
  settings?: SectionSettings;
};

export type PageTemplate =
  | "home"
  | "standard"
  | "section-landing"
  | "news-index"
  | "news-article"
  | "contact"
  | "search"
  | "utility";

export type PageDocument = {
  id: string;
  slug: string; // route path, e.g. /explore/our-school/
  title: string;
  template: PageTemplate;
  seo: SeoFields;
  sections: SectionInstance[];
  /** Optional page-level hero/intro fields for templates that need them. */
  summary?: string;
  updatedAt?: string;
  updatedBy?: string;
};

export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  children?: NavigationItem[];
};

export type HeaderAction = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  styleKey?: string;
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon?: "facebook" | "linkedin" | "instagram" | "youtube" | "x" | "portal";
};

export type FooterLinkGroup = {
  id: string;
  label: string;
  links: LinkRef[];
};

export type SiteSettings = {
  schoolName: string;
  shortName: string;
  tagline?: string;
  logo?: MediaRef;
  contact: {
    address: string;
    phone: string;
    phoneAlt?: string;
    admissionsPhone?: string;
    email: string;
    admissionsEmail?: string;
    mapHref?: string;
  };
  officeHours: Array<{ id: string; label: string; value: string }>;
  socialLinks: SocialLink[];
  seoDefaults: SeoFields;
};

export type GlobalContent = {
  siteSettings: SiteSettings;
  navigation: {
    primary: NavigationItem[];
    headerActions: HeaderAction[];
    footerGroups: FooterLinkGroup[];
    footerUtilityLinks: LinkRef[];
  };
};

export type RevisionMeta = {
  id: string;
  createdAt: string;
  createdBy: string;
  note?: string;
  kind: "draft-save" | "publish" | "restore";
};

export type DraftPublishedBundle<T> = {
  draft: T;
  published: T | null;
  draftUpdatedAt?: string;
  publishedAt?: string;
  draftUpdatedBy?: string;
  publishedBy?: string;
  revision?: number;
};

/** Editor field schema (used by sidebar/validation; renderer-agnostic). */
export type FieldSchema =
  | { kind: "text"; key: string; label: string; required?: boolean; placeholder?: string; multiline?: boolean }
  | { kind: "richText"; key: string; label: string; required?: boolean }
  | { kind: "number"; key: string; label: string; min?: number; max?: number }
  | { kind: "boolean"; key: string; label: string }
  | { kind: "select"; key: string; label: string; options: Array<{ label: string; value: string }>; required?: boolean }
  | { kind: "media"; key: string; label: string; mediaKinds?: MediaKind[]; required?: boolean }
  | { kind: "link"; key: string; label: string; required?: boolean }
  | { kind: "list"; key: string; label: string; itemLabel?: string; minItems?: number; maxItems?: number; itemFields: FieldSchema[] };

export type SectionSchema = {
  fields: FieldSchema[];
};

export type RegistrySectionDefinition<TType extends string = string, TData = Record<string, unknown>> = {
  type: TType;
  label: string;
  category: "Hero" | "Content" | "Media" | "Navigation" | "CTA" | "News" | "Global";
  description: string;
  schema: SectionSchema;
  defaults: TData;
  /** Key used by editor/public renderer map (actual React component binding). */
  rendererKey: string;
};
