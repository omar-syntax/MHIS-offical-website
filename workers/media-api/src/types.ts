/** Minimal Cloudflare Workers + R2 bindings used by the media API (no SDK dependency). */
export type R2HTTPMetadata = {
  contentType?: string;
  cacheControl?: string;
  cacheExpiry?: Date;
};

export type R2Object = {
  key: string;
  size: number;
  etag: string;
  uploaded: Date;
  httpMetadata?: R2HTTPMetadata;
};

export type R2Objects = {
  objects: R2Object[];
  delimitedPrefixes: string[];
  truncated: boolean;
  cursor?: string;
};

export type R2Bucket = {
  head(key: string): Promise<R2Object | null>;
  list(options?: {
    prefix?: string;
    delimiter?: string;
    cursor?: string;
    limit?: number;
    startAfter?: string;
  }): Promise<R2Objects>;
  delete(keys: string | string[]): Promise<void>;
};

export type MediaWorkerEnv = {
  MEDIA_BUCKET: R2Bucket;
  MEDIA_SESSION_SECRET: string;
  R2_ACCOUNT_ID: string;
  R2_ACCESS_KEY_ID: string;
  R2_SECRET_ACCESS_KEY: string;
  CDN_BASE_URL?: string;
  ALLOWED_ORIGINS?: string;
  MAX_UPLOAD_BYTES?: string;
  CONTENT_REFERENCES_URL?: string;
};

export type ExecutionContext = {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
};
