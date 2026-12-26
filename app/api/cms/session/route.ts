import { NextResponse } from "next/server";
import { CMS_ADMIN_COOKIE_NAME, createCmsSessionCookie } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let idToken = "";
  try {
    const body = (await request.json()) as { idToken?: unknown };
    if (typeof body.idToken === "string") idToken = body.idToken;
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "Request body must be JSON." } }, { status: 400 });
  }

  if (!idToken) {
    return NextResponse.json({ error: { code: "INVALID_TOKEN", message: "A Firebase ID token is required." } }, { status: 400 });
  }

  let sessionCookie: string | null = null;
  try {
    sessionCookie = await createCmsSessionCookie(idToken);
  } catch {
    sessionCookie = null;
  }

  if (!sessionCookie) {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "You are not allowed to access the CMS." } },
      { status: 403 },
    );
  }

  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(CMS_ADMIN_COOKIE_NAME, sessionCookie, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 5 * 24 * 60 * 60,
  });
  return response;
}
