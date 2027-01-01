import { NextResponse, type NextRequest } from "next/server";
import { cvContentType, MAX_CV_BYTES, saveCvAttachment } from "@/lib/cms/career-attachments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: { message: "Select a CV file to upload." } }, { status: 400 });
    }
    if (file.size > MAX_CV_BYTES) {
      return NextResponse.json({ error: { message: "CV must be 5 MB or smaller." } }, { status: 413 });
    }

    const contentType = cvContentType(file.name, file.type);
    if (!contentType) {
      return NextResponse.json({ error: { message: "Only PDF, DOC, and DOCX files are accepted." } }, { status: 415 });
    }

    const meta = await saveCvAttachment(file, file.name || "cv", contentType);
    return NextResponse.json({ ok: true, key: meta.id, name: meta.name, size: meta.size }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: { message: error instanceof Error ? error.message : "CV upload failed." } },
      { status: 500 },
    );
  }
}
