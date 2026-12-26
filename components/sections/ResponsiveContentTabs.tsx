"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

export type ResponsiveContentTabItem = {
  readonly id: string;
  readonly title: string;
  readonly content: ReactNode;
};

type ResponsiveContentTabsProps = {
  readonly title: string;
  readonly items: readonly ResponsiveContentTabItem[];
  readonly ariaLabel: string;
  readonly className?: string;
  readonly titleClassName?: string;
  readonly contentClassName?: string;
  readonly cms?: CmsBinding;
};

export function ResponsiveContentTabs({
  title,
  items,
  ariaLabel,
  className = "",
  titleClassName = "",
  contentClassName = "",
  cms,
}: ResponsiveContentTabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  if (!activeItem) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % items.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = items.length - 1;

    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextItem = items[nextIndex];
    if (!nextItem) return;

    setActiveId(nextItem.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const panelContent = (item: ResponsiveContentTabItem, mobile = false) => (
    <div
      id={`${ariaLabel}-${mobile ? "mobile-" : ""}panel-${item.id}`}
      role={mobile ? "region" : "tabpanel"}
      aria-labelledby={`${ariaLabel}-${mobile ? "mobile-" : ""}tab-${item.id}`}
      className={`pt-8 ${contentClassName}`.trim()}
      {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${items.findIndex((entry) => entry.id === item.id)}` } : undefined, "content", "richText")}
    >
      {item.content}
    </div>
  );

  return (
    <section {...cmsSectionAttrs(cms, "responsiveTabs", "Content Tabs")} className={`mx-auto mb-20 mt-16 w-[min(calc(100%-40px),1180px)] min-[800px]:mb-28 ${className}`.trim()} aria-labelledby={`${ariaLabel}-title`}>
      <h2 id={`${ariaLabel}-title`} className={titleClassName || "sr-only"} {...cmsFieldAttrs(cms, "title", "text")}>{title}</h2>

      <nav className="hidden flex-wrap gap-x-8 gap-y-2 border-b border-border min-[600px]:flex" role="tablist" aria-label={ariaLabel}>
        {items.map((item, index) => {
          const active = item.id === activeId;

          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${ariaLabel}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${ariaLabel}-panel-${item.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`relative border-0 bg-transparent px-0 py-3 font-serif text-xl font-normal text-muted transition-colors duration-300 before:absolute before:inset-x-0 before:bottom-0 before:h-1 before:origin-left before:bg-brand before:transition-transform before:duration-300 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 ${active ? "text-ink before:scale-x-100" : "before:scale-x-0"}`}
            >
              <span {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "title", "text")}>{item.title}</span>
            </button>
          );
        })}
      </nav>

      <div className="hidden min-[600px]:block">{panelContent(activeItem)}</div>

      <div className="min-[600px]:hidden">
        {items.map((item, index) => {
          const active = item.id === activeId;

          return (
            <article key={item.id} className="border-b border-border">
              <button
                id={`${ariaLabel}-mobile-tab-${item.id}`}
                {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "title", "text")}
                type="button"
                aria-expanded={active}
                aria-controls={`${ariaLabel}-mobile-panel-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative block w-full border-0 bg-transparent py-5 pr-8 text-left font-serif text-2xl font-normal text-muted transition-colors duration-300 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${active ? "text-brand" : ""}`}
              >
                {item.title}
                <span className="absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                  <span className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${active ? "scale-y-0" : "scale-y-100"}`} />
                </span>
              </button>
              {active ? panelContent(item, true) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
