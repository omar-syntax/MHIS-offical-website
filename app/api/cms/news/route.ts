import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireCmsAdmin } from "@/lib/cms/auth";
import { deleteNewsRecord, getNewsRecord, listNewsRecords, saveNewsRecord, type NewsInput } from "@/lib/cms/news-store";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: { code, message, details } }, { status });
}

function revalidateNewsPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/parentportal/");
  revalidatePath("/connect/news-stories/");
  revalidatePath("/connect/news-stories/school-news/");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/connect/news-stories/${slug}/`);
}

export async function GET(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, 401);
  const id = request.nextUrl.searchParams.get("id");
  if (id) {
    const record = await getNewsRecord(id);
    if (!record) return jsonError("NOT_FOUND", "News article not found.", 404);
    return NextResponse.json({ ok: true, record });
  }
  const records = await listNewsRecords();
  return NextResponse.json({ ok: true, records });
}

export async function POST(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, 401);
  try {
    const body = (await request.json()) as { action?: string; record?: Record<string, unknown>; id?: string };
    if (body.action === "delete") {
      if (!body.id) return jsonError("BAD_REQUEST", "News id is required.");
      const existing = await getNewsRecord(body.id);
      await deleteNewsRecord(body.id);
      if (existing) revalidateNewsPaths(existing.slug);
      return NextResponse.json({ ok: true });
    }
    if (body.action === "save") {
      if (!body.record) return jsonError("BAD_REQUEST", "News record is required.");
      const record = await saveNewsRecord({
        ...(body.record as unknown as NewsInput),
        updatedBy: admin.identity.email ?? "admin",
      });
      revalidateNewsPaths(record.slug);
      return NextResponse.json({ ok: true, record });
    }
    return jsonError("BAD_REQUEST", "Unsupported action.");
  } catch (error) {
    return jsonError("NEWS_ERROR", error instanceof Error ? error.message : "News request failed.", 500);
  }
}
