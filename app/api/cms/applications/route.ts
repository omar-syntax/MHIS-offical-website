import { NextResponse, type NextRequest } from "next/server";
import { requireCmsAdmin } from "@/lib/cms/auth";
import { deleteApplicationRecord, getApplicationRecord, listApplicationRecords, saveApplicationRecord, type CareerApplicationInput } from "@/lib/cms/careers-store";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: { code, message, details } }, { status });
}

export async function GET(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, 401);
  const id = request.nextUrl.searchParams.get("id");
  if (id) {
    const record = await getApplicationRecord(id);
    if (!record) return jsonError("NOT_FOUND", "Application not found.", 404);
    return NextResponse.json({ ok: true, record });
  }
  return NextResponse.json({ ok: true, records: await listApplicationRecords() });
}

export async function POST(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, 401);
  try {
    const body = (await request.json()) as { action?: string; record?: Record<string, unknown>; id?: string };
    if (body.action === "delete") {
      if (!body.id) return jsonError("BAD_REQUEST", "Application id is required.");
      await deleteApplicationRecord(body.id);
      return NextResponse.json({ ok: true });
    }
    if (body.action === "save") {
      if (!body.record) return jsonError("BAD_REQUEST", "Application record is required.");
      const record = await saveApplicationRecord(body.record as unknown as CareerApplicationInput);
      return NextResponse.json({ ok: true, record });
    }
    return jsonError("BAD_REQUEST", "Unsupported action.");
  } catch (error) {
    return jsonError("APPLICATION_ERROR", error instanceof Error ? error.message : "Application request failed.", 500);
  }
}
