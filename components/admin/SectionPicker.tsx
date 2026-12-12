"use client";

import { useMemo } from "react";

import { SECTION_CATALOG, sectionDefinition } from "@/lib/cms/sections";
import type { SectionType } from "@/lib/cms/types";
import { cx } from "@/lib/cms/format";
import { Drawer } from "@/components/admin/Drawer";
import { Icon, type IconName } from "@/components/admin/Icon";

const sectionIcons: Record<SectionType, IconName> = {
  hero: "image",
  "rich-text": "file",
  "image-text": "media",
  stats: "grid",
  features: "sparkle",
  tabs: "folder",
  accordion: "book",
  gallery: "image",
  video: "play",
  documents: "folder",
  cta: "arrowRight",
  "staff-grid": "users",
  "latest-news": "news",
  "open-positions": "briefcase",
};

export function SectionPicker({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (type: SectionType) => void;
}) {
  const groups = useMemo(() => {
    const map = new Map<string, typeof SECTION_CATALOG>();
    for (const definition of SECTION_CATALOG) {
      const list = map.get(definition.group) ?? [];
      map.set(definition.group, [...list, definition]);
    }
    return Array.from(map.entries());
  }, []);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      eyebrow="Section Builder"
      title="Add a section"
      subtitle="Every block uses the MHIS design system. Add one, then edit it in place."
      wide
    >
      <div className="cms-section-picker">
        {groups.map(([group, definitions]) => (
          <section key={group} aria-labelledby={`section-group-${group}`}>
            <div className="cms-section-picker__grouphead">
              <h3 id={`section-group-${group}`}>{group}</h3>
              <span>{definitions.length} blocks</span>
            </div>
            <div className="cms-section-picker__grid">
              {definitions.map((definition) => (
                <button
                  key={definition.type}
                  type="button"
                  className="cms-section-card"
                  onClick={() => {
                    onAdd(definition.type);
                    onClose();
                  }}
                >
                  <span className="cms-section-card__icon">
                    <Icon name={sectionIcons[definition.type]} size={20} />
                  </span>
                  <span className="cms-section-card__body">
                    <span className="cms-section-card__title">{definition.label}</span>
                    <span className="cms-section-card__desc">{definition.description}</span>
                    <span className="cms-section-card__meta">
                      {definition.variants.length} layouts · {definition.content}
                    </span>
                  </span>
                  <span className="cms-section-card__add" aria-hidden="true">
                    <Icon name="plus" size={15} />
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Drawer>
  );
}

export function SectionTypeBadge({ type }: { type: SectionType }) {
  const definition = sectionDefinition(type);
  return (
    <span className={cx("cms-section__type", `cms-section__type--${definition.group.toLowerCase()}`)}>
      {definition.label}
    </span>
  );
}
