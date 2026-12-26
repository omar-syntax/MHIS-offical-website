"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  parseCmsMessage,
  postCmsMessage,
  type EditorSelection,
} from "@/lib/cms/editor-bridge";
import { normalizeInlineValue } from "@/lib/cms/sanitize";

const editorStyles = `
  .cms-hover-outline { outline: 1px dashed #5c9895 !important; outline-offset: 2px; }
  .cms-selected-outline { outline: 2px solid #1f5f5e !important; outline-offset: 2px; }
  .cms-inline-edit { outline: 2px solid #b35b2a !important; outline-offset: 2px; cursor: text !important; }
  .cms-toolbar { font-family: system-ui, -apple-system, sans-serif; }
`;

type ToolbarState = {
  top: number;
  left: number;
  label: string;
  sectionId: string;
  fieldPath?: string;
  fieldKind?: "text" | "textMultiline" | "richText" | "media" | "link" | "list";
  isSection: boolean;
};

function fieldLabel(path: string): string {
  const last = path.split(".").at(-1) ?? path;
  return last.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}

function selectionFromElement(element: HTMLElement): EditorSelection | null {
  const fieldPath = element.dataset.cmsField;
  const sectionId = element.dataset.cmsSectionId ?? element.dataset.cmsSection;
  if (!sectionId) return null;
  const itemMatch = fieldPath?.match(/^items\.(\d+)\./);
  return {
    sectionId,
    fieldPath,
    itemIndex: itemMatch ? Number(itemMatch[1]) : undefined,
  };
}

/**
 * Injected into the preview iframe only in editor mode. Handles visual
 * hover/selection, contextual toolbar, scroll-to-selection and inline text
 * editing. All edits are sent to the parent editor state; the DOM is never
 * treated as the source of truth.
 */
export function EditorCanvas() {
  const [toolbar, setToolbar] = useState<ToolbarState | null>(null);
  const hoveredRef = useRef<HTMLElement | null>(null);
  const selectedRef = useRef<HTMLElement | null>(null);
  const editingRef = useRef<{
    element: HTMLElement;
    original: string;
    kind: "text" | "textMultiline" | "richText";
  } | null>(null);
  const selectionRef = useRef<EditorSelection | null>(null);
  const detachEditListenersRef = useRef<(element: HTMLElement) => void>(() => {});

  const positionToolbar = useCallback((element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    const sectionId = element.dataset.cmsSection ?? element.dataset.cmsSectionId ?? "";
    const fieldPath = element.dataset.cmsField;
    const fieldKind = element.dataset.cmsFieldKind as ToolbarState["fieldKind"];
    const isSection = Boolean(element.dataset.cmsSection);
    setToolbar({
      top: Math.max(8, rect.top - 38),
      left: Math.max(8, Math.min(rect.left, Math.max(8, window.innerWidth - 340))),
      label: isSection
        ? element.dataset.cmsSectionLabel ?? "Section"
        : fieldLabel(fieldPath ?? "Field"),
      sectionId,
      fieldPath,
      fieldKind,
      isSection,
    });
  }, []);

  const finishEditing = useCallback((restoreOriginal: boolean) => {
    const editing = editingRef.current;
    if (!editing) return;
    const { element, original, kind } = editing;
    editingRef.current = null;

    detachEditListenersRef.current(element);
    element.contentEditable = "false";
    element.removeAttribute("spellcheck");
    element.classList.remove("cms-inline-edit");

    if (restoreOriginal) {
      if (kind === "richText") element.innerHTML = original;
      else element.textContent = original;
      return;
    }

    const raw = kind === "richText" ? element.innerHTML : element.innerText;
    const value = normalizeInlineValue(raw, kind);
    if (value === original) return;

    const sectionId = element.dataset.cmsSectionId;
    const fieldPath = element.dataset.cmsField;
    if (sectionId && fieldPath) {
      postCmsMessage(window.parent, { type: "cms:field-change", sectionId, fieldPath, value });
    }
  }, []);

  const onEditBlur = useCallback(() => finishEditing(false), [finishEditing]);

  const onEditKeyDown = useCallback((event: KeyboardEvent) => {
    const editing = editingRef.current;
    if (!editing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      finishEditing(true);
      return;
    }
    if (event.key === "Enter" && (editing.kind === "text" || (editing.kind === "textMultiline" && (event.metaKey || event.ctrlKey)))) {
      event.preventDefault();
      finishEditing(false);
      return;
    }
    if ((event.metaKey || event.ctrlKey) && editing.kind === "richText") {
      const key = event.key.toLowerCase();
      if (key === "b" || key === "i") {
        event.preventDefault();
        document.execCommand(key === "b" ? "bold" : "italic");
      }
    }
  }, [finishEditing]);

  const setSelected = useCallback((element: HTMLElement | null) => {
    selectedRef.current?.classList.remove("cms-selected-outline");
    selectedRef.current = element;
    if (element) {
      element.classList.add("cms-selected-outline");
      positionToolbar(element);
    } else {
      setToolbar(null);
    }
  }, [positionToolbar]);

  const startEditing = useCallback((element: HTMLElement) => {
    if (editingRef.current?.element === element) return;
    if (editingRef.current) onEditBlur();

    const kind = element.dataset.cmsFieldKind;
    if (kind !== "text" && kind !== "textMultiline" && kind !== "richText") return;
    const sectionId = element.dataset.cmsSectionId;
    const fieldPath = element.dataset.cmsField;
    if (!sectionId || !fieldPath) return;

    const original = normalizeInlineValue(kind === "richText" ? element.innerHTML : element.innerText, kind);
    editingRef.current = { element, original, kind };
    element.classList.add("cms-inline-edit");
    element.contentEditable = "true";
    element.setAttribute("spellcheck", "false");
    element.focus();

    const range = document.createRange();
    range.selectNodeContents(element);
    range.collapse(false);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);

    element.addEventListener("blur", onEditBlur);
    element.addEventListener("keydown", onEditKeyDown);
    positionToolbar(element);
  }, [onEditBlur, onEditKeyDown, positionToolbar]);

  detachEditListenersRef.current = (element) => {
    element.removeEventListener("blur", onEditBlur);
    element.removeEventListener("keydown", onEditKeyDown);
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = editorStyles;
    document.head.appendChild(style);

    const clearHover = () => {
      hoveredRef.current?.classList.remove("cms-hover-outline");
      hoveredRef.current = null;
    };

    const onPointerOver = (event: PointerEvent) => {
      if (editingRef.current) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(".cms-toolbar")) return;
      const next = target.closest<HTMLElement>("[data-cms-field], [data-cms-section]");
      if (next === hoveredRef.current) return;
      clearHover();
      if (next && next !== selectedRef.current) {
        next.classList.add("cms-hover-outline");
        hoveredRef.current = next;
      }
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(".cms-toolbar")) return;

      if (editingRef.current && editingRef.current.element.contains(target)) {
        return;
      }
      if (editingRef.current) onEditBlur();

      const field = target.closest<HTMLElement>("[data-cms-field]");
      const section = target.closest<HTMLElement>("[data-cms-section]");
      const next = event.altKey ? section ?? field : field ?? section;

      if (!next) {
        setSelected(null);
        selectionRef.current = null;
        postCmsMessage(window.parent, { type: "cms:select", selection: null });
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      clearHover();
      setSelected(next);
      const selection = selectionFromElement(next);
      selectionRef.current = selection;
      postCmsMessage(window.parent, { type: "cms:select", selection });
    };

    const onDoubleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(".cms-toolbar")) return;
      const field = target.closest<HTMLElement>("[data-cms-field]");
      if (!field) return;
      event.preventDefault();
      event.stopPropagation();
      setSelected(field);
      const selection = selectionFromElement(field);
      selectionRef.current = selection;
      postCmsMessage(window.parent, { type: "cms:select", selection });
      startEditing(field);
    };

    const onScrollOrResize = () => {
      if (selectedRef.current) positionToolbar(selectedRef.current);
    };

    const onMessage = (event: MessageEvent) => {
      const message = parseCmsMessage(event);
      if (!message || message.type !== "cms:select") return;
      selectionRef.current = message.selection;
      const sectionId = message.selection?.sectionId;
      if (!sectionId) {
        setSelected(null);
        return;
      }
      const section = document.querySelector<HTMLElement>(`[data-cms-section="${CSS.escape(sectionId)}"]`);
      if (!section) {
        setSelected(null);
        return;
      }
      const field = message.selection?.fieldPath
        ? section.querySelector<HTMLElement>(`[data-cms-field="${CSS.escape(message.selection.fieldPath)}"]`) ?? null
        : null;
      setSelected(field ?? section);
    };

    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("dblclick", onDoubleClick, true);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("message", onMessage);

    return () => {
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("dblclick", onDoubleClick, true);
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("message", onMessage);
      clearHover();
      selectedRef.current?.classList.remove("cms-selected-outline");
      style.remove();
    };
  }, [onEditBlur, positionToolbar, setSelected, startEditing]);

  const selectSectionOnly = () => {
    if (!toolbar) return;
    const section = document.querySelector<HTMLElement>(`[data-cms-section="${CSS.escape(toolbar.sectionId)}"]`);
    if (!section) return;
    setSelected(section);
    const selection: EditorSelection = { sectionId: toolbar.sectionId };
    selectionRef.current = selection;
    postCmsMessage(window.parent, { type: "cms:select", selection });
  };

  const editSelectedText = () => {
    const current = selectedRef.current;
    if (!current) return;
    const field = current.dataset.cmsField
      ? current
      : current.querySelector<HTMLElement>("[data-cms-field]");
    if (field) startEditing(field);
  };

  const runSectionAction = (action: "up" | "down" | "duplicate" | "delete") => {
    if (!toolbar) return;
    postCmsMessage(window.parent, { type: "cms:section-action", sectionId: toolbar.sectionId, action });
  };

  return (
    <>
      {toolbar ? (
        <div
          className="cms-toolbar fixed z-[99999] flex items-center gap-1 rounded-md border border-[#1f5f5e] bg-[#163f3e] px-1.5 py-1 text-[11px] text-white shadow-lg"
          style={{ top: toolbar.top, left: toolbar.left }}
          role="toolbar"
          aria-label="Visual editor selection toolbar"
        >
          <span className="max-w-[140px] truncate px-1.5 font-semibold">{toolbar.label}</span>
          <button
            type="button"
            onClick={selectSectionOnly}
            className="rounded px-1.5 py-1 hover:bg-white/15"
            title="Select parent section (or Alt+click)"
          >
            Section
          </button>
          {toolbar.fieldPath && (toolbar.fieldKind === "text" || toolbar.fieldKind === "textMultiline" || toolbar.fieldKind === "richText") ? (
            <button type="button" onClick={editSelectedText} className="rounded px-1.5 py-1 hover:bg-white/15" title="Edit text inline (or double-click)">
              Edit
            </button>
          ) : null}
          <span className="mx-0.5 h-4 w-px bg-white/25" />
          <button type="button" onClick={() => runSectionAction("up")} className="rounded px-1.5 py-1 hover:bg-white/15" title="Move section up">↑</button>
          <button type="button" onClick={() => runSectionAction("down")} className="rounded px-1.5 py-1 hover:bg-white/15" title="Move section down">↓</button>
          <button type="button" onClick={() => runSectionAction("duplicate")} className="rounded px-1.5 py-1 hover:bg-white/15" title="Duplicate section">Duplicate</button>
          <button type="button" onClick={() => runSectionAction("delete")} className="rounded px-1.5 py-1 text-[#ffc8c8] hover:bg-white/15" title="Delete section">Delete</button>
        </div>
      ) : null}
    </>
  );
}
