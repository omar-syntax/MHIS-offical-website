"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";
import type { MediaRef } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

type HomepageHeroProps = {
  readonly cms?: CmsBinding;
  readonly ariaLabel?: string;
  readonly poster?: MediaRef;
  readonly video?: MediaRef;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

type NavigatorWithConnection = Navigator & {
  connection?: {
    readonly effectiveType?: string;
    readonly saveData?: boolean;
  };
};

export function HomepageHero({
  cms,
  ariaLabel = "Manaret Heliopolis International School",
  poster = { key: "images/students-sports-bench.png", alt: "" },
  video = { key: "videos/mhis-video.mp4" },
}: HomepageHeroProps) {
  const posterSrc = mediaUrl(poster.key || "/images/students-sports-bench.png");
  const videoSrc = mediaUrl(video.key || "/videos/mhis-video.mp4");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoRequested, setVideoRequested] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const autoplayBreakpoint = window.matchMedia("(min-width: 1000px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as NavigatorWithConnection).connection;
    const slowNetwork =
      connection?.saveData === true ||
      connection?.effectiveType === "slow-2g" ||
      connection?.effectiveType === "2g";
    const idleWindow = window as IdleWindow;

    const requestVideo = () => {
      if (!reducedMotion.matches && autoplayBreakpoint.matches && !slowNetwork) {
        setVideoRequested(true);
      }
    };

    const handleViewportChange = () => {
      if (autoplayBreakpoint.matches) {
        requestVideo();
        return;
      }

      videoRef.current?.pause();
    };

    if (!slowNetwork) {
      const idleHandle = idleWindow.requestIdleCallback?.(requestVideo, {
        timeout: 1500,
      });
      const timeoutHandle =
        idleHandle === undefined ? window.setTimeout(requestVideo, 1200) : undefined;

      autoplayBreakpoint.addEventListener("change", handleViewportChange);

      return () => {
        autoplayBreakpoint.removeEventListener("change", handleViewportChange);

        if (idleHandle !== undefined) {
          idleWindow.cancelIdleCallback?.(idleHandle);
        }

        if (timeoutHandle !== undefined) {
          window.clearTimeout(timeoutHandle);
        }
      };
    }

    return undefined;
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!videoRequested || !video) {
      return;
    }

    video.load();
    void video.play().catch(() => {
      // The optimized poster remains visible when autoplay is blocked.
    });
  }, [videoRequested]);

  return (
    <section
      {...cmsSectionAttrs(cms, "heroVideo", "Video Hero")}
      className="relative z-[1] h-[max(340px,55.9859vw)] min-h-[340px] w-full overflow-hidden bg-ink min-[800px]:h-screen min-[800px]:min-h-0"
      aria-label={ariaLabel}
    >
      <div className="absolute inset-0 overflow-hidden bg-ink">
        <Image
          src={posterSrc}
          alt={poster.alt ?? ""}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          {...cmsFieldAttrs(cms, "poster", "media")}
        />
        <video
          ref={videoRef}
          {...cmsFieldAttrs(cms, "video", "media")}
          className={`relative z-[1] block h-full min-h-0 w-full min-w-0 object-cover object-center transition-opacity duration-[400ms] ease-out motion-reduce:hidden max-[999px]:hidden min-[800px]:absolute min-[800px]:inset-0 ${videoReady ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload={videoRequested ? "auto" : "none"}
          poster={posterSrc}
          aria-hidden="true"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
        >
          <source src={videoRequested ? videoSrc : undefined} type="video/mp4" />
          Your browser does not support the video element.
        </video>
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-1/2 bg-[linear-gradient(180deg,rgb(0_0_0_/_80%)_0%,rgb(0_0_0_/_65%)_22.2222%,rgb(0_0_0_/_0%)_100%)]"
        aria-hidden="true"
      />
    </section>
  );
}
