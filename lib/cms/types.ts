export type Role = "super-admin" | "content-editor" | "media-manager";

export type ContentStatus = "draft" | "published" | "archived";

export type PageTemplate =
  | "standard"
  | "programme"
  | "landing"
  | "news-article"
  | "event"
  | "gallery";

export type SectionType =
  | "hero"
  | "rich-text"
  | "image-text"
  | "stats"
  | "features"
  | "tabs"
  | "accordion"
  | "gallery"
  | "video"
  | "documents"
  | "cta"
  | "staff-grid"
  | "latest-news"
  | "open-positions";

export type SectionItem = {
  id: string;
  title: string;
  description?: string;
  value?: string;
  body?: string;
  image?: string;
  href?: string;
};

export type PageSection = {
  id: string;
  type: SectionType;
  variant: string;
  title: string;
  subtitle?: string;
  body?: string;
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: SectionItem[];
};

export type SeoFields = {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  canonical: string;
  noIndex: boolean;
};

export type PageVersion = {
  id: string;
  savedAt: string;
  savedBy: string;
  note: string;
  title: string;
  sections: PageSection[];
  seo: SeoFields;
};

export type CmsPage = {
  id: string;
  title: string;
  slug: string;
  template: PageTemplate;
  status: ContentStatus;
  summary: string;
  sections: PageSection[];
  seo: SeoFields;
  versions: PageVersion[];
  createdAt: string;
  updatedAt: string;
  updatedBy: string;
  publishedAt?: string;
  deletedAt?: string;
};

export type NewsPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  body: string;
  cover: string;
  gallery: string[];
  status: ContentStatus;
  updatedAt: string;
  deletedAt?: string;
};

export type CmsEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  cover: string;
  description: string;
  documents: string[];
  status: ContentStatus;
  updatedAt: string;
  deletedAt?: string;
};

export type AlbumPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

export type Album = {
  id: string;
  title: string;
  date: string;
  cover: string;
  photos: AlbumPhoto[];
  status: ContentStatus;
  updatedAt: string;
  deletedAt?: string;
};

export type StaffMember = {
  id: string;
  name: string;
  title: string;
  department: string;
  photo: string;
  bio: string;
  email: string;
  status: ContentStatus;
  updatedAt: string;
  deletedAt?: string;
};

export type Job = {
  id: string;
  title: string;
  department: string;
  type: string;
  description: string;
  deadline: string;
  status: "open" | "closed";
  updatedAt: string;
  deletedAt?: string;
};

export type CmsDocument = {
  id: string;
  title: string;
  category: string;
  fileName: string;
  fileType: string;
  size: number;
  url: string;
  tags: string[];
  updatedAt: string;
  deletedAt?: string;
};

export type MediaKind = "image" | "document" | "video";

export type MediaAsset = {
  id: string;
  name: string;
  src: string;
  alt: string;
  kind: MediaKind;
  size: number;
  dimensions?: string;
  tags: string[];
  uploadedAt: string;
  deletedAt?: string;
};

export type WebsiteSettings = {
  schoolName: string;
  shortName: string;
  tagline: string;
  email: string;
  phonePrimary: string;
  phoneSecondary: string;
  address: string;
  mapEmbed: string;
  hours: { id: string; days: string; time: string }[];
  social: { id: string; label: string; href: string }[];
  accreditations: string[];
  lastPublishedAt: string;
};

export type CmsUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  state: "active" | "invited" | "suspended";
  lastActive: string;
  updatedAt: string;
  deletedAt?: string;
};

export type ActivityKind = "page" | "news" | "media" | "settings" | "auth" | "event";

export type ActivityEntry = {
  id: string;
  message: string;
  actor: string;
  at: string;
  kind: ActivityKind;
};

export type Session = {
  name: string;
  email: string;
  role: Role;
};

export type CmsData = {
  pages: CmsPage[];
  news: NewsPost[];
  events: CmsEvent[];
  albums: Album[];
  staff: StaffMember[];
  jobs: Job[];
  documents: CmsDocument[];
  media: MediaAsset[];
  users: CmsUser[];
  settings: WebsiteSettings;
  activity: ActivityEntry[];
};

export type CollectionKey =
  | "news"
  | "events"
  | "albums"
  | "staff"
  | "jobs"
  | "documents"
  | "media"
  | "users";
