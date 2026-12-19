"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type ImageContentTabItem = {
  readonly id: string;
  readonly label: string;
  readonly heading: string;
  readonly image: string;
  readonly imageAlt?: string;
  readonly content: ReactNode;
};

type ImageContentTabsProps = {
  readonly title: string;
  readonly items: readonly ImageContentTabItem[];
  readonly ariaLabel: string;
  readonly className?: string;
};

export function ImageContentTabs({ title, items, ariaLabel, className = "" }: ImageContentTabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  if (!activeItem) return null;

  const selectItem = (id: string) => setActiveId(id);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % items.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = items.length - 1;

    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextItem = items[nextIndex];
    if (!nextItem) return;

    selectItem(nextItem.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const renderPanel = (item: ImageContentTabItem, panelId: string, mobile = false) => (
    <div
      id={panelId}
      role={mobile ? "region" : "tabpanel"}
      aria-labelledby={`${ariaLabel}-${mobile ? "mobile-" : ""}tab-${item.id}`}
      className={`grid gap-8 ${mobile ? "border-t border-border py-7" : "border-t border-border py-8 min-[700px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] min-[800px]:gap-12 min-[800px]:py-12"}`}
    >
      <div className="relative min-h-[280px] overflow-hidden min-[700px]:min-h-[360px]">
        <Image src={item.image} alt={item.imageAlt ?? ""} fill sizes="(min-width: 700px) 36vw, 100vw" className="object-cover" />
      </div>
      <div className="self-center font-ui text-base leading-[1.75] text-ink [&>p]:mb-5 [&>p:last-child]:mb-0 [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4">
        <h3 className="mb-5 font-display text-[clamp(26px,3.2vw,42px)] font-normal leading-tight text-ink">{item.heading}</h3>
        {item.content}
      </div>
    </div>
  );

  return (
    <section className={`mx-auto mb-20 mt-16 w-[min(calc(100%-40px),1180px)] min-[800px]:mb-28 min-[800px]:mt-24 ${className}`.trim()} aria-labelledby={`${ariaLabel}-title`}>
      <h2 id={`${ariaLabel}-title`} className="mb-8 font-display text-[clamp(38px,6vw,70px)] font-normal leading-[1.06] text-ink">
        {title}
      </h2>

      <div className="border-b border-border">
        <nav className="hidden min-[600px]:my-[-10px] min-[600px]:mx-[-10px] min-[600px]:flex min-[600px]:flex-wrap" role="tablist" aria-label={ariaLabel}>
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
                onClick={() => selectItem(item.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative mx-[10px] my-[10px] border-0 bg-transparent px-0 py-[10px] pb-[12px] font-serif text-[18px] font-normal leading-[1.4] text-[#636363] transition-all duration-300 before:absolute before:inset-x-0 before:bottom-0 before:h-1 before:max-h-0 before:bg-brand before:opacity-0 before:transition-[max-height,background,opacity] before:duration-300 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 ${active ? "text-ink before:max-h-1 before:opacity-100" : ""}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden min-[600px]:block">
          {renderPanel(activeItem, `${ariaLabel}-panel-${activeItem.id}`)}
        </div>

        <div className="min-[600px]:hidden">
          {items.map((item) => {
            const active = item.id === activeId;

            return (
              <div key={item.id} className="border-b border-border last:border-b-0">
                <button
                  id={`${ariaLabel}-mobile-tab-${item.id}`}
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${ariaLabel}-mobile-panel-${item.id}`}
                  onClick={() => selectItem(item.id)}
                  className={`relative block w-full border-0 bg-transparent px-0 py-4 pr-8 text-left font-serif text-[22px] font-normal leading-[1.4] text-[#636363] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${active ? "text-ink" : ""}`}
                >
                  {item.label}
                  <span className={`absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 transition-transform duration-300 ${active ? "rotate-45" : ""}`} aria-hidden="true">
                    <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current" />
                    <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                  </span>
                </button>
                {active ? renderPanel(item, `${ariaLabel}-mobile-panel-${item.id}`, true) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
