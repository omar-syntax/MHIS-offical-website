"use client";

import { useMemo, useRef, useState } from "react";

import { useCms } from "@/lib/cms/store";
import { cx, formatBytes } from "@/lib/cms/format";
import type { AlbumPhoto, MediaAsset, MediaKind } from "@/lib/cms/types";
import { Drawer } from "@/components/admin/Drawer";
import { Button, IconButton } from "@/components/admin/Button";
import { mediaUrl } from "@/lib/media";
import { Field, Input } from "@/components/admin/Field";
import { Icon } from "@/components/admin/Icon";
import { Badge } from "@/components/admin/StatusBadge";

const ACCEPT: Record<MediaKind, string> = {
  image: "image/*",
  video: "video/*",
  document: ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt",
};

export function MediaPicker({
  open,
  onClose,
  onSelect,
  title = "Choose media",
  accept = ["image"],
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (src: string, asset: MediaAsset) => void;
  title?: string;
  accept?: MediaKind[];
}) {
  const { db, uploadMedia } = useCms();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | MediaKind>(accept.length === 1 ? accept[0] : "all");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const assets = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return db.media
      .filter((asset) => !asset.deletedAt && accept.includes(asset.kind))
      .filter((asset) => kind === "all" || asset.kind === kind)
      .filter(
        (asset) =>
          !needle ||
          asset.name.toLowerCase().includes(needle) ||
          asset.alt.toLowerCase().includes(needle) ||
          asset.tags.some((tag) => tag.toLowerCase().includes(needle)),
      )
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  }, [accept, db.media, kind, query]);

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      await uploadMedia(Array.from(files));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={title}
      eyebrow="Media Library"
      subtitle="Choose an existing file or upload a new one. Uploads are compressed for the local demo store."
      wide
      footer={
        <>
          <span className="cms-drawer__foot-note">{assets.length} files available</span>
          <Button icon="upload" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? "Uploading…" : "Upload file"}
          </Button>
        </>
      }
    >
      <div className="cms-media-picker">
        <div className="cms-toolbar">
          <div className="cms-search cms-search--inline">
            <Icon name="search" size={16} />
            <input
              type="search"
              placeholder="Search files, tags, alt text…"
              aria-label="Search media"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          {accept.length > 1 ? (
            <div className="cms-segmented" role="group" aria-label="Filter by file type">
              {(["all", ...accept] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  className={cx("cms-segmented__btn", kind === option && "is-active")}
                  onClick={() => setKind(option)}
                >
                  {option === "all" ? "All" : option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept={accept.map((item) => ACCEPT[item]).join(",")}
          multiple
          hidden
          onChange={(event) => void onFiles(event.target.files)}
        />

        {assets.length === 0 ? (
          <div className="cms-empty cms-empty--compact">
            <span className="cms-empty__icon">
              <Icon name="image" size={22} />
            </span>
            <h3>No matching files</h3>
            <p>Try another search, or upload a new file to the library.</p>
          </div>
        ) : (
          <div className="cms-media-grid cms-media-grid--pick">
            {assets.map((asset) => (
              <button
                key={asset.id}
                type="button"
                className="cms-media-tile"
                onClick={() => {
                  onSelect(asset.src, asset);
                  onClose();
                }}
              >
                <span className="cms-media-tile__image">
                  {asset.kind === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(asset.src)} alt={asset.alt} loading="lazy" />
                  ) : (
                    <span className="cms-media-tile__placeholder">
                      <Icon name={asset.kind === "video" ? "play" : "file"} size={24} />
                      <span>{asset.kind === "video" ? "Video" : "Document"}</span>
                    </span>
                  )}
                </span>
                <span className="cms-media-tile__meta">
                  <span className="cms-media-tile__name">{asset.name}</span>
                  <span className="cms-media-tile__sub">
                    {asset.dimensions ?? asset.kind} · {formatBytes(asset.size)}
                  </span>
                </span>
                <span className="cms-media-tile__pick">
                  <Icon name="check" size={14} />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}

export function ImageField({
  label,
  value,
  onChange,
  hint,
  accept = ["image"],
  fieldLabel = "Image",
}: {
  label?: string;
  value: string;
  onChange: (src: string) => void;
  hint?: string;
  accept?: MediaKind[];
  fieldLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Field label={label ?? fieldLabel} hint={hint}>
      <div className="cms-image-field">
        <span className={cx("cms-image-field__preview", !value && "is-empty")}>
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mediaUrl(value)} alt="" />
          ) : (
            <Icon name="image" size={18} />
          )}
        </span>
        <div className="cms-image-field__controls">
          <Input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="/images/example.jpg or https://…"
            aria-label={`${label ?? fieldLabel} URL`}
          />
          <div className="cms-image-field__actions">
            <Button size="sm" icon="image" onClick={() => setOpen(true)}>
              Choose
            </Button>
            {value ? (
              <Button size="sm" variant="ghost" icon="close" onClick={() => onChange("")}>
                Clear
              </Button>
            ) : null}
          </div>
        </div>
      </div>
      <MediaPicker
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(src) => onChange(src)}
        accept={accept}
        title={`Choose ${(label ?? fieldLabel).toLowerCase()}`}
      />
    </Field>
  );
}

export function ImageUrlFallback({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="/images/example.jpg or https://…"
      aria-label="Image URL"
    />
  );
}

export function ImageListField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
}) {
  const [open, setOpen] = useState(false);
  const move = (index: number, direction: -1 | 1) => {
    const next = [...value];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <Field label={label} hint={hint}>
      <div className="cms-gallery-field">
        {value.map((src, index) => (
          <div key={`${src}-${index}`} className="cms-gallery-field__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl(src)} alt="" />
            <div className="cms-gallery-field__tools">
              <IconButton icon="arrowLeft" label="Move image earlier" size="sm" variant="dark" onClick={() => move(index, -1)} />
              <IconButton icon="arrowRight" label="Move image later" size="sm" variant="dark" onClick={() => move(index, 1)} />
              <IconButton
                icon="trash"
                label="Remove image"
                size="sm"
                variant="dark"
                onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              />
            </div>
          </div>
        ))}
        <button type="button" className="cms-gallery-field__add" onClick={() => setOpen(true)}>
          <Icon name="plus" size={18} />
          <span>Add image</span>
        </button>
      </div>
      <MediaPicker
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(src) => onChange([...value, src])}
        title="Add gallery image"
      />
    </Field>
  );
}

export function TagField({
  label,
  value,
  onChange,
  hint,
  placeholder = "Add a tag and press Enter",
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const tag = draft.trim().toLowerCase();
    if (!tag) return;
    if (!value.includes(tag)) onChange([...value, tag]);
    setDraft("");
  };

  return (
    <Field label={label} hint={hint}>
      <div className="cms-tagfield">
        {value.map((tag) => (
          <span key={tag} className="cms-tag">
            {tag}
            <button type="button" aria-label={`Remove ${tag}`} onClick={() => onChange(value.filter((item) => item !== tag))}>
              <Icon name="close" size={11} />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              add();
            }
            if (event.key === "Backspace" && !draft && value.length > 0) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={add}
          placeholder={placeholder}
          aria-label={label}
        />
      </div>
    </Field>
  );
}

export function AlbumPhotosField({
  photos,
  onChange,
}: {
  photos: AlbumPhoto[];
  onChange: (photos: AlbumPhoto[]) => void;
}) {
  const [open, setOpen] = useState(false);

  const update = (id: string, patch: Partial<AlbumPhoto>) => {
    onChange(photos.map((photo) => (photo.id === id ? { ...photo, ...patch } : photo)));
  };

  const move = (index: number, direction: -1 | 1) => {
    const next = [...photos];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="cms-field cms-field--full">
      <div className="cms-album-head">
        <span className="cms-label">Album photos</span>
        <Badge tone="accent">{photos.length} photos</Badge>
      </div>
      <div className="cms-album-grid">
        {photos.map((photo, index) => (
          <div key={photo.id} className="cms-album-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl(photo.src)} alt={photo.alt} />
            <div className="cms-album-card__fields">
              <Input
                value={photo.alt}
                onChange={(event) => update(photo.id, { alt: event.target.value })}
                placeholder="Alt text"
                aria-label={`Alt text for photo ${index + 1}`}
              />
              <Input
                value={photo.caption}
                onChange={(event) => update(photo.id, { caption: event.target.value })}
                placeholder="Caption"
                aria-label={`Caption for photo ${index + 1}`}
              />
            </div>
            <div className="cms-album-card__tools">
              <IconButton icon="arrowLeft" label="Move photo earlier" size="sm" onClick={() => move(index, -1)} />
              <IconButton icon="arrowRight" label="Move photo later" size="sm" onClick={() => move(index, 1)} />
              <IconButton
                icon="trash"
                label="Remove photo"
                size="sm"
                variant="danger"
                onClick={() => onChange(photos.filter((item) => item.id !== photo.id))}
              />
            </div>
          </div>
        ))}
        <button type="button" className="cms-album-add" onClick={() => setOpen(true)}>
          <Icon name="plus" size={20} />
          <span>Add photo</span>
        </button>
      </div>
      <MediaPicker
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(src, asset) =>
          onChange([
            ...photos,
            {
              id: `photo_${Math.random().toString(36).slice(2, 9)}`,
              src,
              alt: asset.alt,
              caption: "",
            },
          ])
        }
        title="Add album photo"
      />
    </div>
  );
}

export function DocumentListField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
}) {
  const { db } = useCms();
  const documents = db.documents
    .filter((document) => !document.deletedAt)
    .sort((a, b) => a.title.localeCompare(b.title));

  const toggle = (title: string) => {
    onChange(value.includes(title) ? value.filter((item) => item !== title) : [...value, title]);
  };

  return (
    <Field label={label} hint={hint}>
      {documents.length === 0 ? (
        <p className="cms-hint">No documents in the library yet. Add one from the Documents module first.</p>
      ) : (
        <div className="cms-doclist">
          {documents.map((document) => {
            const selected = value.includes(document.title);
            return (
              <button
                key={document.id}
                type="button"
                className={cx("cms-doclist__item", selected && "is-selected")}
                aria-pressed={selected}
                onClick={() => toggle(document.title)}
              >
                <span className="cms-doclist__icon">
                  <Icon name={selected ? "checkCircle" : "file"} size={15} />
                </span>
                <span className="cms-doclist__text">
                  <span className="cms-doclist__title">{document.title}</span>
                  <span className="cms-doclist__sub">
                    {document.category} · {document.fileType} · {formatBytes(document.size)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
      {value.length > 0 ? (
        <p className="cms-hint">
          {value.length} document{value.length === 1 ? "" : "s"} linked: {value.join(", ")}
        </p>
      ) : null}
    </Field>
  );
}
