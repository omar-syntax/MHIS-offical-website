"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowIcon";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { mediaUrl } from "@/lib/media";

type CampusSlide = {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly accentClassName: string;
};

const campusSlides: readonly CampusSlide[] = [
  {
    title: "The Manaret Heliopolis International School",
    description:
      "The MHIS campus is a unique, modern, and state-of-the-art 50,000 square meter space in Egypt, purpose-built for learning and community wellness, featuring cutting-edge facilities that inspire academic excellence, creativity, and holistic development.",
    image: mediaUrl("/images/mhis-campus-exterior.jpg"),
    alt: "The Manaret Heliopolis International School campus",
    accentClassName: "bg-brand",
  },
  {
    title: "Elementary School Hubs",
    description:
      "Our Elementary School hub classrooms feature innovative, purpose-built designs aimed at increasing collaboration, personalization, and flexibility.",
    image: mediaUrl("/images/elementary-ball-pit-play.jpg"),
    alt: "Elementary School Hubs",
    accentClassName: "bg-brand",
  },
  {
    title: "High School Art Room",
    description:
      "High School Art Room: Color. Energy. Legacy. Our high school art classroom is a learning space where students go to excel academically and express themselves creatively.",
    image: mediaUrl("/images/elementary-block-building.jpg"),
    alt: "High School Art Room",
    accentClassName: "bg-brand-soft",
  },
  {
    title: "Middle School Hubs",
    description:
      "Our Middle School classrooms are designed with a large space to foster collaboration, surrounded by smaller classrooms for workshops, discussions, and independent study.",
    image: mediaUrl("/images/family-sports-bench.jpg"),
    alt: "Middle School Hubs",
    accentClassName: "bg-brand-wash",
  },
  {
    title: "MHIS Fields",
    description:
      "MHIS has two natural grass fields. One is a FIFA-certified pitch, used for curricular learning, as well as soccer, rugby, track and field, and community celebrations. The Lower Field is a favorite place to play, learn, and compete.",
    image: mediaUrl("/images/student-school-event-smile.jpg"),
    alt: "MHIS Fields",
    accentClassName: "bg-brand",
  },
  {
    title: "Office of Learning Garden",
    description:
      "At the heart of our campus is a green space teeming with stunning green plant life, flowers, and several bird species. The garden is home to our Office of Learning, as well as spaces for our community to gather for learning and time together.",
    image: mediaUrl("/images/student-school-event-green-shirt.jpg"),
    alt: "Office of Learning Garden",
    accentClassName: "bg-brand",
  },
  {
    title: "Aquatics Center",
    description:
      "Our new 25-meter pool is the most exciting new addition to our campus. Students of all ages have the chance to learn in classes, engage in extracurricular lessons, and compete!",
    image: mediaUrl("/images/students-collaborative-learning.jpg"),
    alt: "Aquatics Center",
    accentClassName: "bg-brand-wash",
  },
];

function CampusArrow({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const previous = direction === "previous";

  return (
    <ArrowButton
      direction={direction}
      ariaLabel={`${previous ? "Previous" : "Next"} campus slide`}
      onClick={onClick}
      className="focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-soft"
    />
  );
}

export function CampusSlideshow() {
  const rootRef = useRef<HTMLElement>(null);
  const movingRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
      setVisible(true);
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

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  const updateSlide = (nextIndex: number) => {
    if (movingRef.current) {
      return;
    }

    movingRef.current = true;
    setActiveIndex((nextIndex + campusSlides.length) % campusSlides.length);

    window.setTimeout(() => {
      movingRef.current = false;
    }, 500);
  };

  return (
    <section
      ref={rootRef}
      className="relative z-[110] overflow-hidden bg-brand-wash"
      aria-label="Our Campus"
      data-campus-slideshow
    >
      <div
        className={`relative overflow-hidden py-[14px] opacity-0 transition-[clip-path,opacity] duration-[1200ms] ease-out ${
          visible ? "visible opacity-100" : "invisible"
        }`}
        style={{
          clipPath: visible ? "inset(0)" : "inset(0 100% 0 0)",
        }}
      >
        <div
          className={`pointer-events-none absolute inset-0 z-0 bg-brand-soft transition-transform duration-[1200ms] ease-out min-[800px]:left-8 min-[800px]:right-8 ${
            visible ? "scale-100" : "scale-[0.8]"
          }`}
        />

        <div
          className="relative z-[1] flex w-full transition-transform duration-[500ms] ease-out will-change-transform"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {campusSlides.map((slide, index) => {
            const active = index === activeIndex;

            return (
              <article
                key={slide.title}
                className="relative w-full flex-[0_0_100%] shrink-0"
                aria-hidden={!active}
              >
                <figure className="relative m-0">
                  <div className="relative aspect-[1.301] overflow-hidden bg-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:top-[66.445%] after:z-[1] after:bg-gradient-to-b after:from-transparent after:to-black/80 min-[800px]:aspect-auto min-[800px]:h-[clamp(625px,calc(12.34vw_+_526.3px),704px)] min-[800px]:after:hidden">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      sizes="100vw"
                      priority={index === 0}
                      className="object-cover object-center"
                    />
                  </div>

                  <DiamondButton
                    href="/experience/our-campus/"
                    variant="green"
                    ariaLabel="Open Virtual Tour"
                    withLines
                    className="!absolute bottom-[calc(100%-76.844vw-37px)] left-[13px] z-[10] min-[800px]:bottom-[40px] min-[800px]:left-[clamp(23px,calc(4.05vw_-_9.4px),40px)]"
                  >
                    Virtual Tour
                  </DiamondButton>

                  <figcaption className="relative z-[2] bg-brand-wash px-[33px] pb-[44px] pt-[51px] min-[800px]:absolute min-[800px]:inset-0 min-[800px]:overflow-hidden min-[800px]:bg-transparent min-[800px]:p-0">
                    <div className="relative min-[800px]:absolute min-[800px]:bottom-[clamp(47px,calc(-4.06vw_+_96px),64px)] min-[800px]:left-[clamp(203px,calc(5.31vw_+_160.5px),237px)] min-[800px]:right-[100px] min-[800px]:pb-[28px]">
                      <div className="pointer-events-none absolute inset-x-[-40vw] bottom-[-90px] top-[-303px] z-[1] hidden bg-[linear-gradient(to_bottom,transparent_0%,#000_530px,#000_100%)] opacity-[0.9] min-[800px]:block" />
                      <h2
                        className={`relative z-[10] m-0 mb-2 max-w-[800px] font-serif text-[clamp(38px,calc(6.63vw_+_12px),65px)] font-normal leading-[1.06] text-ink transition-[opacity,transform] duration-[1000ms] ease-out min-[800px]:!text-white ${
                          visible && active
                            ? "translate-y-0 opacity-100 delay-[400ms]"
                            : "translate-y-10 opacity-0"
                        }`}
                      >
                        {slide.title}
                      </h2>
                      <p
                        className={`relative z-[10] m-0 max-w-[700px] font-ui text-[14px] font-medium leading-[26px] text-ink transition-[opacity,transform] duration-[1000ms] ease-out min-[800px]:text-[15px] min-[800px]:leading-7 min-[800px]:text-white ${
                          visible && active
                            ? "translate-y-0 opacity-100 delay-[600ms]"
                            : "translate-y-10 opacity-0"
                        }`}
                      >
                        {slide.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className={`relative z-[10] mt-6 block h-[5px] w-[133px] transition-[opacity,transform] duration-[1000ms] ease-out ${slide.accentClassName} ${
                          visible && active
                            ? "translate-y-0 opacity-100 delay-[800ms]"
                            : "translate-y-10 opacity-0"
                        }`}
                      />
                    </div>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>

        <div className="pointer-events-none absolute right-5 top-[calc(76.844vw_-_37.2px)] z-[20] flex w-[clamp(65.8px,calc(17.96vw_-_4.3px),94px)] justify-between min-[800px]:bottom-[clamp(38px,calc(5.24vw_-_3.9px),60px)] min-[800px]:right-[clamp(22px,calc(7.14vw_-_35.1px),52px)] min-[800px]:top-auto">
          <div className="pointer-events-auto flex w-full justify-between">
            <CampusArrow direction="previous" onClick={() => updateSlide(activeIndex - 1)} />
            <CampusArrow direction="next" onClick={() => updateSlide(activeIndex + 1)} />
          </div>
        </div>
      </div>
    </section>
  );
}
