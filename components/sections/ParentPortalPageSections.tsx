"use client";

import Image from "next/image";
import Link from "next/link";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { NewsStoriesGridSection, type NewsStoriesGridItem } from "@/components/sections/NewsStoriesGrid";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { formatDate } from "@/lib/format";
import { getNewsStoryHref, getNewsStorySlug } from "@/lib/news-helpers";
import { usePublishedNews } from "@/components/cms-editor/usePublishedNews";

const schoolPortals = [
  { label: "Elementary School", href: "/learn/elementary/" },
  { label: "Middle School", href: "/learn/middle-school/" },
  { label: "High School", href: "/learn/high-school/" },
] as const;

const quickLinks = [
  { label: "Calendar", href: "/calendar/" },
  { label: "Parent Community", href: "/experience/parent-community/" },
  { label: "Contact MHIS", href: "/connect/contact/" },
  { label: "School News", href: "/connect/news-stories/" },
  { label: "Admissions", href: "/join/admissions/" },
  { label: "Careers", href: "/join/careers/" },
] as const;

const resourceGroups = [
  {
    title: "General Information",
    links: [
      { label: "School Calendar", href: "/calendar/" },
      { label: "Our Campus", href: "/experience/our-campus/" },
      { label: "Contact & Directions", href: "/connect/contact/" },
      { label: "Tuition & Admissions", href: "/join/admissions/tuition/" },
      { label: "Parent Community", href: "/experience/parent-community/" },
    ],
  },
  {
    title: "Learning & Student Life",
    links: [
      { label: "Elementary School", href: "/learn/elementary/" },
      { label: "Middle School", href: "/learn/middle-school/" },
      { label: "High School", href: "/learn/high-school/" },
      { label: "International Baccalaureate", href: "/learn/ib/" },
      { label: "Student Support Services", href: "/learn/student-support/" },
      { label: "Activities", href: "/experience/activities/" },
    ],
  },
  {
    title: "Policies & Community",
    links: [
      { label: "Safeguarding", href: "/explore/safeguarding/" },
      { label: "Mission, Vision & Values", href: "/explore/our-values/" },
      { label: "Governance", href: "/explore/governance/" },
      { label: "Leadership", href: "/explore/leadership/" },
      { label: "Service Learning", href: "/learn/service-learning/" },
    ],
  },
  {
    title: "Stay Connected",
    links: [
      { label: "School News", href: "/connect/news-stories/" },
      { label: "Social Media", href: "/connect/social-media/" },
      { label: "Alumni", href: "/connect/alumni/" },
      { label: "MHIS Portal", href: "/parentportal/", external: true },
    ],
  },
] as const;

const contactRows = [
  { area: "General Inquiries", contact: "MHIS Reception / Info", value: "info@mhischool.net", href: "mailto:info@mhischool.net" },
  { area: "Admissions", contact: "Admissions Office", value: "Contact page", href: "/connect/contact/" },
  { area: "Student Support", contact: "Student Support Services", value: "Learn more", href: "/learn/student-support/" },
  { area: "Careers", contact: "HR / Careers", value: "View careers", href: "/join/careers/" },
] as const;

const communicationItems: readonly AccordionSectionItem[] = [
  {
    id: "reach-mhis",
    title: "How to reach MHIS",
    content: (
      <div>
        <div className="parent-portal-contact-table-wrap">
          <table className="parent-portal-contact-table">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Contact</th>
                <th scope="col">Link</th>
              </tr>
            </thead>
            <tbody>
              {contactRows.map((row) => (
                <tr key={row.area}>
                  <td>{row.area}</td>
                  <td>{row.contact}</td>
                  <td>
                    <a href={row.href} target={row.href.startsWith("http") ? "_blank" : undefined} rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                      {row.value}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="parent-portal-note">
          Not sure who to contact? Email <a href="mailto:info@mhischool.net">info@mhischool.net</a> and we’ll direct your message to the right team.
        </p>
      </div>
    ),
  },
  {
    id: "stay-connected",
    title: "Staying connected with MHIS",
    content: (
      <div className="parent-portal-stay-connected">
        <div>
          <h4 className="parent-portal-subheading">Official Channels</h4>
          <ul className="parent-portal-bullet-list">
            <li><Link href="/connect/news-stories/">School News</Link> — stories, achievements, and updates from across MHIS.</li>
            <li><Link href="/connect/social-media/">Social Media</Link> — follow MHIS on Facebook and LinkedIn.</li>
            <li><Link href="/calendar/">Calendar</Link> — key dates and school events.</li>
            <li><a href="/parentportal/" target="_blank" rel="noopener noreferrer">MHIS Portal</a> — parent portal access.</li>
          </ul>
        </div>
        <div>
          <h4 className="parent-portal-subheading">Family & Community</h4>
          <ul className="parent-portal-bullet-list">
            <li><Link href="/experience/parent-community/">Parent Community</Link> — ways for families to connect and participate.</li>
            <li><Link href="/experience/activities/">Activities</Link> — student activities and school life.</li>
            <li><Link href="/connect/contact/">Contact</Link> — reach the school team.</li>
          </ul>
        </div>
      </div>
    ),
  },
];

export function ParentPortalPageSections() {
  const news = usePublishedNews();
  const latest = news[0];
  const archiveItems: readonly NewsStoriesGridItem[] = news.slice(0, 3).map((story) => ({
    title: story.title,
    date: story.date,
    image: story.cover,
    href: getNewsStoryHref(story),
    excerpt: <p>{story.excerpt}</p>,
    slug: getNewsStorySlug(story),
  }));

  return (
    <div className="parent-portal-page-sections">
      <section className="parent-portal-intro-section" aria-label="Parent portal introduction">
        <p className="parent-portal-intro">Information Headquarters for MHIS Families</p>
      </section>

      <section className="parent-portal-portals" aria-label="School sections">
        <div className="parent-portal-portals__inner parent-portal-portals__actions">
          {schoolPortals.map((item) => (
            <ArrowLink key={item.label} href={item.href}>{item.label}</ArrowLink>
          ))}
        </div>
      </section>

      <section className="parent-portal-main" aria-labelledby="parent-portal-latest-title">
        <div className="parent-portal-main__inner">
          <div className="parent-portal-main__primary">
            <h2 id="parent-portal-latest-title" className="parent-portal-section-title">Latest School News</h2>
            {latest ? (
              <article className="parent-portal-featured-news">
                <Link href={getNewsStoryHref(latest)} className="parent-portal-featured-news__image" aria-label={latest.title}>
                  <Image src={latest.cover} alt={latest.title} fill sizes="(max-width: 899px) 100vw, 66vw" className="object-cover" />
                </Link>
                <div className="parent-portal-featured-news__body">
                  <p className="parent-portal-featured-news__date">
                    <time dateTime={latest.date}>{formatDate(latest.date)}</time>
                  </p>
                  <h3 className="parent-portal-featured-news__title">
                    <Link href={getNewsStoryHref(latest)}>{latest.title}</Link>
                  </h3>
                  <p className="parent-portal-featured-news__excerpt">{latest.excerpt}</p>
                  <ArrowLink href={getNewsStoryHref(latest)}>Read more</ArrowLink>
                </div>
              </article>
            ) : (
              <div className="parent-portal-news-empty">
                <p className="parent-portal-news-empty__text">
                  There is no available news on the website for now. You can visit our social media accounts for the latest updates from Manaret Heliopolis International School.
                </p>
                <ArrowLink href="/connect/social-media/">Visit our social media accounts</ArrowLink>
              </div>
            )}
          </div>

          <aside className="parent-portal-main__aside" aria-labelledby="parent-portal-quick-links-title">
            <h2 id="parent-portal-quick-links-title" className="parent-portal-section-title">More Pages</h2>
            <ul className="parent-portal-link-list">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="parent-portal-link-list__link">{link.label}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="parent-portal-communications" aria-labelledby="parent-portal-communications-title">
        <div className="parent-portal-communications__inner">
          <h2 id="parent-portal-communications-title" className="parent-portal-section-title">Communications</h2>
          <AccordionSection
            items={communicationItems}
            ariaLabel="Parent portal communications"
            idPrefix="parent-portal-communications"
            defaultOpenId="reach-mhis"
          />
        </div>
      </section>

      <section className="parent-portal-resources" aria-labelledby="parent-portal-resources-title">
        <div className="parent-portal-resources__inner">
          <h2 id="parent-portal-resources-title" className="parent-portal-section-title">Whole School Resources</h2>
          <div className="parent-portal-resources__grid">
            {resourceGroups.map((group) => (
              <div key={group.title} className="parent-portal-resource-group">
                <h3 className="parent-portal-resource-group__title">{group.title}</h3>
                <ul className="parent-portal-link-list">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="parent-portal-link-list__link">{link.label}</a>
                      ) : (
                        <Link href={link.href} className="parent-portal-link-list__link">{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="parent-portal-archive" aria-label="News and updates">
        <NewsStoriesGridSection
          title="News & Updates"
          titleId="parent-portal-archive-title"
          items={archiveItems}
          moreLabel="View all news"
          moreHref="/connect/news-stories/"
        />
      </section>
    </div>
  );
}
