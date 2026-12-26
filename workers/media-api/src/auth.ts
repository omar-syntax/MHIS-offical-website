type SessionClaims = {
  iss: string;
  sub: string;
  scope: string;
  iat: number;
  exp: number;
};

const MAX_SESSION_TTL_SECONDS = 15 * 60;

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
}

export async function verifySessionToken(
  token: string,
  secret: string,
  requiredScope: "media:read" | "media:write",
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<SessionClaims | null> {
  if (!token || !secret) return null;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return null;

  const [version, payloadPart, signaturePart] = parts;
  let signatureBytes: Uint8Array;
  try {
    signatureBytes = base64UrlToBytes(signaturePart);
  } catch {
    return null;
  }

  const key = await importHmacKey(secret);
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    signatureBytes as BufferSource,
    new TextEncoder().encode(`${version}.${payloadPart}`),
  );
  if (!valid) return null;

  try {
    const claims = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payloadPart))) as Partial<SessionClaims>;
    if (claims.iss !== "mhis-cms") return null;
    if (typeof claims.sub !== "string" || !claims.sub) return null;
    if (typeof claims.exp !== "number" || claims.exp <= nowSeconds) return null;
    if (typeof claims.iat !== "number" || claims.exp - claims.iat > MAX_SESSION_TTL_SECONDS) return null;
    if (typeof claims.scope !== "string" || !claims.scope.split(" ").includes(requiredScope)) return null;
    return claims as SessionClaims;
  } catch {
    return null;
  }
}

export function isAllowedOrigin(origin: string | null, allowlist: string | undefined): boolean {
  if (!origin) return false;
  const allowed = (allowlist ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (allowed.length === 0) return false;
  return allowed.includes(origin) || allowed.includes("*");
}

export function bearerToken(request: Request): string | null {
  const header = request.headers.get("Authorization") ?? "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}
