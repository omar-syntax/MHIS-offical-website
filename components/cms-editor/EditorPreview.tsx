"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { parseCmsMessage, postCmsMessage, type EditorSelection } from "@/lib/cms/editor-bridge";
import type { PageDocument } from "@/lib/cms/types";
import { CmsSectionRenderer } from "./CmsSectionRenderer";

/**
 * Mounted inside the preview iframe only when `?cmsEditor=1`.
 * Unbound routes keep rendering the untouched public `children`; bound routes
 * render the live in-memory `PageDocument` through the real React components.
 */
export function EditorPreview({ path, children }: { path: string; children: ReactNode }) {
  const [page, setPage] = useState<PageDocument | null>(null);
  const [selection, setSelection] = useState<EditorSelection | null>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const message = parseCmsMessage(event);
      if (!message) return;
      if (message.type === "cms:document" && message.path === path) {
        setPage(message.page);
        postCmsMessage(window.parent, { type: "cms:ready", path });
      }
      if (message.type === "cms:select") {
        setSelection(message.selection);
      }
    };

    window.addEventListener("message", onMessage);
    postCmsMessage(window.parent, { type: "cms:hello", path });
    return () => window.removeEventListener("message", onMessage);
  }, [path]);

  // After a document update React replaces rendered DOM nodes; re-broadcast
  // the active selection so the canvas re-applies its outline and toolbar.
  useEffect(() => {
    if (!page) return;
    postCmsMessage(window.parent, { type: "cms:select", selection });
  }, [page, selection]);

  useEffect(() => {
    if (!selection) return;
    const root = document.querySelector<HTMLElement>(`[data-cms-section="${CSS.escape(selection.sectionId)}"]`);
    if (!root) return;
    const target = selection.fieldPath
      ? root.querySelector<HTMLElement>(`[data-cms-field="${CSS.escape(selection.fieldPath)}"]`) ?? root
      : root;
    target.scrollIntoView({ behavior: "auto", block: "center" });
  }, [selection]);

  if (!page) return <>{children}</>;

  return <main id="main-content">{page.sections.map((section) => <CmsSectionRenderer key={section.id} section={section} />)}</main>;
}
