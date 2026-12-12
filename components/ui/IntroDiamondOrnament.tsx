"use client";

import { useEffect, useRef, useState } from "react";

export function IntroDiamondOrnament() {
  const ornamentRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const ornament = ornamentRef.current;

    if (!ornament) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
          setShown(true);
        }
      },
      {
        rootMargin: "-30% 0px -10% 0px",
        threshold: 0,
      },
    );

    observer.observe(ornament);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ornamentRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-[105] h-px before:absolute before:left-1/2 before:top-0 before:z-[110] before:block before:h-[clamp(38px,calc(2.424vw_+_28.47px),58px)] before:w-[clamp(38px,calc(2.424vw_+_28.47px),58px)] before:bg-[url('/assets/intro-diamond-ornament.svg')] before:bg-contain before:bg-center before:bg-no-repeat before:content-[''] after:absolute after:left-1/2 after:top-0 after:z-[100] after:block after:w-px after:bg-brand after:content-[''] min-[1220px]:before:h-[58px] min-[1220px]:before:w-[58px] ${
        shown
          ? "before:[transform:translate(-50%,-50%)_scale(1)_rotate(0deg)] before:opacity-100 before:transition-[transform,opacity] before:duration-[1000ms] before:ease-out after:h-[clamp(54px,calc(11vw_+_10.77px),145px)] min-[1220px]:after:h-[145px] after:opacity-100 after:transition-[height,opacity] after:duration-[1000ms] after:ease-out"
          : "before:[transform:translate(-50%,-50%)_scale(3.1034482759)_rotate(180deg)] before:opacity-0 before:transition-none after:h-0 after:opacity-100 after:transition-none"
      }`}
    />
  );
}
