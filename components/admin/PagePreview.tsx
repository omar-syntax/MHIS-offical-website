"use client";

import { useState } from "react";

import { useCms } from "@/lib/cms/store";
import { mediaUrl } from "@/lib/media";
import { cx, formatDate, formatTime, sanitizeHtml, sanitizeUrl } from "@/lib/cms/format";
import type { CmsPage, PageSection } from "@/lib/cms/types";
import { Icon } from "@/components/admin/Icon";

export function PagePreview({ page, device = "desktop" }: { page: CmsPage; device?: "desktop" | "tablet" | "mobile" }) {
  return (
    <div className="cms-preview__page" data-device={device}>
      {page.sections.length === 0 ? (
        <div className="cms-preview__empty">
          <Icon name="diamond" size={24} />
          <h3>No sections yet</h3>
          <p>Add a section in the editor to see the page take shape here.</p>
        </div>
      ) : (
        page.sections.map((section, index) => <PreviewSection key={section.id} section={section} isFirst={index === 0} />)
      )}
    </div>
  );
}

function PreviewSection({ section }: { section: PageSection; isFirst: boolean }) {
  const { db } = useCms();
  const body = sanitizeHtml(section.body ?? "");

  switch (section.type) {
    case "hero":
      return (
        <section
          className={cx("pv-hero", `pv-hero--${section.variant}`, !section.image && "pv-hero--plain")}
          style={section.image ? { backgroundImage: `url(${section.image})` } : undefined}
        >
          <div className="pv-hero__scrim" aria-hidden="true" />
          <div className="pv-hero__content">
            <p className="pv-kicker">Manaret Heliopolis International School</p>
            <h1>{section.title || "Page headline"}</h1>
            {section.subtitle ? <p className="pv-hero__subtitle">{section.subtitle}</p> : null}
            {body ? <div className="pv-hero__body" dangerouslySetInnerHTML={{ __html: body }} /> : null}
            {section.ctaLabel ? (
              <a className="pv-button" href={sanitizeUrl(section.ctaHref ?? "#")}>
                {section.ctaLabel}
                <Icon name="arrowRight" size={15} />
              </a>
            ) : null}
          </div>
        </section>
      );

    case "rich-text":
      return (
        <section className={cx("pv-section", "pv-prose", `pv-prose--${section.variant}`)}>
          {section.title ? <h2>{section.title}</h2> : null}
          <div dangerouslySetInnerHTML={{ __html: body }} />
        </section>
      );

    case "image-text":
      return (
        <section className={cx("pv-section", "pv-split", `pv-split--${section.variant}`)}>
          <div className="pv-split__media">
            {section.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={mediaUrl(section.image ?? "")} alt="" loading="lazy" />
            ) : (
              <div className="pv-placeholder">
                <Icon name="image" size={22} />
              </div>
            )}
          </div>
          <div className="pv-split__copy">
            {section.title ? <h2>{section.title}</h2> : null}
            <div className="pv-prose" dangerouslySetInnerHTML={{ __html: body }} />
            {section.ctaLabel ? (
              <a className="pv-text-link" href={sanitizeUrl(section.ctaHref ?? "#")}>
                {section.ctaLabel}
                <Icon name="arrowRight" size={14} />
              </a>
            ) : null}
          </div>
        </section>
      );

    case "stats":
      return (
        <section className={cx("pv-section", "pv-stats", `pv-stats--${section.variant}`)}>
          {section.title ? <h2 className="pv-stats__title">{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-stats__subtitle">{section.subtitle}</p> : null}
          <div className="pv-stats__grid">
            {section.items.map((item) => (
              <div key={item.id} className="pv-stat">
                <span className="pv-stat__value">{item.value || "—"}</span>
                <span className="pv-stat__label">{item.title}</span>
              </div>
            ))}
          </div>
        </section>
      );

    case "features":
      return (
        <section className="pv-section pv-features">
          {section.title ? <h2>{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-section__lead">{section.subtitle}</p> : null}
          <div className={cx("pv-features__grid", `pv-features__grid--${section.variant}`)}>
            {section.items.map((item) => (
              <article key={item.id} className="pv-feature">
                <span className="pv-feature__diamond" aria-hidden="true" />
                <h3>{item.title}</h3>
                {item.description ? <p>{item.description}</p> : null}
              </article>
            ))}
          </div>
        </section>
      );

    case "tabs":
      return <PreviewTabs section={section} />;

    case "accordion":
      return (
        <section className="pv-section pv-accordion">
          {section.title ? <h2>{section.title}</h2> : null}
          <div className="pv-accordion__list">
            {section.items.map((item) => (
              <details key={item.id} className="pv-accordion__item">
                <summary>{item.title}</summary>
                <div className="pv-prose" dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.body ?? "") }} />
              </details>
            ))}
          </div>
        </section>
      );

    case "gallery":
      return (
        <section className="pv-section pv-gallery">
          {section.title ? <h2>{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-section__lead">{section.subtitle}</p> : null}
          <div className={cx("pv-gallery__grid", `pv-gallery__grid--${section.variant}`)}>
            {section.items.map((item, index) => (
              <figure key={item.id} className={cx("pv-gallery__item", index === 0 && "is-featured")}>
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(item.image ?? "")} alt={item.description ?? ""} loading="lazy" />
                ) : (
                  <div className="pv-placeholder">
                    <Icon name="image" size={22} />
                  </div>
                )}
                {item.description ? <figcaption>{item.description}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      );

    case "video":
      return (
        <section className="pv-section pv-video">
          {section.title ? <h2>{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-section__lead">{section.subtitle}</p> : null}
          <a className="pv-video__frame" href={sanitizeUrl(section.ctaHref ?? "#")} target="_blank" rel="noreferrer">
            {section.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={section.image} alt="" loading="lazy" />
            ) : null}
            <span className="pv-video__play">
              <Icon name="play" size={24} />
            </span>
          </a>
        </section>
      );

    case "documents":
      return (
        <section className="pv-section pv-documents">
          {section.title ? <h2>{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-section__lead">{section.subtitle}</p> : null}
          <ul>
            {section.items.map((item) => (
              <li key={item.id}>
                <span className="pv-documents__icon">
                  <Icon name="file" size={18} />
                </span>
                <span className="pv-documents__text">
                  <strong>{item.title}</strong>
                  {item.description ? <small>{item.description}</small> : null}
                </span>
                <Icon name="download" size={16} />
              </li>
            ))}
          </ul>
        </section>
      );

    case "cta":
      return (
        <section className={cx("pv-section", "pv-cta", `pv-cta--${section.variant}`)}>
          <div>
            <h2>{section.title}</h2>
            {section.subtitle ? <p>{section.subtitle}</p> : null}
          </div>
          {section.ctaLabel ? (
            <a className="pv-button pv-button--ink" href={sanitizeUrl(section.ctaHref ?? "#")}>
              {section.ctaLabel}
              <Icon name="arrowRight" size={15} />
            </a>
          ) : null}
        </section>
      );

    case "staff-grid": {
      const staff = db.staff.filter((member) => member.status === "published" && !member.deletedAt).slice(0, 4);
      return (
        <section className="pv-section pv-staff">
          {section.title ? <h2>{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-section__lead">{section.subtitle}</p> : null}
          <div className="pv-staff__grid">
            {staff.map((member) => (
              <article key={member.id} className="pv-staff__card">
                <div className="pv-staff__photo">
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(member.photo ?? "")} alt={member.name} loading="lazy" />
                  ) : (
                    <span>{member.name.charAt(0)}</span>
                  )}
                </div>
                <h3>{member.name}</h3>
                <p>{member.title}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    case "latest-news": {
      const news = db.news
        .filter((story) => story.status === "published" && !story.deletedAt)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, section.variant === "2-col-featured" ? 2 : 3);
      return (
        <section className="pv-section pv-news">
          {section.title ? <h2>{section.title}</h2> : null}
          <div className={cx("pv-news__grid", `pv-news__grid--${section.variant}`)}>
            {news.map((story) => (
              <article key={story.id} className="pv-news__card">
                {story.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(story.cover ?? "")} alt="" loading="lazy" />
                ) : null}
                <span className="pv-kicker pv-kicker--dark">
                  {story.category} · {formatDate(story.date)}
                </span>
                <h3>{story.title}</h3>
                <p>{story.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    case "open-positions": {
      const jobs = db.jobs.filter((job) => job.status === "open" && !job.deletedAt);
      return (
        <section className="pv-section pv-positions">
          {section.title ? <h2>{section.title}</h2> : null}
          {section.subtitle ? <p className="pv-section__lead">{section.subtitle}</p> : null}
          <ul>
            {jobs.map((job) => (
              <li key={job.id}>
                <span>
                  <strong>{job.title}</strong>
                  <small>
                    {job.department} · {job.type}
                  </small>
                </span>
                <span className="pv-positions__deadline">Closes {formatDate(job.deadline)}</span>
              </li>
            ))}
            {jobs.length === 0 ? <li className="pv-positions__empty">No open positions right now.</li> : null}
          </ul>
        </section>
      );
    }

    default:
      return null;
  }
}

function PreviewTabs({ section }: { section: PageSection }) {
  const [active, setActive] = useState(0);
  const current = section.items[active] ?? section.items[0];
  if (!current) return null;

  return (
    <section className={cx("pv-section", "pv-tabs", `pv-tabs--${section.variant}`)}>
      {section.title ? <h2>{section.title}</h2> : null}
      <div className="pv-tabs__nav" role="tablist" aria-label={section.title || "Tabs"}>
        {section.items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            className={cx("pv-tabs__tab", index === active && "is-active")}
            onClick={() => setActive(index)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="pv-tabs__panel" role="tabpanel">
        <h3>{current.title}</h3>
        <div className="pv-prose" dangerouslySetInnerHTML={{ __html: sanitizeHtml(current.body ?? "") }} />
      </div>
    </section>
  );
}

export function PreviewEventMeta({ date, time, location }: { date: string; time: string; location: string }) {
  return (
    <div className="cms-preview-meta">
      <span>
        <Icon name="calendar" size={13} /> {formatDate(date)}
      </span>
      <span>
        <Icon name="clock" size={13} /> {formatTime(time)}
      </span>
      <span>
        <Icon name="pin" size={13} /> {location}
      </span>
    </div>
  );
}
