"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ALLOWED_UPLOAD_TYPES,
  completeUpload,
  deleteMedia,
  getMediaInfo,
  listMedia,
  MediaApiError,
  requestUploadTicket,
  uploadFileToR2,
} from "@/lib/cms/media-client";
import { formatBytes, type MediaAsset } from "@/lib/cms/media-api";
import type { MediaKind } from "@/lib/cms/types";

type MediaLibraryProps = {
  open: boolean;
  onClose: () => void;
  onSelect?: (asset: MediaAsset) => void;
  selectedKey?: string;
  initialKinds?: MediaKind[];
};

type FilterType = "all" | "image" | "video";

function filterFromKinds(kinds?: MediaKind[]): FilterType {
  if (kinds?.length === 1 && kinds[0] === "video") return "video";
  if (kinds?.length === 1 && kinds[0] === "image") return "image";
  return "all";
}

function prefixFromFilter(type: FilterType): "" | "images/" | "videos/" {
  if (type === "image") return "images/";
  if (type === "video") return "videos/";
  return "";
}

function folderFromType(type: string): "images" | "videos" | null {
  if (type.startsWith("image/")) return "images";
  if (type.startsWith("video/")) return "videos";
  return null;
}

export function MediaLibrary({ open, onClose, onSelect, selectedKey, initialKinds }: MediaLibraryProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<FilterType>(filterFromKinds(initialKinds));
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [history, setHistory] = useState<Array<string | undefined>>([]);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [nextCursor, setNextCursor] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function folderFromFilename(filename: string): "images" | "videos" | null {
    const ext = filename.split(".").pop()?.toLowerCase() ?? "";
    if (["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"].includes(ext)) return "images";
    if (["mp4", "webm", "mov"].includes(ext)) return "videos";
    return null;
  }

  useEffect(() => {
    if (!open) return;
    setType(filterFromKinds(initialKinds));
    setQuery("");
    setCursor(undefined);
    setHistory([]);
    setSelected(null);
    setError(null);
    setUploadMessage(null);
    setUploadProgress(null);
  }, [open, initialKinds]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      setSelected(null);
      try {
        const response = await listMedia({
          prefix: prefixFromFilter(type),
          type,
          q: query,
          cursor,
          limit: 24,
        });
        if (cancelled) return;
        setAssets(response.objects);
        setNextCursor(response.cursor);
        if (selectedKey) {
          const found = response.objects.find((asset) => asset.key === selectedKey);
          if (found) setSelected(found);
        } else {
          setSelected(response.objects[0] ?? null);
        }
      } catch (cause) {
        if (cancelled) return;
        const message = cause instanceof MediaApiError ? cause.message : "Could not load media.";
        setError(message);
        setAssets([]);
        setNextCursor(undefined);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [cursor, initialKinds, open, query, selectedKey, type]);

  const selectedAsset = useMemo(() => {
    if (selected?.key) return selected;
    if (selectedKey) return assets.find((asset) => asset.key === selectedKey) ?? null;
    return assets[0] ?? null;
  }, [assets, selected, selectedKey]);

  const goNext = () => {
    if (!nextCursor) return;
    setHistory((previous) => [...previous, cursor]);
    setCursor(nextCursor);
  };

  const goPrev = () => {
    setHistory((previous) => {
      if (previous.length === 0) return previous;
      const next = previous.slice(0, -1);
      setCursor(previous[previous.length - 1]);
      return next;
    });
  };

  const refresh = () => {
    setCursor(undefined);
    setHistory([]);
  };

  const uploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadMessage(null);
    for (const file of Array.from(files)) {
      const folder = ALLOWED_UPLOAD_TYPES[file.type] ?? folderFromType(file.type) ?? folderFromFilename(file.name);
      if (!folder) {
        setUploadMessage(`Skipped ${file.name}: unsupported file type.`);
        continue;
      }
      if (file.size > 50 * 1024 * 1024) {
        setUploadMessage(`Skipped ${file.name}: file is larger than 50 MB.`);
        continue;
      }
      try {
        setUploadProgress(0);
        const ticket = await requestUploadTicket(file, folder);
        await uploadFileToR2(ticket, file, setUploadProgress);
        await completeUpload(ticket.key, file.size);
        setUploadMessage(`Uploaded ${file.name}.`);
      } catch (cause) {
        const message = cause instanceof MediaApiError ? cause.message : `Upload failed for ${file.name}.`;
        setUploadMessage(message);
      }
    }
    setUploadProgress(null);
    refresh();
  };

  const confirmDelete = async (asset: MediaAsset) => {
    if (!window.confirm(`Delete ${asset.key}? This cannot be undone.`)) return;
    try {
      await deleteMedia(asset.key);
      setUploadMessage(`Deleted ${asset.key}.`);
      if (selectedAsset?.key === asset.key) setSelected(null);
      refresh();
    } catch (cause) {
      const message = cause instanceof MediaApiError ? cause.message : "Delete failed.";
      setUploadMessage(message);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end bg-[#102020]/50 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-[1180px] flex-col border-l border-[#d7e0df] bg-[#f7f9f9] shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[#d7e0df] bg-white px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a7c7c]">Cloudflare R2</p>
            <h2 className="text-lg font-semibold text-[#1f2d2d]">Media Library</h2>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8]" onClick={() => fileInputRef.current?.click()}>
              Upload
            </button>
            <button type="button" className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] hover:bg-[#f5f8f8]" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        <input ref={fileInputRef} type="file" hidden multiple onChange={(event) => void uploadFiles(event.target.files)} />

        <div className="grid flex-1 grid-cols-[minmax(0,1fr)_320px] gap-0 overflow-hidden">
          <section className="min-w-0 overflow-auto p-5">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCursor(undefined);
                  setHistory([]);
                }}
                placeholder="Search media..."
                className="min-w-[240px] flex-1 rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm text-[#1f2d2d] outline-none focus:border-[#1f5f5e]"
              />
              {(["all", "image", "video"] as FilterType[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setType(option);
                    setCursor(undefined);
                    setHistory([]);
                  }}
                  className={`rounded-md border px-3 py-2 text-sm font-medium ${type === option ? "border-[#1f5f5e] bg-[#1f5f5e] text-white" : "border-[#ccd8d7] bg-white text-[#355050] hover:bg-[#f5f8f8]"}`}
                >
                  {option}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <button type="button" onClick={goPrev} disabled={history.length === 0} className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] disabled:opacity-40">
                  Previous
                </button>
                <button type="button" onClick={goNext} disabled={!nextCursor} className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050] disabled:opacity-40">
                  Next
                </button>
                <button type="button" onClick={refresh} className="rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm font-medium text-[#355050]">
                  Refresh
                </button>
              </div>
            </div>

            {error ? <div className="mb-4 rounded-lg border border-[#e2c5c5] bg-[#fffafa] p-3 text-sm text-[#824949]">{error}</div> : null}
            {uploadMessage ? <div className="mb-4 rounded-lg border border-[#d8e4df] bg-[#f7fbf9] p-3 text-sm text-[#355050]">{uploadMessage}{uploadProgress !== null ? ` (${uploadProgress}%)` : null}</div> : null}
            {loading ? <p className="mb-4 text-sm text-[#6f8180]">Loading media…</p> : null}

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {assets.map((asset) => {
                const active = asset.key === selectedAsset?.key;
                return (
                  <button
                    key={asset.key}
                    type="button"
                    onClick={() => setSelected(asset)}
                    className={`group overflow-hidden rounded-xl border bg-white text-left shadow-sm transition ${active ? "border-[#1f5f5e] ring-1 ring-[#1f5f5e]" : "border-[#d9e2e1] hover:border-[#b6c7c5]"}`}
                  >
                    <div className="relative aspect-[4/3] bg-[#edf3f2]">
                      {asset.kind === "video" ? (
                        <video src={asset.cdnUrl} className="h-full w-full object-cover" muted playsInline />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={asset.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                      )}
                    </div>
                    <div className="space-y-1 p-3">
                      <p className="truncate text-sm font-medium text-[#1f2d2d]">{asset.key.split("/").pop()}</p>
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#6f8180]">
                        <span>{asset.kind}</span>
                        <span>{formatBytes(asset.size)}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {!loading && assets.length === 0 ? <p className="mt-8 text-sm text-[#6f8180]">No media matches this search.</p> : null}
          </section>

          <aside className="border-l border-[#d7e0df] bg-white p-4">
            {selectedAsset ? (
              <div className="space-y-4">
                <div className="overflow-hidden rounded-xl border border-[#d9e2e1] bg-[#f7fbfa]">
                  {selectedAsset.kind === "video" ? (
                    <video src={selectedAsset.cdnUrl} controls className="h-48 w-full bg-black object-contain" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={selectedAsset.cdnUrl} alt="" className="h-48 w-full object-cover" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a7c7c]">Selected asset</p>
                  <p className="mt-1 break-all text-sm font-medium text-[#1f2d2d]">{selectedAsset.key}</p>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6f8180]">Type</dt>
                    <dd className="text-[#1f2d2d]">{selectedAsset.kind}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6f8180]">Size</dt>
                    <dd className="text-[#1f2d2d]">{formatBytes(selectedAsset.size)}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6f8180]">Uploaded</dt>
                    <dd className="text-[#1f2d2d]">{selectedAsset.uploadedAt ? new Date(selectedAsset.uploadedAt).toLocaleString() : "—"}</dd>
                  </div>
                </dl>
                <div className="space-y-2">
                  <button type="button" className="w-full rounded-md border border-[#1f5f5e] bg-[#1f5f5e] px-3 py-2 text-sm font-medium text-white hover:opacity-95" onClick={() => onSelect?.(selectedAsset)} disabled={!onSelect}>
                    Use asset
                  </button>
                  <button type="button" className="w-full rounded-md border border-[#e3c6c6] bg-white px-3 py-2 text-sm font-medium text-[#8a3f3f] hover:bg-[#fff5f5]" onClick={() => void confirmDelete(selectedAsset)}>
                    Delete asset
                  </button>
                </div>
                <div className="rounded-lg border border-[#dde6e5] bg-[#fafcfc] p-3 text-xs text-[#607272]">
                  {selectedAsset.cdnUrl}
                </div>
                {selectedAsset.key ? (
                  <button type="button" className="text-xs font-medium text-[#1f5f5e] underline underline-offset-2" onClick={() => void getMediaInfo(selectedAsset.key).then((result) => setSelected(result.object)).catch(() => undefined)}>
                    Refresh metadata
                  </button>
                ) : null}
              </div>
            ) : (
              <p className="text-sm text-[#6f8180]">Select an asset to preview metadata and actions.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
