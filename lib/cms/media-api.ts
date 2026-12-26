/** Shared contract between the CMS media library and the Cloudflare Workers media API. */
export type MediaAssetKind = "image" | "video";

export type MediaAsset = {
  /** Canonical R2 object key, e.g. "images/mhis-campus-exterior.jpg". */
  key: string;
  kind: MediaAssetKind | "other";
  size: number;
  uploadedAt?: string;
  contentType?: string;
  etag?: string;
  cdnUrl: string;
  thumbnailUrl: string;
};

export type MediaListResponse = {
  objects: MediaAsset[];
  cursor?: string;
  truncated: boolean;
};

export type MediaUploadTicket = {
  key: string;
  cdnUrl: string;
  uploadUrl: string;
  requiredHeaders: Record<string, string>;
  expiresAt: string;
  maxBytes: number;
};

export type MediaQuery = {
  prefix?: string;
  type?: "all" | MediaAssetKind;
  q?: string;
  cursor?: string;
  limit?: number;
};

export type MediaReferenceCheck = {
  inUse: boolean;
  locations: string[];
};

const MEDIA_PREFIXES = ["images/", "videos/"] as const;
const IMAGE_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"]);
const VIDEO_EXTENSIONS = new Set(["mp4", "webm", "mov"]);

const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "https://cdn.rabta-eg.app").replace(/\/$/, "");

export function mediaCdnUrl(key: string): string {
  if (!key) return "";
  if (/^(?:[a-z]+:|\/\/)/i.test(key)) return key;
  return `${MEDIA_BASE}/${key.replace(/^\/+/, "")}`;
}

export function mediaThumbnailUrl(key: string, width = 240): string {
  const url = mediaCdnUrl(key);
  if (!url || mediaKindFromKey(key) !== "image") return url;
  if (url.toLowerCase().endsWith(".svg")) return url;
  return `${MEDIA_BASE}/cdn-cgi/image/width=${width},format=auto/${key.replace(/^\/+/, "")}`;
}

export function mediaKindFromKey(key: string): MediaAssetKind | "other" {
  const ext = key.split(".").pop()?.toLowerCase() ?? "";
  if (IMAGE_EXTENSIONS.has(ext)) return "image";
  if (VIDEO_EXTENSIONS.has(ext)) return "video";
  return "other";
}

export function isManagedMediaKey(key: string): boolean {
  const normalized = key.replace(/^\/+/, "");
  return MEDIA_PREFIXES.some((prefix) => normalized.startsWith(prefix)) && !normalized.includes("..");
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** exponent;
  return `${value >= 10 || exponent === 0 ? Math.round(value) : value.toFixed(1)} ${units[exponent]}`;
}

export function contentTypeFromKey(key: string): string {
  const ext = key.split(".").pop()?.toLowerCase() ?? "";
  const types: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
    avif: "image/avif",
    svg: "image/svg+xml",
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
  };
  return types[ext] ?? "application/octet-stream";
}
