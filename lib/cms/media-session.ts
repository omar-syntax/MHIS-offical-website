import { createHmac, timingSafeEqual } from "node:crypto";

/** Server-side HMAC session tokens accepted by the Cloudflare Workers media API. */
export const MEDIA_SESSION_TTL_SECONDS = 15 * 60;
export const MEDIA_SESSION_ISSUER = "mhis-cms";

export type MediaSessionScope = "media:read" | "media:write";

export type MediaSessionClaims = {
  iss: typeof MEDIA_SESSION_ISSUER;
  sub: string;
  scope: string;
  iat: number;
  exp: number;
};

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createMediaSessionToken(params: {
  subject: string;
  scopes: MediaSessionScope[];
  secret: string;
  ttlSeconds?: number;
  nowSeconds?: number;
}): { token: string; expiresAt: string } {
  const nowSeconds = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const ttlSeconds = Math.min(Math.max(params.ttlSeconds ?? MEDIA_SESSION_TTL_SECONDS, 60), MEDIA_SESSION_TTL_SECONDS);
  const claims: MediaSessionClaims = {
    iss: MEDIA_SESSION_ISSUER,
    sub: params.subject,
    scope: params.scopes.join(" "),
    iat: nowSeconds,
    exp: nowSeconds + ttlSeconds,
  };
  const body = `v1.${base64UrlEncode(JSON.stringify(claims))}`;
  return {
    token: `${body}.${sign(body, params.secret)}`,
    expiresAt: new Date((nowSeconds + ttlSeconds) * 1000).toISOString(),
  };
}

export function verifyMediaSessionToken(
  token: string | null,
  secret: string,
  requiredScope: MediaSessionScope,
  nowSeconds = Math.floor(Date.now() / 1000),
): MediaSessionClaims | null {
  if (!token || !secret) return null;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return null;
  const [version, payloadPart, signaturePart] = parts;
  const expected = sign(`${version}.${payloadPart}`, secret);
  const actualBuffer = Buffer.from(signaturePart);
  const expectedBuffer = Buffer.from(expected);
  if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return null;

  try {
    const claims = JSON.parse(base64UrlDecode(payloadPart)) as Partial<MediaSessionClaims>;
    if (claims.iss !== MEDIA_SESSION_ISSUER || typeof claims.sub !== "string" || !claims.sub) return null;
    if (typeof claims.exp !== "number" || claims.exp <= nowSeconds) return null;
    if (typeof claims.iat !== "number" || claims.exp - claims.iat > MEDIA_SESSION_TTL_SECONDS) return null;
    if (typeof claims.scope !== "string" || !claims.scope.split(" ").includes(requiredScope)) return null;
    return claims as MediaSessionClaims;
  } catch {
    return null;
  }
}
