"use client";

import Image from "next/image";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { IntroDiamondOrnament } from "@/components/ui/IntroDiamondOrnament";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { mediaUrl } from "@/lib/media";

function WorldMapDecoration({ visible }: { visible: boolean }) {
  const markerStyle = {
    "--marker-background-image": "url('/assets/Flag_of_Egypt.svg')",
    "--marker-background-position": visible
      ? "86.8243976557% center"
      : "62.9476883004% center",
    "--marker-background-size": visible ? "auto 100%" : "auto 150%",
    "--marker-mask-image": "url('/assets/egypt.svg')",
    "--marker-opacity": visible ? "1" : "0",
    "--marker-transform": visible ? "scale(1)" : "scale(1.5)",
    "--marker-transition-delay": visible ? "2000ms" : "0ms",
  } as CSSProperties;

  return (
    <div
      className={`absolute right-[-498px] top-[clamp(220px,calc(495px_-_34.4vw),360px)] z-[1] w-[clamp(1470px,calc(1325px_+_36.9vw),1620px)] transition-[opacity,transform] duration-[1000ms] ease-out min-[800px]:right-[clamp(-930px,calc(339px_-_104vw),-493px)] min-[800px]:top-[clamp(-320px,calc(81px_-_32.9vw),-182px)] min-[800px]:w-[clamp(1433px,calc(-676px_+_263.6vw),2540px)] min-[1220px]:right-[-930px] min-[1220px]:top-[-320px] min-[1220px]:w-[2540px] ${
        visible ? "translate-x-0 delay-[1000ms]" : "translate-x-[20.8%]"
      }`}
      style={markerStyle}
    >
      <div className={`transition-opacity duration-[1000ms] ease-out ${visible ? "opacity-[0.12] delay-[1000ms]" : "opacity-0"}`}>
        <Image
          src="/assets/world-map.svg"
          alt=""
          width={2540}
          height={1176}
          sizes="(min-width: 1220px) 2540px, 207vw"
          className="block h-auto w-full max-w-none"
        />

        <div className="absolute inset-y-0 left-0 z-[2] hidden w-[42.0157%] bg-brand-wash min-[800px]:block" />
      </div>

      <div
        aria-hidden="true"
        className="absolute left-[calc(54.75%-1px)] top-[calc(37.1%+1px)] z-[3] block h-[6.55%] w-[3.35%] origin-center bg-no-repeat opacity-[var(--marker-opacity)] transition-[opacity,transform,background-position,background-size] duration-[1000ms] ease-out [background-image:var(--marker-background-image)] [background-position:var(--marker-background-position)] [background-size:var(--marker-background-size)] [mask-image:var(--marker-mask-image)] [mask-repeat:no-repeat] [mask-size:100%_100%] [-webkit-mask-image:var(--marker-mask-image)] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:100%_100%] [transform:var(--marker-transform)] [transition-delay:var(--marker-transition-delay)]"
      />
    </div>
  );
}

export function HomepageIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!section) {
      return undefined;
    }

    if (reducedMotion.matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        setVisible(true);
        observer.disconnect();
      },
      {
        rootMargin: "0px 0px -30% 0px",
        threshold: 0,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <section
      ref={sectionRef}
      id="homepage-intro"
      className="relative z-[200] overflow-visible bg-brand-wash pb-[458px] pt-[clamp(89px,12vw,173px)] text-ink min-[800px]:pb-[clamp(41px,13vw,160px)] min-[800px]:pt-[clamp(95px,14vw,173px)]"
      aria-labelledby="homepage-intro-title"
    >
      <IntroDiamondOrnament />
      <div className="pointer-events-none absolute inset-0 left-1/2 w-full max-w-[1440px] -translate-x-1/2 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute -left-[355px] -top-[198px] hidden w-[1068px] opacity-0 transition-opacity duration-[1000ms] ease-out min-[800px]:block min-[800px]:left-[clamp(-355px,-27vw,-115px)] min-[800px]:top-[clamp(-198px,-15vw,-52px)] min-[800px]:w-[clamp(490px,87vw,1068px)] ${
            visible ? "opacity-20" : ""
          }`}
        >
          <div className="absolute inset-0 z-[2] bg-[radial-gradient(circle,transparent_0%,#eaf4f4_70%,#eaf4f4_100%)]" />
          <Image
            src={mediaUrl("/images/mhis-campus-exterior.jpg")}
            alt=""
            width={1068}
            height={800}
            sizes="(min-width: 1220px) 1068px, 87vw"
            className="block h-auto w-full saturate-0 brightness-[2] contrast-[80%]"
          />
        </div>

        <WorldMapDecoration visible={visible} />
      </div>

      <div className="relative z-[100] mx-auto w-[90%] max-w-[700px] text-center min-[800px]:w-[calc(100%-40px)]">
        <header className="mb-[clamp(25px,4vw,27px)] flex flex-col">
          <p
            className={`order-[-2] m-0 mb-[7px] font-ui text-[clamp(15px,1.7vw,19px)] font-bold uppercase leading-[1.2] tracking-[clamp(2.4px,0.27vw,3.04px)] text-ink-muted transition-[opacity,transform] duration-[1000ms] ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            Welcome to
          </p>
          <h2
            id="homepage-intro-title"
            className={`order-[-1] m-0 font-display text-[clamp(38px,5.7vw,70px)] font-normal leading-[1.06] tracking-normal text-ink transition-[opacity,transform] delay-[200ms] duration-[1000ms] ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            Manaret Heliopolis International School
          </h2>
        </header>

        <div
          className={`font-ui text-[clamp(14px,1.4vw,17px)] font-semibold leading-[clamp(29px,2.9vw,35px)] text-ink-muted transition-[opacity,transform] delay-[400ms] duration-[1000ms] ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="m-0 mx-auto max-w-[700px]">
            MHIS is a leading international school serving families with children from age 3 to Grade 12. Founded in 2016, MHIS is an IB World School known for its inclusive community representing a diverse international community.
          </p>
        </div>
      </div>
    </section>

    <div className="relative z-[300] h-0">
      <DiamondButton
        className="!absolute left-5 top-0 z-[1] !-translate-y-1/2"
        href="#social-news"
        ariaLabel="Open Social and News"
        variant="red"
      >
        Social &amp; News
      </DiamondButton>
    </div>
    </>
  );
}
