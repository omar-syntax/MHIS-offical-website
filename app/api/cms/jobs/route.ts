import { NextResponse, type NextRequest } from "next/server";
import { requireCmsAdmin } from "@/lib/cms/auth";
import { deleteJobRecord, getJobRecord, listJobRecords, saveJobRecord, type JobInput } from "@/lib/cms/careers-store";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: { code, message, details } }, { status });
}

export async function GET(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, 401);
  const id = request.nextUrl.searchParams.get("id");
  if (id) {
    const record = await getJobRecord(id);
    if (!record) return jsonError("NOT_FOUND", "Job not found.", 404);
    return NextResponse.json({ ok: true, record });
  }
  return NextResponse.json({ ok: true, records: await listJobRecords() });
}

export async function POST(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) return jsonError(admin.code, admin.message, 401);
  try {
    const body = (await request.json()) as { action?: string; record?: Record<string, unknown>; id?: string };
    if (body.action === "delete") {
      if (!body.id) return jsonError("BAD_REQUEST", "Job id is required.");
      await deleteJobRecord(body.id);
      return NextResponse.json({ ok: true });
    }
    if (body.action === "save") {
      if (!body.record) return jsonError("BAD_REQUEST", "Job record is required.");
      const record = await saveJobRecord({ ...(body.record as unknown as JobInput), updatedBy: admin.identity.email ?? "admin" });
      return NextResponse.json({ ok: true, record });
    }
    return jsonError("BAD_REQUEST", "Unsupported action.");
  } catch (error) {
    return jsonError("JOB_ERROR", error instanceof Error ? error.message : "Job request failed.", 500);
  }
}
