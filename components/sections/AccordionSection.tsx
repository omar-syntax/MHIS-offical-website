"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";

export type AccordionSectionItem = {
  readonly id: string;
  readonly title: string;
  readonly content: ReactNode;
};

type AccordionSectionProps = {
  readonly items: readonly AccordionSectionItem[];
  readonly ariaLabel: string;
  readonly idPrefix: string;
  readonly defaultOpenId?: string | null;
  readonly className?: string;
  readonly cms?: CmsBinding;
};

export function AccordionSection({ items, ariaLabel, idPrefix, defaultOpenId = null, className = "", cms }: AccordionSectionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  return (
    <section {...cmsSectionAttrs(cms, "accordion", "Accordion")} className={className} aria-label={ariaLabel}>
      <div className="border-t border-line">
        {items.map((item, index) => {
          const binding = cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined;
          const isOpen = openId === item.id;
          const contentId = `${idPrefix}-${item.id}-content`;
          const triggerId = `${idPrefix}-${item.id}-trigger`;

          return (
            <article key={item.id} className="border-b border-line">
              <h3 className="m-0">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className={`group relative flex w-full items-center justify-between gap-5 px-5 py-6 text-left font-display text-[clamp(1.25rem,2.4vw,1.65rem)] font-normal leading-tight text-ink-muted transition-colors duration-300 hover:bg-brand-soft hover:text-ink focus-visible:bg-brand-soft focus-visible:text-ink ${isOpen ? "bg-brand-soft text-ink" : ""}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span {...cmsFieldAttrs(binding, "title", "text")}>{item.title}</span>
                  <span aria-hidden="true" className={`relative h-5 w-5 shrink-0 before:absolute before:left-1/2 before:top-1/2 before:h-0.5 before:w-4 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:bg-current after:transition-transform after:duration-300 ${isOpen ? "after:scale-y-0" : ""}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={contentId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-7 pt-2 font-ui text-base leading-[1.65] text-ink [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-2 [&_p]:mb-5 [&_p:last-child]:mb-0" {...cmsFieldAttrs(binding, "content", "richText")}>
                      {item.content}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}
