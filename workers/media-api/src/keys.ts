export const DEFAULT_MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB
export const UPLOAD_URL_TTL_SECONDS = 300;

const ALLOWED_EXTENSIONS: Record<string, "image" | "video"> = {
  jpg: "image",
  jpeg: "image",
  png: "image",
  webp: "image",
  gif: "image",
  avif: "image",
  svg: "image",
  mp4: "video",
  webm: "video",
  mov: "video",
};

const ALLOWED_CONTENT_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

export function sanitizeSegment(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\.+/, "")
    .replace(/[.]+$/, "")
    .slice(0, 120);
}

export function buildObjectKey(folder: "images" | "videos", filename: string): string | null {
  const extension = filename.split(".").pop()?.toLowerCase() ?? "";
  const expectedKind = ALLOWED_EXTENSIONS[extension];
  const expectedFolder = expectedKind === "image" ? "images" : "videos";
  if (!expectedKind || expectedFolder !== folder) return null;

  const base = sanitizeSegment(filename.slice(0, filename.length - extension.length - 1));
  if (!base) return null;
  return `${folder}/${base}.${extension}`;
}

export function isValidObjectKey(key: string): boolean {
  if (!key || key.length > 300 || key.startsWith("/") || key.includes("..") || key.includes("\\")) return false;
  const parts = key.split("/");
  if (parts.length !== 2 || (parts[0] !== "images" && parts[0] !== "videos")) return false;
  return /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.[a-zA-Z0-9]+$/.test(parts[1]);
}

export function isAllowedContentType(contentType: string): boolean {
  return ALLOWED_CONTENT_TYPES.has(contentType.toLowerCase());
}

export function isAllowedPrefix(prefix: string): boolean {
  return prefix === "" || prefix === "images/" || prefix === "videos/";
}
