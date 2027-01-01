import { unstable_cache } from "next/cache";
import type { ReactNode } from "react";

import { CmsSectionRenderer } from "./CmsSectionRenderer";
import { getCmsContentStore } from "@/lib/cms/firestore-store";
import { normalizeCmsPath } from "@/lib/cms/page-documents";
import type { PageDocument } from "@/lib/cms/types";

/**
 * Server-rendered public page shell. When an administrator has published a
 * CMS document for this route, the published sections replace the static
 * baseline composition; otherwise the original public markup is rendered
 * unchanged. Firestore reads are cached per route and invalidated on publish.
 */
export async function PublishedPageMain({
  path,
  className,
  children,
}: {
  readonly path: string;
  readonly className?: string;
  readonly children: ReactNode;
}) {
  const normalized = normalizeCmsPath(path);
  let published: PageDocument | null = null;

  try {
    const store = getCmsContentStore();
    if (store.kind === "configured") {
      published = await unstable_cache(
        async () => (await store.getPageBundle(normalized))?.published ?? null,
        ["cms-published-page", normalized],
        { revalidate: 300, tags: [`cms-page:${normalized}`] },
      )();
    }
  } catch {
    published = null;
  }

  if (published && published.sections.length > 0) {
    return (
      <main id="main-content" className={className ?? "bg-surface text-ink"}>
        {published.sections.map((section) => (
          <CmsSectionRenderer key={section.id} section={section} />
        ))}
      </main>
    );
  }

  return (
    <main id="main-content" className={className}>
      {children}
    </main>
  );
}
