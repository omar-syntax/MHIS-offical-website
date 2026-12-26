"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getAuth, signOut } from "firebase/auth";
import {
  getByPath,
  parseCmsMessage,
  postCmsMessage,
  setByPath,
  type EditorSelection,
} from "@/lib/cms/editor-bridge";
import { getInitialPageDocument, listMappedPaths } from "@/lib/cms/page-documents";
import { getSectionDefinition, sectionRegistry, type SectionType } from "@/lib/cms/registry";
import { cmsRouteGroups, cmsRoutes } from "@/lib/cms/routes";
import type { MediaKind, MediaRef, PageDocument, SectionInstance } from "@/lib/cms/types";
import type { CmsRevisionRecord } from "@/lib/cms/firestore";
import { getFirebaseClientApp } from "@/lib/firebase/client";
import { CmsFieldControl } from "./InspectorFields";
import { MediaLibrary } from "./MediaLibrary";
import { SectionTree } from "./SectionTree";

type Viewport = "desktop" | "tablet" | "mobile";
type HistoryStack = { past: PageDocument[]; future: PageDocument[] };
type SaveState = "idle" | "loading" | "saving" | "saved" | "error";
type MediaPickerState = {
  sectionId: string;
  fieldPath: string;
  kinds?: MediaKind[];
  current: MediaRef;
} | null;

const viewportSizes: Record<Viewport, { label: string; width: number; height: number }> = {
  desktop: { label: "Desktop", width: 1440, height: 1024 },
  tablet: { label: "Tablet", width: 768, height: 1024 },
  mobile: { label: "Mobile", width: 390, height: 844 },
};

const emptyHistory: HistoryStack = { past: [], future: [] };

function createSection(type: SectionType): SectionInstance {
  const definition = sectionRegistry[type];
  return {
    id: `${type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    data: structuredClone(definition.defaults) as Record<string, unknown>,
  };
}

function initialDocuments(): Record<string, PageDocument | null> {
  return Object.fromEntries(listMappedPaths().map((path) => [path, getInitialPageDocument(path)]));
}

export function EditorShell({ adminEmail }: { adminEmail?: string }) {
  const [selectedPath, setSelectedPath] = useState<string>(cmsRoutes[0]?.path ?? "/");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [frameKey, setFrameKey] = useState(0);
  const [query, setQuery] = useState("");
  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const [previewBounds, setPreviewBounds] = useState({ width: 0, height: 0 });
  const [documents, setDocuments] = useState<Record<string, PageDocument | null>>(initialDocuments);
  const [history, setHistory] = useState<HistoryStack>(emptyHistory);
  const [selection, setSelection] = useState<EditorSelection | null>(null);
  const [ready, setReady] = useState(false);
  const [mediaPicker, setMediaPicker] = useState<MediaPickerState>(null);
  const [saveState, setSaveState] = useState<SaveState>("loading");
  const [saveMessage, setSaveMessage] = useState<string>("Loading content…");
  const [contentVersion, setContentVersion] = useState(0);
  const [publishedVersion, setPublishedVersion] = useState<number | null>(null);
  const [revisions, setRevisions] = useState<CmsRevisionRecord[]>([]);
  const [dirty, setDirty] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const previewPaneRef = useRef<HTMLDivElement>(null);
  const resizeStateRef = useRef<{ startX: number; startWidth: number } | null>(null);
  const autosaveTimerRef = useRef<number | null>(null);
  const loadRequestRef = useRef(0);
  const currentVersionRef = useRef(0);
  const currentDocument = documents[selectedPath] ?? null;

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cmsRoutes;
    return cmsRoutes.filter((route) => route.label.toLowerCase().includes(q) || route.path.toLowerCase().includes(q));
  }, [query]);

  const selectedRoute = useMemo(() => cmsRoutes.find((route) => route.path === selectedPath) ?? cmsRoutes[0], [selectedPath]);
  const frameSrc = useMemo(() => {
    const url = new URL(selectedPath, "http://localhost");
    url.searchParams.set("cmsEditor", "1");
    return `${url.pathname}${url.search}${url.hash}`;
  }, [selectedPath]);

  const mappedPaths = useMemo(() => new Set(listMappedPaths()), []);
  const selectedSection = useMemo(
    () => currentDocument?.sections.find((section) => section.id === selection?.sectionId) ?? null,
    [currentDocument, selection?.sectionId],
  );
  const selectedDefinition = selectedSection ? getSectionDefinition(selectedSection.type) : null;
  const showInspectorSidebar = Boolean(currentDocument && selectedSection && selectedDefinition && selection);
  const activeViewport = viewportSizes[viewport];
  const previewScale = useMemo(() => {
    if (previewBounds.width <= 0 || previewBounds.height <= 0) return 1;
    const fitScale = Math.min(previewBounds.width / activeViewport.width, previewBounds.height / activeViewport.height, 1);
    return Math.min(fitScale * 1.35, 1.8);
  }, [activeViewport.height, activeViewport.width, previewBounds.height, previewBounds.width]);

  const refreshRevisions = useCallback(async (path: string) => {
    const response = await fetch(`/api/cms/content/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "list-revisions", path, scope: "page", limit: 8 }),
    });
    if (!response.ok) return;
    const body = (await response.json()) as { result?: CmsRevisionRecord[] };
    setRevisions(Array.isArray(body.result) ? body.result : []);
  }, []);

  const loadPage = useCallback(async (path: string) => {
    const requestId = ++loadRequestRef.current;
    setSaveState("loading");
    setSaveMessage("Loading content…");
    try {
      const response = await fetch(`/api/cms/content?path=${encodeURIComponent(path)}`);
      const body = (await response.json().catch(() => null)) as
        | { ok: true; bundle?: { draft?: PageDocument; revision?: number; publishedAt?: string | null } }
        | { error?: { message?: string } }
        | null;

      if (requestId !== loadRequestRef.current) return;
      if (!response.ok || !body || !("ok" in body)) {
        throw new Error((body as { error?: { message?: string } } | null)?.error?.message ?? "Failed to load CMS content.");
      }

      const bundle = body.bundle;
      const page = bundle?.draft ?? getInitialPageDocument(path) ?? createSectionlessPageDocument(path);
      setDocuments((previous) => ({ ...previous, [path]: page }));
      setContentVersion(bundle?.revision ?? 0);
      currentVersionRef.current = bundle?.revision ?? 0;
      setPublishedVersion(bundle?.publishedAt ? (bundle.revision ?? 0) : null);
      setDirty(false);
      setSaveState("saved");
      setSaveMessage("Loaded");
      setHistory(emptyHistory);
      setSelection(null);
      void refreshRevisions(path);
    } catch (error) {
      if (requestId !== loadRequestRef.current) return;
      const message = error instanceof Error ? error.message : "Failed to load CMS content.";
      setSaveState("error");
      setSaveMessage(message);
    }
  }, [refreshRevisions]);

  const saveCurrentDraft = useCallback(async (publish = false) => {
    if (!currentDocument) return;
    const action = publish ? "publish-page" : "save-page";
    setSaveState("saving");
    setSaveMessage(publish ? "Publishing…" : "Saving…");
    try {
      const response = await fetch("/api/cms/content/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          path: selectedPath,
          expectedVersion: currentVersionRef.current,
          note: publish ? `Published from CMS by ${adminEmail ?? "admin"}` : undefined,
          bundle: { draft: currentDocument, published: null, revision: currentVersionRef.current },
        }),
      });
      const body = (await response.json().catch(() => null)) as { ok?: boolean; result?: { contentVersion?: number }; error?: { message?: string } } | null;
      if (!response.ok || !body?.ok) {
        throw new Error(body?.error?.message ?? (publish ? "Publish failed." : "Save failed."));
      }

      const nextVersion = body.result?.contentVersion ?? currentVersionRef.current + 1;
      currentVersionRef.current = nextVersion;
      setContentVersion(nextVersion);
      setDirty(false);
      setSaveState("saved");
      setSaveMessage(publish ? "Published" : "Saved");
      if (publish) setPublishedVersion(nextVersion);
      void refreshRevisions(selectedPath);
    } catch (error) {
      setSaveState("error");
      setSaveMessage(error instanceof Error ? error.message : publish ? "Publish failed." : "Save failed.");
    }
  }, [adminEmail, currentDocument, refreshRevisions, selectedPath]);

  const restoreRevision = useCallback(async (revisionId: string) => {
    setSaveState("saving");
    setSaveMessage("Restoring revision…");
    try {
      const response = await fetch("/api/cms/content/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "restore-page",
          path: selectedPath,
          revisionId,
          expectedVersion: currentVersionRef.current,
        }),
      });
      const body = (await response.json().catch(() => null)) as { ok?: boolean; error?: { message?: string } } | null;
      if (!response.ok || !body?.ok) throw new Error(body?.error?.message ?? "Restore failed.");
      await loadPage(selectedPath);
    } catch (error) {
      setSaveState("error");
      setSaveMessage(error instanceof Error ? error.message : "Restore failed.");
    }
  }, [loadPage, selectedPath]);

  function createSectionlessPageDocument(path: string): PageDocument {
    const route = cmsRoutes.find((entry) => entry.path === path);
    return {
      id: (route?.id ?? path.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "")) || "page",
      slug: path,
      title: route?.label ?? "Untitled page",
      template: "standard",
      seo: { title: route?.label ?? "Untitled page" },
      sections: [],
    };
  }

  useEffect(() => {
    if (!isResizingSidebar) return;

    const onPointerMove = (event: PointerEvent) => {
      const state = resizeStateRef.current;
      if (!state) return;
      const delta = event.clientX - state.startX;
      setSidebarWidth(Math.min(560, Math.max(260, state.startWidth + delta)));
    };

    const stopResizing = () => {
      setIsResizingSidebar(false);
      resizeStateRef.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopResizing, { once: true });
    window.addEventListener("pointercancel", stopResizing, { once: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopResizing);
      window.removeEventListener("pointercancel", stopResizing);
    };
  }, [isResizingSidebar]);

  useEffect(() => {
    const element = previewPaneRef.current;
    if (!element) return;

    const updateBounds = () => {
      setPreviewBounds({ width: element.clientWidth, height: element.clientHeight });
    };

    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    observer.observe(element);
    window.addEventListener("resize", updateBounds);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, [selectedPath]);

  const commit = useCallback((next: PageDocument) => {
    setDocuments((previous) => ({ ...previous, [selectedPath]: next }));
    setHistory((previous) => ({
      past: currentDocument ? [...previous.past, currentDocument].slice(-50) : previous.past,
      future: [],
    }));
    setDirty(true);
    setSaveState("idle");
    setSaveMessage("Unsaved changes");
  }, [currentDocument, selectedPath]);

  const updateSections = useCallback((updater: (sections: SectionInstance[]) => SectionInstance[]) => {
    if (!currentDocument) return;
    commit({ ...currentDocument, sections: updater(currentDocument.sections) });
  }, [commit, currentDocument]);

  const updateField = useCallback((sectionId: string, fieldPath: string, value: unknown) => {
    updateSections((sections) =>
      sections.map((section) =>
        section.id === sectionId
          ? { ...section, data: setByPath(section.data, fieldPath, value) as Record<string, unknown> }
          : section,
      ),
    );
  }, [updateSections]);

  const browseMedia = useCallback((sectionId: string, fieldPath: string, kinds: MediaKind[] | undefined, current: MediaRef) => {
    setMediaPicker({ sectionId, fieldPath, kinds, current });
  }, []);

  const pickMedia = useCallback((assetKey: string, asset: { key: string; cdnUrl: string; kind: string; contentType?: string; size: number }) => {
    if (!mediaPicker) return;
    updateField(mediaPicker.sectionId, mediaPicker.fieldPath, {
      ...mediaPicker.current,
      key: assetKey,
      url: asset.cdnUrl,
      kind: asset.kind,
      mimeType: asset.contentType,
      size: asset.size,
    });
    setMediaPicker(null);
  }, [mediaPicker, updateField]);

  const updateSectionSettings = useCallback((sectionId: string, patch: Partial<SectionInstance["settings"]>) => {
    updateSections((sections) =>
      sections.map((section) =>
        section.id === sectionId ? { ...section, settings: { ...section.settings, ...patch } } : section,
      ),
    );
  }, [updateSections]);

  const moveSection = useCallback((from: number, to: number) => {
    updateSections((sections) => {
      if (from < 0 || to < 0 || from >= sections.length || to >= sections.length || from === to) return sections;
      const next = sections.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  }, [updateSections]);

  const duplicateSection = useCallback((sectionId: string) => {
    updateSections((sections) => {
      const index = sections.findIndex((section) => section.id === sectionId);
      if (index < 0) return sections;
      const copy = structuredClone(sections[index]);
      copy.id = `${copy.type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const next = sections.slice();
      next.splice(index + 1, 0, copy);
      return next;
    });
  }, [updateSections]);

  const deleteSection = useCallback((sectionId: string) => {
    updateSections((sections) => sections.filter((section) => section.id !== sectionId));
    setSelection((current) => (current?.sectionId === sectionId ? null : current));
  }, [updateSections]);

  const toggleHidden = useCallback((sectionId: string) => {
    updateSections((sections) =>
      sections.map((section) =>
        section.id === sectionId ? { ...section, settings: { ...section.settings, hidden: !section.settings?.hidden } } : section,
      ),
    );
  }, [updateSections]);

  const addSection = useCallback((type: SectionType) => {
    const section = createSection(type);
    updateSections((sections) => [...sections, section]);
    setSelection({ sectionId: section.id });
  }, [updateSections]);

  const applySectionAction = useCallback((sectionId: string, action: "up" | "down" | "duplicate" | "delete") => {
    if (!currentDocument) return;
    const index = currentDocument.sections.findIndex((section) => section.id === sectionId);
    if (index < 0) return;
    if (action === "up") moveSection(index, index - 1);
    else if (action === "down") moveSection(index, index + 1);
    else if (action === "duplicate") duplicateSection(sectionId);
    else deleteSection(sectionId);
  }, [currentDocument, deleteSection, duplicateSection, moveSection]);

  const undo = useCallback(() => {
    if (!currentDocument || history.past.length === 0) return;
    const previous = history.past[history.past.length - 1];
    setHistory({ past: history.past.slice(0, -1), future: [currentDocument, ...history.future] });
    setDocuments((previousDocs) => ({ ...previousDocs, [selectedPath]: previous }));
  }, [currentDocument, history, selectedPath]);

  const redo = useCallback(() => {
    if (!currentDocument || history.future.length === 0) return;
    const next = history.future[0];
    setHistory({ past: [...history.past, currentDocument], future: history.future.slice(1) });
    setDocuments((previousDocs) => ({ ...previousDocs, [selectedPath]: next }));
  }, [currentDocument, history, selectedPath]);

  const selectInParent = useCallback((next: EditorSelection | null) => {
    setSelection(next);
    const target = iframeRef.current?.contentWindow;
    if (target && ready) postCmsMessage(target, { type: "cms:select", selection: next });
  }, [ready]);

  useEffect(() => {
    setHistory(emptyHistory);
    setSelection(null);
    setReady(false);
    setDirty(false);
    currentVersionRef.current = 0;
    void loadPage(selectedPath);
  }, [loadPage, selectedPath]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const message = parseCmsMessage(event);
      if (!message) return;
      const source = event.source as Window | null;

      if (message.type === "cms:hello" && source && message.path === selectedPath) {
        postCmsMessage(source, { type: "cms:document", path: selectedPath, page: currentDocument });
        postCmsMessage(source, { type: "cms:select", selection });
      }
      if (message.type === "cms:ready" && message.path === selectedPath) {
        setReady(true);
      }
      if (message.type === "cms:select") {
        setSelection(message.selection);
      }
      if (message.type === "cms:field-change" && currentDocument) {
        updateField(message.sectionId, message.fieldPath, message.value);
      }
      if (message.type === "cms:section-action") {
        applySectionAction(message.sectionId, message.action);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [applySectionAction, currentDocument, selectedPath, selection, updateField]);

  useEffect(() => {
    const target = iframeRef.current?.contentWindow;
    if (!target || !ready) return;
    postCmsMessage(target, { type: "cms:document", path: selectedPath, page: currentDocument });
  }, [currentDocument, ready, selectedPath]);

  useEffect(() => {
    if (!dirty || !currentDocument || saveState === "loading") return undefined;
    if (autosaveTimerRef.current) window.clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = window.setTimeout(() => {
      void saveCurrentDraft(false);
    }, 1200);
    return () => {
      if (autosaveTimerRef.current) window.clearTimeout(autosaveTimerRef.current);
    };
  }, [currentDocument, dirty, saveCurrentDraft, saveState]);

  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "You have unsaved changes.";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const isInput = target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
      if (isInput || target instanceof HTMLElement && target.isContentEditable) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "y") {
        event.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [redo, undo]);

  return (
    <div className="min-h-screen bg-[#f4f6f6] text-[#1f2d2d]">
      <header className="sticky top-0 z-20 border-b border-[#d7e0df] bg-white/95 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a7c7c]">MHIS</p>
            <h1 className="truncate text-lg font-semibold tracking-[-0.01em] text-[#1f2d2d]">Visual CMS</h1>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={undo}
              disabled={history.past.length === 0}
              className="rounded-md border border-[#ccd8d7] bg-white px-2.5 py-1.5 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8] disabled:opacity-40"
              title="Undo (Ctrl+Z)"
            >
              Undo
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={history.future.length === 0}
              className="rounded-md border border-[#ccd8d7] bg-white px-2.5 py-1.5 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8] disabled:opacity-40"
              title="Redo (Ctrl+Shift+Z)"
            >
              Redo
            </button>
            {adminEmail ? <span className="rounded-md border border-[#ccd8d7] bg-[#f8fbfb] px-2.5 py-1.5 text-xs font-medium text-[#355050]">{adminEmail}</span> : null}
            <button
              type="button"
              onClick={async () => {
                const app = getFirebaseClientApp();
                if (app) await signOut(getAuth(app));
                await fetch("/api/cms/logout/", { method: "POST" });
                window.location.assign("/admin/login/");
              }}
              className="rounded-md border border-[#e3c6c6] bg-white px-2.5 py-1.5 text-sm font-medium text-[#8a3f3f] hover:bg-[#fff5f5]"
            >
              Sign out
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${saveState === "error" ? "bg-[#fff5f5] text-[#8a3f3f]" : dirty ? "bg-[#fff8e8] text-[#8f6517]" : "bg-[#eef7f6] text-[#1f5f5e]"}`}>
              {saveMessage}
            </span>
            <button
              type="button"
              onClick={() => void saveCurrentDraft(false)}
              disabled={!currentDocument || saveState === "saving"}
              className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8] disabled:opacity-40"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => void saveCurrentDraft(true)}
              disabled={!currentDocument || saveState === "saving"}
              className="rounded-md border border-[#1f5f5e] bg-[#1f5f5e] px-3 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-40"
            >
              Publish
            </button>
          </div>

          <div className="flex items-center gap-2">
            {(Object.keys(viewportSizes) as Viewport[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setViewport(size)}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${viewport === size ? "border-[#1f5f5e] bg-[#1f5f5e] text-white" : "border-[#ccd8d7] bg-white text-[#355050] hover:bg-[#f5f8f8]"}`}
                aria-pressed={viewport === size}
              >
                {viewportSizes[size].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setFrameKey((value) => value + 1)} className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8]">
              Refresh preview
            </button>
            <a href={selectedPath} target="_blank" rel="noreferrer" className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8]">
              Open page
            </a>
          </div>
        </div>
      </header>

      <div
        className="grid min-h-[calc(100vh-73px)]"
        style={{ gridTemplateColumns: `${sidebarWidth}px 8px minmax(0, 1fr)` }}
      >
        <aside className="border-r border-[#d7e0df] bg-white">
          {showInspectorSidebar && selectedSection && selectedDefinition ? (
            <div className="flex h-full min-h-0 flex-col">
              <div className="border-b border-[#e4eaea] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Inspector</p>
                    <h2 className="mt-1 text-base font-semibold text-[#1f2d2d]">{selectedDefinition.label}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelection(null)}
                    className="rounded-md border border-[#ccd8d7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#355050] hover:bg-[#f5f8f8]"
                  >
                    Back to pages
                  </button>
                </div>
                <p className="mt-2 break-all text-xs text-[#607272]">{selectedSection.id}</p>
                {selection?.fieldPath ? (
                  <p className="mt-2 rounded bg-[#eaf3f2] px-2 py-1 break-all text-[11px] text-[#164d4c]">Field: {selection.fieldPath}</p>
                ) : null}
              </div>

              <div className="min-h-0 flex-1 overflow-auto p-4">
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">Section settings</p>
                    <label className="mt-2 flex items-center gap-2 text-sm text-[#314646]">
                      <input
                        type="checkbox"
                        checked={Boolean(selectedSection.settings?.hidden)}
                        onChange={() => toggleHidden(selectedSection.id)}
                      />
                      Hidden from public page
                    </label>
                    <div className="mt-3">
                      <label htmlFor="cms-anchor-id" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6a7c7c]">Anchor ID</label>
                      <input
                        id="cms-anchor-id"
                        value={selectedSection.settings?.anchorId ?? ""}
                        onChange={(event) => updateSectionSettings(selectedSection.id, { anchorId: event.target.value })}
                        className="w-full rounded-md border border-[#ccd8d7] bg-white px-2.5 py-1.5 text-sm text-[#1f2d2d] outline-none focus:border-[#1f5f5e]"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Content fields</p>
                    {selectedDefinition.schema.fields.length === 0 ? (
                      <p className="text-xs leading-5 text-[#6f8180]">This section renders fixed public data; no content fields are editable.</p>
                    ) : (
                      selectedDefinition.schema.fields.map((field) => (
                        <CmsFieldControl
                          key={field.key}
                          field={field}
                          value={getByPath(selectedSection.data, field.key)}
                          path={field.key}
                          onChange={(path, value) => updateField(selectedSection.id, path, value)}
                          onBrowseMedia={(path, kinds, current) => browseMedia(selectedSection.id, path, kinds, current)}
                          onSelectField={(path) => {
                            const itemMatch = path.match(/^items\.(\d+)\./);
                            selectInParent({
                              sectionId: selectedSection.id,
                              fieldPath: path,
                              itemIndex: itemMatch ? Number(itemMatch[1]) : undefined,
                            });
                          }}
                          focusedPath={selection?.sectionId === selectedSection.id ? selection.fieldPath : undefined}
                        />
                      ))
                    )}
                  </div>

                  <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">Page context</p>
                    <p className="mt-1 text-sm font-medium text-[#1f2d2d]">{currentDocument?.title ?? selectedRoute?.label}</p>
                    <p className="mt-1 break-all text-xs text-[#607272]">{currentDocument?.slug ?? selectedRoute?.path}</p>
                    <p className="mt-2 text-xs text-[#6f8180]">{currentDocument?.sections.length ?? 0} sections · draft v{contentVersion}{publishedVersion !== null ? ` · published v${publishedVersion}` : ""}</p>
                  </div>

                  <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">Revision history</p>
                    {revisions.length === 0 ? (
                      <p className="mt-2 text-xs text-[#6f8180]">No saved revisions yet.</p>
                    ) : (
                      <ul className="mt-2 space-y-2">
                        {revisions.map((revision) => (
                          <li key={revision.revisionId} className="rounded-md border border-[#e1e9e8] bg-white px-2 py-2 text-xs text-[#314646]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium">{revision.kind}</span>
                              <button
                                type="button"
                                onClick={() => void restoreRevision(revision.revisionId)}
                                className="rounded border border-[#ccd8d7] bg-white px-2 py-1 text-[11px] font-medium text-[#355050] hover:bg-[#f5f8f8]"
                              >
                                Restore
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] text-[#6f8180]">{revision.updatedAt}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-0 flex-col">
              <div className="border-b border-[#e4eaea] p-4">
                <label htmlFor="cms-page-search" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Pages</label>
                <input
                  id="cms-page-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search pages..."
                  className="w-full rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm text-[#1f2d2d] outline-none ring-0 placeholder:text-[#8a9998] focus:border-[#1f5f5e]"
                />
              </div>

              <div className="min-h-0 flex-1 overflow-auto p-3">
                {cmsRouteGroups.map((group) => {
                  const items = filteredRoutes.filter((route) => route.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group} className="mb-4">
                      <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">{group}</p>
                      <ul className="space-y-1">
                        {items.map((route) => {
                          const active = route.path === selectedPath;
                          const mapped = mappedPaths.has(route.path);
                          return (
                            <li key={route.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (dirty && !window.confirm("You have unsaved changes on this page. Switch anyway?")) return;
                                    setSelectedPath(route.path);
                                    setSelection(null);
                                  }}
                                className={`flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors ${active ? "bg-[#eaf3f2] text-[#164d4c]" : "text-[#314646] hover:bg-[#f5f8f8]"}`}
                              >
                                <span className="flex items-center justify-between gap-2 text-sm font-medium">
                                  {route.label}
                                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${mapped ? "bg-[#d9ede8] text-[#164d4c]" : "bg-[#f0f2f2] text-[#7c8d8c]"}`}>
                                    {mapped ? "Editable" : "Preview"}
                                  </span>
                                </span>
                                <span className="mt-0.5 text-xs text-[#6f8180]">{route.path}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
                {filteredRoutes.length === 0 ? <p className="px-2 py-3 text-sm text-[#6f8180]">No pages match this search.</p> : null}
              </div>

              {currentDocument ? (
                <SectionTree
                  sections={currentDocument.sections}
                  selection={selection}
                  onSelect={(sectionId) => selectInParent({ sectionId })}
                  onMove={moveSection}
                  onToggleHidden={toggleHidden}
                  onDuplicate={duplicateSection}
                  onDelete={deleteSection}
                  onAddSection={addSection}
                />
              ) : null}
            </div>
          )}
        </aside>

        <button
          type="button"
          aria-label="Resize sidebar"
          title="Resize sidebar"
          onPointerDown={(event) => {
            resizeStateRef.current = { startX: event.clientX, startWidth: sidebarWidth };
            setIsResizingSidebar(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          className={`cursor-col-resize bg-[#d7e0df] transition-colors hover:bg-[#1f5f5e]/40 ${isResizingSidebar ? "bg-[#1f5f5e]/60" : ""}`}
        />

        <main className="min-w-0 h-full bg-[#eef2f2]">
          <div ref={previewPaneRef} className="relative h-full w-full overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="relative overflow-hidden bg-white"
                style={{
                  width: activeViewport.width * previewScale,
                  height: activeViewport.height * previewScale,
                }}
              >
                <iframe
                  ref={iframeRef}
                  key={`${frameKey}-${frameSrc}`}
                  title={`MHIS preview ${selectedRoute?.label ?? selectedPath}`}
                  src={frameSrc}
                  className="absolute left-0 top-0 border-0 bg-white"
                  style={{
                    width: activeViewport.width,
                    height: activeViewport.height,
                    transform: `scale(${previewScale})`,
                    transformOrigin: "top left",
                  }}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      <MediaLibrary
        open={Boolean(mediaPicker)}
        onClose={() => setMediaPicker(null)}
        initialKinds={mediaPicker?.kinds}
        selectedKey={mediaPicker?.current.key}
        onSelect={(asset) => pickMedia(asset.key, asset)}
      />
    </div>
  );
}
