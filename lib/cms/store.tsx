"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { uid } from "@/lib/cms/format";
import { createSection } from "@/lib/cms/sections";
import { seedData } from "@/lib/cms/seed";
import type {
  CmsData,
  CmsPage,
  CmsUser,
  CollectionKey,
  ContentStatus,
  MediaAsset,
  PageTemplate,
  Role,
  Session,
  WebsiteSettings,
} from "@/lib/cms/types";

const DB_KEY = "mhis.cms.v1";
const SESSION_KEY = "mhis.cms.session.v1";

export type Capability =
  | "pages:write"
  | "pages:delete"
  | "content:write"
  | "content:delete"
  | "media:write"
  | "settings:manage"
  | "users:manage";

export function roleCan(role: Role, capability: Capability): boolean {
  if (role === "super-admin") return true;
  if (role === "content-editor") {
    return capability === "pages:write" || capability === "content:write" || capability === "media:write";
  }
  return capability === "media:write";
}

export const roleLabels: Record<Role, string> = {
  "super-admin": "Super Admin",
  "content-editor": "Content Editor",
  "media-manager": "Media Manager",
};

export const demoAccounts = [
  { email: "admin@mhischool.net", password: "mhis-admin", name: "Amira Haddad", role: "super-admin" as Role },
  { email: "editor@mhischool.net", password: "mhis-editor", name: "Mariam Adel", role: "content-editor" as Role },
  { email: "media@mhischool.net", password: "mhis-media", name: "Youssef Kamal", role: "media-manager" as Role },
];

type Toast = {
  id: string;
  message: string;
  tone: "success" | "error" | "info";
};

type CmsContextValue = {
  db: CmsData;
  hydrated: boolean;
  session: Session | null;
  toasts: Toast[];
  can: (capability: Capability) => boolean;
  notify: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: string) => void;
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signOut: () => void;
  switchRole: (role: Role) => void;
  savePage: (page: CmsPage, options?: { publish?: boolean; snapshot?: boolean; note?: string; silent?: boolean }) => void;
  createPage: (template: PageTemplate) => CmsPage;
  duplicatePage: (pageId: string) => CmsPage | null;
  trashPage: (pageId: string) => void;
  restorePage: (pageId: string) => void;
  restoreVersion: (pageId: string, versionId: string) => CmsPage | null;
  saveRecord: <K extends CollectionKey>(key: K, record: CmsData[K][number]) => void;
  trashRecord: (key: CollectionKey, recordId: string) => void;
  restoreRecord: (key: CollectionKey, recordId: string) => void;
  updateSettings: (patch: Partial<WebsiteSettings>) => void;
  uploadMedia: (files: File[]) => Promise<number>;
  resetDemoData: () => void;
  searchAll: (query: string) => SearchResult[];
};

export type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  kind: string;
};

const CmsContext = createContext<CmsContextValue | null>(null);

const COLLECTION_LABELS: Record<CollectionKey, { singular: string; plural: string }> = {
  news: { singular: "news story", plural: "News" },
  events: { singular: "event", plural: "Events" },
  albums: { singular: "gallery album", plural: "Gallery" },
  staff: { singular: "staff profile", plural: "Staff" },
  jobs: { singular: "vacancy", plural: "Careers" },
  documents: { singular: "document", plural: "Documents" },
  media: { singular: "media file", plural: "Media Library" },
  users: { singular: "user", plural: "Users" },
};

const COLLECTION_ACTIVITY: Record<CollectionKey, "page" | "news" | "media" | "settings" | "event" | "auth"> = {
  news: "news",
  events: "event",
  albums: "media",
  staff: "page",
  jobs: "page",
  documents: "media",
  media: "media",
  users: "settings",
};

function cloneSeed(): CmsData {
  return JSON.parse(JSON.stringify(seedData)) as CmsData;
}

function recordName(record: unknown): string {
  if (!record || typeof record !== "object") return "content";
  const value = record as { title?: string; name?: string };
  return value.title || value.name || "Untitled";
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function dataUrlSize(dataUrl: string): number {
  const base64 = dataUrl.split(",")[1] ?? "";
  return Math.round((base64.length * 3) / 4);
}

type ProcessedFile = Pick<MediaAsset, "src" | "kind" | "size" | "dimensions"> & { alt: string };

async function processFile(file: File): Promise<ProcessedFile> {
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");

  if (isImage) {
    if (file.type === "image/svg+xml") {
      const src = await readFileAsDataUrl(file);
      return { src, kind: "image", size: file.size, dimensions: "Vector", alt: file.name.replace(/\.[^.]+$/, "") };
    }

    const original = URL.createObjectURL(file);
    try {
      const image = await loadImage(original);
      const maxDimension = 1600;
      const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
      const width = Math.round(image.width * scale);
      const height = Math.round(image.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      context.drawImage(image, 0, 0, width, height);
      const src = canvas.toDataURL("image/webp", 0.82);
      return {
        src,
        kind: "image",
        size: dataUrlSize(src),
        dimensions: `${width} × ${height}`,
        alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      };
    } finally {
      URL.revokeObjectURL(original);
    }
  }

  if (isVideo && file.size > 6 * 1024 * 1024) {
    throw new Error("Video files over 6 MB are too large for the local demo store.");
  }

  if (!isVideo && file.size > 2 * 1024 * 1024) {
    throw new Error("Documents over 2 MB are too large for the local demo store.");
  }

  const src = await readFileAsDataUrl(file);
  return {
    src,
    kind: isVideo ? "video" : "document",
    size: file.size,
    dimensions: undefined,
    alt: file.name.replace(/\.[^.]+$/, ""),
  };
}

const TEMPLATE_SECTIONS: Record<PageTemplate, ReturnType<typeof createSection>[]> = {
  standard: [createSection("hero")],
  programme: [createSection("hero"), createSection("rich-text")],
  landing: [createSection("hero"), createSection("cta")],
  "news-article": [createSection("hero"), createSection("rich-text")],
  event: [createSection("hero"), createSection("rich-text")],
  gallery: [createSection("hero"), createSection("gallery")],
};

export function CmsProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<CmsData>(() => cloneSeed());
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const storageWarned = useRef(false);

  useEffect(() => {
    setDb(readStorage<CmsData>(DB_KEY, cloneSeed()));
    setSession(readStorage<Session | null>(SESSION_KEY, null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch {
      if (!storageWarned.current) {
        storageWarned.current = true;
        setToasts((current) => [
          ...current,
          {
            id: uid("toast"),
            message:
              "Browser storage is full. Remove a few uploaded files or reset the demo data.",
            tone: "error",
          },
        ]);
      }
    }
  }, [db, hydrated]);

  const notify = useCallback((message: string, tone: Toast["tone"] = "success") => {
    const toast: Toast = { id: uid("toast"), message, tone };
    setToasts((current) => [...current.slice(-2), toast]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== toast.id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((toastId: string) => {
    setToasts((current) => current.filter((item) => item.id !== toastId));
  }, []);

  const addActivity = useCallback(
    (message: string, kind: "page" | "news" | "media" | "settings" | "event" | "auth", actor: string) => {
      const entry = { id: uid("activity"), message, actor, at: new Date().toISOString(), kind };
      setDb((current) => ({ ...current, activity: [entry, ...current.activity].slice(0, 30) }));
    },
    [],
  );

  const can = useCallback(
    (capability: Capability) => (session ? roleCan(session.role, capability) : false),
    [session],
  );

  const persistSession = useCallback((next: Session | null) => {
    setSession(next);
    try {
      if (next) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // A session that cannot be stored still works for this tab.
    }
  }, []);

  const signIn = useCallback(
    (email: string, password: string) => {
      const account = demoAccounts.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
      );

      if (!account) {
        return {
          ok: false,
          error: "Email or password not recognized. Use one of the demo accounts shown below.",
        };
      }

      const next: Session = { name: account.name, email: account.email, role: account.role };
      persistSession(next);
      addActivity("signed in to Content Studio", "auth", account.name);
      return { ok: true };
    },
    [addActivity, persistSession],
  );

  const signOut = useCallback(() => {
    if (session) {
      addActivity("signed out of Content Studio", "auth", session.name);
    }
    persistSession(null);
  }, [addActivity, persistSession, session]);

  const switchRole = useCallback(
    (role: Role) => {
      if (!session) return;
      persistSession({ ...session, role });
      notify(`Demo role switched to ${roleLabels[role]}.`, "info");
    },
    [notify, persistSession, session],
  );

  const savePage = useCallback(
    (page: CmsPage, options?: { publish?: boolean; snapshot?: boolean; note?: string; silent?: boolean }) => {
      const now = new Date().toISOString();
      const actor = session?.name ?? "MHIS Staff";
      const publishing = Boolean(options?.publish);
      const nextStatus: ContentStatus = publishing ? "published" : page.status;
      const snapshot = publishing || options?.snapshot;
      const nextPage: CmsPage = {
        ...page,
        status: nextStatus,
        updatedAt: now,
        updatedBy: actor,
        publishedAt: publishing ? now : page.publishedAt,
        versions: snapshot
          ? [
              {
                id: uid("ver"),
                savedAt: now,
                savedBy: actor,
                note: options?.note ?? (publishing ? "Published from Content Studio" : "Manual save"),
                title: page.title,
                sections: JSON.parse(JSON.stringify(page.sections)),
                seo: { ...page.seo },
              },
              ...page.versions,
            ].slice(0, 12)
          : page.versions,
      };

      setDb((current) => {
        const exists = current.pages.some((item) => item.id === page.id);
        const pages = exists
          ? current.pages.map((item) => (item.id === page.id ? nextPage : item))
          : [nextPage, ...current.pages];
        return {
          ...current,
          pages,
          settings: publishing
            ? { ...current.settings, lastPublishedAt: now }
            : current.settings,
        };
      });

      if (!options?.silent) {
        notify(publishing ? `“${page.title}” is live on the site.` : "Draft saved.");
        addActivity(
          publishing ? `published “${page.title}”` : `saved a draft of “${page.title}”`,
          "page",
          actor,
        );
      }
    },
    [addActivity, notify, session],
  );

  const createPage = useCallback(
    (template: PageTemplate) => {
      const now = new Date().toISOString();
      const templateTitle =
        template === "programme"
          ? "New Programme Page"
          : template === "landing"
            ? "New Landing Page"
            : template === "news-article"
              ? "New News Article"
              : template === "event"
                ? "New Event Page"
                : template === "gallery"
                  ? "New Gallery Page"
                  : "New Page";
      const newPage: CmsPage = {
        id: uid("page"),
        title: templateTitle,
        slug: `/new-page-${Math.floor(Math.random() * 900 + 100)}/`,
        template,
        status: "draft",
        summary: "",
        sections: TEMPLATE_SECTIONS[template].map((section) => ({ ...section, id: uid("section") })),
        seo: {
          metaTitle: templateTitle,
          metaDescription: "",
          ogImage: "",
          canonical: "",
          noIndex: false,
        },
        versions: [],
        createdAt: now,
        updatedAt: now,
        updatedBy: session?.name ?? "MHIS Staff",
      };
      setDb((current) => ({ ...current, pages: [newPage, ...current.pages] }));
      addActivity(`created “${newPage.title}” from the ${template} template`, "page", session?.name ?? "MHIS Staff");
      return newPage;
    },
    [addActivity, session],
  );

  const duplicatePage = useCallback(
    (pageId: string) => {
      const source = db.pages.find((page) => page.id === pageId);
      if (!source) return null;
      const now = new Date().toISOString();
      const copy: CmsPage = {
        ...JSON.parse(JSON.stringify(source)),
        id: uid("page"),
        title: `${source.title} (copy)`,
        slug: `${source.slug.replace(/\/$/, "")}-copy/`,
        status: "draft",
        versions: [],
        createdAt: now,
        updatedAt: now,
        updatedBy: session?.name ?? "MHIS Staff",
        publishedAt: undefined,
        deletedAt: undefined,
      };
      setDb((current) => ({ ...current, pages: [copy, ...current.pages] }));
      notify(`“${source.title}” duplicated as a draft.`);
      addActivity(`duplicated “${source.title}”`, "page", session?.name ?? "MHIS Staff");
      return copy;
    },
    [addActivity, db.pages, notify, session],
  );

  const setPageDeleted = useCallback(
    (pageId: string, deleted: boolean) => {
      const now = new Date().toISOString();
      const target = db.pages.find((page) => page.id === pageId);
      if (!target) return;
      setDb((current) => ({
        ...current,
        pages: current.pages.map((page) =>
          page.id === pageId
            ? {
                ...page,
                deletedAt: deleted ? now : undefined,
                updatedAt: now,
                updatedBy: session?.name ?? "MHIS Staff",
              }
            : page,
        ),
      }));
      notify(deleted ? `“${target.title}” moved to trash. It can be restored for 30 days.` : `“${target.title}” restored.`, deleted ? "info" : "success");
      addActivity(
        deleted ? `moved “${target.title}” to trash` : `restored “${target.title}”`,
        "page",
        session?.name ?? "MHIS Staff",
      );
    },
    [addActivity, db.pages, notify, session],
  );

  const trashPage = useCallback((pageId: string) => setPageDeleted(pageId, true), [setPageDeleted]);
  const restorePage = useCallback((pageId: string) => setPageDeleted(pageId, false), [setPageDeleted]);

  const restoreVersion = useCallback(
    (pageId: string, versionId: string) => {
      const page = db.pages.find((item) => item.id === pageId);
      const version = page?.versions.find((item) => item.id === versionId);
      if (!page || !version) return null;

      const now = new Date().toISOString();
      const restored: CmsPage = {
        ...page,
        title: version.title,
        sections: JSON.parse(JSON.stringify(version.sections)),
        seo: { ...version.seo },
        status: "draft",
        updatedAt: now,
        updatedBy: session?.name ?? "MHIS Staff",
        versions: [
          {
            id: uid("ver"),
            savedAt: now,
            savedBy: session?.name ?? "MHIS Staff",
            note: `Restored version from ${new Date(version.savedAt).toLocaleDateString("en-GB")}`,
            title: version.title,
            sections: JSON.parse(JSON.stringify(version.sections)),
            seo: { ...version.seo },
          },
          ...page.versions,
        ].slice(0, 12),
      };

      setDb((current) => ({
        ...current,
        pages: current.pages.map((item) => (item.id === pageId ? restored : item)),
      }));
      notify("Version restored as a draft. Review it, then publish when ready.");
      addActivity(`restored a previous version of “${page.title}”`, "page", session?.name ?? "MHIS Staff");
      return restored;
    },
    [addActivity, db.pages, notify, session],
  );

  const saveRecord = useCallback(
    <K extends CollectionKey>(key: K, record: CmsData[K][number]) => {
      const now = new Date().toISOString();
      const actor = session?.name ?? "MHIS Staff";
      setDb((current) => {
        const items = current[key] as Array<{ id: string; updatedAt?: string }>;
        const exists = items.some((item) => item.id === record.id);
        const nextRecord = { ...record, updatedAt: now };
        const nextItems = exists
          ? items.map((item) => (item.id === record.id ? nextRecord : item))
          : [nextRecord, ...items];
        return { ...current, [key]: nextItems } as CmsData;
      });
      notify(`“${recordName(record)}” saved.`);
      addActivity(
        `${key === "media" ? "updated media" : `saved ${COLLECTION_LABELS[key].singular}`} “${recordName(record)}”`,
        COLLECTION_ACTIVITY[key],
        actor,
      );
    },
    [addActivity, notify, session],
  );

  const setRecordDeleted = useCallback(
    (key: CollectionKey, recordId: string, deleted: boolean) => {
      const now = new Date().toISOString();
      const items = db[key] as Array<{ id: string; title?: string; name?: string; deletedAt?: string }>;
      const target = items.find((item) => item.id === recordId);
      if (!target) return;
      setDb((current) => {
        const currentItems = current[key] as Array<{ id: string; deletedAt?: string }>;
        return {
          ...current,
          [key]: currentItems.map((item) =>
            item.id === recordId ? { ...item, deletedAt: deleted ? now : undefined } : item,
          ),
        } as CmsData;
      });
      const name = target.title || target.name || "item";
      notify(
        deleted
          ? `“${name}” moved to trash. It can be restored for 30 days.`
          : `“${name}” restored.`,
        deleted ? "info" : "success",
      );
      addActivity(
        deleted ? `moved “${name}” to trash` : `restored “${name}”`,
        COLLECTION_ACTIVITY[key],
        session?.name ?? "MHIS Staff",
      );
    },
    [addActivity, db, notify, session],
  );

  const trashRecord = useCallback(
    (key: CollectionKey, recordId: string) => setRecordDeleted(key, recordId, true),
    [setRecordDeleted],
  );

  const restoreRecord = useCallback(
    (key: CollectionKey, recordId: string) => setRecordDeleted(key, recordId, false),
    [setRecordDeleted],
  );

  const updateSettings = useCallback(
    (patch: Partial<WebsiteSettings>) => {
      setDb((current) => ({ ...current, settings: { ...current.settings, ...patch } }));
      addActivity("updated Website settings", "settings", session?.name ?? "MHIS Staff");
      notify("Website settings saved.");
    },
    [addActivity, notify, session],
  );

  const uploadMedia = useCallback(
    async (files: File[]) => {
      if (!files.length) return 0;
      let added = 0;
      const failures: string[] = [];

      for (const file of files) {
        try {
          const processed = await processFile(file);
          const asset: MediaAsset = {
            id: uid("media"),
            name: file.name,
            src: processed.src,
            alt: processed.alt,
            kind: processed.kind,
            size: processed.size,
            dimensions: processed.dimensions,
            tags: [],
            uploadedAt: new Date().toISOString(),
          };
          setDb((current) => ({ ...current, media: [asset, ...current.media] }));
          added += 1;
        } catch (error) {
          failures.push(error instanceof Error ? error.message : "Upload failed");
        }
      }

      if (added > 0) {
        notify(`${added} file${added === 1 ? "" : "s"} added to the Media Library.`);
        addActivity(
          `uploaded ${added} file${added === 1 ? "" : "s"} to the Media Library`,
          "media",
          session?.name ?? "MHIS Staff",
        );
      }
      if (failures.length > 0) {
        notify(failures[0], "error");
      }
      return added;
    },
    [addActivity, notify, session],
  );

  const resetDemoData = useCallback(() => {
    setDb(cloneSeed());
    notify("Demo content reset to its original state.", "info");
  }, [notify]);

  const searchAll = useCallback(
    (query: string): SearchResult[] => {
      const normalized = query.trim().toLowerCase();
      if (!normalized) return [];
      const results: SearchResult[] = [];

      for (const page of db.pages.filter((item) => !item.deletedAt)) {
        if (
          page.title.toLowerCase().includes(normalized) ||
          page.slug.toLowerCase().includes(normalized) ||
          page.summary.toLowerCase().includes(normalized)
        ) {
          results.push({
            id: page.id,
            title: page.title,
            subtitle: page.slug,
            href: `/admin/pages/${page.id}`,
            kind: "Page",
          });
        }
      }

      for (const post of db.news.filter((item) => !item.deletedAt)) {
        if (post.title.toLowerCase().includes(normalized) || post.category.toLowerCase().includes(normalized)) {
          results.push({
            id: post.id,
            title: post.title,
            subtitle: `${post.category} · News`,
            href: `/admin/news/?edit=${post.id}`,
            kind: "News",
          });
        }
      }

      for (const event of db.events.filter((item) => !item.deletedAt)) {
        if (event.title.toLowerCase().includes(normalized) || event.location.toLowerCase().includes(normalized)) {
          results.push({
            id: event.id,
            title: event.title,
            subtitle: `${event.location} · Event`,
            href: `/admin/events/?edit=${event.id}`,
            kind: "Event",
          });
        }
      }

      for (const asset of db.media.filter((item) => !item.deletedAt)) {
        if (
          asset.name.toLowerCase().includes(normalized) ||
          asset.tags.some((tag) => tag.toLowerCase().includes(normalized))
        ) {
          results.push({
            id: asset.id,
            title: asset.name,
            subtitle: "Media Library",
            href: `/admin/media/?edit=${asset.id}`,
            kind: "Media",
          });
        }
      }

      for (const person of db.staff.filter((item) => !item.deletedAt)) {
        if (person.name.toLowerCase().includes(normalized) || person.title.toLowerCase().includes(normalized)) {
          results.push({
            id: person.id,
            title: person.name,
            subtitle: `${person.title} · Staff`,
            href: `/admin/staff/?edit=${person.id}`,
            kind: "Staff",
          });
        }
      }

      return results.slice(0, 14);
    },
    [db],
  );

  const value = useMemo<CmsContextValue>(
    () => ({
      db,
      hydrated,
      session,
      toasts,
      can,
      notify,
      dismissToast,
      signIn,
      signOut,
      switchRole,
      savePage,
      createPage,
      duplicatePage,
      trashPage,
      restorePage,
      restoreVersion,
      saveRecord,
      trashRecord,
      restoreRecord,
      updateSettings,
      uploadMedia,
      resetDemoData,
      searchAll,
    }),
    [
      db,
      hydrated,
      session,
      toasts,
      can,
      notify,
      dismissToast,
      signIn,
      signOut,
      switchRole,
      savePage,
      createPage,
      duplicatePage,
      trashPage,
      restorePage,
      restoreVersion,
      saveRecord,
      trashRecord,
      restoreRecord,
      updateSettings,
      uploadMedia,
      resetDemoData,
      searchAll,
    ],
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsContextValue {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error("useCms must be used inside CmsProvider");
  }
  return context;
}

export function useCurrentUser(): CmsUser | null {
  const { db, session } = useCms();
  if (!session) return null;
  return db.users.find((user) => user.email.toLowerCase() === session.email.toLowerCase()) ?? null;
}
