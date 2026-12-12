import type { ReactNode } from "react";

type StandardParagraphProps = {
  readonly children: ReactNode;
};

type ContentQuoteProps = {
  readonly children: ReactNode;
  readonly attribution: ReactNode;
  readonly role?: ReactNode;
  readonly className?: string;
};

type ContentDividerProps = {
  readonly className?: string;
};

export function StandardParagraph({ children }: StandardParagraphProps) {
  return (
    <section className="content-piece content-piece--text">
      <p>{children}</p>
    </section>
  );
}

export function ContentQuote({ children, attribution, role, className = "" }: ContentQuoteProps) {
  return (
    <blockquote className={`content-quote ${className}`}>
      <p className="content-quote__text">{children}</p>
      <cite className="content-quote__author">
        <strong>{attribution}</strong>
        {role}
      </cite>
    </blockquote>
  );
}

export function ContentDivider({ className = "" }: ContentDividerProps) {
  return <div className={`content-divider ${className}`} aria-hidden="true" />;
}
