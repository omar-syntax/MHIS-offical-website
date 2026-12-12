"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { useCms } from "@/lib/cms/store";
import { createSection } from "@/lib/cms/sections";
import { cx, formatDate, relativeTime } from "@/lib/cms/format";
import type { CmsPage, PageSection, PageTemplate, SectionType } from "@/lib/cms/types";
import { Button, ButtonLink } from "@/components/admin/Button";
import { ConfirmDialog, Drawer } from "@/components/admin/Drawer";
import { Input, Select, Textarea, Toggle } from "@/components/admin/Field";
import { Icon } from "@/components/admin/Icon";
import { ImageField } from "@/components/admin/MediaFields";
import { PagePreview } from "@/components/admin/PagePreview";
import { SectionEditor } from "@/components/admin/SectionEditor";
import { SectionPicker } from "@/components/admin/SectionPicker";
import { StatusBadge } from "@/components/admin/StatusBadge";

const templateOptions: { value: PageTemplate; label: string }[] = [
  { value: "standard", label: "Standard page" },
  { value: "programme", label: "Programme page" },
  { value: "landing", label: "Landing page" },
  { value: "news-article", label: "News article" },
  { value: "event", label: "Event page" },
  { value: "gallery", label: "Gallery page" },
];

const clone = (page: CmsPage): CmsPage => JSON.parse(JSON.stringify(page)) as CmsPage;

export default function PageEditorRoute() {
  const params = useParams<{ id: string }>();
  const pageId = params?.id;
  const router = useRouter();
  const { db, can, savePage, duplicatePage, trashPage, restorePage, restoreVersion, notify } = useCms();
  const source = db.pages.find((page) => page.id === pageId);

  const [draft, setDraft] = useState<CmsPage | null>(() => (source ? clone(source) : null));
  const [initializedId, setInitializedId] = useState(source?.id ?? null);
  const [dirty, setDirty] = useState(false);
  const [saveState, setSaveState] = useState<"saved" | "dirty" | "saving">("saved");
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [sectionPickerOpen, setSectionPickerOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [seoOpen, setSeoOpen] = useState(false);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [pendingSection, setPendingSection] = useState<PageSection | null>(null);
  const [trashOpen, setTrashOpen] = useState(false);

  const canWrite = can("pages:write");

  useEffect(() => {
    if (source && initializedId !== source.id) {
      setDraft(clone(source));
      setInitializedId(source.id);
      setDirty(false);
      setSaveState("saved");
      setLastSaved(null);
    }
  }, [source, initializedId]);

  const draftRef = draft;

  useEffect(() => {
    if (!draftRef || !dirty || !canWrite) return;
    const timer = window.setTimeout(() => {
      setSaveState("saving");
      savePage(draftRef, { silent: true });
      setDirty(false);
      setSaveState("saved");
      setLastSaved(new Date());
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [draftRef, dirty, canWrite, savePage]);

  const slugTaken = useMemo(() => {
    if (!draft) return false;
    return db.pages.some(
      (page) => page.id !== draft.id && !page.deletedAt && page.slug.toLowerCase() === draft.slug.toLowerCase(),
    );
  }, [db.pages, draft]);

  if (!canWrite) {
    return (
      <div className="cms-access">
        <div className="cms-access__card">
          <span className="cms-access__icon">
            <Icon name="lock" size={20} />
          </span>
          <h1>Pages are restricted</h1>
          <p>
            Your current demo role can manage media, but not page content. Switch to Content Editor or Super Admin from
            the account menu to edit pages.
          </p>
          <ButtonLink href="/admin/media/" variant="primary" icon="media">
            Go to Media Library
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (!draft) {
    return (
      <>
        <Link href="/admin/pages/" className="cms-backlink">
          <Icon name="arrowLeft" size={14} /> All pages
        </Link>
        <div className="cms-access">
          <div className="cms-access__card">
            <span className="cms-access__icon">
              <Icon name="file" size={20} />
            </span>
            <h1>Page not found</h1>
            <p>The page may have been removed from this workspace, or the link is out of date.</p>
            <ButtonLink href="/admin/pages/" variant="primary" icon="arrowLeft">
              Back to pages
            </ButtonLink>
          </div>
        </div>
      </>
    );
  }

  const mutate = (updater: (current: CmsPage) => CmsPage) => {
    setDraft((current) => (current ? updater(current) : current));
    setDirty(true);
    setSaveState("dirty");
  };

  const updateSection = (next: PageSection) => {
    mutate((current) => ({
      ...current,
      sections: current.sections.map((section) => (section.id === next.id ? next : section)),
    }));
  };

  const addSection = (type: SectionType) => {
    const section = createSection(type);
    mutate((current) => ({ ...current, sections: [...current.sections, section] }));
    setOpenSection(section.id);
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.sections.length) return;
    const sections = [...draft.sections];
    [sections[index], sections[target]] = [sections[target], sections[index]];
    mutate((current) => ({ ...current, sections }));
  };

  const removeSection = (sectionId: string) => {
    mutate((current) => ({ ...current, sections: current.sections.filter((section) => section.id !== sectionId) }));
    if (openSection === sectionId) setOpenSection(null);
  };

  const normalizeSlug = (value: string) => {
    let slug = value.trim();
    if (!slug.startsWith("/")) slug = `/${slug}`;
    return slug;
  };

  const validate = () => {
    if (!draft.title.trim()) {
      notify("Add a page title before publishing.", "error");
      return false;
    }
    if (!draft.slug.trim()) {
      notify("Add a URL path before publishing.", "error");
      return false;
    }
    if (slugTaken) {
      notify("That URL path is already used by another page. Choose a different one.", "error");
      return false;
    }
    if (draft.sections.length === 0) {
      notify("Add at least one section so the page has content.", "error");
      return false;
    }
    return true;
  };

  const saveNow = (options?: { publish?: boolean }) => {
    const slug = normalizeSlug(draft.slug);
    const next: CmsPage = {
      ...draft,
      slug,
      status: options?.publish ? "published" : draft.status,
      seo: {
        ...draft.seo,
        metaTitle: draft.seo.metaTitle || draft.title,
        metaDescription: draft.seo.metaDescription || draft.summary,
      },
    };
    if (options?.publish && !validate()) return;
    setDraft(next);
    savePage(next, {
      publish: options?.publish,
      snapshot: true,
      note: options?.publish ? "Published from Content Studio" : "Manual save",
    });
    setDirty(false);
    setSaveState("saved");
    setLastSaved(new Date());
  };

  const setStatus = (status: "draft" | "archived") => {
    const next: CmsPage = { ...draft, status };
    setDraft(next);
    savePage(next, { note: status === "archived" ? "Archived page" : "Returned page to draft" });
    setDirty(false);
    setSaveState("saved");
    setLastSaved(new Date());
  };

  const duplicate = () => {
    const copy = duplicatePage(draft.id);
    if (copy) router.push(`/admin/pages/${copy.id}/`);
  };

  const restore = (versionId: string) => {
    const restored = restoreVersion(draft.id, versionId);
    if (restored) {
      setDraft(clone(restored));
      setDirty(false);
      setSaveState("saved");
      setLastSaved(new Date());
      setHistoryOpen(false);
    }
  };

  const seoTitle = draft.seo.metaTitle || draft.title || "Page title";
  const seoDescription = draft.seo.metaDescription || draft.summary || "Add a meta description to control the search result.";
  const seoScore =
    (draft.seo.metaTitle ? 34 : 0) +
    (draft.seo.metaDescription.length >= 40 ? 34 : draft.seo.metaDescription ? 18 : 0) +
    (draft.sections.length > 0 ? 16 : 0) +
    (draft.seo.ogImage ? 16 : 0);

  return (
    <>
      <div className="cms-editor-bar">
        <Link href="/admin/pages/" className="cms-btn cms-btn--ghost cms-btn--sm cms-editor-bar__back" aria-label="Back to all pages">
          <Icon name="arrowLeft" size={16} />
        </Link>
        <div className="cms-editor-bar__main">
          <div className="cms-editor-bar__title">
            <h1>{draft.title || "Untitled page"}</h1>
            <StatusBadge status={draft.deletedAt ? "archived" : draft.status} />
          </div>
          <div className="cms-editor-bar__meta">
            <span className="cms-table__mono">{draft.slug}</span>
            <span aria-hidden="true">·</span>
            <span
              className={cx(
                "cms-save-state",
                saveState === "dirty" && "cms-save-state--dirty",
                saveState === "saving" && "cms-save-state--saving",
              )}
              role="status"
            >
              <span className="cms-save-state__dot" aria-hidden="true" />
              {saveState === "saving"
                ? "Saving…"
                : saveState === "dirty"
                  ? "Unsaved changes"
                  : lastSaved
                    ? `Saved ${relativeTime(lastSaved.toISOString())}`
                    : "All changes saved"}
            </span>
          </div>
        </div>

        <div className="cms-editor-bar__actions">
          <Button icon="clock" onClick={() => setHistoryOpen(true)}>
            History
          </Button>
          <Button icon="save" onClick={() => saveNow()}>
            {draft.status === "published" ? "Save changes" : "Save draft"}
          </Button>
          <Button variant="primary" icon={draft.status === "published" ? "check" : "upload"} onClick={() => saveNow({ publish: true })}>
            {draft.status === "published" ? "Update live page" : "Publish"}
          </Button>
          <details className="cms-menu">
            <summary aria-label="More page actions">
              <Icon name="more" size={16} />
            </summary>
            <div className="cms-menu__panel">
              <button type="button" className="cms-menu__item" onClick={duplicate}>
                <Icon name="copy" size={14} /> Duplicate page
              </button>
              <a className="cms-menu__item" href={draft.slug} target="_blank" rel="noreferrer">
                <Icon name="external" size={14} /> View on site
              </a>
              {draft.status === "published" ? (
                <button type="button" className="cms-menu__item" onClick={() => setStatus("draft")}>
                  <Icon name="edit" size={14} /> Unpublish to draft
                </button>
              ) : null}
              {draft.status !== "archived" ? (
                <button type="button" className="cms-menu__item" onClick={() => setStatus("archived")}>
                  <Icon name="archive" size={14} /> Archive page
                </button>
              ) : (
                <button type="button" className="cms-menu__item" onClick={() => setStatus("draft")}>
                  <Icon name="restore" size={14} /> Restore to draft
                </button>
              )}
              {can("pages:delete") ? (
                <>
                  <div className="cms-menu__divider" />
                  <button type="button" className="cms-menu__item cms-menu__item--danger" onClick={() => setTrashOpen(true)}>
                    <Icon name="trash" size={14} /> Move to trash
                  </button>
                </>
              ) : null}
            </div>
          </details>
        </div>
      </div>

      {draft.deletedAt ? (
        <div className="cms-banner">
          <Icon name="trash" size={16} />
          <p>
            <strong>This page is in the trash.</strong> Restore it to continue editing and publishing.
          </p>
          <Button
            size="sm"
            icon="restore"
            onClick={() => {
              restorePage(draft.id);
              setDraft((current) => (current ? { ...current, deletedAt: undefined } : current));
            }}
          >
            Restore page
          </Button>
        </div>
      ) : null}

      {slugTaken ? (
        <div className="cms-banner cms-banner--danger">
          <Icon name="alert" size={16} />
          <p>
            <strong>URL conflict.</strong> Another page already uses <code>{draft.slug}</code>. Change the path before
            publishing.
          </p>
        </div>
      ) : null}

      <div className="cms-editor-tabs" role="tablist" aria-label="Editor view">
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === "edit"}
          className={mobileView === "edit" ? "is-active" : ""}
          onClick={() => setMobileView("edit")}
        >
          Edit
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === "preview"}
          className={mobileView === "preview" ? "is-active" : ""}
          onClick={() => setMobileView("preview")}
        >
          Preview
        </button>
      </div>

      <div className="cms-editor-grid">
        <div className={cx("cms-editor-col", "cms-editor-col--edit", mobileView === "preview" && "is-hidden")}>
          <section className="cms-panel" aria-labelledby="details-title">
            <div className="cms-panel__head">
              <div>
                <h2 id="details-title">Page details</h2>
                <p className="cms-panel__sub">The title, path, and summary used across the site.</p>
              </div>
            </div>
            <div className="cms-panel__body">
              <div className="cms-form-grid">
                <Input
                  label="Page title"
                  value={draft.title}
                  onChange={(event) => mutate((current) => ({ ...current, title: event.target.value }))}
                  wrapClassName="cms-field--full"
                  placeholder="A clear, human page title"
                />
                <Input
                  label="URL path"
                  value={draft.slug}
                  onChange={(event) => mutate((current) => ({ ...current, slug: event.target.value }))}
                  wrapClassName="cms-field--full"
                  prefix="/"
                  aria-invalid={slugTaken}
                  hint="Must be unique across the site. Keep the public URL stable once published."
                />
                <Select
                  label="Template"
                  value={draft.template}
                  onChange={(event) =>
                    mutate((current) => ({ ...current, template: event.target.value as PageTemplate }))
                  }
                  options={templateOptions}
                />
                <Select
                  label="Status"
                  value={draft.status}
                  onChange={(event) => setStatus(event.target.value === "published" ? "draft" : (event.target.value as "draft" | "archived"))}
                  options={[
                    { value: "draft", label: "Draft" },
                    { value: "published", label: "Published (use Update live)" },
                    { value: "archived", label: "Archived" },
                  ]}
                  hint="Publishing creates a version snapshot."
                />
                <Textarea
                  label="Summary"
                  value={draft.summary}
                  onChange={(event) => mutate((current) => ({ ...current, summary: event.target.value }))}
                  rows={3}
                  wrapClassName="cms-field--full"
                  placeholder="One or two sentences used in listings and search results."
                />
              </div>
            </div>
          </section>

          <section className="cms-panel" aria-labelledby="sections-title">
            <div className="cms-panel__head">
              <div>
                <h2 id="sections-title">Sections</h2>
                <p className="cms-panel__sub">
                  {draft.sections.length} block{draft.sections.length === 1 ? "" : "s"} · reorder with the arrow buttons
                </p>
              </div>
              <Button size="sm" variant="soft" icon="plus" onClick={() => setSectionPickerOpen(true)}>
                Add section
              </Button>
            </div>
            <div className="cms-panel__body">
              {draft.sections.length === 0 ? (
                <div className="cms-empty cms-empty--compact">
                  <span className="cms-empty__icon">
                    <Icon name="grid" size={20} />
                  </span>
                  <h3>Start with a section</h3>
                  <p>Compose the page from heroes, prose, media, evidence, and calls to action.</p>
                  <Button variant="primary" icon="plus" onClick={() => setSectionPickerOpen(true)}>
                    Add section
                  </Button>
                </div>
              ) : (
                <div className="cms-section-list">
                  {draft.sections.map((section, index) => (
                    <SectionEditor
                      key={section.id}
                      section={section}
                      index={index}
                      total={draft.sections.length}
                      open={openSection === section.id}
                      onToggle={() => setOpenSection(openSection === section.id ? null : section.id)}
                      onChange={updateSection}
                      onMove={(direction) => moveSection(index, direction)}
                      onRemove={() => setPendingSection(section)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="cms-panel" aria-labelledby="seo-title">
            <div className="cms-panel__body">
              <button
                type="button"
                className={cx("cms-seo-toggle", seoOpen && "is-open")}
                onClick={() => setSeoOpen((current) => !current)}
                aria-expanded={seoOpen}
              >
                <div>
                  <h2 id="seo-title">SEO &amp; sharing</h2>
                  <p className="cms-panel__sub">Search result, social card, and index settings.</p>
                </div>
                <span className="cms-seo-score">
                  {seoScore}% complete <Icon name="chevronDown" size={15} />
                </span>
              </button>

              {seoOpen ? (
                <div className="cms-form-grid" style={{ marginTop: 16 }}>
                  <div className="cms-seo-preview cms-field--full" aria-hidden="true">
                    <span className="cms-seo-preview__url">mhischool.net{draft.slug}</span>
                    <span className="cms-seo-preview__title">{seoTitle}</span>
                    <span className="cms-seo-preview__desc">{seoDescription}</span>
                  </div>
                  <Input
                    label="Meta title"
                    value={draft.seo.metaTitle}
                    onChange={(event) =>
                      mutate((current) => ({ ...current, seo: { ...current.seo, metaTitle: event.target.value } }))
                    }
                    wrapClassName="cms-field--full"
                    hint={`${draft.seo.metaTitle.length}/60 characters recommended`}
                  />
                  <Textarea
                    label="Meta description"
                    value={draft.seo.metaDescription}
                    onChange={(event) =>
                      mutate((current) => ({ ...current, seo: { ...current.seo, metaDescription: event.target.value } }))
                    }
                    rows={3}
                    wrapClassName="cms-field--full"
                    hint={`${draft.seo.metaDescription.length}/160 characters recommended`}
                  />
                  <ImageField
                    label="Social share image"
                    value={draft.seo.ogImage}
                    onChange={(ogImage) => mutate((current) => ({ ...current, seo: { ...current.seo, ogImage } }))}
                    hint="Used when the page is shared on social media."
                  />
                  <Input
                    label="Canonical URL"
                    value={draft.seo.canonical}
                    onChange={(event) =>
                      mutate((current) => ({ ...current, seo: { ...current.seo, canonical: event.target.value } }))
                    }
                    placeholder="https://mhischool.net/…"
                  />
                  <div className="cms-field--full">
                    <Toggle
                      checked={draft.seo.noIndex}
                      onChange={(noIndex) => mutate((current) => ({ ...current, seo: { ...current.seo, noIndex } }))}
                      label="Hide from search engines"
                      hint="Adds noindex to the page. Use only for private or temporary pages."
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </div>

        <div className={cx("cms-editor-col", "cms-editor-col--preview", mobileView === "preview" && "is-visible")}>
          <div className="cms-preview">
            <div className="cms-preview__bar">
              <div className="cms-preview__label">
                <strong>Live preview</strong>
                <span>{draft.slug}</span>
              </div>
              <div className="cms-preview__devices" role="group" aria-label="Preview width">
                {(
                  [
                    { value: "desktop", label: "Desktop", icon: "monitor" },
                    { value: "tablet", label: "Tablet", icon: "tablet" },
                    { value: "mobile", label: "Mobile", icon: "mobile" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    className={cx("cms-preview__device", device === item.value && "is-active")}
                    aria-label={`${item.label} preview`}
                    aria-pressed={device === item.value}
                    onClick={() => setDevice(item.value)}
                  >
                    <Icon name={item.icon} size={15} />
                  </button>
                ))}
              </div>
              <a
                className="cms-btn cms-btn--ghost cms-btn--sm cms-icon-btn"
                href={draft.slug}
                target="_blank"
                rel="noreferrer"
                aria-label="Open page on the public site"
                title="Open on the public site"
              >
                <Icon name="external" size={14} />
              </a>
            </div>
            <div className="cms-preview__viewport">
              <PagePreview page={draft} device={device} />
            </div>
          </div>
        </div>
      </div>

      <SectionPicker open={sectionPickerOpen} onClose={() => setSectionPickerOpen(false)} onAdd={addSection} />

      <Drawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        eyebrow="Version history"
        title="Saved versions"
        subtitle="Publishing and manual saves create snapshots. Restoring a version keeps it as a draft until you publish."
      >
        {(source?.versions.length ?? 0) === 0 ? (
          <div className="cms-empty cms-empty--compact">
            <span className="cms-empty__icon">
              <Icon name="clock" size={20} />
            </span>
            <h3>No versions yet</h3>
            <p>Publish the page or press Save draft to create the first snapshot.</p>
          </div>
        ) : (
          <div className="cms-version-list">
            {source?.versions.map((version) => (
              <div key={version.id} className="cms-version">
                <div className="cms-version__main">
                  <span className="cms-version__note">{version.note}</span>
                  <span className="cms-version__meta">
                    {formatDate(version.savedAt)} · {relativeTime(version.savedAt)} · {version.savedBy}
                  </span>
                  <span className="cms-version__meta">
                    {version.sections.length} sections · {version.title}
                  </span>
                </div>
                <div className="cms-version__actions">
                  <Button size="sm" icon="restore" onClick={() => restore(version.id)}>
                    Restore
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={Boolean(pendingSection)}
        onClose={() => setPendingSection(null)}
        onConfirm={() => {
          if (pendingSection) removeSection(pendingSection.id);
        }}
        title="Remove this section?"
        body={`The “${pendingSection?.title || "section"}” block will be removed from the page. You can undo by restoring a previous version, or by adding it again.`}
        confirmLabel="Remove section"
      />

      <ConfirmDialog
        open={trashOpen}
        onClose={() => setTrashOpen(false)}
        onConfirm={() => {
          trashPage(draft.id);
          router.push("/admin/pages/");
        }}
        title="Move this page to trash?"
        body={`“${draft.title}” will disappear from the public site and the page list. It can be restored from Trash for 30 days.`}
        confirmLabel="Move to trash"
      />

    </>
  );
}
