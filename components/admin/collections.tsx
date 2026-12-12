"use client";

/* eslint-disable @next/next/no-img-element */

import type { ReactNode } from "react";

import { formatBytes, formatDate, formatTime, initials, relativeTime, slugify, uid } from "@/lib/cms/format";
import { roleLabels } from "@/lib/cms/store";
import type { Album, CmsDocument, CmsEvent, CmsUser, Job, NewsPost, StaffMember } from "@/lib/cms/types";
import { Badge, StatusBadge } from "@/components/admin/StatusBadge";
import { mediaUrl } from "@/lib/media";
import type { CollectionConfig } from "@/components/admin/CollectionWorkspace";

const today = () => new Date().toISOString().slice(0, 10);

const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

const departmentOptions = [
  { value: "Leadership", label: "Leadership" },
  { value: "Academics", label: "Academics" },
  { value: "Elementary", label: "Elementary School" },
  { value: "Middle School", label: "Middle School" },
  { value: "High School", label: "High School" },
  { value: "Admissions", label: "Admissions" },
  { value: "Student Support", label: "Student Support" },
  { value: "Communications", label: "Communications & Marketing" },
  { value: "Athletics", label: "Athletics & Activities" },
  { value: "Operations", label: "Operations" },
];

function RowMain({
  thumb,
  leading,
  title,
  sub,
}: {
  thumb?: string;
  leading?: ReactNode;
  title: string;
  sub?: string;
}) {
  return (
    <div className="cms-table__main">
      {thumb ? (
        <span className="cms-table__thumb">
          <img src={mediaUrl(thumb ?? "")} alt="" loading="lazy" />
        </span>
      ) : null}
      {leading}
      <span className="cms-table__stack">
        <span className="cms-table__title">{title}</span>
        {sub ? <span className="cms-table__sub">{sub}</span> : null}
      </span>
    </div>
  );
}

function UpdatedCell({ value, by }: { value: string; by?: string }) {
  return (
    <span className="cms-table__stack">
      <span>{relativeTime(value)}</span>
      {by ? <span className="cms-table__sub">{by}</span> : null}
    </span>
  );
}

export const newsConfig: CollectionConfig<"news"> = {
  key: "news",
  eyebrow: "Content",
  title: "News",
  singular: "news story",
  addLabel: "New story",
  description:
    "Stories from across the school — classroom inquiry, athletics, the arts, and community life. Published stories appear on the News & Stories pages.",
  note: "News stories use the public News template. Write a clear excerpt, choose a strong cover image, and publish when the story is ready for families.",
  searchPlaceholder: "Search by title, category, author, or excerpt…",
  icon: "news",
  capability: "content:write",
  fields: [
    { key: "title", label: "Story title", type: "text", required: true, full: true, placeholder: "A clear, specific headline" },
    {
      key: "slug",
      label: "URL path",
      type: "text",
      full: true,
      hint: "Leave blank to build a path from the title. Must be unique on the public site.",
      placeholder: "/connect/news-stories/story-title/",
    },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "Academics", label: "Academics" },
        { value: "Admissions", label: "Admissions" },
        { value: "Athletics", label: "Athletics" },
        { value: "Arts", label: "Arts" },
        { value: "Community", label: "Community" },
        { value: "High School", label: "High School" },
        { value: "School Life", label: "School Life" },
        { value: "University Guidance", label: "University Guidance" },
      ],
    },
    { key: "date", label: "Publish date", type: "date", required: true },
    { key: "author", label: "Author", type: "text", required: true, placeholder: "Name shown on the story" },
    { key: "status", label: "Status", type: "select", options: statusOptions },
    { key: "cover", label: "Cover image", type: "image", full: true, hint: "Used on the story page and in listing cards." },
    {
      key: "excerpt",
      label: "Excerpt",
      type: "textarea",
      full: true,
      required: true,
      rows: 3,
      hint: "One or two sentences used on the News & Stories listing.",
      placeholder: "A short summary that invites the reader in.",
    },
    { key: "body", label: "Story body", type: "richtext", full: true, required: true },
    {
      key: "gallery",
      label: "Story gallery",
      type: "image-list",
      full: true,
      hint: "Optional images shown beneath the story.",
    },
  ],
  columns: [
    {
      label: "Story",
      render: (record: NewsPost) => <RowMain thumb={record.cover} title={record.title} sub={record.slug} />,
    },
    { label: "Category", render: (record: NewsPost) => <Badge tone="neutral">{record.category}</Badge> },
    { label: "Date", render: (record: NewsPost) => formatDate(record.date) },
    { label: "Status", render: (record: NewsPost) => <StatusBadge status={record.status} /> },
    {
      label: "Updated",
      render: (record: NewsPost) => <UpdatedCell value={record.updatedAt} by={record.author} />,
    },
  ],
  tabs: [
    { key: "published", label: "Published", test: (record) => record.status === "published" },
    { key: "draft", label: "Drafts", test: (record) => record.status === "draft" },
    { key: "archived", label: "Archived", test: (record) => record.status === "archived" },
  ],
  search: (record) => [record.title, record.slug, record.category, record.author, record.excerpt].join(" "),
  label: (record) => record.title || "Untitled story",
  subtitle: (record) => `${record.category} · ${formatDate(record.date)}`,
  sort: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
  create: (actor) => ({
    id: uid("news"),
    title: "Untitled news story",
    slug: "",
    category: "Community",
    date: today(),
    author: actor,
    excerpt: "",
    body: "",
    cover: "",
    gallery: [],
    status: "draft",
    updatedAt: new Date().toISOString(),
  }),
  normalize: (record) => {
    const path = record.slug.trim() || `connect/news-stories/${slugify(record.title)}`;
    return { ...record, slug: `/${path.replace(/^\/+|\/+$/g, "")}/` };
  },
  emptyTitle: "No news stories yet",
  emptyBody: "Create the first story and publish it when the copy and imagery are ready.",
};

export const eventsConfig: CollectionConfig<"events"> = {
  key: "events",
  eyebrow: "Content",
  title: "Events",
  singular: "event",
  addLabel: "New event",
  description:
    "Open days, concerts, assemblies, and community gatherings. Upcoming events feed the public calendar and homepage event listings.",
  note: "Give families the details they need: date, time, location, and a clear description. Link any documents, such as permission forms or programmes.",
  searchPlaceholder: "Search by title, location, or description…",
  icon: "calendar",
  capability: "content:write",
  fields: [
    { key: "title", label: "Event title", type: "text", required: true, full: true, placeholder: "What is happening?" },
    { key: "date", label: "Date", type: "date", required: true },
    { key: "time", label: "Start time", type: "time", required: true },
    { key: "location", label: "Location", type: "text", required: true, placeholder: "MHIS Auditorium" },
    { key: "status", label: "Status", type: "select", options: statusOptions },
    { key: "cover", label: "Cover image", type: "image", full: true },
    {
      key: "description",
      label: "Description",
      type: "textarea",
      full: true,
      required: true,
      rows: 5,
      hint: "What families should know before they arrive.",
    },
    {
      key: "documents",
      label: "Linked documents",
      type: "document-list",
      full: true,
      hint: "Optional documents from the library, such as programmes or forms.",
    },
  ],
  columns: [
    {
      label: "Event",
      render: (record: CmsEvent) => <RowMain thumb={record.cover} title={record.title} sub={record.location} />,
    },
    {
      label: "Date & time",
      render: (record: CmsEvent) => (
        <span className="cms-table__stack">
          <span>{formatDate(record.date)}</span>
          <span className="cms-table__sub">{formatTime(record.time)}</span>
        </span>
      ),
    },
    {
      label: "Documents",
      render: (record: CmsEvent) => (
        <Badge tone={record.documents.length ? "accent" : "neutral"}>
          {record.documents.length ? `${record.documents.length} linked` : "None"}
        </Badge>
      ),
    },
    { label: "Status", render: (record: CmsEvent) => <StatusBadge status={record.status} /> },
    { label: "Updated", render: (record: CmsEvent) => <UpdatedCell value={record.updatedAt} /> },
  ],
  tabs: [
    { key: "published", label: "Published", test: (record) => record.status === "published" },
    { key: "draft", label: "Drafts", test: (record) => record.status === "draft" },
    { key: "archived", label: "Archived", test: (record) => record.status === "archived" },
  ],
  search: (record) => [record.title, record.location, record.description].join(" "),
  label: (record) => record.title || "Untitled event",
  subtitle: (record) => `${formatDate(record.date)} · ${record.location}`,
  sort: (a, b) => a.date.localeCompare(b.date),
  create: () => ({
    id: uid("event"),
    title: "Untitled event",
    date: today(),
    time: "09:00",
    location: "",
    cover: "",
    description: "",
    documents: [],
    status: "draft",
    updatedAt: new Date().toISOString(),
  }),
  emptyTitle: "No events scheduled",
  emptyBody: "Add the next open day, concert, or assembly so families can plan ahead.",
};

export const albumsConfig: CollectionConfig<"albums"> = {
  key: "albums",
  eyebrow: "Content",
  title: "Gallery",
  singular: "gallery album",
  addLabel: "New album",
  description:
    "Photo albums from school life, athletics, the arts, and community events. Albums appear in the public gallery with captions and alt text.",
  note: "Add alt text for every photo so the gallery works for screen readers. Drag-free ordering uses the arrow controls on each photo.",
  searchPlaceholder: "Search album titles…",
  icon: "image",
  capability: "content:write",
  fields: [
    { key: "title", label: "Album title", type: "text", required: true, full: true, placeholder: "Campus Life" },
    { key: "date", label: "Album date", type: "date", required: true },
    { key: "status", label: "Status", type: "select", options: statusOptions },
    { key: "cover", label: "Cover image", type: "image", full: true, hint: "Shown on the gallery index." },
    { key: "photos", label: "Photos", type: "album-photos", full: true },
  ],
  columns: [
    {
      label: "Album",
      render: (record: Album) => <RowMain thumb={record.cover} title={record.title} sub={formatDate(record.date)} />,
    },
    {
      label: "Photos",
      render: (record: Album) => <Badge tone={record.photos.length ? "accent" : "neutral"}>{record.photos.length}</Badge>,
    },
    { label: "Date", render: (record: Album) => formatDate(record.date) },
    { label: "Status", render: (record: Album) => <StatusBadge status={record.status} /> },
    { label: "Updated", render: (record: Album) => <UpdatedCell value={record.updatedAt} /> },
  ],
  tabs: [
    { key: "published", label: "Published", test: (record) => record.status === "published" },
    { key: "draft", label: "Drafts", test: (record) => record.status === "draft" },
    { key: "archived", label: "Archived", test: (record) => record.status === "archived" },
  ],
  search: (record) => record.title,
  label: (record) => record.title || "Untitled album",
  subtitle: (record) => `${record.photos.length} photos · ${formatDate(record.date)}`,
  sort: (a, b) => b.date.localeCompare(a.date),
  create: () => ({
    id: uid("album"),
    title: "Untitled album",
    date: today(),
    cover: "",
    photos: [],
    status: "draft",
    updatedAt: new Date().toISOString(),
  }),
  emptyTitle: "No albums yet",
  emptyBody: "Create an album, add photos with alt text, and publish it to the public gallery.",
};

export const staffConfig: CollectionConfig<"staff"> = {
  key: "staff",
  eyebrow: "People",
  title: "Staff",
  singular: "staff profile",
  addLabel: "New staff profile",
  description:
    "Leadership and faculty profiles shown on the public staff directory. Keep names, roles, departments, and biographies current.",
  note: "Profiles are published individually. Draft profiles stay hidden from the public directory until you publish them.",
  searchPlaceholder: "Search by name, role, department, or email…",
  icon: "users",
  capability: "content:write",
  fields: [
    { key: "name", label: "Full name", type: "text", required: true, placeholder: "First and last name" },
    { key: "title", label: "Role / title", type: "text", required: true, placeholder: "Head of School" },
    { key: "department", label: "Department", type: "select", options: departmentOptions },
    { key: "email", label: "Email", type: "email", placeholder: "name@mhischool.net" },
    { key: "status", label: "Status", type: "select", options: statusOptions },
    { key: "photo", label: "Portrait", type: "image", full: true, hint: "A clear, recent head-and-shoulders photo works best." },
    { key: "bio", label: "Biography", type: "richtext", full: true },
  ],
  columns: [
    {
      label: "Name",
      render: (record: StaffMember) => <RowMain thumb={record.photo} title={record.name} sub={record.title} />,
    },
    { label: "Department", render: (record: StaffMember) => <Badge tone="neutral">{record.department}</Badge> },
    { label: "Email", render: (record: StaffMember) => <span className="cms-table__muted">{record.email || "—"}</span> },
    { label: "Status", render: (record: StaffMember) => <StatusBadge status={record.status} /> },
    { label: "Updated", render: (record: StaffMember) => <UpdatedCell value={record.updatedAt} /> },
  ],
  tabs: [
    { key: "published", label: "Published", test: (record) => record.status === "published" },
    { key: "draft", label: "Drafts", test: (record) => record.status === "draft" },
    { key: "archived", label: "Archived", test: (record) => record.status === "archived" },
  ],
  search: (record) => [record.name, record.title, record.department, record.email].join(" "),
  label: (record) => record.name || "Unnamed profile",
  subtitle: (record) => `${record.title} · ${record.department}`,
  sort: (a, b) => a.name.localeCompare(b.name),
  create: () => ({
    id: uid("staff"),
    name: "New staff member",
    title: "",
    department: "Academics",
    photo: "",
    bio: "",
    email: "",
    status: "draft",
    updatedAt: new Date().toISOString(),
  }),
  emptyTitle: "No staff profiles yet",
  emptyBody: "Add leadership and faculty profiles for the public staff directory.",
};

export const jobsConfig: CollectionConfig<"jobs"> = {
  key: "jobs",
  eyebrow: "People",
  title: "Careers",
  singular: "vacancy",
  addLabel: "New vacancy",
  description:
    "Teaching and operational vacancies listed on the Careers page. Closed vacancies stay in the archive but leave the public listings.",
  note: "Vacancies are either open or closed. An open vacancy appears on the Careers page with its deadline and application details.",
  searchPlaceholder: "Search by title, department, or type…",
  icon: "briefcase",
  capability: "content:write",
  fields: [
    { key: "title", label: "Vacancy title", type: "text", required: true, full: true, placeholder: "High School Mathematics Teacher" },
    { key: "department", label: "Department", type: "select", options: departmentOptions },
    {
      key: "type",
      label: "Contract type",
      type: "select",
      options: [
        { value: "Full-time", label: "Full-time" },
        { value: "Part-time", label: "Part-time" },
        { value: "Contract", label: "Contract" },
        { value: "Temporary", label: "Temporary" },
      ],
    },
    { key: "deadline", label: "Application deadline", type: "date" },
    {
      key: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "open", label: "Open" },
        { value: "closed", label: "Closed" },
      ],
    },
    {
      key: "description",
      label: "Role description",
      type: "richtext",
      full: true,
      required: true,
      hint: "Describe the role, the programme, and what a strong candidate brings.",
    },
  ],
  columns: [
    {
      label: "Vacancy",
      render: (record: Job) => <RowMain title={record.title} sub={record.department} />,
    },
    { label: "Type", render: (record: Job) => <Badge tone="neutral">{record.type}</Badge> },
    { label: "Deadline", render: (record: Job) => formatDate(record.deadline) },
    { label: "Status", render: (record: Job) => <StatusBadge status={record.status} /> },
    { label: "Updated", render: (record: Job) => <UpdatedCell value={record.updatedAt} /> },
  ],
  tabs: [
    { key: "open", label: "Open", test: (record) => record.status === "open" },
    { key: "closed", label: "Closed", test: (record) => record.status === "closed" },
  ],
  search: (record) => [record.title, record.department, record.type].join(" "),
  label: (record) => record.title || "Untitled vacancy",
  subtitle: (record) => `${record.department} · ${record.type}`,
  sort: (a, b) => a.deadline.localeCompare(b.deadline),
  create: () => ({
    id: uid("job"),
    title: "Untitled vacancy",
    department: "Academics",
    type: "Full-time",
    description: "",
    deadline: today(),
    status: "open",
    updatedAt: new Date().toISOString(),
  }),
  emptyTitle: "No vacancies",
  emptyBody: "Create a vacancy when the school is recruiting for a role.",
};

export const documentsConfig: CollectionConfig<"documents"> = {
  key: "documents",
  eyebrow: "Resources",
  title: "Documents",
  singular: "document",
  addLabel: "New document",
  description:
    "Policies, handbooks, guides, and forms available to families. Documents can be linked from pages, events, and the public resource library.",
  note: "This demo stores document metadata only. Upload the file to the Media Library, then paste its URL here, or enter a public link.",
  searchPlaceholder: "Search by title, category, filename, or tag…",
  icon: "folder",
  capability: "content:write",
  fields: [
    { key: "title", label: "Document title", type: "text", required: true, full: true, placeholder: "Parent Handbook" },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "School", label: "School" },
        { value: "Admissions", label: "Admissions" },
        { value: "Safeguarding", label: "Safeguarding" },
        { value: "Community", label: "Community" },
        { value: "Governance", label: "Governance" },
        { value: "Policies", label: "Policies" },
        { value: "Forms", label: "Forms" },
        { value: "Academic", label: "Academic" },
      ],
    },
    { key: "fileName", label: "File name", type: "text", required: true, placeholder: "parent-handbook.pdf" },
    {
      key: "fileType",
      label: "File type",
      type: "select",
      options: [
        { value: "PDF", label: "PDF" },
        { value: "DOCX", label: "Word document" },
        { value: "XLSX", label: "Spreadsheet" },
        { value: "PPTX", label: "Presentation" },
        { value: "TXT", label: "Plain text" },
      ],
    },
    {
      key: "size",
      label: "File size (bytes)",
      type: "number",
      hint: "Stored in bytes. The interface displays a friendly size.",
    },
    {
      key: "url",
      label: "File URL",
      type: "url",
      full: true,
      placeholder: "https://… or /documents/…",
      hint: "A direct link to the file, or a media library path.",
    },
    { key: "tags", label: "Tags", type: "tags", full: true, hint: "Help people find related documents." },
  ],
  columns: [
    {
      label: "Document",
      render: (record: CmsDocument) => <RowMain title={record.title} sub={record.fileName} />,
    },
    { label: "Category", render: (record: CmsDocument) => <Badge tone="neutral">{record.category}</Badge> },
    {
      label: "File",
      render: (record: CmsDocument) => (
        <span className="cms-table__stack">
          <span>{record.fileType}</span>
          <span className="cms-table__sub">{formatBytes(record.size)}</span>
        </span>
      ),
    },
    {
      label: "Tags",
      render: (record: CmsDocument) =>
        record.tags.length ? (
          <span className="cms-table__sub">{record.tags.slice(0, 3).join(", ")}</span>
        ) : (
          <span className="cms-table__muted">—</span>
        ),
    },
    { label: "Updated", render: (record: CmsDocument) => <UpdatedCell value={record.updatedAt} /> },
  ],
  search: (record) => [record.title, record.category, record.fileName, ...record.tags].join(" "),
  label: (record) => record.title || "Untitled document",
  subtitle: (record) => `${record.category} · ${record.fileType}`,
  sort: (a, b) => a.title.localeCompare(b.title),
  create: () => ({
    id: uid("doc"),
    title: "Untitled document",
    category: "School",
    fileName: "",
    fileType: "PDF",
    size: 0,
    url: "",
    tags: [],
    updatedAt: new Date().toISOString(),
  }),
  emptyTitle: "No documents yet",
  emptyBody: "Add the policies, handbooks, and forms families ask for most.",
};

export const usersConfig: CollectionConfig<"users"> = {
  key: "users",
  eyebrow: "System",
  title: "Users & roles",
  singular: "user",
  addLabel: "Invite user",
  description:
    "Demo accounts and role assignments for Content Studio. Roles decide which modules a person can open and change.",
  note: "This is a role-based demo. The three seeded accounts can sign in immediately; invited users appear in the list but do not have a password until a real auth provider is connected.",
  searchPlaceholder: "Search by name, email, or role…",
  icon: "userCog",
  capability: "users:manage",
  deleteCapability: "users:manage",
  fields: [
    { key: "name", label: "Full name", type: "text", required: true, full: true },
    { key: "email", label: "Email address", type: "email", required: true, full: true, placeholder: "name@mhischool.net" },
    {
      key: "role",
      label: "Role",
      type: "select",
      options: [
        { value: "super-admin", label: "Super Admin" },
        { value: "content-editor", label: "Content Editor" },
        { value: "media-manager", label: "Media Manager" },
      ],
      hint: "Super Admin manages everything. Content Editor writes content but cannot delete. Media Manager works only in the Media Library.",
    },
    {
      key: "state",
      label: "Account state",
      type: "select",
      options: [
        { value: "active", label: "Active" },
        { value: "invited", label: "Invited" },
        { value: "suspended", label: "Suspended" },
      ],
    },
  ],
  columns: [
    {
      label: "User",
      render: (record: CmsUser) => (
        <RowMain leading={<span className="cms-avatar">{initials(record.name)}</span>} title={record.name} sub={record.email} />
      ),
    },
    {
      label: "Role",
      render: (record: CmsUser) => (
        <Badge tone={record.role === "super-admin" ? "accent" : record.role === "media-manager" ? "warning" : "neutral"}>
          {roleLabels[record.role]}
        </Badge>
      ),
    },
    { label: "State", render: (record: CmsUser) => <StatusBadge status={record.state} /> },
    {
      label: "Last active",
      render: (record: CmsUser) =>
        record.lastActive ? relativeTime(record.lastActive) : <span className="cms-table__muted">Never signed in</span>,
    },
    { label: "Updated", render: (record: CmsUser) => <UpdatedCell value={record.updatedAt} /> },
  ],
  tabs: [
    { key: "active", label: "Active", test: (record) => record.state === "active" },
    { key: "invited", label: "Invited", test: (record) => record.state === "invited" },
    { key: "suspended", label: "Suspended", test: (record) => record.state === "suspended" },
  ],
  search: (record) => [record.name, record.email, roleLabels[record.role], record.state].join(" "),
  label: (record) => record.name || "Unnamed user",
  subtitle: (record) => `${roleLabels[record.role]} · ${record.state}`,
  sort: (a, b) => a.name.localeCompare(b.name),
  create: () => ({
    id: uid("user"),
    name: "New user",
    email: "",
    role: "content-editor",
    state: "invited",
    lastActive: "",
    updatedAt: new Date().toISOString(),
  }),
  protectDelete: (record, actorEmail) => Boolean(actorEmail) && record.email.toLowerCase() === actorEmail?.toLowerCase(),
  emptyTitle: "No users yet",
  emptyBody: "Invite a colleague and assign the role they need.",
};
