"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { DiamondButton } from "@/components/ui/DiamondButton";

export type FeaturedImageAccordionItem = {
  readonly id: string;
  readonly label: string;
  readonly description: ReactNode;
  readonly image: string;
  readonly video?: string;
  readonly href?: string;
  readonly actionLabel?: ReactNode;
  readonly variant: "red" | "yellow" | "green";
};

type FeaturedImageAccordionProps = {
  readonly eyebrow?: string;
  readonly title?: string;
  readonly showHeading?: boolean;
  readonly items: readonly FeaturedImageAccordionItem[];
  readonly ariaLabel: string;
  readonly className?: string;
};

function AccordionMedia({ item }: { item: FeaturedImageAccordionItem }) {
  return (
    <div className="relative h-full w-full">
      {item.video ? (
        <video className="h-full w-full object-cover object-center" controls muted playsInline poster={item.image}>
          <source src={item.video} type="video/mp4" />
        </video>
      ) : (
        <Image src={item.image} alt="" fill sizes="(min-width: 1000px) 57vw, 100vw" className="object-cover object-center" />
      )}
    </div>
  );
}

export function FeaturedImageAccordion({
  eyebrow = "",
  title = "",
  showHeading = true,
  items,
  ariaLabel,
  className = "",
}: FeaturedImageAccordionProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const sectionClassName = [
    "featured-image-accordion relative z-[1] overflow-hidden py-[58px] min-[1000px]:py-[169px]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (

    <section className={sectionClassName} aria-labelledby={showHeading ? `${ariaLabel}-title` : undefined} aria-label={showHeading ? undefined : ariaLabel}>
      {showHeading ? (
        <div className="relative z-[100] mx-auto mb-[58px] w-[90%] max-w-[1204px] px-0 text-center max-[999px]:w-[calc(100%-20px)] max-[999px]:max-w-none min-[1000px]:mb-[42px]">
          {eyebrow ? <p className="mb-[7px] font-ui text-[15px] font-bold uppercase tracking-[2.4px] text-ink-muted min-[1000px]:text-[19px] min-[1000px]:tracking-[3px]">{eyebrow}</p> : null}
          <h2 id={`${ariaLabel}-title`} className="m-0 font-serif text-[44px] font-normal leading-[50px] text-ink min-[1000px]:text-[clamp(50px,5.7vw,70px)] min-[1000px]:leading-[1.06]">{title}</h2>
        </div>
      ) : null}



      <div className="relative z-[10] mx-auto flex w-[90%] max-w-[1204px] min-h-0 max-[999px]:mx-[10px] max-[999px]:block max-[999px]:w-[calc(100%-20px)] max-[999px]:max-w-none max-[999px]:border max-[999px]:border-[#e5e0e0] max-[999px]:px-0 max-[999px]:pb-[41px] max-[999px]:pt-[21px] min-[1000px]:min-h-[695px]">
        <nav className="relative hidden w-[46.7797%] min-h-[695px] flex-col border border-[#e5e0e0] px-[85px] pb-5 pl-[39px] pt-[50px] min-[1000px]:flex" role="tablist" aria-label={ariaLabel}>
          {items.map((item, index) => {
            const active = item.id === activeId;
            const last = index === items.length - 1;

            return (
              <div key={item.id} className="contents">
                <button
                  id={`${ariaLabel}-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${ariaLabel}-panel-${item.id}`}
                  className={`relative block w-full border-0 border-b border-[#cfcfcf] bg-transparent py-[17px] text-left font-serif text-[24px] font-normal leading-normal tracking-[0.48px] text-ink-muted outline-none transition-[border-color,color,font-size,padding] duration-[300ms] ease-out hover:text-brand focus-visible:z-[1] focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 ${active ? "border-b-brand py-[12px] pb-[13px] text-[34px] tracking-[0.8px] text-brand" : ""} ${last ? "border-b-0" : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <span aria-hidden="true" className={`absolute left-[-64px] top-1/2 h-[48px] w-[48px] bg-[url('/assets/intro-diamond-ornament.svg')] bg-contain bg-center bg-no-repeat transition-[opacity,transform] duration-[800ms] ease-out ${active ? "opacity-100 [transform:translateY(-50%)_scale(1)_rotate(270deg)]" : "opacity-0 [transform:translateY(-50%)_scale(0)_rotate(0deg)]"}`} />
                  {item.label}
                </button>

                {active ? (
                  <div className="featured-image-accordion__desktop-copy hidden border-b border-brand px-0 pb-[22px] pt-[14px] font-ui text-[14px] font-semibold leading-6 text-ink min-[1000px]:block [&>p]:m-0 [&>p+p]:mt-4">
                    {item.description}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="relative w-full min-[1000px]:ml-[-3.59%] min-[1000px]:h-[615px] min-[1000px]:w-[56.8106%] min-[1000px]:self-center">
          {items.map((item) => {
            const active = item.id === activeId;

            return (
              <article
                key={item.id}
                id={`${ariaLabel}-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`${ariaLabel}-tab-${item.id}`}
                aria-hidden={!active}
                className={`relative min-[1000px]:absolute min-[1000px]:inset-0 min-[1000px]:filter-[drop-shadow(5px_16px_35.7px_rgba(0,0,0,0.25))] min-[1000px]:transition-[opacity,visibility] min-[1000px]:duration-[800ms] min-[1000px]:ease-out ${active ? "min-[1000px]:visible min-[1000px]:opacity-100" : "min-[1000px]:invisible min-[1000px]:opacity-0"}`}
              >
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${ariaLabel}-body-${item.id}`}
                  className={`mx-[33px] block w-[calc(100%-66px)] border-0 border-b border-[#cfcfcf] bg-transparent py-[17px] text-left font-serif text-[24px] font-normal text-ink-muted outline-none transition-[border-color,color,font-size,padding] duration-[300ms] ease-out focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 min-[1000px]:hidden ${active ? "border-b-brand py-[9px] text-[30px] text-brand" : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {item.label}
                </button>

                <div id={`${ariaLabel}-body-${item.id}`} className={`relative h-auto max-h-0 overflow-hidden opacity-0 transition-[max-height,opacity,margin-bottom] duration-[600ms] ease-out min-[1000px]:h-[615px] min-[1000px]:max-h-none min-[1000px]:overflow-visible min-[1000px]:opacity-100 ${active ? "mb-[10px] max-h-[1400px] opacity-100" : "mb-0"}`}>
                  <div className="block px-[33px] pb-[38px] pt-[18px] text-[14px] font-semibold leading-[26px] text-black min-[1000px]:hidden [&>p]:m-0 [&>p+p]:mt-4">
                    {item.description}
                  </div>

                  <div className="relative -ml-[10px] h-[420px] w-[calc(100%+20px)] overflow-hidden min-[1000px]:absolute min-[1000px]:inset-0 min-[1000px]:m-0 min-[1000px]:h-full min-[1000px]:w-full">
                    <AccordionMedia item={item} />
                  </div>

                </div>

                {item.href && item.actionLabel ? (
                  <DiamondButton href={item.href} variant={item.variant} ariaLabel={`Discover more about ${item.label}`} className={`!absolute bottom-[-41px] right-0 z-[20] min-[500px]:bottom-[-9px] min-[500px]:right-[-19px] min-[1000px]:bottom-[-67px] min-[1000px]:right-[-36px] ${active ? "" : "max-[999px]:hidden"}`}>
                    {item.actionLabel}
                  </DiamondButton>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
