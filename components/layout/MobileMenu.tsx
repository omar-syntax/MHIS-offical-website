"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { SearchForm } from "@/components/layout/SearchForm";
import { headerActions, siteNavigation, type NavigationItem } from "@/lib/navigation";
import { DecorativeRibbon } from "@/components/ui/DecorativeRibbon";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { SubmenuLink } from "@/components/ui/SubmenuLink";
type MobileMenuProps = {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly pathname: string;
};

type MobileNavItemProps = {
  readonly item: NavigationItem;
  readonly active: boolean;
  readonly open: boolean;
  readonly onToggle: () => void;
  readonly onClose: () => void;
};

const primaryNavigation = siteNavigation.filter((item) => item.href !== "/");

function MobileNavItem({
  item,
  active,
  open,
  onToggle,
  onClose,
}: MobileNavItemProps) {
  const submenuId = `mobile-submenu-${item.href.replaceAll("/", "-")}`;

  return (
    <li className={`relative border-b border-white/20${active ? " is-active" : ""}${open ? " is-open" : ""}`}>
      <Link
        className={`mr-[60px] block py-3 font-ui text-[19px] font-bold leading-[1.4] uppercase !text-on-brand no-underline transition-colors duration-fast hover:!text-brand-soft focus-visible:!text-brand-soft ${
          active ? "!text-brand-soft" : ""
        }`}
        href={item.href}
        onClick={onClose}
      >
        {item.label}
      </Link>
      <button
        type="button"
        className={`absolute right-0 top-2 flex h-[42px] w-[42px] items-center justify-center border-0 bg-transparent p-0 text-[#959595] transition-colors duration-fast hover:!text-brand-soft focus-visible:!text-brand-soft ${
          open ? "!text-brand-soft" : ""
        }`}
        aria-label={`${open ? "Close" : "Open"} ${item.label} submenu`}
        aria-expanded={open}
        aria-controls={submenuId}
        onClick={onToggle}
      >
        <span className="sr-only">{open ? "Close" : "Open"} submenu</span>
        <ArrowIcon
          className={`h-3 w-3 transition-transform duration-fast ${open ? "rotate-90" : ""}`}
        />
      </button>
      <ul
        className={`${open ? "block" : "hidden"} pb-5 pl-5`}
        id={submenuId}
      >
        {item.children?.map((child) => (
          <li key={child.href}>
            <SubmenuLink
              href={child.href}
              label={child.label}
              mobile
              onClick={onClose}
            />
          </li>
        ))}
      </ul>
    </li>
  );
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const activeNavigation = useMemo(
    () =>
      new Set(
        primaryNavigation
          .filter((item) => pathname === item.href || pathname.startsWith(item.href))
          .map((item) => item.href),
      ),
    [pathname],
  );
  const [openItems, setOpenItems] = useState<ReadonlySet<string>>(activeNavigation);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setOpenItems(activeNavigation);
  }, [activeNavigation]);

  return (
    <>
      <button
        className={`fixed inset-0 z-[9999] hidden border-0 bg-black/45 transition-[opacity,visibility] duration-fast max-[899px]:block ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
        type="button"
        aria-label="Close menu"
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 right-0 z-[10000] hidden w-full max-w-[400px] overflow-y-auto bg-ink text-on-brand transition-transform duration-[500ms] ease-[cubic-bezier(0.77,0,0.175,1)] max-[899px]:block ${
          open ? "visible translate-x-0" : "invisible pointer-events-none translate-x-full"
        }`}
        id="mobile-drawer"
        aria-hidden={!open}
      >
        <DecorativeRibbon />
        <div className="relative z-[2] bg-brand px-5 pb-[19px] pt-[21px]">
          <SearchForm
            id="mobile-search"
            className="flex border-b border-white/35"
            inputClassName="h-10 w-full border-0 bg-transparent p-2.5 font-body text-sm !text-on-brand outline-none placeholder:!text-on-brand"
            buttonClassName="w-[50px] border-0 bg-transparent font-ui text-xs font-bold uppercase !text-on-brand"
          />
          <button
            className="absolute right-4 top-4 h-10 w-10 border-0 bg-transparent !text-on-brand"
            type="button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <svg
              className="mx-auto h-5 w-5 stroke-current"
              viewBox="0 0 20 20"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m3 3 14 14M17 3 3 17" strokeLinecap="round" strokeWidth="2" />
            </svg>
          </button>
        </div>

        <nav className="px-5 pt-5" aria-label="Mobile navigation">
          <ul className="m-0 list-none p-0">
            {primaryNavigation.map((item) => {
              const itemOpen = openItems.has(item.href);

              return (
                <MobileNavItem
                  key={item.href}
                  item={item}
                  active={itemOpen || activeNavigation.has(item.href)}
                  open={itemOpen}
                  onToggle={() => {
                    setOpenItems((current) => {
                      const next = new Set(current);

                      if (next.has(item.href)) {
                        next.delete(item.href);
                      } else {
                        next.add(item.href);
                      }

                      return next;
                    });
                  }}
                  onClose={onClose}
                />
              );
            })}
          </ul>
        </nav>

        <div className="mt-[30px]">
          {headerActions.map((action) => (
            <Link
              key={action.href}
              className={`flex h-[60px] items-center px-5 font-ui text-[15px] font-bold leading-none uppercase !text-ink no-underline ${
                action.label === "Apply"
                  ? "bg-brand"
                  : action.label === "Careers"
                    ? "bg-brand-soft"
                    : action.label === "Portal"
                      ? "bg-brand !text-on-brand"
                      : "bg-brand-wash"
              }`}
              href={action.href}
              onClick={onClose}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}
