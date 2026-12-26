"use client";

import { useMemo, useState } from "react";
import { getSectionDefinition, listSectionDefinitions, type SectionType } from "@/lib/cms/registry";
import type { EditorSelection } from "@/lib/cms/editor-bridge";
import type { SectionInstance } from "@/lib/cms/types";

const smallButtonClass = "rounded border border-[#ccd8d7] bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#355050] hover:bg-[#f5f8f8] disabled:opacity-40";

export function SectionTree({
  sections,
  selection,
  onSelect,
  onMove,
  onToggleHidden,
  onDuplicate,
  onDelete,
  onAddSection,
}: {
  sections: readonly SectionInstance[];
  selection: EditorSelection | null;
  onSelect: (sectionId: string) => void;
  onMove: (from: number, to: number) => void;
  onToggleHidden: (sectionId: string) => void;
  onDuplicate: (sectionId: string) => void;
  onDelete: (sectionId: string) => void;
  onAddSection: (type: SectionType) => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const definitions = useMemo(() => listSectionDefinitions(), []);

  return (
    <section className="border-t border-[#e4eaea] p-3" aria-label="Page sections">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Sections ({sections.length})</p>
        <button type="button" className={smallButtonClass} onClick={() => setShowAdd((open) => !open)}>
          {showAdd ? "Close" : "+ Add"}
        </button>
      </div>

      {showAdd ? (
        <div className="mb-3 max-h-56 overflow-auto rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-2">
          <p className="mb-2 px-1 text-[11px] text-[#6a7c7c]">Add a registered section type to this page.</p>
          {definitions.map((definition) => (
            <button
              key={definition.type}
              type="button"
              onClick={() => {
                onAddSection(definition.type as SectionType);
                setShowAdd(false);
              }}
              className="flex w-full flex-col rounded-md px-2 py-1.5 text-left hover:bg-[#eaf3f2]"
            >
              <span className="text-xs font-semibold text-[#1f2d2d]">{definition.label}</span>
              <span className="text-[10px] text-[#7c8d8c]">{definition.category} · {definition.rendererKey}</span>
            </button>
          ))}
        </div>
      ) : null}

      {sections.length === 0 ? (
        <p className="px-2 py-3 text-xs leading-5 text-[#6f8180]">
          No editable sections are mapped to this route. Use &ldquo;+ Add&rdquo; to insert a registered section or choose a mapped page.
        </p>
      ) : (
        <ol className="space-y-1">
          {sections.map((section, index) => {
            const definition = getSectionDefinition(section.type);
            const isSelected = selection?.sectionId === section.id;
            const hidden = Boolean(section.settings?.hidden);
            return (
              <li
                key={section.id}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  if (dragIndex !== null) onMove(dragIndex, index);
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`rounded-md border px-2 py-1.5 ${isSelected ? "border-[#1f5f5e] bg-[#eaf3f2]" : "border-transparent bg-white hover:bg-[#f5f8f8]"} ${dragIndex === index ? "opacity-60" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(section.id)}
                  className="flex w-full items-center justify-between gap-2 text-left"
                >
                  <span className="min-w-0">
                    <span className={`block truncate text-xs font-semibold ${hidden ? "text-[#8a9998] line-through" : "text-[#1f2d2d]"}`}>
                      {definition?.label ?? section.type}
                    </span>
                    <span className="block truncate text-[10px] text-[#7c8d8c]">{section.id}</span>
                  </span>
                  <span className="shrink-0 text-[10px] text-[#8a9998]">{index + 1}</span>
                </button>
                <div className="mt-1 flex gap-1">
                  <button type="button" className={smallButtonClass} onClick={() => onMove(index, index - 1)} disabled={index === 0} title="Move up">↑</button>
                  <button type="button" className={smallButtonClass} onClick={() => onMove(index, index + 1)} disabled={index === sections.length - 1} title="Move down">↓</button>
                  <button type="button" className={smallButtonClass} onClick={() => onToggleHidden(section.id)} title={hidden ? "Show section" : "Hide section"}>
                    {hidden ? "Show" : "Hide"}
                  </button>
                  <button type="button" className={smallButtonClass} onClick={() => onDuplicate(section.id)} title="Duplicate section">Copy</button>
                  <button type="button" className={`${smallButtonClass} text-[#8a3f3f]`} onClick={() => onDelete(section.id)} title="Delete section">Delete</button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
