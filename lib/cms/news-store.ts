import { randomUUID } from "crypto";
import { getServerFirebaseServices } from "@/lib/firebase/admin";
import { CMS_SITE_ID, normalizeDocumentId } from "./firestore";

export type NewsStatus = "draft" | "published" | "archived";

export type NewsRecord = {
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
  status: NewsStatus;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
  updatedBy?: string;
};

export type NewsInput = Omit<NewsRecord, "id" | "createdAt" | "updatedAt" | "publishedAt"> & {
  id?: string;
};

function nowIso() {
  return new Date().toISOString();
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function collectionPath() {
  return `sites/${CMS_SITE_ID}/news`;
}

function normalize(input: NewsInput, existing?: NewsRecord): NewsRecord {
  const timestamp = nowIso();
  const title = input.title.trim();
  const slug = slugify(input.slug || title) || `news-${Date.now().toString(36)}`;
  const status = input.status ?? "draft";
  const publishedAt =
    status === "published"
      ? existing?.publishedAt ?? timestamp
      : status === "draft"
        ? null
        : existing?.publishedAt ?? null;

  return {
    id: normalizeDocumentId(input.id || existing?.id || randomUUID()) || randomUUID(),
    title,
    slug,
    category: input.category.trim() || "School News",
    date: input.date || timestamp.slice(0, 10),
    author: input.author.trim() || "MHIS",
    excerpt: input.excerpt.trim(),
    body: input.body.trim(),
    cover: input.cover.trim(),
    gallery: (input.gallery ?? []).map((item) => item.trim()).filter(Boolean),
    status,
    featured: Boolean(input.featured),
    seoTitle: input.seoTitle?.trim() || undefined,
    seoDescription: input.seoDescription?.trim() || undefined,
    createdAt: existing?.createdAt ?? timestamp,
    updatedAt: timestamp,
    publishedAt,
    updatedBy: input.updatedBy,
  };
}

export async function listNewsRecords(): Promise<NewsRecord[]> {
  const services = getServerFirebaseServices();
  if (!services) return [];
  const snap = await services.firestore.collection(collectionPath()).orderBy("updatedAt", "desc").get();
  return snap.docs.map((doc) => doc.data() as NewsRecord);
}

export async function listPublishedNewsRecords(): Promise<NewsRecord[]> {
  const records = await listNewsRecords();
  return records
    .filter((record) => record.status === "published")
    .sort((a, b) => (b.date || b.updatedAt).localeCompare(a.date || a.updatedAt));
}

export async function getNewsRecord(id: string): Promise<NewsRecord | null> {
  const services = getServerFirebaseServices();
  if (!services) return null;
  const snap = await services.firestore.collection(collectionPath()).doc(normalizeDocumentId(id)).get();
  return snap.exists ? (snap.data() as NewsRecord) : null;
}

export async function saveNewsRecord(input: NewsInput): Promise<NewsRecord> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Firebase is not configured.");
  const id = normalizeDocumentId(input.id || "") || "";
  const existing = id ? await getNewsRecord(id) : null;
  const record = normalize(input, existing ?? undefined);
  await services.firestore.collection(collectionPath()).doc(record.id).set(record, { merge: false });
  return record;
}

export async function deleteNewsRecord(id: string): Promise<void> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Firebase is not configured.");
  await services.firestore.collection(collectionPath()).doc(normalizeDocumentId(id)).delete();
}
