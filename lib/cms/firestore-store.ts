import type { Firestore } from "firebase-admin/firestore";
import {
  CMS_SITE_ID,
  chunkSectionInstances,
  createUnconfiguredCmsContentStore,
  globalCorePath,
  pageCorePath,
  pageRevisionPath,
  siteRoot,
  publishingMetadataPath,
  type CmsContentStore,
  type CmsGlobalBundle,
  type CmsGlobalCoreRecord,
  type CmsPageBundle,
  type CmsPageCoreRecord,
  type CmsPageSectionChunkRecord,
  type CmsRevisionRecord,
  type CmsRevisionTarget,
  type CmsValidationIssue,
  splitSectionsForRevision,
  validateCmsGlobalContent,
  validateCmsPageDocument,
  normalizeDocumentId,
} from "./firestore";
import { getServerFirebaseServices } from "@/lib/firebase/admin";

type FirestoreRow = Record<string, unknown>;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function nowIso(): string {
  return new Date().toISOString();
}

function newRevisionId(prefix: "page" | "global", targetId: string): string {
  return `${prefix}_${normalizeDocumentId(targetId)}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function conflict(details: Record<string, unknown>): Error {
  const error = new Error("CMS conflict") as Error & { code?: string; details?: Record<string, unknown> };
  error.code = "CMS_CONFLICT";
  error.details = details;
  return error;
}

function validationError(message: string, issues: CmsValidationIssue[]): Error {
  const error = new Error(message) as Error & { code?: string; details?: Record<string, unknown> };
  error.code = "CMS_VALIDATION_FAILED";
  error.details = { issues };
  return error;
}

async function replaceCollection(db: Firestore, collectionPath: string, rows: Array<{ id: string; data: FirestoreRow }>): Promise<void> {
  const existing = await db.collection(collectionPath).get();
  const batch = db.batch();
  existing.docs.forEach((doc) => batch.delete(doc.ref));
  for (const row of rows) batch.set(db.collection(collectionPath).doc(row.id), clone(row.data));
  await batch.commit();
}

function asPageCore(pageId: string, bundle: CmsPageBundle, revisionId: string, version: number, updatedAt: string, updatedBy: string): CmsPageCoreRecord {
  return {
    siteId: CMS_SITE_ID,
    pageId: normalizeDocumentId(pageId),
    slug: bundle.draft.slug,
    title: bundle.draft.title,
    template: bundle.draft.template,
    seo: bundle.draft.seo,
    summary: bundle.draft.summary,
    draftRevisionId: revisionId,
    publishedRevisionId: bundle.published ? revisionId : null,
    draftChunkCount: chunkSectionInstances(bundle.draft.sections).length,
    publishedChunkCount: bundle.published ? chunkSectionInstances(bundle.published.sections).length : 0,
    contentVersion: version,
    updatedAt,
    updatedBy,
  };
}

function asGlobalCore(bundle: CmsGlobalBundle, revisionId: string, version: number, updatedAt: string, updatedBy: string): CmsGlobalCoreRecord {
  return {
    siteId: CMS_SITE_ID,
    documentId: "global",
    navigation: bundle.draft.navigation,
    siteSettings: bundle.draft.siteSettings,
    draftRevisionId: revisionId,
    publishedRevisionId: bundle.published ? revisionId : null,
    contentVersion: version,
    updatedAt,
    updatedBy,
  };
}

async function saveRevision(
  db: Firestore,
  target: CmsRevisionTarget,
  revisionId: string,
  kind: CmsRevisionRecord["kind"],
  version: number,
  updatedAt: string,
  updatedBy: string,
  note?: string,
  chunkCount = 0,
  sections?: Parameters<typeof splitSectionsForRevision>[2],
): Promise<void> {
  const path = target.scope === "page" ? pageRevisionPath(revisionId) : `${globalCorePath()}/revisions/${revisionId}`;
  await db.doc(path).set({
    siteId: CMS_SITE_ID,
    revisionId,
    scope: target.scope,
    targetId: target.scope === "page" ? normalizeDocumentId(target.pageId) : target.targetId,
    kind,
    baseRevisionId: undefined,
    note,
    chunkCount,
    contentVersion: version,
    updatedAt,
    updatedBy,
  } satisfies CmsRevisionRecord);

  if (target.scope === "page" && sections) {
    const chunks = splitSectionsForRevision(target.pageId, revisionId, sections, updatedAt, updatedBy);
    await replaceCollection(db, `${path}/chunks`, chunks.map((chunk) => ({ id: String(chunk.chunkIndex), data: chunk })));
  }
}

function configuredStore(db: Firestore): CmsContentStore {
  return {
    kind: "configured",
    config: { configured: true, missing: [] },

    async getPageBundle(pageId) {
      const coreSnap = await db.doc(pageCorePath(pageId)).get();
      if (!coreSnap.exists) return null;
      const core = coreSnap.data() as CmsPageCoreRecord;
      const draftChunksSnap = await db.doc(pageCorePath(pageId)).collection("draftChunks").orderBy("chunkIndex", "asc").get();
      const publishedChunksSnap = await db.doc(pageCorePath(pageId)).collection("publishedChunks").orderBy("chunkIndex", "asc").get();

      return {
        draft: {
          id: core.pageId,
          slug: core.slug,
          title: core.title,
          template: core.template,
          seo: core.seo,
          sections: draftChunksSnap.docs.flatMap((doc) => (doc.data() as CmsPageSectionChunkRecord).sections),
          summary: core.summary,
          updatedAt: core.updatedAt,
          updatedBy: core.updatedBy,
        },
        published: publishedChunksSnap.empty
          ? null
          : {
              id: core.pageId,
              slug: core.slug,
              title: core.title,
              template: core.template,
              seo: core.seo,
              sections: publishedChunksSnap.docs.flatMap((doc) => (doc.data() as CmsPageSectionChunkRecord).sections),
              summary: core.summary,
              updatedAt: core.updatedAt,
              updatedBy: core.updatedBy,
            },
        draftUpdatedAt: core.updatedAt,
        publishedAt: publishedChunksSnap.empty ? undefined : core.updatedAt,
        draftUpdatedBy: core.updatedBy,
        publishedBy: publishedChunksSnap.empty ? undefined : core.updatedBy,
        revision: core.contentVersion,
      };
    },

    async savePageDraft(pageId, bundle, expectedVersion) {
      const pageRef = db.doc(pageCorePath(pageId));
      const current = await pageRef.get();
      const currentVersion = (current.data() as CmsPageCoreRecord | undefined)?.contentVersion ?? 0;
      if (current.exists && currentVersion !== expectedVersion) throw conflict({ pageId, expectedVersion, currentVersion });

      const validation = validateCmsPageDocument(bundle.draft);
      if (!validation.ok) throw validationError("Invalid page draft", validation.issues);

      const revisionId = newRevisionId("page", pageId);
      const updatedAt = nowIso();
      const updatedBy = bundle.draft.updatedBy ?? bundle.published?.updatedBy ?? "system";
      const version = currentVersion + 1;
      const core = asPageCore(pageId, bundle, revisionId, version, updatedAt, updatedBy);

      await db.runTransaction(async (tx) => {
        const latest = await tx.get(pageRef);
        const latestVersion = (latest.data() as CmsPageCoreRecord | undefined)?.contentVersion ?? 0;
        if (latest.exists && latestVersion !== expectedVersion) throw conflict({ pageId, expectedVersion, latestVersion });
        tx.set(pageRef, core);
      });

      const draftRows = bundle.draft.sections.length > 0
        ? chunkSectionInstances(bundle.draft.sections).map((sections, index) => ({
            id: String(index),
            data: {
              siteId: CMS_SITE_ID,
              pageId: normalizeDocumentId(pageId),
              variant: "draft" as const,
              chunkIndex: index,
              sections,
              revisionId,
              contentVersion: version,
              updatedAt,
              updatedBy,
            } satisfies CmsPageSectionChunkRecord,
          }))
        : [];

      await replaceCollection(db, `${pageCorePath(pageId)}/draftChunks`, draftRows);
      await saveRevision(db, { scope: "page", pageId }, revisionId, "draft-save", version, updatedAt, updatedBy, undefined, draftRows.length, bundle.draft.sections);
      return core;
    },

    async publishPage(pageId, bundle, expectedVersion, note) {
      const pageRef = db.doc(pageCorePath(pageId));
      const current = await pageRef.get();
      const currentVersion = (current.data() as CmsPageCoreRecord | undefined)?.contentVersion ?? 0;
      if (current.exists && currentVersion !== expectedVersion) throw conflict({ pageId, expectedVersion, currentVersion });

      const validation = validateCmsPageDocument(bundle.draft);
      if (!validation.ok) throw validationError("Invalid page draft", validation.issues);

      const revisionId = newRevisionId("page", pageId);
      const updatedAt = nowIso();
      const updatedBy = bundle.draft.updatedBy ?? bundle.published?.updatedBy ?? "system";
      const version = currentVersion + 1;
      const core = asPageCore(pageId, bundle, revisionId, version, updatedAt, updatedBy);

      await db.runTransaction(async (tx) => {
        const latest = await tx.get(pageRef);
        const latestVersion = (latest.data() as CmsPageCoreRecord | undefined)?.contentVersion ?? 0;
        if (latest.exists && latestVersion !== expectedVersion) throw conflict({ pageId, expectedVersion, latestVersion });
        tx.set(pageRef, core);
      });

      const publishedRows = bundle.draft.sections.length > 0
        ? chunkSectionInstances(bundle.draft.sections).map((sections, index) => ({
            id: String(index),
            data: {
              siteId: CMS_SITE_ID,
              pageId: normalizeDocumentId(pageId),
              variant: "published" as const,
              chunkIndex: index,
              sections,
              revisionId,
              contentVersion: version,
              updatedAt,
              updatedBy,
            } satisfies CmsPageSectionChunkRecord,
          }))
        : [];

      await replaceCollection(db, `${pageCorePath(pageId)}/publishedChunks`, publishedRows);
      await saveRevision(db, { scope: "page", pageId }, revisionId, "publish", version, updatedAt, updatedBy, note, publishedRows.length, bundle.draft.sections);
      await db.doc(publishingMetadataPath({ scope: "page", pageId })).set({
        siteId: CMS_SITE_ID,
        targetScope: "page",
        targetId: normalizeDocumentId(pageId),
        lastPublishedRevisionId: revisionId,
        lastPublishedAt: updatedAt,
        lastPublishedBy: updatedBy,
        contentVersion: version,
        updatedAt,
        updatedBy,
      });
      return core;
    },

    async restorePageRevision(pageId, revisionId, expectedVersion) {
      const revisionSnap = await db.doc(pageRevisionPath(revisionId)).get();
      if (!revisionSnap.exists) throw new Error(`Revision ${revisionId} not found`);
      const current = await this.getPageBundle(pageId);
      const draft = current?.draft;
      if (!draft) throw new Error(`Page ${pageId} not found`);

      const chunksSnap = await db.doc(pageRevisionPath(revisionId)).collection("chunks").orderBy("chunkIndex", "asc").get();
      const restored = {
        draft: { ...draft, sections: chunksSnap.docs.flatMap((doc) => (doc.data() as CmsPageSectionChunkRecord).sections), updatedAt: nowIso(), updatedBy: draft.updatedBy ?? "system" },
        published: null,
        revision: current.revision,
      } satisfies CmsPageBundle;
      return this.savePageDraft(pageId, restored, expectedVersion);
    },

    async getGlobalBundle() {
      const snap = await db.doc(globalCorePath()).get();
      if (!snap.exists) return null;
      const core = snap.data() as CmsGlobalCoreRecord;
      return { draft: { navigation: core.navigation, siteSettings: core.siteSettings }, published: null, revision: core.contentVersion } satisfies CmsGlobalBundle;
    },

    async saveGlobalDraft(bundle, expectedVersion) {
      const ref = db.doc(globalCorePath());
      const current = await ref.get();
      const currentVersion = (current.data() as CmsGlobalCoreRecord | undefined)?.contentVersion ?? 0;
      if (current.exists && currentVersion !== expectedVersion) throw conflict({ target: "global", expectedVersion, currentVersion });

      const validation = validateCmsGlobalContent(bundle.draft);
      if (!validation.ok) throw validationError("Invalid global draft", validation.issues);

      const revisionId = newRevisionId("global", "global");
      const updatedAt = nowIso();
      const updatedBy = bundle.draft.siteSettings.shortName || "system";
      const version = currentVersion + 1;
      const core = asGlobalCore(bundle, revisionId, version, updatedAt, updatedBy);
      await ref.set(core);
      await saveRevision(db, { scope: "global", targetId: "global" }, revisionId, "draft-save", version, updatedAt, updatedBy);
      return core;
    },

    async publishGlobal(bundle, expectedVersion, note) {
      const ref = db.doc(globalCorePath());
      const current = await ref.get();
      const currentVersion = (current.data() as CmsGlobalCoreRecord | undefined)?.contentVersion ?? 0;
      if (current.exists && currentVersion !== expectedVersion) throw conflict({ target: "global", expectedVersion, currentVersion });

      const validation = validateCmsGlobalContent(bundle.draft);
      if (!validation.ok) throw validationError("Invalid global draft", validation.issues);

      const revisionId = newRevisionId("global", "global");
      const updatedAt = nowIso();
      const updatedBy = bundle.draft.siteSettings.shortName || "system";
      const version = currentVersion + 1;
      const core = asGlobalCore(bundle, revisionId, version, updatedAt, updatedBy);
      await ref.set(core);
      await saveRevision(db, { scope: "global", targetId: "global" }, revisionId, "publish", version, updatedAt, updatedBy, note);
      await db.doc(publishingMetadataPath({ scope: "global", targetId: "global" })).set({
        siteId: CMS_SITE_ID,
        targetScope: "global",
        targetId: "global",
        lastPublishedRevisionId: revisionId,
        lastPublishedAt: updatedAt,
        lastPublishedBy: updatedBy,
        contentVersion: version,
        updatedAt,
        updatedBy,
      });
      return core;
    },

    async listRevisions(target, limit = 20) {
      const collectionPath = `${siteRoot(CMS_SITE_ID)}/revisions`;
      const query = db.collection(collectionPath)
        .where("scope", "==", target.scope)
        .where("targetId", "==", target.scope === "page" ? normalizeDocumentId(target.pageId) : target.targetId)
        .orderBy("updatedAt", "desc")
        .limit(Math.min(limit, 50));
      const snapshot = await query.get();
      return snapshot.docs.map((doc) => doc.data() as CmsRevisionRecord);
    },
  };
}

export function getCmsContentStore(): CmsContentStore {
  const services = getServerFirebaseServices();
  if (!services) return createUnconfiguredCmsContentStore("Firebase env is incomplete or Firestore is not configured.");
  return configuredStore(services.firestore);
}
