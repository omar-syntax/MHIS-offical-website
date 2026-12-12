"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { cx } from "@/lib/cms/format";
import { useCms } from "@/lib/cms/store";
import type { PageTemplate } from "@/lib/cms/types";
import { Modal } from "@/components/admin/Drawer";
import { Button } from "@/components/admin/Button";
import { Icon, type IconName } from "@/components/admin/Icon";

const templates: { value: PageTemplate; label: string; description: string; icon: IconName; tag: string }[] = [
  {
    value: "standard",
    label: "Standard page",
    description: "A hero and a prose body. The dependable choice for general information.",
    icon: "file",
    tag: "Hero + prose",
  },
  {
    value: "programme",
    label: "Programme page",
    description: "Introduce a division, curriculum, or programme with room for detail.",
    icon: "book",
    tag: "Hero + prose",
  },
  {
    value: "landing",
    label: "Landing page",
    description: "A focused campaign page that closes with one clear call to action.",
    icon: "sparkle",
    tag: "Hero + CTA",
  },
  {
    value: "news-article",
    label: "News article",
    description: "An article layout for a story, announcement, or community update.",
    icon: "news",
    tag: "Article",
  },
  {
    value: "event",
    label: "Event page",
    description: "A single event page with the details families need at a glance.",
    icon: "calendar",
    tag: "Event",
  },
  {
    value: "gallery",
    label: "Gallery page",
    description: "A photo-led page for campus life, trips, and celebrations.",
    icon: "image",
    tag: "Photo grid",
  },
];

export function NewPageDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { createPage } = useCms();
  const router = useRouter();
  const [selected, setSelected] = useState<PageTemplate>("standard");

  const create = () => {
    const page = createPage(selected);
    onClose();
    router.push(`/admin/pages/${page.id}/`);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create a page"
      subtitle="Start from a template. You can add, remove, and reorder sections once the page is open."
      wide
      footer={
        <>
          <span className="cms-drawer__foot-note">Drafts stay private until you publish.</span>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" icon="plus" onClick={create}>
            Create page
          </Button>
        </>
      }
    >
      <div className="cms-template-grid" role="radiogroup" aria-label="Page template">
        {templates.map((template) => (
          <button
            key={template.value}
            type="button"
            role="radio"
            aria-checked={selected === template.value}
            className={cx("cms-template-card", selected === template.value && "is-selected")}
            onClick={() => setSelected(template.value)}
          >
            <span className="cms-template-card__icon">
              <Icon name={template.icon} size={20} />
            </span>
            <span className="cms-template-card__topline">
              <span className="cms-template-card__label">{template.label}</span>
              <span className="cms-template-card__check" aria-hidden="true">
                <Icon name="check" size={13} />
              </span>
            </span>
            <span className="cms-template-card__desc">{template.description}</span>
            <span className="cms-template-card__tag">{template.tag}</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}
