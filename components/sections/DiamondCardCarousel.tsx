"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Backpack,
  Bot,
  Building2,
  CalendarDays,
  Coins,
  Flag,
  Globe2,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  HeartPulse,
  Lamp,
  Lightbulb,
  MapPin,
  PiggyBank,
  Plane,
  Route,
  Scale,
  School,
  Shirt,
  Sparkles,
  TrendingUp,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cmsFieldAttrs, type CmsBinding } from "@/lib/cms/markers";

export type DiamondCardIconName =
  | "money"
  | "city"
  | "health"
  | "savings"
  | "school"
  | "flight"
  | "backpack"
  | "robot"
  | "globe"
  | "jersey"
  | "lantern"
  | "heart"
  | "community"
  | "growth"
  | "impact"
  | "location"
  | "inquiry"
  | "graduation"
  | "students"
  | "pathways"
  | "leadership"
  | "activities"
  | "service"
  | "balance"
  | "events"
  | "partnership";

export type DiamondCardCarouselItem = {
  readonly title: string;
  readonly titleLines?: readonly string[];
  readonly description: string;
  readonly tone: string;
  readonly icon?: DiamondCardIconName;
  readonly iconOnly?: boolean;
  readonly start?: "one" | "two";
  readonly image?: string;
  readonly href?: string;
  readonly value?: string;
};

export type DiamondCardCarouselProps = {
  readonly items: readonly DiamondCardCarouselItem[];
  readonly title?: string;
  readonly headingId?: string;
  readonly showHeading?: boolean;
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly cms?: CmsBinding;
  /** Show card descriptions permanently instead of only on hover/focus. */
  readonly alwaysShowDescription?: boolean;
};

const diamondCardIcons: Record<DiamondCardIconName, LucideIcon> = {
  money: Coins,
  city: Building2,
  health: HeartPulse,
  savings: PiggyBank,
  school: School,
  flight: Plane,
  backpack: Backpack,
  robot: Bot,
  globe: Globe2,
  jersey: Shirt,
  lantern: Lamp,
  heart: Heart,
  community: UsersRound,
  growth: TrendingUp,
  impact: HeartHandshake,
  location: MapPin,
  inquiry: Lightbulb,
  graduation: GraduationCap,
  students: Users,
  pathways: Route,
  leadership: Flag,
  activities: Sparkles,
  service: HandHeart,
  balance: Scale,
  events: CalendarDays,
  partnership: Handshake,
};

function DiamondCardIcon({ name }: { readonly name: DiamondCardIconName }) {
  const Icon = diamondCardIcons[name] ?? School;
  return <Icon aria-hidden="true" className="h-[38px] w-[38px] stroke-current" strokeWidth={1.4} />;
}

function DiamondCard({ item, index, cms, alwaysShowDescription = false }: { readonly item: DiamondCardCarouselItem; readonly index: number; readonly cms?: CmsBinding; readonly alwaysShowDescription?: boolean }) {
  const textColorClass = item.image ? "text-white" : "text-ink";
  const card = (
    <div className="group absolute left-1/2 top-1/2 h-[228px] w-[228px] -translate-x-1/2 -translate-y-1/2 rotate-45 outline-none">
      <div className="absolute inset-0 overflow-hidden shadow-[0_16px_31.6px_rgba(0,0,0,0.25)] transition-transform duration-[600ms] ease-[cubic-bezier(0,1.6,1,1)] group-hover:scale-[1.1801242236] group-focus-within:scale-[1.1801242236]">
        <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rotate-[-45deg]">
          <div className={`relative h-full w-full overflow-hidden ${item.image ? "bg-ink" : item.tone}`}>
            {item.image ? (
              <>
                <Image src={item.image} alt="" fill sizes="330px" className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0,1.6,1,1)] group-hover:scale-[1.08] group-focus-within:scale-[1.08]" {...cmsFieldAttrs(cms, `${index}.image`, "media")} />
                <span aria-hidden="true" className="absolute inset-0 bg-ink opacity-[0.49]" />
              </>
            ) : null}
            <span
              aria-hidden="true"
              className={`absolute left-1/2 top-1/2 z-20 h-[110px] w-[110px] -translate-x-1/2 -translate-y-1/2 rotate-45 scale-100 opacity-0 transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0,1.6,1,1)] ${item.image ? "bg-black group-hover:scale-[2.1] group-hover:opacity-[0.61] group-focus-within:scale-[2.1] group-focus-within:opacity-[0.61]" : `${item.tone} group-hover:scale-[2.1] group-hover:opacity-100 group-focus-within:scale-[2.1] group-focus-within:opacity-100`}`}
            />
          </div>
        </div>
      </div>
      <div className={`${cms ? "pointer-events-auto" : "pointer-events-none"} absolute left-1/2 top-1/2 z-30 flex h-[322px] w-[322px] -translate-x-1/2 -translate-y-1/2 rotate-[-45deg] items-center justify-center text-center ${item.image ? "text-white" : "text-ink"}`}>
        <div className={`flex h-[180px] w-[170px] flex-col items-center justify-center ${item.start === "one" ? "scale-[1.9118] transition-transform duration-300 group-hover:scale-100 group-focus-within:scale-100" : ""}`}>
          {item.icon ? <DiamondCardIcon name={item.icon} /> : null}
          {item.value ? <strong className="font-ui text-[24px] font-extrabold leading-[23px] text-ink">{item.value}</strong> : null}
          {!item.iconOnly ? (
            <>
              <h3 {...cmsFieldAttrs(cms, `${index}.titleLines`, "textMultiline")} className={`mt-2 max-w-[170px] font-ui text-[14px] font-medium leading-5 normal-case ${textColorClass}`}>
                {(item.titleLines ?? [item.title]).map((line, lineIndex) => <span key={`${line}-${lineIndex}`} className="block">{line}</span>)}
              </h3>
              <p {...cmsFieldAttrs(cms, `${index}.description`, "text")} className={`mt-2 max-w-[175px] overflow-hidden font-ui text-[14px] font-medium leading-5 ${textColorClass} ${alwaysShowDescription ? "" : "max-h-0 opacity-0 transition-[max-height,opacity] duration-300 group-hover:max-h-[180px] group-hover:opacity-100 group-focus-within:max-h-[180px] group-focus-within:opacity-100"}`}>
                {item.description}
              </p>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );

  const cardClassName = `relative block h-[322px] w-[170px] shrink-0 outline-none ${index % 2 === 0 ? "mt-[168px] z-10" : "z-[1]"} hover:z-[100] focus-within:z-[100]`;

  return item.href ? (
    <a href={item.href} aria-label={`${item.title}: ${item.description}`} className={cardClassName}>
      {card}
    </a>
  ) : (
    <div tabIndex={0} role="img" aria-label={`${item.title}: ${item.description}`} className={cardClassName}>
      {card}
    </div>
  );
}

function CarouselControls({ label, onPrevious, onNext, disablePrevious, disableNext }: { readonly label: string; readonly onPrevious: () => void; readonly onNext: () => void; readonly disablePrevious: boolean; readonly disableNext: boolean }) {
  return (
    <div className="relative z-[120] mt-[68px] flex min-h-[46px] justify-center min-[1024px]:hidden">
      <div className="flex h-[46px] w-[94px] justify-between">
        <button type="button" aria-label={`Previous ${label}`} aria-disabled={disablePrevious} onClick={onPrevious} className={`group relative h-[46px] w-[46px] border-0 bg-transparent p-0 text-ink outline-none before:content-[''] before:absolute before:inset-0 before:z-0 before:scale-[0.6304347826] before:rounded-full before:bg-white before:opacity-0 before:transition-[transform,opacity] before:duration-300 group-hover:before:scale-100 group-hover:before:opacity-100 group-focus-visible:before:scale-100 group-focus-visible:before:opacity-100 ${disablePrevious ? "cursor-not-allowed" : "cursor-pointer"}`}>
          <ArrowIcon direction="previous" className="absolute left-0 top-[2px] z-10 h-[43px] w-[38px] transition-transform duration-300 group-hover:translate-x-[3px] group-hover:scale-[0.488372093] group-focus-visible:translate-x-[3px] group-focus-visible:scale-[0.488372093]" />
        </button>
        <button type="button" aria-label={`Next ${label}`} aria-disabled={disableNext} onClick={onNext} className={`group relative h-[46px] w-[46px] border-0 bg-transparent p-0 text-ink outline-none before:content-[''] before:absolute before:inset-0 before:z-0 before:scale-[0.6304347826] before:rounded-full before:bg-white before:opacity-0 before:transition-[transform,opacity] before:duration-300 group-hover:before:scale-100 group-hover:before:opacity-100 group-focus-visible:before:scale-100 group-focus-visible:before:opacity-100 ${disableNext ? "cursor-not-allowed" : "cursor-pointer"}`}>
          <ArrowIcon className="absolute right-0 top-[2px] z-10 h-[43px] w-[38px] transition-transform duration-300 group-hover:-translate-x-[3px] group-hover:scale-[0.488372093] group-focus-visible:-translate-x-[3px] group-focus-visible:scale-[0.488372093]" />
        </button>
      </div>
    </div>
  );
}

export function DiamondCardCarousel({ items, title = "Benefits for Overseas Hires", headingId = "benefits-heading", showHeading = true, ariaLabel, className = "", cms, alwaysShowDescription = false }: DiamondCardCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const maxIndex = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
      setVisibleCount(width >= 1212 ? 6 : width >= 1042 ? 5 : width >= 872 ? 4 : width >= 702 ? 3 : width >= 532 ? 2 : 1);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, maxIndex));
  }, [maxIndex]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className={`diamond-card-carousel mt-20 w-full overflow-visible ${className}`.trim()} aria-labelledby={showHeading ? headingId : undefined} aria-label={showHeading ? undefined : ariaLabel}>
      {showHeading ? (
        <div className="text-center">
          <SectionHeading id={headingId}>{title}</SectionHeading>
        </div>
      ) : null}
      <div className="relative mx-auto mt-8 h-[490px] w-[322px] overflow-visible px-[76px] min-[532px]:w-[492px] min-[702px]:w-[662px] min-[872px]:w-[832px] min-[1042px]:w-[1002px] min-[1212px]:w-[1172px]">
        <motion.div
          className="relative flex h-[490px] w-max touch-pan-y overflow-visible"
          style={{ marginLeft: Math.max(0, visibleCount - items.length) * 85 }}
          animate={{ x: -activeIndex * 170 }}
          drag={visibleCount < items.length ? "x" : false}
          dragConstraints={{ left: -maxIndex * 170, right: 0 }}
          dragDirectionLock
          dragElastic={0.08}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (info.offset.x < -48 || info.velocity.x < -500) {
              setActiveIndex((index) => Math.min(maxIndex, index + 1));
            } else if (info.offset.x > 48 || info.velocity.x > 500) {
              setActiveIndex((index) => Math.max(0, index - 1));
            }
          }}
          transition={{ duration: 0.6, ease: [0, 1.6, 1, 1] }}
        >
          {items.map((item, index) => <DiamondCard key={`${item.title}-${index}`} item={item} index={index} cms={cms} alwaysShowDescription={alwaysShowDescription} />)}
        </motion.div>
      </div>
      {maxIndex > 0 ? (
        <CarouselControls
          label={title.toLowerCase()}
          onPrevious={() => setActiveIndex((index) => Math.max(0, index - 1))}
          onNext={() => setActiveIndex((index) => Math.min(maxIndex, index + 1))}
          disablePrevious={activeIndex === 0}
          disableNext={activeIndex === maxIndex}
        />
      ) : null}
    </section>
  );
}
