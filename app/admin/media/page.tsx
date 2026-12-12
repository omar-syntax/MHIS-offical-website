"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from "react";

import { useCms } from "@/lib/cms/store";
import { cx, formatBytes, formatDate, relativeTime } from "@/lib/cms/format";
import type { MediaAsset, MediaKind } from "@/lib/cms/types";
import { AccessDenied } from "@/components/admin/AccessDenied";
import { Button, IconButton } from "@/components/admin/Button";
import { ConfirmDialog, Drawer } from "@/components/admin/Drawer";
import { Input } from "@/components/admin/Field";
import { Icon } from "@/components/admin/Icon";
import { mediaUrl } from "@/lib/media";
import { TagField } from "@/components/admin/MediaFields";
import { Badge } from "@/components/admin/StatusBadge";

const FILE_ACCEPT = "image/*,video/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt";

const kindLabels: Record<MediaKind, string> = {
  image: "Image",
  video: "Video",
  document: "Document",
};

const clone = (asset: MediaAsset): MediaAsset => JSON.parse(JSON.stringify(asset)) as MediaAsset;

export default function AdminMediaPage() {
  const { db, can, saveRecord, trashRecord, restoreRecord, uploadMedia, notify } = useCms();
  const canWrite = can("media:write");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | MediaKind>("all");
  const [view, setView] = useState<"active" | "trash">("active");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<MediaAsset | null>(null);
  const [pendingTrash, setPendingTrash] = useState<MediaAsset | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const activeAssets = db.media.filter((asset) => !asset.deletedAt);
  const trashedAssets = db.media.filter((asset) => asset.deletedAt);
  const base = view === "trash" ? trashedAssets : activeAssets;

  const assets = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return base
      .filter((asset) => kind === "all" || asset.kind === kind)
      .filter(
        (asset) =>
          !needle ||
          asset.name.toLowerCase().includes(needle) ||
          asset.alt.toLowerCase().includes(needle) ||
          asset.tags.some((tag) => tag.toLowerCase().includes(needle)),
      )
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  }, [base, kind, query]);

  useEffect(() => {
    const asset = db.media.find((item) => item.id === selectedId);
    setDraft(asset ? clone(asset) : null);
    // The drawer draft is refreshed whenever a new file is selected.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("upload") !== "1") return;
    const timer = window.setTimeout(() => fileRef.current?.click(), 280);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const editId = params.get("edit");
    if (!editId) return;
    const asset = db.media.find((item) => item.id === editId && !item.deletedAt);
    if (asset) setSelectedId(asset.id);
    // Deep links from global search open once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const saveDraft = () => {
    if (!draft) return;
    saveRecord("media", draft);
    setSelectedId(null);
  };

  const confirmDelete = () => {
    if (!pendingTrash) return;
    trashRecord("media", pendingTrash.id);
    if (selectedId === pendingTrash.id) setSelectedId(null);
    setPendingTrash(null);
  };

  const copyUrl = async () => {
    if (!draft) return;
    if (draft.src.startsWith("data:")) {
      notify("This demo upload is stored inline in the browser. Use Download to save a copy.", "info");
      return;
    }
    try {
      await navigator.clipboard.writeText(draft.src);
      notify("Media URL copied to the clipboard.");
    } catch {
      notify("The browser blocked clipboard access. You can select the file URL manually.", "error");
    }
  };

  if (!canWrite) {
    return (
      <AccessDenied
        title="Media Library is restricted"
        body="Your current demo role cannot open the Media Library. Switch to Media Manager, Content Editor, or Super Admin from the account menu."
        href="/admin/"
        label="Back to dashboard"
        icon="media"
      />
    );
  }

  const totalBytes = activeAssets.reduce((sum, asset) => sum + asset.size, 0);
  const quota = 50 * 1024 * 1024;
  const percent = Math.min(100, Math.round((totalBytes / quota) * 100));
  const counts: Record<"all" | MediaKind, number> = {
    all: activeAssets.length,
    image: activeAssets.filter((asset) => asset.kind === "image").length,
    video: activeAssets.filter((asset) => asset.kind === "video").length,
    document: activeAssets.filter((asset) => asset.kind === "document").length,
  };

  return (
    <>
      <header className="cms-page-head">
        <div className="cms-page-head__main">
          <p className="cms-eyebrow">Library</p>
          <h1 className="cms-page-head__title">Media Library</h1>
          <p className="cms-page-head__lead">
            One home for campus photography, video, and documents. Upload once, then reuse an asset across pages, stories,
            events, and galleries.
          </p>
        </div>
        <div className="cms-head-actions">
          <span className="cms-head-note">
            <Icon name="media" size={13} /> {activeAssets.length} files · {formatBytes(totalBytes)}
          </span>
          <Button variant="primary" icon="upload" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? "Uploading…" : "Upload files"}
          </Button>
        </div>
      </header>

      <div className="cms-storage" style={{ maxWidth: 300, marginTop: -4, marginBottom: 14 }}>
        <div className="cms-storage__bar">
          <div className="cms-storage__fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="cms-storage__meta">
          <span>{formatBytes(totalBytes)} of 50 MB demo quota</span>
          <span>{percent}%</span>
        </div>
      </div>

      <div
        className={cx("cms-dropzone", dragOver && "is-over")}
        onDragOver={(event) => {
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragOver(false);
          void onFiles(event.dataTransfer.files);
        }}
      >
        <span className="cms-dropzone__icon">
          <Icon name="upload" size={20} />
        </span>
        <div className="cms-dropzone__text">
          <h3>{uploading ? "Uploading files…" : "Drop files here to upload"}</h3>
          <p>
            Images are compressed to WebP for the local demo. Documents up to 2 MB and video up to 6 MB can be stored in
            this browser. Nothing leaves your device.
          </p>
        </div>
        <Button icon="folder" onClick={() => fileRef.current?.click()} disabled={uploading}>
          Choose files
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept={FILE_ACCEPT}
          multiple
          hidden
          onChange={(event) => void onFiles(event.target.files)}
        />
      </div>

      <section className="cms-panel">
        <div className="cms-media-toolbar">
          <div className="cms-media-toolbar__search">
            <Icon name="search" size={15} />
            <input
              type="search"
              placeholder="Search files, alt text, or tags…"
              aria-label="Search media"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="cms-segmented" role="group" aria-label="Filter by file type">
            {(["all", "image", "video", "document"] as const).map((option) => (
              <button
                key={option}
                type="button"
                className={cx("cms-segmented__btn", kind === option && "is-active")}
                onClick={() => setKind(option)}
              >
                {option === "all" ? "All" : kindLabels[option]}
                <span className="cms-segmented__count">{counts[option]}</span>
              </button>
            ))}
          </div>

          <span className="cms-list-toolbar__spacer" />

          <div className="cms-segmented" role="group" aria-label="Filter by library status">
            <button
              type="button"
              className={cx("cms-segmented__btn", view === "active" && "is-active")}
              onClick={() => setView("active")}
            >
              Library
            </button>
            <button
              type="button"
              className={cx("cms-segmented__btn", view === "trash" && "is-active")}
              onClick={() => setView("trash")}
            >
              Trash ({trashedAssets.length})
            </button>
          </div>
        </div>

        {view === "trash" ? (
          <div className="cms-banner">
            <Icon name="trash" size={16} />
            <p>
              <strong>Trash.</strong> Deleted files stay here for 30 days. Restore a file to make it available in the
              media picker again.
            </p>
          </div>
        ) : null}

        {assets.length === 0 ? (
          <div className="cms-empty">
            <span className="cms-empty__icon">
              <Icon name="image" size={22} />
            </span>
            <h3>
              {query
                ? "No files match"
                : view === "trash"
                  ? "Trash is empty"
                  : kind === "all"
                    ? "No files yet"
                    : `No ${kindLabels[kind].toLowerCase()} files`}
            </h3>
            <p>
              {query
                ? "Try another search term or clear the type filter."
                : view === "trash"
                  ? "Files moved to trash will appear here for 30 days."
                  : "Drops files above, or use Upload files to add campus photography and documents."}
            </p>
            {!query && view !== "trash" ? (
              <Button variant="primary" icon="upload" onClick={() => fileRef.current?.click()}>
                Upload files
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="cms-panel__body">
            <div className="cms-media-grid">
              {assets.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  className={cx("cms-media-tile", selectedId === asset.id && "is-selected")}
                  onClick={() => setSelectedId(asset.id)}
                  aria-label={`Open details for ${asset.name}`}
                >
                  <span className="cms-media-tile__image">
                    {asset.kind === "image" ? (
                      <img src={mediaUrl(asset.src)} alt={asset.alt} loading="lazy" />
                    ) : (
                      <span className="cms-media-tile__placeholder">
                        <Icon name={asset.kind === "video" ? "play" : "file"} size={24} />
                        <span>{kindLabels[asset.kind]}</span>
                      </span>
                    )}
                  </span>
                  {asset.kind !== "image" ? (
                    <span className="cms-media-tile__badge" aria-hidden="true">
                      {kindLabels[asset.kind]}
                    </span>
                  ) : null}
                  <span className="cms-media-tile__meta">
                    <span className="cms-media-tile__name">{asset.name}</span>
                    <span className="cms-media-tile__sub">
                      {asset.dimensions ? `${asset.dimensions} · ` : ""}
                      {formatBytes(asset.size)}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="cms-collection-foot">
          <span>
            {assets.length} of {base.length} files · {view === "trash" ? "Trash" : "Library"}
          </span>
          <span>Local demo data · Firebase-ready data layer</span>
        </div>
      </section>

      <Drawer
        open={Boolean(selectedId)}
        onClose={() => setSelectedId(null)}
        eyebrow="Media details"
        title={draft?.name ?? "Media file"}
        subtitle={
          draft
            ? `${kindLabels[draft.kind]} · ${formatBytes(draft.size)} · uploaded ${formatDate(draft.uploadedAt)}`
            : undefined
        }
        wide
        footer={
          draft ? (
            <>
              <span className="cms-drawer__foot-note">
                {draft.deletedAt ? "In trash" : `Updated ${relativeTime(draft.uploadedAt)}`}
              </span>
              {draft.deletedAt ? (
                <Button
                  icon="restore"
                  variant="primary"
                  onClick={() => {
                    restoreRecord("media", draft.id);
                    setSelectedId(null);
                  }}
                >
                  Restore file
                </Button>
              ) : (
                <>
                  <Button icon="link" onClick={() => void copyUrl()}>
                    Copy URL
                  </Button>
                  <IconButton
                    icon="trash"
                    label={`Move ${draft.name} to trash`}
                    variant="danger"
                    onClick={() => setPendingTrash(draft)}
                  />
                  <Button variant="primary" icon="save" onClick={saveDraft}>
                    Save changes
                  </Button>
                </>
              )}
            </>
          ) : null
        }
      >
        {draft ? (
          <div className="cms-media-detail">
            <div className="cms-media-detail__preview">
              {draft.kind === "image" ? (
                <img src={mediaUrl(draft.src)} alt={draft.alt} />
              ) : (
                <div className="cms-media-detail__placeholder">
                  <Icon name={draft.kind === "video" ? "play" : "file"} size={30} />
                  <span>{kindLabels[draft.kind]} preview</span>
                </div>
              )}
            </div>

            <div className="cms-media-detail__meta">
              <span>
                Type <strong>{kindLabels[draft.kind]}</strong>
              </span>
              <span>
                Size <strong>{formatBytes(draft.size)}</strong>
              </span>
              <span>
                Dimensions <strong>{draft.dimensions ?? "—"}</strong>
              </span>
              <span>
                Uploaded <strong>{formatDate(draft.uploadedAt)}</strong>
              </span>
            </div>

            {draft.deletedAt ? (
              <div className="cms-banner">
                <Icon name="trash" size={16} />
                <p>
                  <strong>This file is in the trash.</strong> Restore it to use it again in pages and stories.
                </p>
              </div>
            ) : null}

            <div className="cms-form-stack">
              <Input
                label="File name"
                value={draft.name}
                onChange={(event) => setDraft((current) => (current ? { ...current, name: event.target.value } : current))}
              />
              <Input
                label="Alt text"
                value={draft.alt}
                onChange={(event) => setDraft((current) => (current ? { ...current, alt: event.target.value } : current))}
                hint="Describe the image for screen readers. Leave blank only for purely decorative images."
              />
              <TagField
                label="Tags"
                value={draft.tags}
                onChange={(tags) => setDraft((current) => (current ? { ...current, tags } : current))}
                hint="Tags make files easier to find in the media picker."
              />
              <div className="cms-form-grid">
                <div className="cms-field">
                  <span className="cms-label">File URL</span>
                  <div className="cms-image-field__controls">
                    <Input value={draft.src.startsWith("data:") ? "Inline demo upload" : draft.src} readOnly aria-label="File URL" />
                    <a className="cms-btn cms-btn--sm" href={draft.src} download={draft.name}>
                      <Icon name="download" size={14} />
                      <span>Download</span>
                    </a>
                  </div>
                  <p className="cms-hint">Use Copy URL to reuse this file in content fields.</p>
                </div>
              </div>
            </div>

            {draft.tags.length > 0 ? (
              <div className="cms-accreditation-list">
                {draft.tags.map((tag) => (
                  <Badge key={tag} tone="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </Drawer>

      <ConfirmDialog
        open={Boolean(pendingTrash)}
        onClose={() => setPendingTrash(null)}
        onConfirm={confirmDelete}
        title="Move this file to trash?"
        body={`“${pendingTrash?.name ?? "This file"}” will be removed from the Media Library and all pickers. It can be restored from Trash for 30 days.`}
        confirmLabel="Move to trash"
      />
    </>
  );
}
