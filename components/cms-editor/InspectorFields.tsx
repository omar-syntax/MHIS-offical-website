"use client";

import { useRef, useState } from "react";
import { getByPath } from "@/lib/cms/editor-bridge";
import type { FieldSchema, MediaKind, MediaRef } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

const inputClass =
  "w-full rounded-md border border-[#ccd8d7] bg-white px-2.5 py-1.5 text-sm text-[#1f2d2d] outline-none placeholder:text-[#9aaaa9] focus:border-[#1f5f5e]";
const labelClass = "mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6a7c7c]";
const smallButtonClass = "rounded border border-[#ccd8d7] bg-white px-2 py-1 text-xs font-medium text-[#355050] hover:bg-[#f5f8f8] disabled:opacity-40";

export function createDefaultItem(fields: readonly FieldSchema[]): Record<string, unknown> {
  const item: Record<string, unknown> = {};
  for (const field of fields) {
    switch (field.kind) {
      case "text":
      case "richText":
      case "link":
        item[field.key] = field.key === "id" ? `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` : "";
        break;
      case "number":
        item[field.key] = field.min ?? 0;
        break;
      case "boolean":
        item[field.key] = false;
        break;
      case "select":
        item[field.key] = field.options[0]?.value ?? "";
        break;
      case "media":
        item[field.key] = { key: "", alt: "" } satisfies MediaRef;
        break;
      case "list":
        item[field.key] = [];
        break;
    }
  }
  return item;
}

function wrapSelection(value: string, before: string, after: string): string {
  return `${before}${value || "text"}${after}`;
}

function RichTextField({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [linkUrl, setLinkUrl] = useState("https://");
  const [showLinkInput, setShowLinkInput] = useState(false);

  const applyWrap = (before: string, after: string) => {
    const element = ref.current;
    if (!element) return;
    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = value.slice(start, end);
    const next = `${value.slice(0, start)}${wrapSelection(selected, before, after)}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(start + before.length, start + before.length + (selected || "text").length);
    });
  };

  const applyLink = () => {
    const href = linkUrl.trim();
    if (!/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(href)) return;
    applyWrap(`<a href="${href.replace(/"/g, "&quot;")}">`, "</a>");
    setShowLinkInput(false);
  };

  const applyList = () => {
    const element = ref.current;
    if (!element) return;
    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = value.slice(start, end) || "List item";
    const items = selected.split(/\r?\n/).map((line) => `<li>${line}</li>`).join("");
    const list = `<ul>${items}</ul>`;
    const next = `${value.slice(0, start)}${list}${value.slice(end)}`;
    onChange(next);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap gap-1">
        <button type="button" className={smallButtonClass} onClick={() => applyWrap("<strong>", "</strong>")} title="Bold"><strong>B</strong></button>
        <button type="button" className={smallButtonClass} onClick={() => applyWrap("<em>", "</em>")} title="Italic"><em>I</em></button>
        <button type="button" className={smallButtonClass} onClick={applyList} title="Format lines as list items">List</button>
        <button type="button" className={smallButtonClass} onClick={() => setShowLinkInput((open) => !open)} title="Insert link">Link</button>
      </div>
      {showLinkInput ? (
        <div className="flex gap-1">
          <input
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
            aria-label="Link URL"
            className={inputClass}
            placeholder="https://..."
          />
          <button type="button" className={smallButtonClass} onClick={applyLink}>Insert</button>
        </div>
      ) : null}
      <textarea
        ref={ref}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className={inputClass}
      />
    </div>
  );
}

function MediaField({
  value,
  onChange,
  kinds,
  onBrowse,
}: {
  value: unknown;
  onChange: (next: MediaRef) => void;
  kinds?: MediaKind[];
  onBrowse?: (current: MediaRef, kinds?: MediaKind[]) => void;
}) {
  const ref: MediaRef =
    value && typeof value === "object"
      ? {
          key: typeof (value as MediaRef).key === "string" ? (value as MediaRef).key : "",
          alt: typeof (value as MediaRef).alt === "string" ? (value as MediaRef).alt : "",
        }
      : { key: "", alt: "" };

  const canPreviewImage = ref.kind === "image" || (kinds ?? ["image"]).includes("image");
  const previewSrc = ref.key && canPreviewImage ? mediaUrl(ref.key) : "";

  return (
    <div className="space-y-2">
      {previewSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={previewSrc} alt="" className="h-20 w-full rounded border border-[#dde6e5] object-cover" />
      ) : null}
      <div>
        <span className={labelClass}>R2 object key</span>
        <div className="flex gap-2">
          <input
            value={ref.key}
            onChange={(event) => onChange({ ...ref, key: event.target.value })}
            placeholder="images/example.jpg"
            className={inputClass}
          />
          {onBrowse ? (
            <button type="button" className={smallButtonClass} onClick={() => onBrowse(ref, kinds)}>
              Browse
            </button>
          ) : null}
        </div>
        <p className="mt-1 text-[11px] leading-4 text-[#7c8d8c]">
          Stored on Cloudflare R2 and served via cdn.rabta-eg.app.
        </p>
      </div>
      <div>
        <span className={labelClass}>Alt text</span>
        <input
          value={ref.alt ?? ""}
          onChange={(event) => onChange({ ...ref, alt: event.target.value })}
          placeholder="Describe the image"
          className={inputClass}
        />
      </div>
    </div>
  );
}

export function CmsFieldControl({
  field,
  value,
  path,
  onChange,
  onSelectField,
  onBrowseMedia,
  focusedPath,
}: {
  field: FieldSchema;
  value: unknown;
  path: string;
  onChange: (path: string, next: unknown) => void;
  onSelectField: (path: string) => void;
  onBrowseMedia?: (path: string, kinds: MediaKind[] | undefined, current: MediaRef) => void;
  focusedPath?: string;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const isFocused = focusedPath === path;

  const control = () => {
    switch (field.kind) {
      case "text":
        return field.multiline ? (
          <textarea
            value={typeof value === "string" ? value : ""}
            onChange={(event) => onChange(path, event.target.value)}
            onFocus={() => onSelectField(path)}
            rows={3}
            className={inputClass}
          />
        ) : (
          <input
            value={typeof value === "string" ? value : ""}
            onChange={(event) => onChange(path, event.target.value)}
            onFocus={() => onSelectField(path)}
            className={inputClass}
          />
        );

      case "richText":
        return (
          <RichTextField
            value={typeof value === "string" ? value : ""}
            onChange={(next) => onChange(path, next)}
          />
        );

      case "number":
        return (
          <input
            type="number"
            min={field.min}
            max={field.max}
            value={typeof value === "number" ? value : field.min ?? 0}
            onChange={(event) => {
              const parsed = Number(event.target.value);
              if (Number.isFinite(parsed)) onChange(path, parsed);
            }}
            onFocus={() => onSelectField(path)}
            className={inputClass}
          />
        );

      case "boolean":
        return (
          <label className="flex items-center gap-2 text-sm text-[#314646]">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(event) => onChange(path, event.target.checked)}
              onFocus={() => onSelectField(path)}
            />
            {field.label}
          </label>
        );

      case "select":
        return (
          <select
            value={typeof value === "string" ? value : (field.options[0]?.value ?? "")}
            onChange={(event) => onChange(path, event.target.value)}
            onFocus={() => onSelectField(path)}
            className={inputClass}
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        );

      case "media":
        return (
          <MediaField
            value={value}
            kinds={field.mediaKinds}
            onChange={(next) => onChange(path, next)}
            onBrowse={onBrowseMedia ? (current, mediaKinds) => onBrowseMedia(path, mediaKinds, current) : undefined}
          />
        );

      case "link":
        return (
          <input
            value={typeof value === "string" ? value : ""}
            onChange={(event) => onChange(path, event.target.value)}
            onFocus={() => onSelectField(path)}
            placeholder="/explore/ or https://..."
            className={inputClass}
          />
        );

      case "list": {
        const items = Array.isArray(value) ? value : [];
        const minItems = field.minItems ?? 0;
        const maxItems = field.maxItems ?? 50;

        const moveItem = (from: number, to: number) => {
          if (to < 0 || to >= items.length || from === to) return;
          const next = items.slice();
          const [moved] = next.splice(from, 1);
          next.splice(to, 0, moved);
          onChange(path, next);
        };

        return (
          <div className="space-y-2">
            {items.map((_, index) => {
              const itemPath = `${path}.${index}`;
              return (
                <div
                  key={itemPath}
                  draggable
                  onDragStart={() => setDragIndex(index)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    if (dragIndex !== null) moveItem(dragIndex, index);
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={`rounded-lg border bg-[#fafcfc] p-2.5 ${dragIndex === index ? "border-[#1f5f5e] opacity-70" : "border-[#dde6e5]"}`}
                >
                  <div className="mb-2 flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => onSelectField(itemPath)}
                      className="text-left text-xs font-semibold text-[#164d4c]"
                    >
                      {field.itemLabel ?? "Item"} {index + 1}
                    </button>
                    <div className="flex gap-1">
                      <button type="button" className={smallButtonClass} onClick={() => moveItem(index, index - 1)} disabled={index === 0} title="Move up">↑</button>
                      <button type="button" className={smallButtonClass} onClick={() => moveItem(index, index + 1)} disabled={index === items.length - 1} title="Move down">↓</button>
                      <button
                        type="button"
                        className={smallButtonClass}
                        onClick={() => onChange(path, items.filter((_, itemIndex) => itemIndex !== index))}
                        disabled={items.length <= minItems}
                        title="Remove item"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {field.itemFields.map((itemField) => (
                      <CmsFieldControl
                        key={itemField.key}
                        field={itemField}
                        value={getByPath(items[index], itemField.key)}
                        path={`${itemPath}.${itemField.key}`}
                        onChange={onChange}
                        onSelectField={onSelectField}
                        onBrowseMedia={onBrowseMedia}
                        focusedPath={focusedPath}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
            <button
              type="button"
              className={`${smallButtonClass} w-full py-1.5`}
              disabled={items.length >= maxItems}
              onClick={() => onChange(path, [...items, createDefaultItem(field.itemFields)])}
            >
              + Add {field.itemLabel ?? "item"}
            </button>
          </div>
        );
      }
    }
  };

  return (
    <div className={`rounded-md ${isFocused ? "bg-[#eaf3f2] p-2 -mx-2 ring-1 ring-[#1f5f5e]" : ""}`}>
      {field.kind !== "boolean" ? <span className={labelClass}>{field.label}{"required" in field && field.required ? " *" : ""}</span> : null}
      {control()}
    </div>
  );
}
