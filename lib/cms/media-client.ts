"use client";

import type {
  MediaAsset,
  MediaListResponse,
  MediaQuery,
  MediaUploadTicket,
} from "./media-api";

export const MAX_CLIENT_UPLOAD_BYTES = 50 * 1024 * 1024;

export const ALLOWED_UPLOAD_TYPES: Record<string, "images" | "videos"> = {
  "image/jpeg": "images",
  "image/png": "images",
  "image/webp": "images",
  "image/gif": "images",
  "image/avif": "images",
  "image/svg+xml": "images",
  "video/mp4": "videos",
  "video/webm": "videos",
  "video/quicktime": "videos",
};

export class MediaApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details: Record<string, unknown>;

  constructor(code: string, message: string, status: number, details: Record<string, unknown> = {}) {
    super(message);
    this.name = "MediaApiError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

type MediaSession = { token: string; expiresAt: string; apiUrl: string };
type ApiErrorBody = { error?: { code?: string; message?: string; [key: string]: unknown } };

let cachedSession: MediaSession | null = null;
let pendingSession: Promise<MediaSession> | null = null;

export async function getMediaSession(forceRefresh = false): Promise<MediaSession> {
  if (!forceRefresh && cachedSession && Date.parse(cachedSession.expiresAt) - Date.now() > 60_000) {
    return cachedSession;
  }
  if (pendingSession) return pendingSession;

  pendingSession = fetch("/api/cms/media-session/", { method: "POST", cache: "no-store" })
    .then(async (response) => {
      const body = (await response.json()) as MediaSession & ApiErrorBody;
      if (!response.ok || !body.token || !body.apiUrl) {
        throw new MediaApiError(
          body.error?.code ?? "SESSION_UNAVAILABLE",
          body.error?.message ?? "Media API session is not available.",
          response.status,
        );
      }
      cachedSession = { token: body.token, expiresAt: body.expiresAt, apiUrl: body.apiUrl.replace(/\/+$/, "") };
      return cachedSession;
    })
    .finally(() => {
      pendingSession = null;
    });

  return pendingSession;
}

export function clearMediaSession(): void {
  cachedSession = null;
}

async function apiRequest<T>(path: string, init: RequestInit = {}, retryOnUnauthorized = true): Promise<T> {
  const session = await getMediaSession();
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${session.token}`);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  const response = await fetch(`${session.apiUrl}${path}`, { ...init, headers, cache: "no-store" });
  if (response.status === 401 && retryOnUnauthorized) {
    clearMediaSession();
    return apiRequest<T>(path, init, false);
  }

  const body = (await response.json().catch(() => ({}))) as T & ApiErrorBody;
  if (!response.ok) {
    const details = { ...(body.error ?? {}) };
    const code = typeof details.code === "string" ? details.code : "MEDIA_API_ERROR";
    const message = typeof details.message === "string" ? details.message : `Media API error (${response.status}).`;
    throw new MediaApiError(code, message, response.status, details);
  }
  return body;
}

export async function listMedia(query: MediaQuery = {}): Promise<MediaListResponse> {
  const params = new URLSearchParams();
  if (query.prefix) params.set("prefix", query.prefix);
  if (query.type && query.type !== "all") params.set("type", query.type);
  if (query.q?.trim()) params.set("q", query.q.trim());
  if (query.cursor) params.set("cursor", query.cursor);
  params.set("limit", String(query.limit ?? 24));
  return apiRequest<MediaListResponse>(`/media?${params.toString()}`);
}

export async function getMediaInfo(key: string): Promise<{ object: MediaAsset }> {
  return apiRequest<{ object: MediaAsset }>(`/media/info?key=${encodeURIComponent(key)}`);
}

export async function requestUploadTicket(file: File, folder: "images" | "videos"): Promise<MediaUploadTicket> {
  return apiRequest<MediaUploadTicket>("/media/upload-url", {
    method: "POST",
    body: JSON.stringify({
      filename: file.name,
      folder,
      contentType: file.type,
      size: file.size,
    }),
  });
}

/** Direct browser PUT to Cloudflare R2 using a short-lived presigned URL; file bytes bypass Next.js. */
export function uploadFileToR2(
  ticket: MediaUploadTicket,
  file: File,
  onProgress?: (percent: number) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", ticket.uploadUrl, true);
    for (const [name, value] of Object.entries(ticket.requiredHeaders)) {
      xhr.setRequestHeader(name, value);
    }
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(100);
        resolve();
      } else {
        reject(new MediaApiError("R2_PUT_FAILED", `Direct upload failed (HTTP ${xhr.status}).`, xhr.status));
      }
    };
    xhr.onerror = () => reject(new MediaApiError("R2_PUT_NETWORK_ERROR", "Could not reach Cloudflare R2.", 0));
    xhr.onabort = () => reject(new MediaApiError("R2_PUT_ABORTED", "Upload was cancelled.", 0));
    xhr.send(file);
  });
}

export async function completeUpload(key: string, expectedSize: number): Promise<{ object: MediaAsset }> {
  return apiRequest<{ object: MediaAsset }>("/media/complete", {
    method: "POST",
    body: JSON.stringify({ key, expectedSize }),
  });
}

export async function deleteMedia(key: string): Promise<{ deleted: string }> {
  return apiRequest<{ deleted: string }>(`/media?key=${encodeURIComponent(key)}`, { method: "DELETE" });
}
