import { NextResponse } from "next/server";
import { getCmsContentStore } from "@/lib/cms/firestore-store";
import { createBlankPageDocument, getInitialPageDocument, normalizeCmsPath } from "@/lib/cms/page-documents";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const path = normalizeCmsPath(url.searchParams.get("path") ?? "/");
  const store = getCmsContentStore();
  const bundle = await store.getPageBundle(path);
  const published = bundle?.published ?? null;

  if (!published) {
    const fallback = getInitialPageDocument(path) ?? createBlankPageDocument(path);
    return NextResponse.json(
      { ok: true, path, page: null, fallback },
      {
        status: 404,
        headers: {
          "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      path,
      page: published,
      revision: bundle?.revision ?? 0,
      publishedAt: bundle?.publishedAt ?? null,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=3600",
      },
    },
  );
}
