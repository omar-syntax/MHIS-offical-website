import { NextResponse, type NextRequest } from "next/server";
import { requireCmsAdmin } from "@/lib/cms/auth";
import { getApplicationRecord } from "@/lib/cms/careers-store";
import { isCvAttachmentKey, readCvAttachment } from "@/lib/cms/career-attachments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const admin = await requireCmsAdmin();
  if (!admin.ok) {
    return NextResponse.json(
      { error: { code: admin.code, message: admin.message } },
      { status: admin.code === "FORBIDDEN" ? 403 : 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const id = request.nextUrl.searchParams.get("id");
  const keyParam = request.nextUrl.searchParams.get("key");
  let key = keyParam?.trim() || "";
  let name = "attachment";

  if (id) {
    const record = await getApplicationRecord(id);
    if (!record) {
      return NextResponse.json({ error: { message: "Application not found." } }, { status: 404 });
    }
    key = record.cvKey?.trim() || "";
    name = record.cvName?.trim() || "attachment";
    if (!key && record.cvUrl && /^https?:\/\//i.test(record.cvUrl)) {
      return NextResponse.redirect(record.cvUrl);
    }
  }

  if (!isCvAttachmentKey(key)) {
    return NextResponse.json({ error: { message: "No secure attachment is available for this application." } }, { status: 404 });
  }

  try {
    const attachment = await readCvAttachment(key);
    if (!attachment) {
      return NextResponse.json({ error: { message: "Attachment was not found." } }, { status: 404 });
    }
    const filename = (name === "attachment" ? attachment.meta.name : name).replace(/["\\\r\n]/g, "");
    return new NextResponse(new Uint8Array(attachment.bytes), {
      status: 200,
      headers: {
        "Content-Type": attachment.meta.contentType,
        "Content-Length": String(attachment.bytes.length),
        "Content-Disposition": `inline; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: { message: error instanceof Error ? error.message : "Could not open attachment." } },
      { status: 500 },
    );
  }
}
