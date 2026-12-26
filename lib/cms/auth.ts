import { cookies } from "next/headers";
import { getServerFirebaseServices } from "@/lib/firebase/admin";

export const CMS_ADMIN_COOKIE_NAME = "mhis-cms-session";
export const CMS_ADMIN_SESSION_TTL_MS = 5 * 24 * 60 * 60 * 1000;

export type CmsAdminIdentity = { uid: string; email?: string };

export type CmsAdminAuthResult =
  | { ok: true; identity: CmsAdminIdentity }
  | { ok: false; code: string; message: string };

function parseEmailList(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

export function getAllowedCmsAdminEmails(): string[] {
  return parseEmailList(process.env.CMS_ADMIN_EMAILS ?? process.env.CMS_ADMIN_EMAIL);
}

export function isAllowedCmsAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const allowed = getAllowedCmsAdminEmails();
  return allowed.includes(email.toLowerCase());
}

function unauthenticated(code = "UNAUTHORIZED", message = "CMS administrator access is required."): CmsAdminAuthResult {
  return { ok: false, code, message };
}

export async function verifyCmsAdminSessionCookie(sessionCookie: string | undefined | null): Promise<CmsAdminAuthResult> {
  if (!sessionCookie) return unauthenticated();
  const services = getServerFirebaseServices();
  if (!services) {
    return unauthenticated("AUTH_NOT_CONFIGURED", "Firebase Admin is not configured.");
  }

  try {
    const decoded = await services.auth.verifySessionCookie(sessionCookie, true);
    if (!isAllowedCmsAdminEmail(decoded.email)) {
      return unauthenticated("FORBIDDEN", "This email address is not allowed to access the CMS.");
    }
    return { ok: true, identity: { uid: decoded.uid, email: decoded.email ?? undefined } };
  } catch {
    return unauthenticated();
  }
}

export async function requireCmsAdmin(): Promise<CmsAdminAuthResult> {
  const cookieStore = await cookies();
  return verifyCmsAdminSessionCookie(cookieStore.get(CMS_ADMIN_COOKIE_NAME)?.value ?? null);
}

export async function createCmsSessionCookie(idToken: string): Promise<string | null> {
  const services = getServerFirebaseServices();
  if (!services) return null;

  const decoded = await services.auth.verifyIdToken(idToken, true);
  if (!isAllowedCmsAdminEmail(decoded.email)) return null;

  return services.auth.createSessionCookie(idToken, { expiresIn: CMS_ADMIN_SESSION_TTL_MS });
}
