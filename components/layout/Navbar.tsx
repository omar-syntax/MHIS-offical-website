"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { SearchForm } from "@/components/layout/SearchForm";
import { headerActions, siteNavigation } from "@/lib/navigation";
import { DecorativeRibbon } from "@/components/ui/DecorativeRibbon";
import { siteContent } from "@/lib/constants/site";
import { mediaUrl } from "@/lib/media";

const ctaClassNames: Record<string, string> = {
  Apply: "bg-flag-red",
  Careers: "bg-surface",
  Portal: "bg-flag-ink",
  Calendar: "bg-flag-gold",
};


export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const stickyPossibleRef = useRef(false);
  const scrollStateRef = useRef({
    lastScrollTop: 0,
    transitionTimer: 0 as number | undefined,
    scrollTimer: 0 as number | undefined,
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [stickyPossible, setStickyPossible] = useState(false);
  const [stickyActive, setStickyActive] = useState(false);
  const [stickyTransition, setStickyTransition] = useState(false);
  const primaryNavigation = siteNavigation.filter((item) => item.href !== "/");
  const isHome = pathname === "/";
  const isActive = (href: string) => pathname === href || pathname.startsWith(href);
  const homepageTop = isHome && !stickyPossible;

  useEffect(() => {
    const header = headerRef.current;

    if (!header) {
      return undefined;
    }

    const state = scrollStateRef.current;
    stickyPossibleRef.current = false;
    setStickyPossible(false);
    setStickyActive(false);
    setStickyTransition(false);

    const enableStickyMode = () => {
      stickyPossibleRef.current = true;
      setStickyTransition(true);
      setStickyPossible(true);
      setStickyActive(false);

      if (state.transitionTimer) {
        window.clearTimeout(state.transitionTimer);
      }

      state.transitionTimer = window.setTimeout(() => {
        setStickyTransition(false);
      }, 300);
    };

    const disableStickyMode = () => {
      stickyPossibleRef.current = false;
      setStickyPossible(false);
      setStickyActive(false);
      setStickyTransition(false);
    };

    const handleScroll = () => {
      const scrollTop = Math.max(window.scrollY, 0);
      const scrollingDown = scrollTop > state.lastScrollTop;

      if (scrollTop > header.offsetHeight) {
        if (!stickyPossibleRef.current) {
          enableStickyMode();
        } else {
          setStickyActive(!scrollingDown);
        }
      } else {
        disableStickyMode();
      }

      state.lastScrollTop = scrollTop;
    };

    const scheduleScroll = () => {
      if (state.scrollTimer) {
        window.clearTimeout(state.scrollTimer);
      }

      state.scrollTimer = window.setTimeout(handleScroll, 20);
    };

    const handleResize = () => {
      state.lastScrollTop = Math.max(window.scrollY, 0);
      handleScroll();
    };

    state.lastScrollTop = Math.max(window.scrollY, 0);
    handleScroll();
    window.addEventListener("scroll", scheduleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      if (state.scrollTimer) {
        window.clearTimeout(state.scrollTimer);
      }

      if (state.transitionTimer) {
        window.clearTimeout(state.transitionTimer);
      }

      window.removeEventListener("scroll", scheduleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isHome]);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    document.getElementById("desktop-search")?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const searchHeader = document.getElementById("header-search");
      if (searchHeader?.contains(event.target as Node | null)) {
        return;
      }
      setSearchOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <a
        className="sr-only fixed left-4 top-4 z-[20000] bg-flag-ink p-4 !text-on-brand focus:not-sr-only focus:fixed focus:outline-2 focus:outline-offset-2 focus:outline-on-brand"
        href="#main-content"
      >
        Skip To Main Content
      </a>

      <header
        ref={headerRef}
        className={`inset-x-0 top-0 z-[1000] text-on-brand transition-[background-color,transform] duration-[500ms] ease-out ${
          stickyPossible ? "fixed" : isHome ? "absolute" : "relative"
        } ${
          stickyPossible
            ? stickyActive
              ? "translate-y-0"
              : "-translate-y-full"
            : "translate-y-0"
        } ${stickyTransition ? "!transition-none" : ""} ${
          homepageTop ? "bg-transparent" : "bg-ink"
        }`}
      >
        {homepageTop ? <DecorativeRibbon assetPath="/assets/ribbon-pattern.svg" /> : null}
        <div className={`relative z-[1] flex items-center px-[53px] pb-0 pl-[26px] transition-[min-height,padding,transform] duration-[900ms] ease-in-out max-[899px]:px-5 ${homepageTop ? "min-h-[117px] pt-[30px] max-[899px]:min-h-[73px] max-[899px]:pt-[10px]" : "min-h-[90px] pt-0 max-[899px]:min-h-[64px] max-[899px]:pt-0"}`}>
          <Link
            className={`mr-auto block !text-on-brand transition-transform duration-[900ms] ease-in-out ${
              homepageTop ? "translate-y-5" : "translate-y-0"
            }`}
            href="/"
            aria-label={siteContent.name}
          >
            <Image
              src={mediaUrl("/images/mhis-logo.png")}
              alt={siteContent.name}
              width={220}
              height={84}
              priority
              className={`block h-auto w-auto max-w-[220px] object-contain transition-[max-height] duration-[900ms] ease-in-out ${
                homepageTop ? "max-h-[84px]" : "max-h-[62px]"
              } max-[899px]:max-h-[64px] max-[899px]:max-w-[160px]`}
            />
          </Link>

          <div
            className={`mr-[35px] flex flex-col items-end transition-transform duration-[900ms] ease-in-out max-[899px]:hidden ${
              homepageTop ? "translate-y-4" : "translate-y-0"
            }`}
          >
            <div className="mr-[18px] flex">
              {headerActions.map((action) => (
                <Link
                  key={action.href}
                  className={`group relative flex h-[33px] items-center overflow-hidden px-4 font-ui text-xs font-bold leading-none tracking-[0.5px] uppercase !text-on-brand no-underline ${
                    action.label === "Careers"
                      ? "hover:!text-flag-ink focus-visible:!text-flag-ink"
                      : ""
                  }`}
                  href={action.href}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 z-0 translate-y-[calc(100%-3px)] transition-transform duration-fast group-hover:translate-y-0 group-focus-visible:translate-y-0 ${ctaClassNames[action.label]}`}
                  />
                  <span className="relative z-[1]">{action.label}</span>
                </Link>
              ))}
            </div>

            <nav className="mt-[3px]" aria-label="Primary navigation">
              <ul className="m-0 flex list-none justify-between gap-2 p-0">
                {primaryNavigation.map((item) => (
                  <NavDropdown key={item.href} item={item} active={isActive(item.href)} />
                ))}
              </ul>
            </nav>
          </div>

          <button
            className={`absolute right-[26px] z-[4] grid h-[40px] w-[53px] -translate-y-1/2 place-items-center border-0 border-l border-[#6c6c6c] bg-transparent p-0 !text-on-brand transition-[top,color] duration-[900ms] ease-in-out hover:!text-brand-soft focus-visible:!text-brand-soft max-[899px]:hidden ${homepageTop ? "top-[calc(50%+15px)]" : "top-1/2"}`}
            type="button"
            aria-label="Open search"
            aria-expanded={searchOpen}
            aria-controls="header-search"
            onClick={() => setSearchOpen((current) => !current)}
          >
            <svg
              className="h-[17px] w-[17px] fill-none stroke-current stroke-[2.5]"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" strokeLinecap="round" />
            </svg>
          </button>

          <button
            className="hidden h-[50px] w-[50px] flex-col justify-center gap-1 border-0 bg-transparent p-[15px] max-[899px]:flex"
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileOpen((current) => !current)}
          >
            <span
              className={`block h-[2px] w-5 bg-on-brand transition-[transform,opacity] duration-[250ms] ${
                mobileOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-5 bg-on-brand transition-opacity duration-[250ms] ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-5 bg-on-brand transition-[transform,opacity] duration-[250ms] ${
                mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        <div
          className={`absolute inset-0 z-[5] h-[138px] items-center bg-brand px-5 max-[899px]:hidden min-[1220px]:px-[calc((100%_-_1180px)/2)] ${
            searchOpen ? "flex" : "hidden"
          }`}
          id="header-search"
        >
          <div className="flex w-full items-center">
            <SearchForm
              id="desktop-search"
              className="flex min-w-0 flex-1"
              inputClassName="h-[68px] min-w-0 flex-1 border-0 border-b border-white/35 bg-transparent px-[18px] py-6 font-body text-base !text-on-brand outline-none placeholder:!text-on-brand"
              buttonClassName="w-[90px] shrink-0 border-0 bg-transparent font-ui text-xs font-bold uppercase !text-on-brand"
            />
            <button
              className="grid h-[40px] w-[53px] shrink-0 place-items-center border-0 border-l border-[#6c6c6c] bg-transparent p-0 !text-on-brand transition-colors duration-fast hover:!text-brand-soft focus-visible:!text-brand-soft"
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
            >
              <svg
                className="h-[17px] w-[17px] fill-none stroke-current stroke-[2.5]"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M5 5 19 19M19 5 5 19" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {!isHome && stickyPossible ? <div aria-hidden="true" className="h-[64px] min-[900px]:h-[90px]" /> : null}

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </>
  );
}
