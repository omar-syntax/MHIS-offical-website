import { NextResponse, type NextRequest } from "next/server";
import { getJobRecord, saveApplicationRecord } from "@/lib/cms/careers-store";
import { isCvAttachmentKey } from "@/lib/cms/career-attachments";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const jobId = String(body.jobId ?? "").trim();
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const cvKey = String(body.cvKey ?? "").trim();
    const cvName = String(body.cvName ?? "").trim();
    const cvUrl = String(body.cvUrl ?? "").trim();

    if (!jobId || !fullName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: { message: "Name, valid email, and position are required." } }, { status: 400 });
    }
    if (cvKey && !isCvAttachmentKey(cvKey)) {
      return NextResponse.json({ error: { message: "Attachment reference is invalid." } }, { status: 400 });
    }
    const job = await getJobRecord(jobId);
    if (!job || job.status !== "published") {
      return NextResponse.json({ error: { message: "This position is not open for applications." } }, { status: 404 });
    }
    if (job.deadline && new Date(job.deadline).getTime() + 86400000 < Date.now()) {
      return NextResponse.json({ error: { message: "The application deadline for this position has passed." } }, { status: 400 });
    }

    const record = await saveApplicationRecord({
      jobId: job.id,
      jobTitle: job.title,
      fullName,
      email,
      phone,
      message,
      cvKey: cvKey || undefined,
      cvName: cvName || undefined,
      // Legacy compatibility only; new uploads use cvKey + admin-gated retrieval.
      cvUrl: !cvKey && /^https?:\/\//i.test(cvUrl) ? cvUrl : undefined,
    });
    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: { message: error instanceof Error ? error.message : "Application could not be submitted." } },
      { status: 500 },
    );
  }
}
