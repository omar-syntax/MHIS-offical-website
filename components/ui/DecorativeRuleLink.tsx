import Link from "next/link";

export type DecorativeRuleLinkProps = {
  readonly href: string;
  readonly children: string;
  readonly tone?: "brand" | "soft";
  readonly className?: string;
};

export function DecorativeRuleLink({ href, children, tone = "brand", className = "" }: DecorativeRuleLinkProps) {
  return (
    <Link
      href={href}
      aria-label={children}
      className={`content-divider decorative-rule-link ${tone === "soft" ? "image-feature-row__divider--soft" : ""} ${className}`.trim()}
    >
      <span className="sr-only">{children}</span>
    </Link>
  );
}
