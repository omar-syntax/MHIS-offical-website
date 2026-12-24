"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useId, useState } from "react";
import type { TransitionEvent } from "react";
import { createPortal } from "react-dom";

import { formatDate } from "@/lib/cms/format";
import { getNewsStoryHref, getPublishedNewsStories, getNewsStorySlug } from "@/lib/news";

const NEWS_PAGE_SIZE = 6;

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/MHISAbaba", external: true },
  { label: "Instagram", href: "https://www.instagram.com/mhis.school/", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/manaret-heliopolis-international-school/", external: true },
  { label: "MHIS Portal", href: "/parentportal/", external: false },
] as const;

type TabKey = "social" | "news";

export function HomeSocialNews() {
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

  const newsItems = getPublishedNewsStories();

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
      <div className="news-overlay__panel" role="dialog" aria-modal="true" aria-label="Social and News" onTransitionEnd={handlePanelTransitionEnd}>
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
              <span className="toggle-news-close__icon" aria-hidden="true" />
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
              <ul
                className="juicer-feed"
                data-columns="3"
                data-feed-id="268621"
                data-filter="460867,455504"
                data-per="10"
                data-style="user"
              >
                <noscript>
                  <a href="https://www.instagram.com/mhis.school/" target="_blank" rel="noopener noreferrer">
                    View MHIS on Instagram
                  </a>
                </noscript>
              </ul>
            </div>

            <div className="news-social-feed-block">
              <ul
                className="juicer-feed"
                data-columns="4"
                data-feed-id="268621"
                data-filter="455504,447854"
                data-per="8"
                data-style="user"
              >
                <noscript>
                  <a href="https://www.instagram.com/mhis.school/" target="_blank" rel="noopener noreferrer">
                    View MHIS on Instagram
                  </a>
                </noscript>
              </ul>
            </div>

            <nav className="news-social-nav" aria-label="Social links">
              <ul className="news-social-nav__list">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Script src="https://www.juicer.io/embed.js" strategy="lazyOnload" />
          </section>

          <section
            id={newsPanelId}
            role="tabpanel"
            aria-labelledby={newsTabId}
            className={`news-tabpanel${activeTab === "news" ? " is-active" : ""}`}
            hidden={activeTab !== "news"}
          >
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
          </section>
        </div>
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
}
