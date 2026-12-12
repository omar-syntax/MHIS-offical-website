"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import type { NavigationItem } from "@/lib/navigation";
import { SubmenuLink } from "@/components/ui/SubmenuLink";

type NavDropdownProps = {
  readonly item: NavigationItem;
  readonly active: boolean;
};

export function NavDropdown({ item, active }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const submenuId = `desktop-submenu-${item.href.replaceAll("/", "-")}`;

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const closeSubmenu = () => {
    setOpen(false);

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  return (
    <li
      className={`group relative${active ? " is-active" : ""}`}
      data-open={open}
      onMouseLeave={closeSubmenu}
    >
      <Link
        href={item.href}
        className="block px-[22px] pb-[14px] pt-[13px] font-ui text-[17px] font-bold leading-none uppercase !text-on-brand no-underline transition-colors duration-fast hover:!text-on-brand focus-visible:!text-on-brand group-focus-within:!text-on-brand"
      >
        {item.label}
      </Link>
      <button
        type="button"
        className="hidden"
        aria-label={`${open ? "Close" : "Open"} ${item.label} submenu`}
        aria-expanded={open}
        aria-controls={submenuId}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="sr-only">{open ? "Close" : "Open"} submenu</span>
      </button>
      <ul
        className="invisible pointer-events-none absolute left-1/2 top-full z-[300] w-[240px] -translate-x-1/2 translate-y-[12px] border-t-[3px] border-brand-soft bg-ink pb-[14px] pt-[11px] opacity-0 transition-[opacity,transform,visibility] duration-[600ms] ease-out group-data-[open=true]:pointer-events-auto group-data-[open=true]:visible group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
        id={submenuId}
      >
        {item.children?.map((child) => (
          <li
            key={child.href}
            className="relative after:absolute after:bottom-0 after:left-[30px] after:right-[30px] after:h-px after:bg-white/16 last:after:hidden"
          >
            <SubmenuLink key={child.href} href={child.href} label={child.label} onClick={closeSubmenu} />
          </li>
        ))}
      </ul>
    </li>
  );
}
