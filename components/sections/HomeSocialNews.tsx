"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import type { TransitionEvent } from "react";
import { createPortal } from "react-dom";

import { formatDate } from "@/lib/format";
import { siteContent } from "@/lib/constants/site";
import { getNewsStoryHref, getNewsStorySlug } from "@/lib/news-helpers";
import { usePublishedNews } from "@/components/cms-editor/usePublishedNews";
import { socialLinks } from "@/lib/navigation";
import { cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

const NEWS_PAGE_SIZE = 6;

type TabKey = "social" | "news";

export function HomeSocialNews({ cms }: { readonly cms?: CmsBinding }) {
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("social");
  const [visibleNewsCount, setVisibleNewsCount] = useState(NEWS_PAGE_SIZE);
  const [mounted, setMounted] = useState(false);
  const uid = useId();
  const socialTabId = `${uid}-tab-social`;
  const newsTabId = `${uid}-tab-news`;
  const socialPanelId = `${uid}-panel-social`;
  const newsPanelId = `${uid}-panel-news`;

  const newsItems = usePublishedNews();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest('a[href="#social-news"]');
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      setActiveTab("social");
      setRendered(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setOpen(true));
      });
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, []);

  useEffect(() => {
    if (!rendered) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousOverscroll = document.documentElement.style.overscrollBehavior;
    document.documentElement.classList.add("news-open");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.classList.remove("news-open");
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.documentElement.style.overscrollBehavior = previousOverscroll;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [rendered]);

  const handlePanelTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "clip-path") return;
    if (!open) setRendered(false);
  };

  if (!mounted) return null;

  const overlay = (
    <div className={`news-overlay${rendered ? " is-rendered" : ""}${open ? " is-open" : ""}`} aria-hidden={!open}>
      <div className="news-overlay__backdrop" onClick={() => setOpen(false)} />
      <div {...cmsSectionAttrs(cms, "socialNews", "Social & News Panel")} className="news-overlay__panel" role="dialog" aria-modal="true" aria-label="Social and News" onTransitionEnd={handlePanelTransitionEnd}>
        <div className="news-overlay__topbar">
          <div className="news-overlay__topbar-inner">
            <div className="news-tabs" role="tablist" aria-label="Social and News">
              <button
                type="button"
                role="tab"
                id={socialTabId}
                aria-selected={activeTab === "social"}
                aria-controls={socialPanelId}
                className={`news-tabs__tab${activeTab === "social" ? " is-active" : ""}`}
                onClick={() => setActiveTab("social")}
              >
                Social
              </button>
              <button
                type="button"
                role="tab"
                id={newsTabId}
                aria-selected={activeTab === "news"}
                aria-controls={newsPanelId}
                className={`news-tabs__tab${activeTab === "news" ? " is-active" : ""}`}
                onClick={() => setActiveTab("news")}
              >
                News
              </button>
            </div>

            <button type="button" className="toggle-news-close" onClick={() => setOpen(false)} aria-label="Close News and Social">
              <span className="toggle-news-close__label">Close</span>
              <span
                className="toggle-news-close__icon-simple"
                aria-hidden="true"
                style={{ display: "grid", width: "46px", height: "46px", flex: "0 0 46px", placeItems: "center", color: "currentColor" }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ width: "20px", height: "20px", fill: "none", stroke: "currentColor", strokeWidth: 2.25 }}>
                  <path d="M5 5 19 19M19 5 5 19" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        <div className="news-overlay__inner">

          <section
            id={socialPanelId}
            role="tabpanel"
            aria-labelledby={socialTabId}
            className={`news-tabpanel${activeTab === "social" ? " is-active" : ""}`}
            hidden={activeTab !== "social"}
          >
            <div className="news-social-feed-block">
              <p className="news-overlay-card__summary">
                Follow Manaret Heliopolis International School on our official social media channels for updates from the school community.
              </p>
            </div>

            <nav className="news-social-nav" aria-label="Official MHIS social links">
              <ul className="news-social-nav__list">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      MHIS on {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <section
            id={newsPanelId}
            role="tabpanel"
            aria-labelledby={newsTabId}
            className={`news-tabpanel${activeTab === "news" ? " is-active" : ""}`}
            hidden={activeTab !== "news"}
          >
            {newsItems.length > 0 ? (
              <>
                <div className="news-overlay-grid">
                  {newsItems.slice(0, visibleNewsCount).map((story) => {
                    const href = getNewsStoryHref(story);
                    const slug = getNewsStorySlug(story);
                    return (
                      <article key={story.id} className="news-overlay-card">
                        <Link href={href} className="news-overlay-card__thumb" aria-label={story.title} onClick={() => setOpen(false)}>
                          <Image src={story.cover} alt={story.title} fill sizes="(max-width: 699px) 100vw, (max-width: 999px) 50vw, 33vw" className="object-cover" />
                        </Link>
                        <h3 className="news-overlay-card__title">
                          <Link href={href} data-slug={slug} onClick={() => setOpen(false)}>{story.title}</Link>
                        </h3>
                        <p className="news-overlay-card__meta">
                          <span className="news-overlay-card__author">{story.author}</span>
                          <time dateTime={story.date} className="news-overlay-card__date">{formatDate(story.date)}</time>
                        </p>
                        <p className="news-overlay-card__summary">{story.excerpt}</p>
                      </article>
                    );
                  })}
                </div>

                {visibleNewsCount < newsItems.length ? (
                  <div className="news-overlay-more">
                    <button type="button" className="news-overlay-more__button" onClick={() => setVisibleNewsCount((count) => count + NEWS_PAGE_SIZE)}>
                      Load More
                    </button>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="news-social-feed-block">
                <h3 className="news-overlay-card__title">School News</h3>
                <p className="news-overlay-card__summary">
                  News and announcements are shared through our official channels. Visit the MHIS website or follow us on Facebook and LinkedIn for the latest updates.
                </p>
                <nav className="news-social-nav" aria-label="Official MHIS links">
                  <ul className="news-social-nav__list">
                    <li>
                      <a href={siteContent.officialNewsUrl} target="_blank" rel="noopener noreferrer">
                        MHIS Official News
                      </a>
                    </li>
                    {socialLinks.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          MHIS on {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
}
