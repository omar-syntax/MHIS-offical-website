import { NextResponse } from "next/server";
import { requireCmsAdmin } from "@/lib/cms/auth";
import { createMediaSessionToken, MEDIA_SESSION_TTL_SECONDS } from "@/lib/cms/media-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Issues a short-lived HMAC bearer token for the Cloudflare Workers media API.
 * Only an authenticated CMS administrator can obtain a token; R2 secrets never reach the browser.
 */
export async function POST() {
  const admin = await requireCmsAdmin();
  if (!admin.ok) {
    return NextResponse.json({ error: { code: admin.code, message: admin.message } }, { status: 503 });
  }

  const secret = process.env.MEDIA_SESSION_SECRET;
  const mediaApiUrl = process.env.NEXT_PUBLIC_CMS_MEDIA_API_URL;
  if (!secret || !mediaApiUrl) {
    return NextResponse.json(
      {
        error: {
          code: "MEDIA_API_NOT_CONFIGURED",
          message: "MEDIA_SESSION_SECRET and NEXT_PUBLIC_CMS_MEDIA_API_URL must be configured.",
        },
      },
      { status: 503 },
    );
  }

  const session = createMediaSessionToken({
    subject: admin.identity.uid,
    scopes: ["media:read", "media:write"],
    secret,
    ttlSeconds: MEDIA_SESSION_TTL_SECONDS,
  });

  return NextResponse.json(
    {
      token: session.token,
      expiresAt: session.expiresAt,
      scope: "media:read media:write",
      apiUrl: mediaApiUrl,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
