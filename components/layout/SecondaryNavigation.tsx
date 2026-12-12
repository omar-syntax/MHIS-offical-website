"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Icon } from "@/components/admin/Icon";
import type { NavigationItem } from "@/lib/navigation";

type SecondaryNavigationProps = {
  readonly items: readonly NavigationItem[];
  readonly label?: string;
};
function hasCurrentDescendant(item: NavigationItem, pathname: string): boolean {
  return item.children?.some((child) => child.href === pathname || hasCurrentDescendant(child, pathname)) === true;
}


function mobileLinkMargin(level: number) {
  if (level === 2) return "ml-[15px]";
  if (level === 3) return "ml-[35px]";
  if (level === 4) return "ml-[55px]";
  if (level === 5) return "ml-[75px]";
  return "ml-[95px]";
}

function MobileNavigationList({
  items,
  pathname,
  level,
}: {
  readonly items: readonly NavigationItem[];
  readonly pathname: string;
  readonly level: number;
}) {
  return (
    <ul className={`m-0 list-none px-0 ${level === 2 ? "pb-[6px] pt-px" : "pb-[27px] pt-[3px]"}`}>
      {items.map((item) => (
        <MobileNavigationItem key={item.href} item={item} pathname={pathname} level={level} />
      ))}
    </ul>
  );
}

function MobileNavigationItem({
  item,
  pathname,
  level,
}: {
  readonly item: NavigationItem;
  readonly pathname: string;
  readonly level: number;
}) {
  const hasChildren = Boolean(item.children?.length);
  const [isOpen, setIsOpen] = useState<boolean>(() => hasChildren && hasCurrentDescendant(item, pathname));

  useEffect(() => {
    if (hasChildren && hasCurrentDescendant(item, pathname)) {
      setIsOpen(true);
    }
  }, [hasChildren, item, pathname]);

  const current = pathname === item.href;
  const linkColor = current || isOpen ? "text-brand-soft" : "text-white";
  const panelId = `mobile-secondary-${item.href.replace(/[^a-z0-9]+/gi, "-")}`;

  return (
    <li className="relative before:absolute before:bottom-0 before:left-5 before:right-5 before:z-10 before:h-px before:bg-white before:opacity-20 last:before:hidden">
      <Link
        href={item.href}
        aria-current={current ? "page" : undefined}
        className={`${mobileLinkMargin(level)} mt-[8px] mb-[7px] inline-block px-[5px] py-[5px] ${hasChildren ? "pr-[55px]" : ""} font-ui text-sm font-normal leading-[1.4] no-underline transition-colors duration-[300ms] hover:text-brand-soft focus-visible:text-brand-soft ${linkColor}`}
      >
        <span className="relative block">{item.label}</span>
      </Link>

      {hasChildren ? (
        <>
          <button
            type="button"
            aria-label={`Toggle ${item.label} submenu`}
            aria-expanded={isOpen}
            aria-controls={panelId}
            className="absolute right-0 top-0 z-20 h-[44px] w-[50px] border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-inset"
            onClick={() => setIsOpen((open) => !open)}
          >
            <Icon
              name="chevronRight"
              size={20}
              className={`absolute left-1/2 top-[22px] -translate-x-1/2 -translate-y-1/2 transition-[color,transform] duration-[300ms] ease-out ${isOpen ? "rotate-90 text-brand-soft" : "rotate-0 text-white"}`}
            />
          </button>
          <div
            id={panelId}
            className={`grid transition-[grid-template-rows] duration-[400ms] ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <div className="min-h-0 overflow-hidden">
              <MobileNavigationList items={item.children ?? []} pathname={pathname} level={level + 1} />
            </div>
          </div>
        </>
      ) : null}
    </li>
  );
}

export function SecondaryNavigation({ items, label = "Section navigation" }: SecondaryNavigationProps) {
  const pathname = usePathname();
  const [isUpdated, setIsUpdated] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const hasSingleCurrentPageItem = items.length === 1 && pathname === items[0]?.href;

  useEffect(() => {
    setIsUpdated(true);
  }, []);

  if (items.length === 0 || hasSingleCurrentPageItem) {
    return null;
  }

  return (
    <>
      <div
      data-updated={isUpdated ? "" : undefined}
      className="header-secondary relative hidden flex-[0_0_auto] bg-ink px-5 opacity-0 invisible min-[800px]:block min-[800px]:data-[updated]:visible min-[800px]:data-[updated]:opacity-100 min-[1220px]:px-[calc(20px_+_(80_-_20)_*_(100vw_-_1220px)_/_(1440_-_1220px))] min-[1440px]:px-20"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-repeat-x [background-position:center_center] [background-size:auto_12px]"
      />
      <div className="relative mx-auto max-w-[1280px]">
        <nav aria-label={label}>
          <ul className="m-0 -mx-[15px] flex w-[calc(100%+30px)] flex-row flex-wrap justify-center py-[22px] pb-[33px] pl-0 pr-0" role="menubar">
            {items.map((item) => {
              const current = pathname === item.href;

              return (
                <li key={item.href} className="relative px-2.5 py-0.5" role="none">
                  <Link
                    href={item.href}
                    role="menuitem"
                    aria-current={current ? "page" : undefined}
                    className={`block px-[5px] py-[7px] text-center font-ui text-sm font-semibold leading-[1.4] no-underline transition-colors duration-fast hover:!text-brand-soft focus-visible:!text-brand-soft ${current ? "!text-brand-soft" : "!text-on-brand"}`}
                  >
                    <span className="relative block">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
      <section className="relative z-10 mx-auto mt-5 block w-full max-w-[1180px] min-[800px]:hidden" aria-label={`${label} mobile`}>
        <div className="px-5">
          <div className="relative overflow-hidden rounded-[3px] bg-ink">
            <button
              type="button"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-secondary-navigation"
              className="relative z-20 flex w-full items-center justify-between border-0 bg-transparent px-[14px] py-[17px] text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-inset"
              onClick={() => setIsMobileOpen((open) => !open)}
            >
              <span className="font-display text-[18px] font-normal leading-[1.4] text-white">In This Section</span>
              <Icon
                name="more"
                size={20}
                className={`absolute right-[23px] top-1/2 -translate-y-1/2 text-brand-soft transition-transform duration-[300ms] ease-out ${isMobileOpen ? "rotate-180" : "rotate-90"}`}
              />
              <span className="sr-only">Toggle Menu</span>
            </button>

            <div
              id="mobile-secondary-navigation"
              className={`grid transition-[grid-template-rows] duration-[400ms] ease-out ${isMobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <MobileNavigationList items={items} pathname={pathname} level={2} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
