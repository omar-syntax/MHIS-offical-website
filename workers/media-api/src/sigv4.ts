import { UPLOAD_URL_TTL_SECONDS } from "./keys";

const encoder = new TextEncoder();

function encodeRfc3986(value: string): string {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

function toHex(bytes: ArrayBuffer | ArrayBufferView): string {
  const view = bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return Array.from(view, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hmac(key: CryptoKey | Uint8Array, data: string): Promise<Uint8Array> {
  if (key instanceof Uint8Array) {
    const imported = await crypto.subtle.importKey("raw", key.buffer as ArrayBuffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    return new Uint8Array(await crypto.subtle.sign("HMAC", imported, encoder.encode(data)));
  }
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(data)));
}

async function sha256Hex(data: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", encoder.encode(data)));
}

export type PresignedPut = {
  uploadUrl: string;
  requiredHeaders: Record<string, string>;
  expiresAt: string;
};

/**
 * Generates a short-lived SigV4 presigned PUT URL for a single R2 object.
 * Credentials stay in Worker secrets; only the scoped URL reaches the browser.
 */
export async function createPresignedPutUrl(params: {
  accountId: string;
  bucket: string;
  key: string;
  contentType: string;
  accessKeyId: string;
  secretAccessKey: string;
  expiresInSeconds?: number;
  now?: Date;
}): Promise<PresignedPut> {
  const {
    accountId,
    bucket,
    key,
    contentType,
    accessKeyId,
    secretAccessKey,
    expiresInSeconds = UPLOAD_URL_TTL_SECONDS,
    now = new Date(),
  } = params;

  if (!accountId || !accessKeyId || !secretAccessKey) {
    throw new Error("R2 S3 credentials are not configured on the Worker.");
  }

  const host = `${accountId}.r2.cloudflarestorage.com`;
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const scope = `${dateStamp}/auto/s3/aws4_request`;
  const canonicalUri = `/${encodeRfc3986(bucket)}/${key.split("/").map(encodeRfc3986).join("/")}`;

  const queryParams: Record<string, string> = {
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": `${accessKeyId}/${scope}`,
    "X-Amz-Date": amzDate,
    "X-Amz-Expires": String(expiresInSeconds),
    "X-Amz-SignedHeaders": "content-type;host",
  };
  const canonicalQuery = Object.keys(queryParams)
    .sort()
    .map((name) => `${encodeRfc3986(name)}=${encodeRfc3986(queryParams[name])}`)
    .join("&");

  const canonicalHeaders = `content-type:${contentType.trim()}\nhost:${host}\n`;
  const signedHeaders = "content-type;host";
  const canonicalRequest = [
    "PUT",
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    await sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = await hmac(new TextEncoder().encode(`AWS4${secretAccessKey}`), dateStamp);
  const kRegion = await hmac(kDate, "auto");
  const kService = await hmac(kRegion, "s3");
  const kSigning = await hmac(kService, "aws4_request");
  const signature = toHex(await hmac(kSigning, stringToSign));

  return {
    uploadUrl: `https://${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`,
    requiredHeaders: { "Content-Type": contentType },
    expiresAt: new Date(now.getTime() + expiresInSeconds * 1000).toISOString(),
  };
}
