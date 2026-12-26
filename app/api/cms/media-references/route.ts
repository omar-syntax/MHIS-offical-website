import { NextResponse } from "next/server";
import { verifyMediaSessionToken } from "@/lib/cms/media-session";
import { isManagedMediaKey } from "@/lib/cms/media-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Content reference check called by the media Worker before any deletion.
 *
 * Fails closed until Milestone 5 connects real draft/published content documents;
 * a 503 prevents deletion so existing website images can never be silently broken.
 */
export async function POST(request: Request) {
  const secret = process.env.MEDIA_SESSION_SECRET;
  if (!secret) {
    return NextResponse.json(
      {
        error: {
          code: "MEDIA_SESSION_SECRET_MISSING",
          message: "MEDIA_SESSION_SECRET must be configured before media reference checks can run.",
        },
      },
      { status: 503 },
    );
  }
  const authHeader = request.headers.get("Authorization") ?? "";
  const token = authHeader.match(/^Bearer\s+(.+)$/i)?.[1] ?? null;
  const claims = verifyMediaSessionToken(token, secret, "media:write");
  if (!claims) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Invalid or expired session token." } }, { status: 401 });
  }

  let key = "";
  try {
    const body = (await request.json()) as { key?: unknown };
    if (typeof body.key === "string") key = body.key;
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "Request body must be JSON." } }, { status: 400 });
  }
  if (!isManagedMediaKey(key)) {
    return NextResponse.json({ error: { code: "INVALID_KEY", message: "Invalid media object key." } }, { status: 400 });
  }

  return NextResponse.json(
    {
      error: {
        code: "REFERENCE_CHECK_UNAVAILABLE",
        message: "Draft/published content reference checking is not available until Milestone 5; deletion is blocked for safety.",
      },
    },
    { status: 503 },
  );
}
