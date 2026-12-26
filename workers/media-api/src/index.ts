import { bearerToken, isAllowedOrigin, verifySessionToken } from "./auth";
import {
  buildObjectKey,
  DEFAULT_MAX_UPLOAD_BYTES,
  isAllowedContentType,
  isValidObjectKey,
  isAllowedPrefix,
} from "./keys";
import { createPresignedPutUrl } from "./sigv4";
import type { MediaWorkerEnv, R2Object } from "./types";

const BUCKET_NAME = "mhis";
const DEFAULT_CDN = "https://cdn.rabta-eg.app";

type AssetKind = "image" | "video" | "other";

type JsonBody = Record<string, unknown>;
type CursorState = { r2?: string; after?: string };

function encodeCursor(state: CursorState): string {
  return btoa(JSON.stringify(state)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeCursor(raw: string | undefined): CursorState | null {
  if (!raw) return {};
  try {
    const normalized = raw.replace(/-/g, "+").replace(/_/g, "/");
    const parsed = JSON.parse(atob(normalized)) as CursorState;
    if (parsed && (typeof parsed.r2 === "string" || typeof parsed.after === "string")) return parsed;
    return null;
  } catch {
    return null;
  }
}

function kindFor(key: string, contentType?: string): AssetKind {
  const ext = key.split(".").pop()?.toLowerCase() ?? "";
  if (["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"].includes(ext)) return "image";
  if (["mp4", "webm", "mov"].includes(ext)) return "video";
  if (contentType?.startsWith("image/")) return "image";
  if (contentType?.startsWith("video/")) return "video";
  return "other";
}

function corsHeaders(request: Request, env: MediaWorkerEnv): Headers {
  const headers = new Headers();
  const origin = request.headers.get("Origin");
  if (origin && isAllowedOrigin(origin, env.ALLOWED_ORIGINS)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
    headers.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Authorization, Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
  }
  return headers;
}

function json(request: Request, env: MediaWorkerEnv, body: JsonBody, status = 200): Response {
  const headers = corsHeaders(request, env);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(body), { status, headers });
}

function error(request: Request, env: MediaWorkerEnv, code: string, message: string, status: number, details?: JsonBody): Response {
  return json(request, env, { error: { code, message, ...(details ?? {}) } }, status);
}

function maxUploadBytes(env: MediaWorkerEnv): number {
  const parsed = Number(env.MAX_UPLOAD_BYTES);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 100 * 1024 * 1024) : DEFAULT_MAX_UPLOAD_BYTES;
}

function cdnBase(env: MediaWorkerEnv): string {
  return (env.CDN_BASE_URL ?? DEFAULT_CDN).replace(/\/$/, "");
}

function serializeAsset(object: R2Object, env: MediaWorkerEnv) {
  const key = object.key;
  const base = cdnBase(env);
  const cdnUrl = `${base}/${key}`;
  const kind = kindFor(key, object.httpMetadata?.contentType);
  const thumbnailUrl =
    kind === "image" && !key.toLowerCase().endsWith(".svg")
      ? `${base}/cdn-cgi/image/width=240,format=auto/${key}`
      : cdnUrl;
  return {
    key,
    kind,
    size: object.size,
    uploadedAt: object.uploaded?.toISOString?.(),
    contentType: object.httpMetadata?.contentType,
    etag: object.etag,
    cdnUrl,
    thumbnailUrl,
  };
}

async function authorize(request: Request, env: MediaWorkerEnv, requiredScope: "media:read" | "media:write"): Promise<Response | null> {
  if (!env.MEDIA_SESSION_SECRET) {
    return error(request, env, "MEDIA_AUTH_NOT_CONFIGURED", "MEDIA_SESSION_SECRET is not configured on the media Worker.", 503);
  }
  const token = bearerToken(request);
  if (!token) {
    return error(request, env, "UNAUTHORIZED", "Missing bearer token.", 401);
  }
  const claims = await verifySessionToken(token, env.MEDIA_SESSION_SECRET, requiredScope);
  if (!claims) {
    return error(request, env, "UNAUTHORIZED", "Session token is invalid, expired, or missing the required scope.", 401);
  }
  return null;
}

async function handleList(request: Request, env: MediaWorkerEnv, url: URL): Promise<Response> {
  const prefix = url.searchParams.get("prefix") ?? "";
  const type = url.searchParams.get("type") ?? "all";
  const query = (url.searchParams.get("q") ?? "").trim().toLowerCase();
  const cursorState = decodeCursor(url.searchParams.get("cursor") ?? undefined);
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 24, 1), 100);

  if (!isAllowedPrefix(prefix)) {
    return error(request, env, "INVALID_PREFIX", "Prefix must be empty, 'images/', or 'videos/'.", 400);
  }
  if (!["all", "image", "video"].includes(type)) {
    return error(request, env, "INVALID_TYPE", "Type must be 'all', 'image', or 'video'.", 400);
  }
  if (!cursorState) {
    return error(request, env, "INVALID_CURSOR", "Pagination cursor is invalid.", 400);
  }

  // Narrow the R2 prefix by type where possible so browsing never scans irrelevant folders.
  if ((type === "image" && prefix === "videos/") || (type === "video" && prefix === "images/")) {
    return json(request, env, { objects: [], truncated: false });
  }
  const effectivePrefix = type === "image" ? "images/" : type === "video" ? "videos/" : prefix;

  // One bounded R2 list per request (max 100 keys). Cursor advances via the R2 cursor
  // on page boundaries or the last returned key (startAfter) when stopping mid-page.
  // Original object bodies are never downloaded here; only metadata is returned.
  const page = await env.MEDIA_BUCKET.list({
    prefix: effectivePrefix,
    limit: query ? 100 : Math.min(Math.max(limit, 24), 100),
    ...(cursorState.r2 ? { cursor: cursorState.r2 } : {}),
    ...(!cursorState.r2 && cursorState.after ? { startAfter: cursorState.after } : {}),
  });

  const filtered = query ? page.objects.filter((object) => object.key.toLowerCase().includes(query)) : page.objects;
  const matches = filtered.slice(0, limit);
  let nextCursor: string | undefined;
  if (filtered.length > limit && matches.length > 0) {
    nextCursor = encodeCursor({ after: matches[matches.length - 1].key });
  } else if (page.truncated && page.cursor) {
    nextCursor = encodeCursor({ r2: page.cursor });
  }

  const objects = await Promise.all(
    matches.map(async (object) => {
      const head = await env.MEDIA_BUCKET.head(object.key);
      return serializeAsset(head ?? object, env);
    }),
  );

  return json(request, env, {
    objects,
    ...(nextCursor ? { cursor: nextCursor } : {}),
    truncated: Boolean(nextCursor),
  });
}

async function handleInfo(request: Request, env: MediaWorkerEnv, url: URL): Promise<Response> {
  const key = url.searchParams.get("key") ?? "";
  if (!isValidObjectKey(key)) {
    return error(request, env, "INVALID_KEY", "Only images/* and videos/* object keys are supported.", 400);
  }
  const object = await env.MEDIA_BUCKET.head(key);
  if (!object) return error(request, env, "NOT_FOUND", "Media object not found.", 404);
  return json(request, env, { object: serializeAsset(object, env) });
}

async function handleUploadUrl(request: Request, env: MediaWorkerEnv): Promise<Response> {
  let body: JsonBody;
  try {
    body = (await request.json()) as JsonBody;
  } catch {
    return error(request, env, "INVALID_JSON", "Request body must be JSON.", 400);
  }

  const size = Number(body.size);
  const declaredContentType = typeof body.contentType === "string" ? body.contentType.toLowerCase() : "";
  if (!Number.isFinite(size) || size <= 0) {
    return error(request, env, "INVALID_SIZE", "File size is required.", 400);
  }
  if (size > maxUploadBytes(env)) {
    return error(request, env, "FILE_TOO_LARGE", `Maximum upload size is ${maxUploadBytes(env)} bytes.`, 413);
  }

  let key = typeof body.key === "string" ? body.key : "";
  if (!key) {
    const folder = body.folder === "videos" ? "videos" : body.folder === "images" ? "images" : null;
    const filename = typeof body.filename === "string" ? body.filename : "";
    if (!folder || !filename) {
      return error(request, env, "INVALID_KEY", "Provide a valid object key or folder + filename.", 400);
    }
    key = buildObjectKey(folder, filename) ?? "";
  }
  if (!isValidObjectKey(key)) {
    return error(request, env, "INVALID_KEY", "Only images/* and videos/* object keys are supported.", 400);
  }
  if (!declaredContentType || !isAllowedContentType(declaredContentType)) {
    return error(request, env, "UNSUPPORTED_FILE_TYPE", "File type is not allowed.", 415);
  }
  const declaredKind = declaredContentType.startsWith("image/") ? "images" : "videos";
  if (!key.startsWith(`${declaredKind}/`)) {
    return error(request, env, "TYPE_KEY_MISMATCH", "Content type does not match the object folder.", 400);
  }

  const existing = await env.MEDIA_BUCKET.head(key);
  if (existing) {
    return error(request, env, "DUPLICATE_KEY", "A file with this name already exists.", 409, {
      key,
      cdnUrl: `${cdnBase(env)}/${key}`,
    });
  }

  try {
    const ticket = await createPresignedPutUrl({
      accountId: env.R2_ACCOUNT_ID,
      bucket: BUCKET_NAME,
      key,
      contentType: declaredContentType,
      accessKeyId: env.R2_ACCESS_KEY_ID,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    });
    return json(request, env, {
      key,
      cdnUrl: `${cdnBase(env)}/${key}`,
      ...ticket,
      maxBytes: maxUploadBytes(env),
    });
  } catch (cause) {
    return error(request, env, "R2_UPLOAD_NOT_CONFIGURED", cause instanceof Error ? cause.message : "R2 S3 credentials missing.", 503);
  }
}

async function handleComplete(request: Request, env: MediaWorkerEnv): Promise<Response> {
  let body: JsonBody;
  try {
    body = (await request.json()) as JsonBody;
  } catch {
    return error(request, env, "INVALID_JSON", "Request body must be JSON.", 400);
  }
  const key = typeof body.key === "string" ? body.key : "";
  if (!isValidObjectKey(key)) {
    return error(request, env, "INVALID_KEY", "Only images/* and videos/* object keys are supported.", 400);
  }
  const object = await env.MEDIA_BUCKET.head(key);
  if (!object) {
    return error(request, env, "UPLOAD_NOT_VERIFIED", "Uploaded object was not found in R2.", 409);
  }
  if (object.size > maxUploadBytes(env)) {
    await env.MEDIA_BUCKET.delete(key);
    return error(request, env, "FILE_TOO_LARGE", "Uploaded object exceeds the allowed size and was removed.", 413);
  }
  if (body.expectedSize !== undefined && Number(body.expectedSize) !== object.size) {
    return error(request, env, "SIZE_MISMATCH", "Uploaded object size does not match the selected file.", 409);
  }
  return json(request, env, { object: serializeAsset(object, env) });
}

async function handleDelete(request: Request, env: MediaWorkerEnv, url: URL, token: string): Promise<Response> {
  const key = url.searchParams.get("key") ?? "";
  if (!isValidObjectKey(key)) {
    return error(request, env, "INVALID_KEY", "Only images/* and videos/* object keys are supported.", 400);
  }
  const existing = await env.MEDIA_BUCKET.head(key);
  if (!existing) return error(request, env, "NOT_FOUND", "Media object not found.", 404);

  if (!env.CONTENT_REFERENCES_URL) {
    return error(request, env, "REFERENCE_CHECK_UNAVAILABLE", "Reference checking must be configured before deletions are allowed.", 503);
  }

  let referenceResponse: Response;
  try {
    referenceResponse = await fetch(env.CONTENT_REFERENCES_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ key }),
    });
  } catch {
    return error(request, env, "REFERENCE_CHECK_FAILED", "Could not verify whether this asset is in use.", 503);
  }
  if (!referenceResponse.ok) {
    return error(request, env, "REFERENCE_CHECK_FAILED", "Reference service returned an error.", 503);
  }
  const references = (await referenceResponse.json()) as { inUse?: boolean; locations?: string[] };
  if (references.inUse) {
    return error(request, env, "MEDIA_IN_USE", "This asset is referenced by published content or drafts and cannot be deleted.", 409, {
      locations: references.locations ?? [],
    });
  }

  await env.MEDIA_BUCKET.delete(key);
  return json(request, env, { deleted: key });
}

const mediaApi = {
  async fetch(request: Request, env: MediaWorkerEnv): Promise<Response> {
    try {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: corsHeaders(request, env) });
      }

      const origin = request.headers.get("Origin");
      if (origin && !isAllowedOrigin(origin, env.ALLOWED_ORIGINS)) {
        return error(request, env, "ORIGIN_NOT_ALLOWED", "Origin is not allowed.", 403);
      }

      const url = new URL(request.url);
      const method = request.method;
      const scope = method === "GET" ? "media:read" : "media:write";
      const authError = await authorize(request, env, scope);
      if (authError) return authError;
      const token = bearerToken(request) ?? "";

      if (method === "GET" && url.pathname === "/media") return handleList(request, env, url);
      if (method === "GET" && url.pathname === "/media/info") return handleInfo(request, env, url);
      if (method === "POST" && url.pathname === "/media/upload-url") return handleUploadUrl(request, env);
      if (method === "POST" && url.pathname === "/media/complete") return handleComplete(request, env);
      if (method === "DELETE" && url.pathname === "/media") return handleDelete(request, env, url, token);

      return error(request, env, "NOT_FOUND", "Unknown media API endpoint.", 404);
    } catch (cause) {
      return error(request, env, "INTERNAL_ERROR", cause instanceof Error ? cause.message : "Unexpected error.", 500);
    }
  },
};

export default mediaApi;
