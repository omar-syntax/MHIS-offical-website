"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cx, initials } from "@/lib/cms/format";
import { roleLabels, useCms, type Capability } from "@/lib/cms/store";
import type { Role } from "@/lib/cms/types";
import { Icon, type IconName } from "@/components/admin/Icon";
import { Badge } from "@/components/admin/StatusBadge";

type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  capability?: Capability;
  exact?: boolean;
  badge?: string;
};

const navigation: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: "grid", exact: true }],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/pages", label: "Pages", icon: "file", capability: "pages:write" },
      { href: "/admin/news", label: "News", icon: "news", capability: "content:write" },
      { href: "/admin/events", label: "Events", icon: "calendar", capability: "content:write" },
      { href: "/admin/gallery", label: "Gallery", icon: "image", capability: "content:write" },
    ],
  },
  {
    label: "People & operations",
    items: [
      { href: "/admin/staff", label: "Staff", icon: "users", capability: "content:write" },
      { href: "/admin/careers", label: "Careers", icon: "briefcase", capability: "content:write" },
      { href: "/admin/documents", label: "Documents", icon: "folder", capability: "content:write" },
      { href: "/admin/media", label: "Media Library", icon: "media", capability: "media:write" },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/settings", label: "Website settings", icon: "settings", capability: "settings:manage" },
      { href: "/admin/users", label: "Users & roles", icon: "userCog", capability: "users:manage" },
    ],
  },
];

const roleOptions: Role[] = ["super-admin", "content-editor", "media-manager"];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/admin";
  const router = useRouter();
  const { session, can, signOut, switchRole, searchAll } = useCms();
  const [navOpen, setNavOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchWrap = useRef<HTMLDivElement>(null);

  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const results = query.trim() ? searchAll(query) : [];

  const activeItem = navigation
    .flatMap((group) => group.items.map((item) => ({ ...item, group: group.label })))
    .filter((item) =>
      item.exact ? normalizedPath === item.href : normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`),
    )
    .sort((a, b) => b.href.length - a.href.length)[0];

  useEffect(() => {
    setNavOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (searchWrap.current && !searchWrap.current.contains(event.target as Node)) setSearchOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  if (!session) return null;

  const groups = navigation
    .map((group) => ({ ...group, items: group.items.filter((item) => !item.capability || can(item.capability)) }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="admin-root">
      <a href="#cms-main" className="cms-skip">
        Skip to main content
      </a>

      <div className="cms-shell">
        <aside className={cx("cms-sidebar", navOpen && "is-open")} aria-label="Content Studio navigation">
          <div className="cms-sidebar__top">
            <Link href="/admin/" className="cms-brand" onClick={() => setNavOpen(false)}>
              <span className="cms-brand__mark">
                <span>M</span>
              </span>
              <span className="cms-brand__text">
                <span className="cms-brand__name">MHIS</span>
                <span className="cms-brand__sub">Content Studio</span>
              </span>
            </Link>
            <button type="button" className="cms-sidebar__close" aria-label="Close navigation" onClick={() => setNavOpen(false)}>
              <Icon name="close" size={18} />
            </button>
          </div>

          <nav className="cms-nav">
            {groups.map((group) => (
              <div key={group.label} className="cms-nav__group">
                <p className="cms-nav__label">{group.label}</p>
                <ul>
                  {group.items.map((item) => {
                    const active = item.exact
                      ? normalizedPath === item.href
                      : normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`);
                    return (
                      <li key={item.href}>
                        <Link
                          href={`${item.href}/`}
                          className={cx("cms-nav__link", active && "is-active")}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setNavOpen(false)}
                        >
                          <Icon name={item.icon} size={17} />
                          <span>{item.label}</span>
                          {item.badge ? <span className="cms-nav__badge">{item.badge}</span> : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="cms-sidebar__foot">
            <div className="cms-sidebar__status">
              <span className="cms-live-dot" aria-hidden="true" />
              <div>
                <span>Demo workspace</span>
                <small>Firebase-ready data layer</small>
              </div>
            </div>

            <details className="cms-usermenu cms-usermenu--sidebar">
              <summary className="cms-usermenu__summary">
                <span className="cms-avatar">{initials(session.name)}</span>
                <span className="cms-usermenu__text">
                  <span className="cms-usermenu__name">{session.name}</span>
                  <span className="cms-usermenu__role">{roleLabels[session.role]}</span>
                </span>
                <Icon name="chevronDown" size={14} />
              </summary>
              <div className="cms-usermenu__panel">
                <p className="cms-usermenu__label">Switch demo role</p>
                {roleOptions.map((role) => (
                  <button
                    key={role}
                    type="button"
                    className={cx("cms-usermenu__item", session.role === role && "is-active")}
                    onClick={() => {
                      switchRole(role);
                      if (role === "media-manager" && !["/admin", "/admin/media"].includes(normalizedPath)) {
                        router.push("/admin/");
                      }
                    }}
                  >
                    <span>{roleLabels[role]}</span>
                    {session.role === role ? <Icon name="check" size={14} /> : null}
                  </button>
                ))}
                <div className="cms-usermenu__divider" />
                <button type="button" className="cms-usermenu__item" onClick={signOut}>
                  <span>Sign out</span>
                  <Icon name="logout" size={14} />
                </button>
              </div>
            </details>
          </div>
        </aside>

        {navOpen ? <button type="button" className="cms-nav-scrim" aria-label="Close navigation" onClick={() => setNavOpen(false)} /> : null}

        <div className="cms-main">
          <header className="cms-topbar">
            <button type="button" className="cms-topbar__menu" aria-label="Open navigation" onClick={() => setNavOpen(true)}>
              <Icon name="menu" size={20} />
            </button>

            <div className="cms-topbar__route">
              <p className="cms-eyebrow">{activeItem?.group ?? "Content Studio"}</p>
              <span className="cms-topbar__title">{activeItem?.label ?? "Content Studio"}</span>
            </div>

            <div className="cms-search cms-search--top" ref={searchWrap}>
              <label className="cms-search__field">
                <Icon name="search" size={16} />
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search pages, stories, media…"
                  aria-label="Search the CMS"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSearchOpen(false);
                      event.currentTarget.blur();
                    }
                  }}
                />
                <kbd>/</kbd>
              </label>

              {searchOpen && query.trim() ? (
                <div className="cms-search__results" role="listbox" aria-label="Search results">
                  {results.length === 0 ? (
                    <p className="cms-search__empty">No matches for “{query.trim()}”.</p>
                  ) : (
                    results.map((result) => (
                      <button
                        key={`${result.kind}-${result.id}`}
                        type="button"
                        role="option"
                        aria-selected="false"
                        className="cms-search__result"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                          router.push(result.href);
                        }}
                      >
                        <span className="cms-search__result-main">
                          <span className="cms-search__result-title">{result.title}</span>
                          <span className="cms-search__result-sub">{result.subtitle}</span>
                        </span>
                        <Badge tone={result.kind === "Page" ? "accent" : "neutral"}>{result.kind}</Badge>
                      </button>
                    ))
                  )}
                </div>
              ) : null}
            </div>

            <a className="cms-btn cms-btn--ghost cms-btn--sm cms-topbar__site" href="/" target="_blank" rel="noreferrer">
              <Icon name="external" size={14} />
              <span>View site</span>
            </a>
          </header>

          <main id="cms-main" className="cms-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
