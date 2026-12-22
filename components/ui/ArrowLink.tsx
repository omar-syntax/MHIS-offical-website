import type { HTMLAttributeAnchorTarget, ReactNode } from "react";

type ArrowLinkProps = {
  readonly children: ReactNode;
  readonly href?: string;
  readonly target?: HTMLAttributeAnchorTarget;
  readonly rel?: string;
};

export function ArrowLink({ children, href = "#", target, rel }: ArrowLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group relative mb-[10px] ml-[6px] inline-block w-fit bg-brand px-[25px] pb-[23px] pl-[44px] pt-[23px] font-ui text-[12px] font-bold uppercase leading-normal text-ink no-underline shadow-none transition-[background-color,box-shadow] duration-[300ms] ease-out hover:bg-brand-soft hover:text-ink hover:shadow-[5px_4px_10.3px_rgba(0,0,0,0.25)] focus-visible:bg-brand-soft focus-visible:text-ink focus-visible:shadow-[5px_4px_10.3px_rgba(0,0,0,0.25)]"
    >
      <span className="relative z-[1]">{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6px] top-1/2 h-[68px] w-[30px] origin-left -translate-y-1/2 scale-100 bg-[url('/assets/zoom-call-arrow.svg')] bg-left bg-no-repeat [background-size:30px_auto] transition-transform duration-[300ms] ease-out group-hover:scale-[0.5666666667] group-focus-visible:scale-[0.5666666667]"
      />
    </a>
  );
}
