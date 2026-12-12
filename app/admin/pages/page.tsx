"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { useCms } from "@/lib/cms/store";
import { relativeTime } from "@/lib/cms/format";
import type { CmsPage, ContentStatus, PageTemplate } from "@/lib/cms/types";
import { Button, ButtonLink, IconButton } from "@/components/admin/Button";
import { ConfirmDialog } from "@/components/admin/Drawer";
import { Icon } from "@/components/admin/Icon";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { NewPageDialog } from "@/components/admin/NewPageDialog";

const templateLabels: Record<PageTemplate, string> = {
  standard: "Standard",
  programme: "Programme",
  landing: "Landing",
  "news-article": "News article",
  event: "Event",
  gallery: "Gallery",
};

type TabKey = "all" | ContentStatus | "trash";

export default function AdminPagesPage() {
  const { db, can, duplicatePage, trashPage, restorePage } = useCms();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabKey>("all");
  const [newOpen, setNewOpen] = useState(false);
  const [pendingTrash, setPendingTrash] = useState<CmsPage | null>(null);

  const pages = db.pages;
  const active = pages.filter((page) => !page.deletedAt);
  const trashed = pages.filter((page) => page.deletedAt);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
    if (status === "published" || status === "draft" || status === "archived") setTab(status);
    if (params.get("new") === "1") setNewOpen(true);
  }, []);

  const counts: Record<TabKey, number> = {
    all: active.length,
    published: active.filter((page) => page.status === "published").length,
    draft: active.filter((page) => page.status === "draft").length,
    archived: active.filter((page) => page.status === "archived").length,
    trash: trashed.length,
  };

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return pages
      .filter((page) => {
        if (tab === "trash") return Boolean(page.deletedAt);
        if (page.deletedAt) return false;
        return tab === "all" || page.status === tab;
      })
      .filter(
        (page) =>
          !needle ||
          page.title.toLowerCase().includes(needle) ||
          page.slug.toLowerCase().includes(needle) ||
          page.summary.toLowerCase().includes(needle),
      )
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [pages, query, tab]);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "all", label: "All pages" },
    { key: "published", label: "Published" },
    { key: "draft", label: "Drafts" },
    { key: "archived", label: "Archived" },
    { key: "trash", label: "Trash" },
  ];

  return (
    <>
      <header className="cms-page-head">
        <div className="cms-page-head__main">
          <p className="cms-eyebrow">Content</p>
          <h1 className="cms-page-head__title">Pages</h1>
          <p className="cms-page-head__lead">
            The site tree. Build pages from templates, compose sections, and publish when the story is ready.
          </p>
        </div>
        <div className="cms-head-actions">
          {counts.draft > 0 ? (
            <span className="cms-head-note">
              <Icon name="edit" size={13} /> {counts.draft} draft{counts.draft === 1 ? "" : "s"} in progress
            </span>
          ) : null}
          {can("pages:write") ? (
            <Button variant="primary" icon="plus" onClick={() => setNewOpen(true)}>
              New page
            </Button>
          ) : null}
        </div>
      </header>

      {tab === "trash" ? (
        <div className="cms-banner">
          <Icon name="trash" size={16} />
          <p>
            <strong>Trash.</strong> Deleted pages stay here for 30 days, then leave the demo store. Restore a page to put
            it back in the site tree.
          </p>
        </div>
      ) : null}

      <section className="cms-panel">
        <div className="cms-tabs" role="tablist" aria-label="Filter pages">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              className={`cms-tab${tab === item.key ? " is-active" : ""}`}
              onClick={() => setTab(item.key)}
            >
              {item.label}
              <span className="cms-tab__count">{counts[item.key]}</span>
            </button>
          ))}
        </div>

        <div className="cms-list-toolbar">
          <div className="cms-list-toolbar__search">
            <Icon name="search" size={15} />
            <input
              type="search"
              placeholder="Search by title, slug, or summary…"
              aria-label="Search pages"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <span className="cms-list-toolbar__spacer" />
          <span className="cms-list-toolbar__count">
            {results.length} {results.length === 1 ? "page" : "pages"}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="cms-empty">
            <span className="cms-empty__icon">
              <Icon name="file" size={21} />
            </span>
            <h3>{query ? "No pages match" : tab === "trash" ? "Trash is empty" : "No pages here yet"}</h3>
            <p>
              {query
                ? "Try a different search term or clear the filter."
                : tab === "trash"
                  ? "Pages you remove will appear here for 30 days before they leave the demo store."
                  : "Create a page from a template to start building the site."}
            </p>
            {!query && tab !== "trash" && can("pages:write") ? (
              <Button variant="primary" icon="plus" onClick={() => setNewOpen(true)}>
                New page
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="cms-table-wrap">
            <table className="cms-table">
              <thead>
                <tr>
                  <th scope="col">Page</th>
                  <th scope="col">Template</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col" style={{ textAlign: "right" }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((page) => (
                  <tr key={page.id}>
                    <td>
                      <div className="cms-table__stack">
                        {page.deletedAt ? (
                          <span className="cms-table__title">{page.title}</span>
                        ) : (
                          <Link href={`/admin/pages/${page.id}/`} className="cms-table__title">
                            {page.title}
                          </Link>
                        )}
                        <span className="cms-table__sub">{page.slug}</span>
                      </div>
                    </td>
                    <td>{templateLabels[page.template]}</td>
                    <td>
                      <StatusBadge status={page.status} />
                    </td>
                    <td>
                      <span className="cms-table__stack">
                        <span>{relativeTime(page.updatedAt)}</span>
                        <span className="cms-table__sub">by {page.updatedBy}</span>
                      </span>
                    </td>
                    <td>
                      <div className="cms-table__actions">
                        {page.deletedAt ? (
                          <Button size="sm" icon="restore" onClick={() => restorePage(page.id)}>
                            Restore
                          </Button>
                        ) : (
                          <>
                            <ButtonLink href={`/admin/pages/${page.id}/`} size="sm" variant="ghost" icon="edit">
                              Edit
                            </ButtonLink>
                            {can("pages:write") ? (
                              <IconButton
                                icon="copy"
                                label={`Duplicate ${page.title}`}
                                size="sm"
                                onClick={() => duplicatePage(page.id)}
                              />
                            ) : null}
                            {can("pages:delete") ? (
                              <IconButton
                                icon="trash"
                                label={`Move ${page.title} to trash`}
                                size="sm"
                                variant="danger"
                                onClick={() => setPendingTrash(page)}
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
      </section>

      <NewPageDialog open={newOpen} onClose={() => setNewOpen(false)} />
      <ConfirmDialog
        open={Boolean(pendingTrash)}
        onClose={() => setPendingTrash(null)}
        onConfirm={() => {
          if (pendingTrash) trashPage(pendingTrash.id);
        }}
        title="Move this page to trash?"
        body={`“${pendingTrash?.title ?? "This page"}” will disappear from the public site and the page list. It can be restored from Trash for 30 days.`}
        confirmLabel="Move to trash"
      />
    </>
  );
}
