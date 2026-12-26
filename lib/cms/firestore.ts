import type { DraftPublishedBundle, GlobalContent, PageDocument, PageTemplate, SectionInstance, SeoFields } from "./types";

export const CMS_SITE_ID = "mhis" as const;
export const FIRESTORE_DEFAULT_DATABASE_ID = "(default)" as const;
export const PAGE_SECTION_CHUNK_SIZE = 4;

export type CmsFirestoreConfig = {
  projectId: string;
  databaseId: string;
  siteId: string;
  clientEmail: string;
  privateKey: string;
  emulatorHost?: string;
};

export type CmsFirestoreConfigState = {
  configured: boolean;
  missing: string[];
};

export type CmsValidationIssue = {
  path: string;
  code: string;
  message: string;
};

export type CmsValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; issues: CmsValidationIssue[] };

export type CmsContentVersion = {
  contentVersion: number;
  updatedAt: string;
  updatedBy: string;
};

export type CmsPageCoreRecord = {
  siteId: string;
  pageId: string;
  slug: string;
  title: string;
  template: PageTemplate;
  seo: SeoFields;
  summary?: string;
  draftRevisionId: string | null;
  publishedRevisionId: string | null;
  draftChunkCount: number;
  publishedChunkCount: number;
} & CmsContentVersion;

export type CmsPageSectionChunkRecord = {
  siteId: string;
  pageId: string;
  variant: "draft" | "published";
  chunkIndex: number;
  sections: SectionInstance[];
  revisionId: string;
} & CmsContentVersion;

export type CmsGlobalCoreRecord = {
  siteId: string;
  documentId: "global";
  navigation: GlobalContent["navigation"];
  siteSettings: GlobalContent["siteSettings"];
  draftRevisionId: string | null;
  publishedRevisionId: string | null;
} & CmsContentVersion;

export type CmsRevisionRecord = {
  siteId: string;
  revisionId: string;
  scope: "page" | "global";
  targetId: string;
  kind: "draft-save" | "publish" | "restore";
  baseRevisionId?: string;
  note?: string;
  chunkCount: number;
} & CmsContentVersion;

export type CmsPublishingMetadataRecord = {
  siteId: string;
  targetScope: "page" | "global";
  targetId: string;
  lastPublishedRevisionId: string | null;
  lastPublishedAt: string | null;
  lastPublishedBy: string | null;
  lastErrorCode?: string;
  lastErrorMessage?: string;
} & CmsContentVersion;

export type CmsPageBundle = DraftPublishedBundle<PageDocument>;
export type CmsGlobalBundle = DraftPublishedBundle<GlobalContent>;

export type CmsFirestoreDocumentMap = {
  pageCore: CmsPageCoreRecord;
  pageChunk: CmsPageSectionChunkRecord;
  globalCore: CmsGlobalCoreRecord;
  revision: CmsRevisionRecord;
  publishingMetadata: CmsPublishingMetadataRecord;
};

export type CmsContentStoreErrorCode =
  | "CMS_FIRESTORE_NOT_CONFIGURED"
  | "CMS_CONFLICT"
  | "CMS_VALIDATION_FAILED"
  | "CMS_NOT_FOUND"
  | "CMS_UNAVAILABLE";

export class CmsContentStoreError extends Error {
  constructor(
    public readonly code: CmsContentStoreErrorCode,
    message: string,
    public readonly details: Record<string, unknown> = {},
  ) {
    super(message);
    this.name = "CmsContentStoreError";
  }
}

export type CmsRevisionTarget = { scope: "page"; pageId: string } | { scope: "global"; targetId: "global" };

export type CmsContentStore = {
  readonly kind: "configured" | "unconfigured";
  readonly config: CmsFirestoreConfigState;
  getPageBundle(pageId: string): Promise<CmsPageBundle | null>;
  savePageDraft(pageId: string, bundle: CmsPageBundle, expectedVersion: number): Promise<CmsPageCoreRecord>;
  publishPage(pageId: string, bundle: CmsPageBundle, expectedVersion: number, note?: string): Promise<CmsPageCoreRecord>;
  restorePageRevision(pageId: string, revisionId: string, expectedVersion: number): Promise<CmsPageCoreRecord>;
  getGlobalBundle(): Promise<CmsGlobalBundle | null>;
  saveGlobalDraft(bundle: CmsGlobalBundle, expectedVersion: number): Promise<CmsGlobalCoreRecord>;
  publishGlobal(bundle: CmsGlobalBundle, expectedVersion: number, note?: string): Promise<CmsGlobalCoreRecord>;
  listRevisions(target: CmsRevisionTarget, limit?: number): Promise<CmsRevisionRecord[]>;
};

export function parseCmsFirestoreConfigFromEnv(env: Record<string, string | undefined>): CmsFirestoreConfigState {
  const missing: string[] = [];
  if (!env.CMS_FIRESTORE_PROJECT_ID) missing.push("CMS_FIRESTORE_PROJECT_ID");
  if (!env.CMS_FIRESTORE_CLIENT_EMAIL) missing.push("CMS_FIRESTORE_CLIENT_EMAIL");
  if (!env.CMS_FIRESTORE_PRIVATE_KEY) missing.push("CMS_FIRESTORE_PRIVATE_KEY");
  return { configured: missing.length === 0, missing };
}

export function createCmsFirestoreConfig(env: Record<string, string | undefined>): CmsFirestoreConfig | null {
  const state = parseCmsFirestoreConfigFromEnv(env);
  if (!state.configured) return null;
  return {
    projectId: env.CMS_FIRESTORE_PROJECT_ID!,
    databaseId: env.CMS_FIRESTORE_DATABASE_ID || FIRESTORE_DEFAULT_DATABASE_ID,
    siteId: env.CMS_SITE_ID || CMS_SITE_ID,
    clientEmail: env.CMS_FIRESTORE_CLIENT_EMAIL!,
    privateKey: env.CMS_FIRESTORE_PRIVATE_KEY!.replace(/\\n/g, "\n"),
    emulatorHost: env.CMS_FIRESTORE_EMULATOR_HOST?.trim() || undefined,
  };
}

export function siteRoot(siteId = CMS_SITE_ID): string {
  return `sites/${siteId}`;
}

export function pageRoot(pageId: string, siteId = CMS_SITE_ID): string {
  return `${siteRoot(siteId)}/pages/${normalizeDocumentId(pageId)}`;
}

export function pageCorePath(pageId: string, siteId = CMS_SITE_ID): string {
  return `${pageRoot(pageId, siteId)}/core`;
}

export function pageDraftChunkPath(pageId: string, chunkIndex: number, siteId = CMS_SITE_ID): string {
  return `${pageRoot(pageId, siteId)}/draftChunks/${chunkIndex}`;
}

export function pagePublishedChunkPath(pageId: string, chunkIndex: number, siteId = CMS_SITE_ID): string {
  return `${pageRoot(pageId, siteId)}/publishedChunks/${chunkIndex}`;
}

export function pageRevisionPath(revisionId: string, siteId = CMS_SITE_ID): string {
  return `${siteRoot(siteId)}/revisions/${normalizeDocumentId(revisionId)}`;
}

export function pageRevisionChunkPath(revisionId: string, chunkIndex: number, siteId = CMS_SITE_ID): string {
  return `${pageRevisionPath(revisionId, siteId)}/chunks/${chunkIndex}`;
}

export function globalRoot(siteId = CMS_SITE_ID): string {
  return `${siteRoot(siteId)}/globalContent`;
}

export function globalCorePath(siteId = CMS_SITE_ID): string {
  return `${globalRoot(siteId)}/core`;
}

export function publishingMetadataPath(target: CmsRevisionTarget, siteId = CMS_SITE_ID): string {
  return target.scope === "page"
    ? `${siteRoot(siteId)}/publishingMetadata/pages/${normalizeDocumentId(target.pageId)}`
    : `${siteRoot(siteId)}/publishingMetadata/global`;
}

export function normalizeDocumentId(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 150);
}

export function estimateJsonBytes(value: unknown): number {
  return new TextEncoder().encode(JSON.stringify(value)).length;
}

export function chunkSectionInstances(sections: SectionInstance[], chunkSize = PAGE_SECTION_CHUNK_SIZE): SectionInstance[][] {
  const safeChunkSize = Math.max(1, Math.min(chunkSize, 12));
  const chunks: SectionInstance[][] = [];
  for (let index = 0; index < sections.length; index += safeChunkSize) {
    chunks.push(sections.slice(index, index + safeChunkSize));
  }
  return chunks;
}

export function splitPageBundleForFirestore(
  pageId: string,
  bundle: CmsPageBundle,
  options: { revisionId: string; updatedAt: string; updatedBy: string; siteId?: string },
): { core: CmsPageCoreRecord; draftChunks: CmsPageSectionChunkRecord[]; publishedChunks: CmsPageSectionChunkRecord[] } {
  const siteId = options.siteId || CMS_SITE_ID;
  const draftChunks = chunkSectionInstances(bundle.draft.sections).map((sections, chunkIndex) => ({
    siteId,
    pageId: normalizeDocumentId(pageId),
    variant: "draft" as const,
    chunkIndex,
    sections,
    revisionId: options.revisionId,
    contentVersion: bundle.revision ?? 0,
    updatedAt: options.updatedAt,
    updatedBy: options.updatedBy,
  }));
  const publishedChunks = bundle.published
    ? chunkSectionInstances(bundle.published.sections).map((sections, chunkIndex) => ({
        siteId,
        pageId: normalizeDocumentId(pageId),
        variant: "published" as const,
        chunkIndex,
        sections,
        revisionId: options.revisionId,
        contentVersion: bundle.revision ?? 0,
        updatedAt: options.updatedAt,
        updatedBy: options.updatedBy,
      }))
    : [];

  return {
    core: {
      siteId,
      pageId: normalizeDocumentId(pageId),
      slug: bundle.draft.slug,
      title: bundle.draft.title,
      template: bundle.draft.template,
      seo: bundle.draft.seo,
      summary: bundle.draft.summary,
      draftRevisionId: options.revisionId,
      publishedRevisionId: bundle.published ? options.revisionId : null,
      draftChunkCount: draftChunks.length,
      publishedChunkCount: publishedChunks.length,
      contentVersion: bundle.revision ?? 0,
      updatedAt: options.updatedAt,
      updatedBy: options.updatedBy,
    },
    draftChunks,
    publishedChunks,
  };
}

export function splitSectionsForRevision(
  targetId: string,
  revisionId: string,
  sections: SectionInstance[],
  updatedAt: string,
  updatedBy: string,
  siteId = CMS_SITE_ID,
): CmsPageSectionChunkRecord[] {
  return chunkSectionInstances(sections).map((chunkSections, chunkIndex) => ({
    siteId,
    pageId: normalizeDocumentId(targetId),
    variant: "draft",
    chunkIndex,
    sections: chunkSections,
    revisionId,
    contentVersion: 0,
    updatedAt,
    updatedBy,
  }));
}

export function splitGlobalBundleForFirestore(
  bundle: CmsGlobalBundle,
  options: { revisionId: string; updatedAt: string; updatedBy: string; siteId?: string },
): CmsGlobalCoreRecord {
  const siteId = options.siteId || CMS_SITE_ID;
  return {
    siteId,
    documentId: "global",
    navigation: bundle.draft.navigation,
    siteSettings: bundle.draft.siteSettings,
    draftRevisionId: options.revisionId,
    publishedRevisionId: bundle.published ? options.revisionId : null,
    contentVersion: bundle.revision ?? 0,
    updatedAt: options.updatedAt,
    updatedBy: options.updatedBy,
  };
}

export function validateCmsPageDocument(value: unknown): CmsValidationResult<PageDocument> {
  const issues: CmsValidationIssue[] = [];
  if (!isRecord(value)) return invalid("page", "must be an object");
  assertString(value.id, "id", issues);
  assertString(value.slug, "slug", issues);
  assertString(value.title, "title", issues);
  assertString(value.template, "template", issues);
  if (!isRecord(value.seo)) {
    issues.push({ path: "seo", code: "invalid_type", message: "seo must be an object" });
  }
  if (!Array.isArray(value.sections)) {
    issues.push({ path: "sections", code: "invalid_type", message: "sections must be an array" });
  }
  if (issues.length > 0) return { ok: false, issues };
  return { ok: true, value: value as PageDocument };
}

export function validateCmsGlobalContent(value: unknown): CmsValidationResult<GlobalContent> {
  const issues: CmsValidationIssue[] = [];
  if (!isRecord(value)) return invalid("global", "must be an object");
  if (!isRecord(value.siteSettings)) issues.push({ path: "siteSettings", code: "invalid_type", message: "siteSettings must be an object" });
  if (!isRecord(value.navigation)) issues.push({ path: "navigation", code: "invalid_type", message: "navigation must be an object" });
  if (issues.length > 0) return { ok: false, issues };
  return { ok: true, value: value as GlobalContent };
}

export function validateCmsRevisionRecord(value: unknown): CmsValidationResult<CmsRevisionRecord> {
  const issues: CmsValidationIssue[] = [];
  if (!isRecord(value)) return invalid("revision", "must be an object");
  assertString(value.revisionId, "revisionId", issues);
  assertString(value.scope, "scope", issues);
  assertString(value.targetId, "targetId", issues);
  assertString(value.kind, "kind", issues);
  assertNumber(value.chunkCount, "chunkCount", issues);
  if (issues.length > 0) return { ok: false, issues };
  return { ok: true, value: value as CmsRevisionRecord };
}

export function createUnconfiguredCmsContentStore(reason = "Firestore content architecture is not configured yet."): CmsContentStore {
  const error = () => Promise.reject(new CmsContentStoreError("CMS_FIRESTORE_NOT_CONFIGURED", reason));
  return {
    kind: "unconfigured",
    config: { configured: false, missing: [reason] },
    getPageBundle: error,
    savePageDraft: error,
    publishPage: error,
    restorePageRevision: error,
    getGlobalBundle: error,
    saveGlobalDraft: error,
    publishGlobal: error,
    listRevisions: error,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function assertString(value: unknown, path: string, issues: CmsValidationIssue[]): void {
  if (typeof value !== "string" || value.trim() === "") {
    issues.push({ path, code: "invalid_type", message: `${path} must be a non-empty string` });
  }
}

function assertNumber(value: unknown, path: string, issues: CmsValidationIssue[]): void {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    issues.push({ path, code: "invalid_type", message: `${path} must be a finite number` });
  }
}

function invalid<T>(path: string, message: string): CmsValidationResult<T> {
  return { ok: false, issues: [{ path, code: "invalid_type", message }] };
}
