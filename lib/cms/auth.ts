/**
 * Server-side CMS admin verification.
 *
 * Fails closed: real Firebase Auth + Admin verification is introduced in Milestone 5.
 * Until then, no endpoint that mints privileged media session tokens may accept requests.
 */
export type CmsAdminIdentity = { uid: string; email?: string };

export async function requireCmsAdmin(): Promise<
  { ok: true; identity: CmsAdminIdentity } | { ok: false; code: string; message: string }
> {
  return {
    ok: false,
    code: "ADMIN_AUTH_NOT_CONFIGURED",
    message: "CMS administrator authentication is not configured yet (Milestone 5). Media sessions are disabled.",
  };
}
