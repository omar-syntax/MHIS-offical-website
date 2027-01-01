import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { createBlankPageDocument, getInitialPageDocument, normalizeCmsPath } from "@/lib/cms/page-documents";
import { getCmsContentStore } from "@/lib/cms/firestore-store";
import { requireCmsAdmin } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status = 400) {
  return NextResponse.json({ error: { code, message } }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, admin.code === "FORBIDDEN" ? 403 : 401);

  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") ?? "page";
  const path = normalizeCmsPath(url.searchParams.get("path") ?? "/");
  const store = getCmsContentStore();

  if (scope === "global") {
    const bundle = await store.getGlobalBundle();
    return NextResponse.json({ ok: true, scope: "global", bundle }, { headers: { "Cache-Control": "no-store" } });
  }

  const bundle = (await store.getPageBundle(path)) ?? {
    draft: getInitialPageDocument(path) ?? createBlankPageDocument(path),
    published: null,
    revision: 0,
  };
  return NextResponse.json(
    {
      ok: true,
      scope: "page",
      path,
      bundle,
      editable: Boolean(getInitialPageDocument(path) || bundle.draft.sections.length === 0 || bundle.draft.sections.length > 0),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, admin.code === "FORBIDDEN" ? 403 : 401);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("INVALID_JSON", "Request body must be valid JSON.");
  }

  const action = typeof body.action === "string" ? body.action : "";
  const path = normalizeCmsPath(typeof body.path === "string" ? body.path : "/");
  const expectedVersion = typeof body.expectedVersion === "number" ? body.expectedVersion : 0;
  const note = typeof body.note === "string" ? body.note : undefined;
  const store = getCmsContentStore();

  try {
    switch (action) {
      case "save-page": {
        const bundle = body.bundle as Parameters<typeof store.savePageDraft>[1];
        const result = await store.savePageDraft(path, bundle, expectedVersion);
        return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
      }
      case "publish-page": {
        const bundle = body.bundle as Parameters<typeof store.publishPage>[1];
        const result = await store.publishPage(path, bundle, expectedVersion, note);
        revalidateTag(`cms-page:${path}`);
        revalidatePath(path);
        return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
      }
      case "restore-page": {
        const revisionId = typeof body.revisionId === "string" ? body.revisionId : "";
        if (!revisionId) return jsonError("INVALID_REVISION", "revisionId is required.");
        const result = await store.restorePageRevision(path, revisionId, expectedVersion);
        revalidateTag(`cms-page:${path}`);
        revalidatePath(path);
        return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
      }
      case "save-global": {
        const bundle = body.bundle as Parameters<typeof store.saveGlobalDraft>[0];
        const result = await store.saveGlobalDraft(bundle, expectedVersion);
        return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
      }
      case "publish-global": {
        const bundle = body.bundle as Parameters<typeof store.publishGlobal>[0];
        const result = await store.publishGlobal(bundle, expectedVersion, note);
        return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
      }
      case "list-revisions": {
        const limit = typeof body.limit === "number" ? body.limit : 20;
        const scope = typeof body.scope === "string" ? body.scope : "page";
        const target = scope === "global" ? { scope: "global" as const, targetId: "global" as const } : { scope: "page" as const, pageId: path };
        const result = await store.listRevisions(target, limit);
        return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
      }
      default:
        return jsonError("INVALID_ACTION", "Unsupported CMS action.");
    }
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? String((error as { code?: unknown }).code ?? "CMS_ERROR") : "CMS_ERROR";
    const message = error instanceof Error ? error.message : "CMS operation failed.";
    const details = error && typeof error === "object" && "details" in error ? (error as { details?: unknown }).details : undefined;
    return NextResponse.json({ error: { code, message, details } }, { status: code === "CMS_CONFLICT" ? 409 : 500, headers: { "Cache-Control": "no-store" } });
  }
}
