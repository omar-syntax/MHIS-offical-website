"use client";

import { ImageButton } from "@/components/ui/ImageButton";
import { ArrowButton } from "@/components/ui/ArrowIcon";
import { useEffect, useRef, useState } from "react";

import { DiamondButton } from "@/components/ui/DiamondButton";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";
import type { MediaRef } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

type ActivityTile = {
  readonly title: string;
  readonly description: string;
  readonly image?: string;
  readonly href?: string;
  readonly video?: boolean;
};

export type ActivityTileItem = {
  readonly title: string;
  readonly description: string;
  readonly image: MediaRef;
  readonly href?: string;
  readonly video?: boolean;
};

type AthleticsActivitiesProps = {
  readonly cms?: CmsBinding;
  readonly title?: string;
  readonly subtitle?: string;
  readonly tiles?: readonly ActivityTileItem[];
};

const defaultActivityTiles: readonly ActivityTile[] = [
  {
    title: "After School Activities",
    description: "English, Arabic, French, and German learning opportunities",
    image: mediaUrl("/images/elementary-building-blocks.jpg"),
    href: "/experience/activities/",
  },
  {
    title: "Activities",
    description: "Explore student life",
    video: true,
    image: mediaUrl("/images/elementary-ball-pit-play.jpg"),
  },
  {
    title: "Performing & Visual Arts",
    description: "Get creative with",
    image: mediaUrl("/images/family-sports-bench.jpg"),
    href: "/experience/activities/",
  },
  {
    title: "Athletics",
    description: "Train and compete in",
    image: mediaUrl("/images/field-day-student.png"),
    href: "/experience/activities/",
  },
  {
    title: "Trips & Travel",
    description: "Unique, impactful",
    image: mediaUrl("/images/student-school-event-smile.jpg"),
    href: "/experience/trips/",
  },
  {
    title: "Service Projects",
    description: "Local and global",
    image: mediaUrl("/images/elementary-blocks-learning.jpg"),
    href: "/experience/activities/",
  },
];

function tileWidthClass(index: number) {
  return `w-full min-[700px]:w-[calc(43.7173%-10px)] min-[1000px]:w-[calc(30.7249%-10px)] ${
    index % 2 === 1 ? "min-[700px]:w-[calc(56.2827%-10px)]" : ""
  } ${index === 1 || index === 4 ? "min-[1000px]:w-[calc(38.5502%-10px)]" : ""}`;
}

function tileOffsetClass(index: number) {
  const tabletOffset = "max-[999px]:top-[clamp(-158px,calc(202px_-_43.2836vw),-100px)]";
  const firstDesktopOffset = "min-[1000px]:top-[clamp(-115px,calc(224.0845px_-_26.4085vw),-40px)]";
  const secondDesktopOffset = "min-[1000px]:top-[clamp(-215px,calc(395.352px_-_47.5352vw),-80px)]";

  if (index === 0) {
    return `${tabletOffset} ${firstDesktopOffset}`;
  }

  if (index === 2) {
    return `${tabletOffset} ${secondDesktopOffset}`;
  }

  if (index === 4) {
    return tabletOffset;
  }

  if (index === 3) {
    return firstDesktopOffset;
  }

  if (index === 5) {
    return secondDesktopOffset;
  }

  return "";
}

function tileEntranceClass(index: number, visible: boolean) {
  if (visible) {
    return "translate-y-0 opacity-100";
  }

  const movesUp = index === 1 || index === 4;
  return movesUp ? "-translate-y-10 opacity-0" : "translate-y-10 opacity-0";
}

function ActivityArrow({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const previous = direction === "previous";

  return (
    <ArrowButton
      direction={direction}
      ariaLabel={`${previous ? "Previous" : "Next"} activity`}
      onClick={onClick}
      className="focus-visible:ring-2 focus-visible:ring-brand-soft"
    />
  );
}

function ActivityTile({
  tile,
  index,
  visible,
  mobileActive,
  cms,
}: {
  tile: ActivityTile;
  index: number;
  visible: boolean;
  mobileActive: boolean;
  cms?: CmsBinding;
}) {
  return (
    <article
      className={`container-type-inline-size relative m-[0_5px_10px] h-[343px] overflow-hidden transition-[opacity,transform] duration-[1000ms] delay-[1000ms] ease-out before:pointer-events-none before:absolute before:inset-[8px] before:z-[30] before:border before:border-brand-soft before:content-[''] max-[699px]:absolute max-[699px]:inset-0 max-[699px]:!top-0 max-[699px]:m-0 max-[699px]:w-full max-[699px]:translate-y-0 max-[699px]:delay-0 max-[699px]:transition-opacity max-[699px]:duration-[500ms] ${tileWidthClass(index)} ${tileOffsetClass(index)} ${tileEntranceClass(index, visible)} ${
        mobileActive
          ? "max-[699px]:z-[2] max-[699px]:opacity-100"
          : "max-[699px]:z-[1] max-[699px]:opacity-0 max-[699px]:pointer-events-none"
      }`}
    >
      {tile.video ? (
        <div className="group absolute inset-0 block overflow-hidden">
          <video
            {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "image", "media")}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:[transform:scale(1.1651865009)] group-focus-within:[transform:scale(1.1651865009)]"
            poster={tile.image}
            controls
            playsInline
            preload="metadata"
            aria-label="Portrait activities video"
          >
            <source src={mediaUrl("/videos/mhis-video.mp4")} type="video/mp4" />
          </video>
        </div>
      ) : (
        <ImageButton
          title={tile.title}
          description={tile.description}
          image={tile.image ?? mediaUrl("/images/students-sports-bench.png")}
          href={tile.href}
          variant="athletics"
          showBorder={false}
          className="absolute inset-0"
          cms={cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined}
        />
      )}
    </article>
  );
}

export function AthleticsActivities({
  cms,
  title = "Athletics & Activities",
  subtitle = "Beyond the Classroom",
  tiles: cmsTiles,
}: AthleticsActivitiesProps) {
  const activityTiles: readonly ActivityTile[] = cmsTiles
    ? cmsTiles.map((tile) => ({
        title: tile.title,
        description: tile.description,
        image: mediaUrl(tile.image.key || "/images/students-sports-bench.png"),
        href: tile.href || undefined,
        video: tile.video,
      }))
    : defaultActivityTiles;
  const mobileMovingRef = useRef(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-activities-section]");

    if (!section) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const moveMobile = (direction: number) => {
    if (mobileMovingRef.current) {
      return;
    }

    mobileMovingRef.current = true;
    setMobileIndex((current) => (current + direction + activityTiles.length) % activityTiles.length);

    window.setTimeout(() => {
      mobileMovingRef.current = false;
    }, 500);
  };

  return (
    <>
    <section
      {...cmsSectionAttrs(cms, "activityTiles", "Athletics & Activities")}
      data-activities-section
      className="relative z-[100] overflow-x-clip overflow-y-visible bg-brand-wash pb-[127px] pt-[84px] min-[700px]:pb-[81px] min-[700px]:px-0 min-[1000px]:pt-[84px] min-[1220px]:pb-[84px] min-[1220px]:pt-[213px]"
      aria-labelledby="activities-title"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 z-[1] hidden h-full w-full max-w-[1204px] -translate-x-1/2 min-[700px]:block">
        <div className="absolute left-[-40px] top-[-84px] h-[497px] w-[225px] bg-[url('https://cdn.rabta-eg.app/images/mhis-campus-exterior.jpg')] bg-cover bg-top bg-no-repeat opacity-50 saturate-0 min-[1000px]:left-[-40px] min-[1000px]:top-0 min-[1000px]:w-[444px] min-[1440px]:left-[-120px]">
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#eaf4f4_0%,transparent_38.833%,transparent_100%),linear-gradient(to_top,#eaf4f4_0%,transparent_72.837%,transparent_100%),linear-gradient(to_right,#eaf4f4_0%,transparent_35%,transparent_100%),linear-gradient(to_left,#eaf4f4_0%,transparent_35%,transparent_100%)]" />
        </div>
      </div>

      <div className="relative z-[10] mx-auto w-full max-w-[1204px] px-5 min-[700px]:px-10">
        <header className="mb-[18px] text-center min-[393px]:mb-[37px] min-[700px]:mb-[39px] min-[1000px]:mb-[44px]">
          <h2 id="activities-title" {...cmsFieldAttrs(cms, "title", "text")} className="m-0 font-serif text-[clamp(40px,5.7vw,70px)] font-normal leading-[1.06] text-ink">
            {title}
          </h2>
          <p {...cmsFieldAttrs(cms, "subtitle", "text")} className="m-[8px_0_0] font-ui text-[16px] font-medium leading-[1.4] text-ink">
            {subtitle}
          </p>
        </header>

        <div className="relative mx-[-5px] flex h-[343px] w-[calc(100%+10px)] flex-row flex-wrap items-end min-[700px]:h-auto min-[700px]:max-w-none max-[699px]:mx-auto max-[699px]:w-full max-[699px]:max-w-[500px]">
          {activityTiles.map((tile, index) => (
            <ActivityTile
              key={tile.title}
              tile={tile}
              index={index}
              visible={visible}
              mobileActive={index === mobileIndex}
              cms={cms}
            />
          ))}
        </div>

        <div className="mt-[10px] flex justify-center gap-3 min-[700px]:hidden">
          <ActivityArrow direction="previous" onClick={() => moveMobile(-1)} />
          <ActivityArrow direction="next" onClick={() => moveMobile(1)} />
        </div>
      </div>
    </section>

    <div className="relative z-[300] h-0">
      <DiamondButton
        href="/experience/"
        variant="yellow"
        ariaLabel="Discover more about Experience"
        className="!absolute left-5 top-0 z-[1] !-translate-y-1/2"
      >
        Discover
        <br />
        More
      </DiamondButton>
    </div>
    </>
  );
}
