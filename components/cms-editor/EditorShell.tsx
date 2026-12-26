"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import { CmsFieldControl } from "./InspectorFields";
import { MediaLibrary } from "./MediaLibrary";
import { SectionTree } from "./SectionTree";

type Viewport = "desktop" | "tablet" | "mobile";
type HistoryStack = { past: PageDocument[]; future: PageDocument[] };
type MediaPickerState = {
  sectionId: string;
  fieldPath: string;
  kinds?: MediaKind[];
  current: MediaRef;
} | null;

const viewportSizes: Record<Viewport, { label: string; width: string }> = {
  desktop: { label: "Desktop", width: "100%" },
  tablet: { label: "Tablet", width: "768px" },
  mobile: { label: "Mobile", width: "390px" },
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

export function EditorShell() {
  const [selectedPath, setSelectedPath] = useState<string>(cmsRoutes[0]?.path ?? "/");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [frameKey, setFrameKey] = useState(0);
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState<Record<string, PageDocument | null>>(initialDocuments);
  const [history, setHistory] = useState<HistoryStack>(emptyHistory);
  const [selection, setSelection] = useState<EditorSelection | null>(null);
  const [ready, setReady] = useState(false);
  const [mediaPicker, setMediaPicker] = useState<MediaPickerState>(null);

  const iframeRef = useRef<HTMLIFrameElement>(null);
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

  const commit = useCallback((next: PageDocument) => {
    setDocuments((previous) => ({ ...previous, [selectedPath]: next }));
    setHistory((previous) => ({
      past: currentDocument ? [...previous.past, currentDocument].slice(-50) : previous.past,
      future: [],
    }));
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
  }, [selectedPath]);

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

      <div className="grid min-h-[calc(100vh-73px)] grid-cols-[300px_minmax(0,1fr)_360px]">
        <aside className="border-r border-[#d7e0df] bg-white">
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

          <div className="max-h-[42vh] overflow-auto p-3">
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
                            onClick={() => setSelectedPath(route.path)}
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
        </aside>

        <main className="min-w-0 bg-[#eef2f2] p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Preview</p>
              <p className="truncate text-sm text-[#355050]">
                <span className="font-medium text-[#1f2d2d]">{selectedRoute?.label}</span>
                <span className="mx-2 text-[#9aaaa9]">/</span>
                <span>{selectedRoute?.path}</span>
              </p>
            </div>
            <p className="text-xs text-[#6a7c7c]">
              {currentDocument ? "Click to select · Alt+click for section · Double-click text to edit" : "Real public page · read-only until mapped"}
            </p>
          </div>

          <div className="flex justify-center overflow-auto rounded-xl border border-[#d2dddc] bg-[#e6ebeb] p-4 min-h-[calc(100vh-170px)]">
            <div className="bg-white shadow-[0_1px_2px_rgba(20,30,30,0.08)] transition-[width] duration-200" style={{ width: viewportSizes[viewport].width, maxWidth: "100%" }}>
              <iframe
                ref={iframeRef}
                key={`${frameKey}-${frameSrc}`}
                title={`MHIS preview ${selectedRoute?.label ?? selectedPath}`}
                src={frameSrc}
                className="h-[calc(100vh-220px)] min-h-[720px] w-full border-0 bg-white"
              />
            </div>
          </div>
        </main>

        <aside className="border-l border-[#d7e0df] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Inspector</p>

          {!currentDocument ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">Selected page</p>
                <p className="mt-1 text-sm font-medium text-[#1f2d2d]">{selectedRoute?.label}</p>
                <p className="mt-1 break-all text-xs text-[#607272]">{selectedRoute?.path}</p>
              </div>
              <div className="rounded-lg border border-[#e3cfcf] bg-[#fffafa] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a5a5a]">Read-only preview</p>
                <p className="mt-1 text-sm leading-6 text-[#5f4a4a]">
                  This route renders the real public page, but no editable document is mapped to it yet. Choose a page marked &ldquo;Editable&rdquo; (Home) to edit live sections.
                </p>
              </div>
            </div>
          ) : !selectedSection || !selectedDefinition ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">Page document</p>
                <p className="mt-1 text-sm font-medium text-[#1f2d2d]">{currentDocument.title}</p>
                <p className="mt-1 break-all text-xs text-[#607272]">{currentDocument.slug}</p>
                <p className="mt-2 text-xs text-[#6f8180]">{currentDocument.sections.length} sections · in-memory editing</p>
              </div>
              <div className="rounded-lg border border-[#e3cfcf] bg-[#fffafa] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a5a5a]">Implementation status</p>
                <p className="mt-1 text-sm leading-6 text-[#5f4a4a]">
                  Live visual editing is active in browser memory. Firestore draft persistence, publishing snapshots, authentication and Cloudflare R2 media management require deployment credentials in the next milestones.
                </p>
              </div>
              <p className="text-xs leading-5 text-[#607272]">
                Select a section in the canvas or the section tree to edit its fields, visibility and order.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-4 max-h-[calc(100vh-140px)] overflow-auto pr-1">
              <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">{selectedDefinition.category} · {selectedDefinition.rendererKey}</p>
                <h2 className="mt-1 text-base font-semibold text-[#1f2d2d]">{selectedDefinition.label}</h2>
                <p className="mt-1 break-all text-[11px] text-[#7c8d8c]">{selectedSection.id}</p>
                {selection?.fieldPath ? (
                  <p className="mt-2 rounded bg-[#eaf3f2] px-2 py-1 break-all text-[11px] text-[#164d4c]">Field: {selection.fieldPath}</p>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button type="button" className="rounded border border-[#ccd8d7] bg-white px-2 py-1 text-xs font-medium text-[#355050] hover:bg-[#f5f8f8]" onClick={() => toggleHidden(selectedSection.id)}>
                  {selectedSection.settings?.hidden ? "Show section" : "Hide section"}
                </button>
                <button type="button" className="rounded border border-[#ccd8d7] bg-white px-2 py-1 text-xs font-medium text-[#355050] hover:bg-[#f5f8f8]" onClick={() => duplicateSection(selectedSection.id)}>
                  Duplicate
                </button>
                <button type="button" className="rounded border border-[#e3c6c6] bg-white px-2 py-1 text-xs font-medium text-[#8a3f3f] hover:bg-[#fff5f5]" onClick={() => deleteSection(selectedSection.id)}>
                  Delete
                </button>
              </div>

              <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a7c7c]">Section settings</p>
                <label className="flex items-center gap-2 text-sm text-[#314646]">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedSection.settings?.hidden)}
                    onChange={() => toggleHidden(selectedSection.id)}
                  />
                  Hidden from public page
                </label>
                <div>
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
            </div>
          )}
        </aside>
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
