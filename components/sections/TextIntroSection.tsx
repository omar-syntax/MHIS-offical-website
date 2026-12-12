import type { ReactNode } from "react";

type TextIntroSectionProps = {
  readonly children: ReactNode;
  readonly ariaLabel: string;
  readonly className?: string;
};

export function TextIntroSection({ children, ariaLabel, className = "" }: TextIntroSectionProps) {
  return (
    <section className={`mx-auto w-full max-w-[900px] text-center ${className}`.trim()} aria-label={ariaLabel}>
      <div className="font-ui text-base leading-[1.75] text-ink min-[500px]:text-lg [&_a]:text-brand [&_a]:underline [&_a]:decoration-transparent [&_a]:underline-offset-4 [&_a]:transition [&_a]:hover:text-ink [&_a]:hover:decoration-brand [&_a]:focus-visible:text-ink [&_a]:focus-visible:decoration-brand [&_p]:mb-5 [&_p:last-child]:mb-0">
        {children}
      </div>
    </section>
  );
}
