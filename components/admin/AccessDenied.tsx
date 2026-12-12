"use client";

import { ButtonLink } from "@/components/admin/Button";
import { Icon, type IconName } from "@/components/admin/Icon";

export function AccessDenied({
  title,
  body,
  href = "/admin/",
  label = "Back to dashboard",
  icon = "lock",
}: {
  title: string;
  body: string;
  href?: string;
  label?: string;
  icon?: IconName;
}) {
  return (
    <div className="cms-access">
      <div className="cms-access__card">
        <span className="cms-access__icon">
          <Icon name={icon} size={20} />
        </span>
        <h1>{title}</h1>
        <p>{body}</p>
        <ButtonLink href={href} variant="primary" icon="arrowLeft">
          {label}
        </ButtonLink>
      </div>
    </div>
  );
}
