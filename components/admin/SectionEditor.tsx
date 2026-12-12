"use client";

import { useMemo, useState } from "react";

import { useCms } from "@/lib/cms/store";
import { createBlankItem, sectionDefinition } from "@/lib/cms/sections";
import type { PageSection, SectionItem, SectionType } from "@/lib/cms/types";
import { cx } from "@/lib/cms/format";
import { Button, IconButton } from "@/components/admin/Button";
import { Input, Select, Textarea } from "@/components/admin/Field";
import { Icon } from "@/components/admin/Icon";
import { ImageField } from "@/components/admin/MediaFields";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { SectionTypeBadge } from "@/components/admin/SectionPicker";

export function SectionEditor({
  section,
  index,
  total,
  open,
  onToggle,
  onChange,
  onMove,
  onRemove,
}: {
  section: PageSection;
  index: number;
  total: number;
  open: boolean;
  onToggle: () => void;
  onChange: (section: PageSection) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}) {
  const definition = sectionDefinition(section.type);
  const patch = (update: Partial<PageSection>) => onChange({ ...section, ...update });

  const updateItem = (itemId: string, update: Partial<SectionItem>) => {
    patch({ items: section.items.map((item) => (item.id === itemId ? { ...item, ...update } : item)) });
  };

  const addItem = () => {
    const item = createBlankItem(section.type);
    patch({ items: [...section.items, item] });
  };

  const removeItem = (itemId: string) => {
    patch({ items: section.items.filter((item) => item.id !== itemId) });
  };

  const moveItem = (itemId: string, direction: -1 | 1) => {
    const current = section.items.findIndex((item) => item.id === itemId);
    const target = current + direction;
    if (current < 0 || target < 0 || target >= section.items.length) return;
    const items = [...section.items];
    [items[current], items[target]] = [items[target], items[current]];
    patch({ items });
  };

  const isDynamic = ["staff-grid", "latest-news", "open-positions"].includes(section.type);
  const hasItems = ["stats", "features", "tabs", "accordion", "gallery", "documents"].includes(section.type);

  return (
    <section className={cx("cms-section", open && "is-open")} aria-labelledby={`section-${section.id}-title`}>
      <div className="cms-section__head">
        <button type="button" className="cms-section__open" aria-expanded={open} onClick={onToggle}>
          <span className="cms-section__index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="cms-section__heading">
            <SectionTypeBadge type={section.type} />
            <span id={`section-${section.id}-title`} className="cms-section__title">
              {section.title || definition.label}
            </span>
          </span>
          <Icon name="chevronDown" size={16} className={cx("cms-section__chevron", open && "is-open")} />
        </button>
        <div className="cms-section__actions">
          <IconButton icon="arrowUp" label="Move section up" size="sm" onClick={() => onMove(-1)} disabled={index === 0} />
          <IconButton icon="arrowDown" label="Move section down" size="sm" onClick={() => onMove(1)} disabled={index === total - 1} />
          <IconButton icon="trash" label="Remove section" size="sm" variant="danger" onClick={onRemove} />
        </div>
      </div>

      {open ? (
        <div className="cms-section__body">
          <div className="cms-form-grid">
            <Input
              label={section.type === "hero" ? "Headline" : "Section title"}
              value={section.title}
              onChange={(event) => patch({ title: event.target.value })}
              wrapClassName="cms-field--full"
              placeholder={definition.label}
            />

            {["hero", "image-text", "stats", "features", "gallery", "video", "cta", "staff-grid", "latest-news", "open-positions", "documents"].includes(
              section.type,
            ) ? (
              <Input
                label={section.type === "hero" ? "Supporting line" : "Subtitle"}
                value={section.subtitle ?? ""}
                onChange={(event) => patch({ subtitle: event.target.value })}
                wrapClassName="cms-field--full"
                placeholder="One supporting sentence."
              />
            ) : null}

            <Select
              label="Layout variant"
              value={section.variant}
              onChange={(event) => patch({ variant: event.target.value })}
              options={definition.variants.map((variant) => ({
                value: variant,
                label: variant.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
              }))}
              wrapClassName="cms-field--full"
              hint={`${definition.variants.length} layouts available for this block.`}
            />
          </div>

          {section.type === "hero" ? (
            <div className="cms-form-grid cms-form-grid--spaced">
              <ImageField
                label="Background image"
                value={section.image ?? ""}
                onChange={(image) => patch({ image })}
                hint="Use a wide, high-resolution campus or learning photograph."
              />
              <div className="cms-form-grid">
                <Input label="Button label" value={section.ctaLabel ?? ""} onChange={(event) => patch({ ctaLabel: event.target.value })} placeholder="Learn more" />
                <Input label="Button link" value={section.ctaHref ?? ""} onChange={(event) => patch({ ctaHref: event.target.value })} placeholder="/join/admissions/" />
              </div>
            </div>
          ) : null}

          {section.type === "rich-text" ? (
            <div className="cms-form-stack">
              <RichTextEditor label="Body copy" value={section.body ?? ""} onChange={(body) => patch({ body })} />
            </div>
          ) : null}

          {section.type === "image-text" ? (
            <div className="cms-form-grid cms-form-grid--spaced">
              <ImageField label="Image" value={section.image ?? ""} onChange={(image) => patch({ image })} />
              <RichTextEditor label="Body copy" value={section.body ?? ""} onChange={(body) => patch({ body })} minHeight={150} />
              <div className="cms-form-grid cms-field--full">
                <Input label="Button label" value={section.ctaLabel ?? ""} onChange={(event) => patch({ ctaLabel: event.target.value })} placeholder="Read more" />
                <Input label="Button link" value={section.ctaHref ?? ""} onChange={(event) => patch({ ctaHref: event.target.value })} placeholder="/explore/our-school/" />
              </div>
            </div>
          ) : null}

          {section.type === "video" ? (
            <div className="cms-form-grid cms-form-grid--spaced">
              <ImageField label="Poster image" value={section.image ?? ""} onChange={(image) => patch({ image })} />
              <Input
                label="Video URL"
                value={section.ctaHref ?? ""}
                onChange={(event) => patch({ ctaHref: event.target.value })}
                placeholder="https://www.youtube.com/watch?v=…"
                hint="YouTube or Vimeo links are supported."
                wrapClassName="cms-field--full"
              />
            </div>
          ) : null}

          {section.type === "cta" ? (
            <div className="cms-form-grid cms-form-grid--spaced">
              <Textarea
                label="Supporting copy"
                value={section.subtitle ?? ""}
                onChange={(event) => patch({ subtitle: event.target.value })}
                rows={3}
                wrapClassName="cms-field--full"
              />
              <Input label="Button label" value={section.ctaLabel ?? ""} onChange={(event) => patch({ ctaLabel: event.target.value })} placeholder="Book a visit" />
              <Input label="Button link" value={section.ctaHref ?? ""} onChange={(event) => patch({ ctaHref: event.target.value })} placeholder="/connect/contact/" />
            </div>
          ) : null}

          {isDynamic ? (
            <div className="cms-note cms-note--accent">
              <Icon name="refresh" size={16} />
              <p>
                This block pulls live content from the <strong>{definition.label}</strong> manager. Published records update
                automatically; no manual selection is needed in this demo.
              </p>
            </div>
          ) : null}

          {hasItems ? (
            <SectionItems
              type={section.type}
              items={section.items}
              onAdd={addItem}
              onRemove={removeItem}
              onMove={moveItem}
              onChange={updateItem}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

function SectionItems({
  type,
  items,
  onAdd,
  onRemove,
  onMove,
  onChange,
}: {
  type: SectionType;
  items: SectionItem[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onMove: (id: string, direction: -1 | 1) => void;
  onChange: (id: string, update: Partial<SectionItem>) => void;
}) {
  const { db } = useCms();
  const documentOptions = useMemo(
    () =>
      db.documents
        .filter((document) => !document.deletedAt)
        .map((document) => ({ value: document.id, label: document.title })),
    [db.documents],
  );

  const label =
    type === "stats"
      ? "Figures"
      : type === "features"
        ? "Feature cards"
        : type === "tabs"
          ? "Tab panels"
          : type === "accordion"
            ? "Questions"
            : type === "gallery"
              ? "Photographs"
              : "Documents";

  return (
    <div className="cms-items">
      <div className="cms-items__head">
        <div>
          <h3>{label}</h3>
          <p>Drag-free reordering: use the arrow buttons to set the order visitors see.</p>
        </div>
        <Button size="sm" icon="plus" onClick={onAdd}>
          Add {type === "stats" ? "figure" : type === "gallery" ? "photo" : "item"}
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="cms-items__empty">
          <p>No items yet. Add the first one to populate this section.</p>
        </div>
      ) : null}

      <div className="cms-items__list">
        {items.map((item, index) => (
          <div key={item.id} className="cms-item">
            <div className="cms-item__head">
              <span className="cms-item__index">{String(index + 1).padStart(2, "0")}</span>
              <span className="cms-item__title">{item.title || item.description || (item.image ? "Image" : "Untitled item")}</span>
              <div className="cms-item__actions">
                <IconButton icon="arrowUp" label="Move item up" size="sm" onClick={() => onMove(item.id, -1)} disabled={index === 0} />
                <IconButton icon="arrowDown" label="Move item down" size="sm" onClick={() => onMove(item.id, 1)} disabled={index === items.length - 1} />
                <IconButton icon="trash" label="Remove item" size="sm" variant="danger" onClick={() => onRemove(item.id)} />
              </div>
            </div>

            <div className="cms-item__body">
              {type === "stats" ? (
                <div className="cms-form-grid">
                  <Input label="Value" value={item.value ?? ""} onChange={(event) => onChange(item.id, { value: event.target.value })} placeholder="2016" />
                  <Input label="Label" value={item.title} onChange={(event) => onChange(item.id, { title: event.target.value })} placeholder="Founded" />
                </div>
              ) : null}

              {type === "features" ? (
                <div className="cms-form-grid">
                  <Input label="Title" value={item.title} onChange={(event) => onChange(item.id, { title: event.target.value })} />
                  <Textarea
                    label="Description"
                    value={item.description ?? ""}
                    onChange={(event) => onChange(item.id, { description: event.target.value })}
                    rows={2}
                    wrapClassName="cms-field--full"
                  />
                </div>
              ) : null}

              {type === "tabs" || type === "accordion" ? (
                <div className="cms-form-stack">
                  <Input label={type === "tabs" ? "Tab label" : "Question"} value={item.title} onChange={(event) => onChange(item.id, { title: event.target.value })} />
                  <RichTextEditor
                    label={type === "tabs" ? "Panel content" : "Answer"}
                    value={item.body ?? ""}
                    onChange={(body) => onChange(item.id, { body })}
                    minHeight={110}
                  />
                </div>
              ) : null}

              {type === "gallery" ? (
                <div className="cms-form-grid">
                  <ImageField label="Photo" value={item.image ?? ""} onChange={(image) => onChange(item.id, { image })} />
                  <Input label="Caption" value={item.description ?? ""} onChange={(event) => onChange(item.id, { description: event.target.value })} />
                </div>
              ) : null}

              {type === "documents" ? (
                <div className="cms-form-grid">
                  <Input label="Document title" value={item.title} onChange={(event) => onChange(item.id, { title: event.target.value })} />
                  <Input label="Description" value={item.description ?? ""} onChange={(event) => onChange(item.id, { description: event.target.value })} placeholder="PDF · 1.2 MB" />
                  {documentOptions.length > 0 ? (
                    <Select
                      label="Linked file"
                      value=""
                      onChange={(event) => {
                        const document = db.documents.find((entry) => entry.id === event.target.value);
                        if (!document) return;
                        onChange(item.id, {
                          title: item.title || document.title,
                          description: item.description || `${document.fileType} · ${document.fileName}`,
                          href: document.url !== "#" ? document.url : `#${document.id}`,
                        });
                      }}
                      options={[{ value: "", label: "Keep current link" }, ...documentOptions]}
                      wrapClassName="cms-field--full"
                      hint="Selecting a file fills the download link from the Documents manager."
                    />
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionFieldsLegend() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="cms-legend">
      <button type="button" className="cms-legend__toggle" onClick={() => setVisible((current) => !current)} aria-expanded={visible}>
        <Icon name="info" size={14} />
        Section content guide
      </button>
      {visible ? (
        <p>
          Titles and subtitles use Times New Roman. Body copy accepts bold, italics, headings, lists, and links. Images are
          pulled from the Media Library and should include descriptive alt text there.
        </p>
      ) : null}
    </div>
  );
}
