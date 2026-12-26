"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const EditorPreview = dynamic(
  () => import("@/components/cms-editor/EditorPreview").then((module) => module.EditorPreview),
  { ssr: false },
);
const EditorCanvas = dynamic(
  () => import("@/components/cms-editor/EditorCanvas").then((module) => module.EditorCanvas),
  { ssr: false },
);

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const [editorMode, setEditorMode] = useState(false);

  useEffect(() => {
    // Editor runtime activates only inside the same-origin CMS preview iframe.
    // Direct top-level visits to public pages never load editor chunks.
    const isPreviewFrame = window.parent !== window;
    const flag = new URLSearchParams(window.location.search).get("cmsEditor") === "1";
    const active = isPreviewFrame && flag;
    setEditorMode(active);

    if (!active) return;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return <>{children}</>;
  }

  if (editorMode) {
    return (
      <>
        <Navbar />
        <EditorPreview path={pathname}>{children}</EditorPreview>
        <Footer />
        <EditorCanvas />
      </>
    );
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
