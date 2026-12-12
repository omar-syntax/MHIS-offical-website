"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";

import { useCms } from "@/lib/cms/store";
import { formatDate, relativeTime } from "@/lib/cms/format";
import type { ActivityKind } from "@/lib/cms/types";
import { Button, ButtonLink } from "@/components/admin/Button";
import { Icon, type IconName } from "@/components/admin/Icon";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { NewPageDialog } from "@/components/admin/NewPageDialog";

const activityIcons: Record<ActivityKind, IconName> = {
  page: "file",
  news: "news",
  media: "media",
  settings: "settings",
  auth: "lock",
  event: "calendar",
};

function StatCard({ href, children }: { href?: string; children: ReactNode }) {
  if (href) {
    return (
      <Link href={href} className="cms-stat">
        {children}
      </Link>
    );
  }
  return <div className="cms-stat">{children}</div>;
}

export default function AdminDashboardPage() {
  const { db, session, can } = useCms();
  const [newPageOpen, setNewPageOpen] = useState(false);

  const pages = db.pages.filter((page) => !page.deletedAt);
  const publishedPages = pages.filter((page) => page.status === "published");
  const draftPages = pages.filter((page) => page.status === "draft");
  const news = db.news.filter((story) => !story.deletedAt);
  const media = db.media.filter((asset) => !asset.deletedAt);
  const images = media.filter((asset) => asset.kind === "image");
  const openJobs = db.jobs.filter((job) => job.status === "open" && !job.deletedAt);

  const firstName = (session?.name ?? "there").split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

  const queue = useMemo(
    () =>
      [...pages]
        .filter((page) => page.status !== "published")
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 5),
    [pages],
  );

  const latestActivity = db.activity.slice(0, 6);

  const metaCoverage = publishedPages.length
    ? Math.round(
        (publishedPages.filter((page) => page.seo.metaDescription.trim().length >= 40).length / publishedPages.length) * 100,
      )
    : 100;
  const altCoverage = images.length
    ? Math.round((images.filter((asset) => asset.alt.trim().length > 0).length / images.length) * 100)
    : 100;
  const draftAging = draftPages.filter(
    (page) => Date.now() - new Date(page.updatedAt).getTime() > 14 * 24 * 60 * 60 * 1000,
  ).length;
  const heroCoverage = publishedPages.length
    ? Math.round(
        (publishedPages.filter((page) => page.sections.some((section) => section.type === "hero" && section.image)).length /
          publishedPages.length) *
          100,
      )
    : 100;

  const homePage = pages.find((page) => page.slug === "/");

  return (
    <>
      <header className="cms-page-head">
        <div className="cms-page-head__main">
          <p className="cms-eyebrow">{today}</p>
          <h1 className="cms-page-head__title">
            {greeting}, {firstName}.
          </h1>
          <p className="cms-page-head__lead">
            Here is what needs attention across the MHIS website. Last published {relativeTime(db.settings.lastPublishedAt)}.
          </p>
        </div>
        <div className="cms-head-actions">
          <ButtonLink href="/admin/media/" icon="upload">
            Upload media
          </ButtonLink>
          {can("pages:write") ? (
            <Button variant="primary" icon="plus" onClick={() => setNewPageOpen(true)}>
              New page
            </Button>
          ) : null}
        </div>
      </header>

      <div className="cms-stat-grid">
        <StatCard href={can("pages:write") ? "/admin/pages/" : undefined}>
          <span className="cms-stat__top">
            <span className="cms-stat__label">Published pages</span>
            <span className="cms-stat__icon">
              <Icon name="file" size={15} />
            </span>
          </span>
          <span className="cms-stat__value">{publishedPages.length}</span>
          <span className="cms-stat__meta">
            <strong>{pages.length}</strong> pages in the site tree
          </span>
        </StatCard>

        <StatCard href={can("pages:write") ? "/admin/pages/?status=draft" : undefined}>
          <span className="cms-stat__top">
            <span className="cms-stat__label">Drafts in progress</span>
            <span className="cms-stat__icon">
              <Icon name="edit" size={15} />
            </span>
          </span>
          <span className="cms-stat__value">{draftPages.length}</span>
          <span className="cms-stat__meta">
            {draftAging > 0 ? (
              <>
                <strong>{draftAging}</strong> untouched for 14+ days
              </>
            ) : (
              "All drafts edited recently"
            )}
          </span>
        </StatCard>

        <StatCard href="/admin/media/">
          <span className="cms-stat__top">
            <span className="cms-stat__label">Media files</span>
            <span className="cms-stat__icon">
              <Icon name="media" size={15} />
            </span>
          </span>
          <span className="cms-stat__value">{media.length}</span>
          <span className="cms-stat__meta">
            <strong>{images.length}</strong> images · {media.length - images.length} other files
          </span>
        </StatCard>

        <StatCard href={can("content:write") ? "/admin/careers/" : undefined}>
          <span className="cms-stat__top">
            <span className="cms-stat__label">Open vacancies</span>
            <span className="cms-stat__icon">
              <Icon name="briefcase" size={15} />
            </span>
          </span>
          <span className="cms-stat__value">{openJobs.length}</span>
          <span className="cms-stat__meta">
            <strong>{news.filter((story) => story.status === "published").length}</strong> published news stories
          </span>
        </StatCard>
      </div>

      <div className="cms-dash-grid">
        <div className="cms-dash-col">
          <section className="cms-panel" aria-labelledby="queue-title">
            <div className="cms-panel__head">
              <div>
                <h2 id="queue-title">Editorial queue</h2>
                <p className="cms-panel__sub">Drafts and archived pages, most recently edited first.</p>
              </div>
              <Link href="/admin/pages/?status=draft" className="cms-panel__link">
                All pages <Icon name="arrowRight" size={13} />
              </Link>
            </div>
            {queue.length === 0 ? (
              <div className="cms-empty cms-empty--compact">
                <h3>Nothing waiting</h3>
                <p>Every page is published. Start something new when the school has a story to tell.</p>
              </div>
            ) : (
              <div className="cms-queue">
                {queue.map((page) => (
                  <Link key={page.id} href={`/admin/pages/${page.id}/`} className="cms-queue__item">
                    <span className="cms-queue__main">
                      <span className="cms-queue__title">{page.title}</span>
                      <span className="cms-queue__sub">
                        {page.slug} · edited {relativeTime(page.updatedAt)} by {page.updatedBy}
                      </span>
                    </span>
                    <StatusBadge status={page.status} />
                    <Icon name="chevronRight" size={15} className="cms-queue__chevron" />
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="cms-panel" aria-labelledby="activity-title">
            <div className="cms-panel__head">
              <div>
                <h2 id="activity-title">Recent activity</h2>
                <p className="cms-panel__sub">The latest changes across the workspace.</p>
              </div>
            </div>
            <ul className="cms-activity">
              {latestActivity.map((entry) => (
                <li key={entry.id} className="cms-activity__item">
                  <span className="cms-activity__icon">
                    <Icon name={activityIcons[entry.kind]} size={13} />
                  </span>
                  <div className="cms-activity__main">
                    <p>
                      <strong>{entry.actor}</strong> {entry.message}
                    </p>
                    <span className="cms-activity__meta">
                      <Icon name="clock" size={11} />
                      {relativeTime(entry.at)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="cms-dash-col">
          <section className="cms-panel" aria-labelledby="health-title">
            <div className="cms-panel__head">
              <div>
                <h2 id="health-title">Content health</h2>
                <p className="cms-panel__sub">Small checks that keep the site trustworthy.</p>
              </div>
            </div>
            <div className="cms-panel__body">
              <div className="cms-health">
                <div className="cms-health__row">
                  <span className="cms-health__label">Meta descriptions</span>
                  <span className="cms-health__value">{metaCoverage}% covered</span>
                  <span className="cms-health__track">
                    <span
                      className="cms-health__fill"
                      style={{ width: `${metaCoverage}%`, background: metaCoverage < 70 ? "#c79a3d" : undefined }}
                    />
                  </span>
                </div>
                <div className="cms-health__row">
                  <span className="cms-health__label">Image alt text</span>
                  <span className="cms-health__value">{altCoverage}% covered</span>
                  <span className="cms-health__track">
                    <span
                      className="cms-health__fill"
                      style={{ width: `${altCoverage}%`, background: altCoverage < 90 ? "#c79a3d" : undefined }}
                    />
                  </span>
                </div>
                <div className="cms-health__row">
                  <span className="cms-health__label">Published hero imagery</span>
                  <span className="cms-health__value">{heroCoverage}% covered</span>
                  <span className="cms-health__track">
                    <span className="cms-health__fill" style={{ width: `${heroCoverage}%` }} />
                  </span>
                </div>
              </div>
              <p className="cms-health__note">
                {draftAging > 0
                  ? `${draftAging} draft${draftAging === 1 ? " has" : "s have"} been sitting for more than two weeks.`
                  : "No drafts have been left untouched for more than two weeks."}
              </p>
              <div style={{ marginTop: 13 }}>
                <ButtonLink href="/admin/pages/?status=draft" size="sm" variant="soft" iconAfter="arrowRight">
                  Review drafts
                </ButtonLink>
              </div>
            </div>
          </section>

          <section className="cms-panel" aria-labelledby="quick-title">
            <div className="cms-panel__head">
              <h2 id="quick-title">Quick actions</h2>
            </div>
            <div className="cms-panel__body">
              <div className="cms-quick">
                {can("pages:write") ? (
                  <button type="button" className="cms-quick__action" onClick={() => setNewPageOpen(true)}>
                    <Icon name="plus" size={16} />
                    New page
                  </button>
                ) : null}
                {can("content:write") ? (
                  <Link href="/admin/news/?new=1" className="cms-quick__action">
                    <Icon name="news" size={16} />
                    Write news
                  </Link>
                ) : null}
                {can("media:write") ? (
                  <Link href="/admin/media/?upload=1" className="cms-quick__action">
                    <Icon name="upload" size={16} />
                    Upload media
                  </Link>
                ) : null}
                {can("content:write") ? (
                  <Link href="/admin/events/?new=1" className="cms-quick__action">
                    <Icon name="calendar" size={16} />
                    Add event
                  </Link>
                ) : null}
                {can("content:write") ? (
                  <Link href="/admin/documents/" className="cms-quick__action">
                    <Icon name="folder" size={16} />
                    Documents
                  </Link>
                ) : null}
                {homePage ? (
                  <Link href={`/admin/pages/${homePage.id}/`} className="cms-quick__action">
                    <Icon name="home" size={16} />
                    Edit homepage
                  </Link>
                ) : null}
              </div>
            </div>
          </section>

          <section className="cms-panel cms-panel--dark" aria-labelledby="site-title">
            <div className="cms-panel__head">
              <div>
                <h2 id="site-title" style={{ color: "#fff" }}>
                  Site snapshot
                </h2>
                <p className="cms-panel__sub" style={{ color: "rgba(255,255,255,0.6)" }}>
                  What visitors can see right now.
                </p>
              </div>
            </div>
            <div className="cms-panel__body">
              <div className="cms-preview-meta" style={{ color: "rgba(255,255,255,0.72)" }}>
                <span>
                  <Icon name="checkCircle" size={13} /> {publishedPages.length} pages live
                </span>
                <span>
                  <Icon name="news" size={13} /> {news.filter((story) => story.status === "published").length} stories
                </span>
                <span>
                  <Icon name="calendar" size={13} />{" "}
                  {db.events.filter((event) => event.status === "published" && !event.deletedAt).length} events
                </span>
              </div>
              <p style={{ marginTop: 12, color: "rgba(255,255,255,0.72)", fontSize: 11.5, lineHeight: 1.55 }}>
                Last published {relativeTime(db.settings.lastPublishedAt)}. Demo content is labelled where records are
                illustrative rather than institutional fact.
              </p>
              <div style={{ marginTop: 13, display: "flex", gap: 6, flexWrap: "wrap" }}>
                <ButtonLink href="/" external variant="soft" size="sm" iconAfter="external">
                  View website
                </ButtonLink>
                {can("settings:manage") ? (
                  <ButtonLink href="/admin/settings/" variant="ghost" size="sm" style={{ color: "#d8e5e1" }}>
                    Site settings
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </section>

          <section className="cms-panel">
            <div className="cms-panel__body" style={{ padding: "13px 16px" }}>
              <p className="cms-panel__sub" style={{ marginTop: 0 }}>
                Today is {formatDate(new Date())}. Signed in as {session?.name} ·{" "}
                {session?.role === "super-admin" ? "full access" : session?.role === "content-editor" ? "content access" : "media access"}.
              </p>
            </div>
          </section>
        </div>
      </div>

      <NewPageDialog open={newPageOpen} onClose={() => setNewPageOpen(false)} />
    </>
  );
}
