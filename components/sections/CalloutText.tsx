import type { ReactNode } from "react";

type CalloutTextProps = {
  readonly children: ReactNode;
  readonly tone?: "teal" | "inverse";
  readonly className?: string;
};

export function CalloutText({ children, tone = "teal", className = "" }: CalloutTextProps) {
  return (
    <span className={`${tone === "inverse" ? "callout-text-red" : "callout-text"} ${className}`.trim()}>
      {children}
    </span>
  );
}
