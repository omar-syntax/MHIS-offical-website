const CDN_HOST = "cdn.rabta-eg.app";

type ImageLoaderParams = {
  src: string;
  width: number;
  quality?: number;
};

export default function cloudflareImageLoader({ src, width, quality }: ImageLoaderParams): string {
  if (!src) return src;

  // Local assets are served as-is.
  if (src.startsWith("/assets/")) return src;

  try {
    const url = new URL(src, "https://cdn.rabta-eg.app");
    const isCdnImage = url.hostname === CDN_HOST && url.pathname.startsWith("/images/");

    if (!isCdnImage) {
      return src;
    }

    // SVGs don't need raster transforms.
    if (url.pathname.toLowerCase().endsWith(".svg")) {
      return src;
    }

    const params = [`width=${width}`, `quality=${quality ?? 75}`, "format=auto"].join(",");
    return `${url.origin}/cdn-cgi/image/${params}${url.pathname}`;
  } catch {
    return src;
  }
}
