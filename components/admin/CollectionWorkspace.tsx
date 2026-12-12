"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { useCms, type Capability } from "@/lib/cms/store";
import { cx, relativeTime } from "@/lib/cms/format";
import type { AlbumPhoto, CmsData, CollectionKey, MediaKind } from "@/lib/cms/types";
import { Button, IconButton } from "@/components/admin/Button";
import { ConfirmDialog, Drawer } from "@/components/admin/Drawer";
import { Input, Select, Textarea } from "@/components/admin/Field";
import { Icon, type IconName } from "@/components/admin/Icon";
import {
  AlbumPhotosField,
  DocumentListField,
  ImageField,
  ImageListField,
  TagField,
} from "@/components/admin/MediaFields";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { AccessDenied } from "@/components/admin/AccessDenied";

export type CollectionRecord<K extends CollectionKey> = CmsData[K][number];

export type CollectionFieldType =
  | "text"
  | "email"
  | "url"
  | "number"
  | "textarea"
  | "richtext"
  | "select"
  | "date"
  | "time"
  | "image"
  | "image-list"
  | "tags"
  | "album-photos"
  | "document-list";

export type CollectionField = {
  key: string;
  label: string;
  type: CollectionFieldType;
  required?: boolean;
  full?: boolean;
  hint?: string;
  placeholder?: string;
  rows?: number;
  options?: { value: string; label: string }[];
  accept?: MediaKind[];
};

export type CollectionColumn<T> = {
  label: string;
  render: (record: T) => ReactNode;
  align?: "left" | "right";
};

export type CollectionConfig<K extends CollectionKey> = {
  key: K;
  eyebrow: string;
  title: string;
  singular: string;
  addLabel: string;
  description: string;
  note?: string;
  searchPlaceholder: string;
  icon: IconName;
  capability: Capability;
  deleteCapability?: Capability;
  fields: CollectionField[];
  columns: CollectionColumn<CollectionRecord<K>>[];
  tabs?: { key: string; label: string; test: (record: CollectionRecord<K>) => boolean }[];
  search: (record: CollectionRecord<K>) => string;
  label: (record: CollectionRecord<K>) => string;
  subtitle?: (record: CollectionRecord<K>) => string;
  sort: (a: CollectionRecord<K>, b: CollectionRecord<K>) => number;
  create: (actor: string) => CollectionRecord<K>;
  normalize?: (record: CollectionRecord<K>) => CollectionRecord<K>;
  emptyTitle: string;
  emptyBody: string;
  protectDelete?: (record: CollectionRecord<K>, actorEmail?: string) => boolean;
};

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

function getValue(record: object, key: string): unknown {
  return (record as Record<string, unknown>)[key];
}

function isDeleted(record: object): boolean {
  return Boolean((record as { deletedAt?: string }).deletedAt);
}

function updatedAtOf(record: object): string {
  return (record as { updatedAt?: string }).updatedAt ?? "";
}

export function CollectionWorkspace<K extends CollectionKey>({ config }: { config: CollectionConfig<K> }) {
  const { db, session, can, saveRecord, trashRecord, restoreRecord, notify } = useCms();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [draft, setDraft] = useState<CollectionRecord<K> | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [pendingTrash, setPendingTrash] = useState<CollectionRecord<K> | null>(null);
  const promptedNew = useRef(false);

  const canWrite = can(config.capability);
  const canDelete = can(config.deleteCapability ?? "content:delete");

  const records = db[config.key] as unknown as CollectionRecord<K>[];
  const active = records.filter((record) => !isDeleted(record));
  const trashed = records.filter((record) => isDeleted(record));
  const tabDefs = config.tabs ?? [];

  const openCreate = useCallback(() => {
    setDraft(config.create(session?.name ?? "MHIS Staff"));
    setIsNew(true);
    setFormError(null);
    setDrawerOpen(true);
  }, [config, session]);

  const openEdit = (record: CollectionRecord<K>) => {
    setDraft(clone(record));
    setIsNew(false);
    setFormError(null);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setFormError(null);
  };

  useEffect(() => {
    if (promptedNew.current) return;
    promptedNew.current = true;
    const params = new URLSearchParams(window.location.search);
    if (!canWrite) return;
    const editId = params.get("edit");
    if (editId) {
      const target = records.find((record) => record.id === editId && !isDeleted(record));
      if (target) {
        setDraft(clone(target));
        setIsNew(false);
        setFormError(null);
        setDrawerOpen(true);
        return;
      }
    }
    if (params.get("new") === "1") openCreate();
  }, [canWrite, openCreate, records]);

  const counts: Record<string, number> = {
    all: active.length,
    trash: trashed.length,
  };
  for (const item of tabDefs) {
    counts[item.key] = active.filter(item.test).length;
  }

  const needle = query.trim().toLowerCase();
  const matchedTab = tabDefs.find((item) => item.key === tab);
  const results = (tab === "trash" ? trashed : active)
    .filter((record) => (matchedTab ? matchedTab.test(record) : true))
    .filter((record) => !needle || config.search(record).toLowerCase().includes(needle))
    .sort(config.sort);

  const updateField = (key: string, value: unknown) => {
    setDraft((current) => (current ? ({ ...current, [key]: value } as CollectionRecord<K>) : current));
  };

  const save = () => {
    if (!draft) return;
    const missing = config.fields.filter((field) => field.required && !String(getValue(draft, field.key) ?? "").trim());
    if (missing.length > 0) {
      const message = `Complete the required fields: ${missing.map((field) => field.label).join(", ")}.`;
      setFormError(message);
      notify(message, "error");
      return;
    }
    const next = config.normalize ? config.normalize(draft) : draft;
    saveRecord(config.key, next);
    setDrawerOpen(false);
    setDraft(null);
    setFormError(null);
  };

  const requestDelete = (record: CollectionRecord<K>) => {
    setPendingTrash(record);
  };

  const confirmDelete = () => {
    if (!pendingTrash) return;
    trashRecord(config.key, pendingTrash.id);
    if (draft && draft.id === pendingTrash.id) closeDrawer();
    setPendingTrash(null);
  };

  const canDeleteRecord = (record: CollectionRecord<K>) => {
    if (!canDelete) return false;
    if (config.protectDelete?.(record, session?.email)) return false;
    return true;
  };

  const renderField = (field: CollectionField) => {
    if (!draft) return null;
    const value = getValue(draft, field.key);

    let control: ReactNode;
    switch (field.type) {
      case "textarea":
        control = (
          <Textarea
            label={field.label}
            hint={field.hint}
            required={field.required}
            rows={field.rows ?? 4}
            placeholder={field.placeholder}
            value={String(value ?? "")}
            onChange={(event) => updateField(field.key, event.target.value)}
          />
        );
        break;
      case "richtext":
        control = (
          <RichTextEditor
            label={field.label}
            hint={field.hint}
            value={String(value ?? "")}
            onChange={(html) => updateField(field.key, html)}
          />
        );
        break;
      case "select":
        control = (
          <Select
            label={field.label}
            hint={field.hint}
            required={field.required}
            options={field.options ?? []}
            value={String(value ?? "")}
            onChange={(event) => updateField(field.key, event.target.value)}
          />
        );
        break;
      case "date":
      case "time":
        control = (
          <Input
            label={field.label}
            hint={field.hint}
            required={field.required}
            type={field.type}
            value={String(value ?? "")}
            onChange={(event) => updateField(field.key, event.target.value)}
          />
        );
        break;
      case "email":
        control = (
          <Input
            label={field.label}
            hint={field.hint}
            required={field.required}
            type="email"
            placeholder={field.placeholder}
            value={String(value ?? "")}
            onChange={(event) => updateField(field.key, event.target.value)}
          />
        );
        break;
      case "url":
        control = (
          <Input
            label={field.label}
            hint={field.hint}
            required={field.required}
            type="url"
            placeholder={field.placeholder}
            value={String(value ?? "")}
            onChange={(event) => updateField(field.key, event.target.value)}
          />
        );
        break;
      case "number":
        control = (
          <Input
            label={field.label}
            hint={field.hint}
            required={field.required}
            type="number"
            min={0}
            placeholder={field.placeholder}
            value={String(value ?? 0)}
            onChange={(event) => updateField(field.key, Number(event.target.value))}
          />
        );
        break;
      case "image":
        control = (
          <ImageField
            label={field.label}
            hint={field.hint}
            value={String(value ?? "")}
            accept={field.accept}
            onChange={(src) => updateField(field.key, src)}
          />
        );
        break;
      case "image-list":
        control = (
          <ImageListField
            label={field.label}
            hint={field.hint}
            value={(value as string[]) ?? []}
            onChange={(next) => updateField(field.key, next)}
          />
        );
        break;
      case "tags":
        control = (
          <TagField
            label={field.label}
            hint={field.hint}
            value={(value as string[]) ?? []}
            onChange={(next) => updateField(field.key, next)}
          />
        );
        break;
      case "album-photos":
        control = (
          <AlbumPhotosField
            photos={(value as AlbumPhoto[]) ?? []}
            onChange={(next) => updateField(field.key, next)}
          />
        );
        break;
      case "document-list":
        control = (
          <DocumentListField
            label={field.label}
            hint={field.hint}
            value={(value as string[]) ?? []}
            onChange={(next) => updateField(field.key, next)}
          />
        );
        break;
      case "text":
      default:
        control = (
          <Input
            label={field.label}
            hint={field.hint}
            required={field.required}
            placeholder={field.placeholder}
            value={String(value ?? "")}
            onChange={(event) => updateField(field.key, event.target.value)}
          />
        );
        break;
    }

    return field.full ? (
      <div key={field.key} className="cms-field--full">
        {control}
      </div>
    ) : (
      <div key={field.key}>{control}</div>
    );
  };

  if (!canWrite) {
    return (
      <AccessDenied
        title={`${config.title} are restricted`}
        body={`Your current demo role does not have access to ${config.title.toLowerCase()}. Switch to a role with the right permissions from the account menu.`}
        href="/admin/"
        label="Back to dashboard"
        icon={config.icon}
      />
    );
  }

  const tabs = [
    { key: "all", label: "All", count: counts.all },
    ...tabDefs.map((item) => ({ key: item.key, label: item.label, count: counts[item.key] ?? 0 })),
    { key: "trash", label: "Trash", count: counts.trash },
  ];

  const itemLabel = results.length === 1 ? config.singular : config.title.toLowerCase();

  return (
    <>
      <header className="cms-page-head">
        <div className="cms-page-head__main">
          <p className="cms-eyebrow">{config.eyebrow}</p>
          <h1 className="cms-page-head__title">{config.title}</h1>
          <p className="cms-page-head__lead">{config.description}</p>
        </div>
        <div className="cms-head-actions">
          <span className="cms-head-note">
            <Icon name={config.icon} size={13} /> {active.length} live {config.title.toLowerCase()}
          </span>
          <Button variant="primary" icon="plus" onClick={openCreate}>
            {config.addLabel}
          </Button>
        </div>
      </header>

      {config.note ? (
        <div className="cms-collection-note">
          <Icon name="info" size={15} />
          <p>{config.note}</p>
        </div>
      ) : null}

      {tab === "trash" ? (
        <div className="cms-banner">
          <Icon name="trash" size={16} />
          <p>
            <strong>Trash.</strong> Removed {config.title.toLowerCase()} stay here for 30 days, then leave the demo store.
            Restore an item to bring it back to the working list.
          </p>
        </div>
      ) : null}

      <section className="cms-panel">
        <div className="cms-tabs" role="tablist" aria-label={`Filter ${config.title.toLowerCase()}`}>
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              className={cx("cms-tab", tab === item.key && "is-active")}
              onClick={() => setTab(item.key)}
            >
              {item.label}
              <span className="cms-tab__count">{item.count}</span>
            </button>
          ))}
        </div>

        <div className="cms-list-toolbar">
          <div className="cms-list-toolbar__search">
            <Icon name="search" size={15} />
            <input
              type="search"
              placeholder={config.searchPlaceholder}
              aria-label={`Search ${config.title.toLowerCase()}`}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <span className="cms-list-toolbar__spacer" />
          <span className="cms-list-toolbar__count">
            {results.length} {itemLabel}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="cms-empty">
            <span className="cms-empty__icon">
              <Icon name={config.icon} size={21} />
            </span>
            <h3>
              {query
                ? "No matches"
                : tab === "trash"
                  ? "Trash is empty"
                  : tab === "all"
                    ? config.emptyTitle
                    : "Nothing in this view"}
            </h3>
            <p>
              {query
                ? "Try a different search term or clear the filter."
                : tab === "trash"
                  ? `Items you remove from ${config.title} will appear here for 30 days.`
                  : tab === "all"
                    ? config.emptyBody
                    : "Records appear here when they match this status."}
            </p>
            {!query && tab !== "trash" ? (
              <Button variant="primary" icon="plus" onClick={openCreate}>
                {config.addLabel}
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="cms-table-wrap">
            <table className="cms-table">
              <thead>
                <tr>
                  {config.columns.map((column) => (
                    <th key={column.label} scope="col" style={{ textAlign: column.align ?? "left" }}>
                      {column.label}
                    </th>
                  ))}
                  <th scope="col" style={{ textAlign: "right" }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((record) => (
                  <tr key={record.id}>
                    {config.columns.map((column) => (
                      <td key={column.label} style={{ textAlign: column.align ?? "left" }}>
                        {column.render(record)}
                      </td>
                    ))}
                    <td>
                      <div className="cms-table__actions">
                        {tab === "trash" ? (
                          <Button size="sm" icon="restore" onClick={() => restoreRecord(config.key, record.id)}>
                            Restore
                          </Button>
                        ) : (
                          <>
                            <Button size="sm" variant="ghost" icon="edit" onClick={() => openEdit(record)}>
                              Edit
                            </Button>
                            {canDeleteRecord(record) ? (
                              <IconButton
                                icon="trash"
                                label={`Move ${config.label(record)} to trash`}
                                size="sm"
                                variant="danger"
                                onClick={() => requestDelete(record)}
                              />
                            ) : null}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="cms-collection-foot">
          <span>
            {results.length} of {records.length} records · {config.title}
          </span>
          <span>Local demo data · Firebase-ready data layer</span>
        </div>
      </section>

      <Drawer
        open={drawerOpen}
        onClose={closeDrawer}
        eyebrow={isNew ? "New record" : "Edit record"}
        title={isNew ? config.addLabel : `Edit ${config.singular}`}
        subtitle={
          isNew || !draft
            ? `Create a new ${config.singular}. It is saved to the workspace as a draft until you publish it.`
            : config.subtitle?.(draft) ?? `Update the details for this ${config.singular}.`
        }
        wide
        footer={
          <>
            <span className="cms-drawer__foot-note">
              {isNew
                ? "New item · not yet published"
                : draft
                  ? `Last updated ${relativeTime(updatedAtOf(draft))}`
                  : "Unsaved"}
            </span>
            <Button onClick={closeDrawer}>Cancel</Button>
            <Button variant="primary" icon="save" onClick={save}>
              Save {config.singular}
            </Button>
          </>
        }
      >
        {draft ? (
          <div className="cms-drawer__form">
            <div className="cms-drawer__status">
              <Icon name="info" size={14} />
              {isNew ? (
                <span>
                  New {config.singular}. Fill in the details, then save to add it to <strong>{config.title}</strong>.
                </span>
              ) : (
                <span>
                  Editing <strong>{config.label(draft)}</strong> · updated {relativeTime(updatedAtOf(draft))}
                </span>
              )}
            </div>

            {formError ? (
              <p className="cms-form-error" role="alert">
                {formError}
              </p>
            ) : null}

            <div className="cms-form-grid">{config.fields.map(renderField)}</div>
          </div>
        ) : null}
      </Drawer>

      <ConfirmDialog
        open={Boolean(pendingTrash)}
        onClose={() => setPendingTrash(null)}
        onConfirm={confirmDelete}
        title={`Move this ${config.singular} to trash?`}
        body={`“${pendingTrash ? config.label(pendingTrash) : "This item"}” will disappear from the public site. It can be restored from Trash for 30 days.`}
        confirmLabel="Move to trash"
      />
    </>
  );
}
