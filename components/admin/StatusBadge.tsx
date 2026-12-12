import type { ReactNode } from "react";

import { cx } from "@/lib/cms/format";

const toneMap: Record<string, string> = {
  published: "success",
  open: "success",
  active: "success",
  approved: "success",
  draft: "warning",
  invited: "warning",
  reviewed: "warning",
  archived: "neutral",
  closed: "neutral",
  suspended: "danger",
  error: "danger",
};

export function StatusBadge({ status, label, tone }: { status?: string; label?: string; tone?: string }) {
  const value = status ?? "unknown";
  const resolvedTone = tone ?? toneMap[value] ?? "neutral";
  return (
    <span className={cx("cms-chip", `cms-chip--${resolvedTone}`)}>
      <span className="cms-chip__dot" aria-hidden="true" />
      {label ?? value.charAt(0).toUpperCase() + value.slice(1)}
    </span>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "accent";
  className?: string;
}) {
  return <span className={cx("cms-chip", `cms-chip--${tone}`, className)}>{children}</span>;
}
