"use client";

import { useEffect, useRef } from "react";

type VideoHeroProps = {
  readonly src: string;
  readonly poster: string;
  readonly ariaLabel: string;
  readonly pauseBelow?: number;
};

export function VideoHero({ src, poster, ariaLabel, pauseBelow = 1000 }: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const viewport = window.matchMedia(`(min-width: ${pauseBelow}px)`);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      if (!viewport.matches || reducedMotion.matches) {
        video.pause();
        return;
      }

      void video.play().catch(() => {
        // Browser autoplay policy may still reject playback.
      });
    };

    syncPlayback();
    viewport.addEventListener("change", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      viewport.removeEventListener("change", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, [pauseBelow]);

  return (
    <section className="elementary-video-hero" aria-label={ariaLabel}>
      <video ref={videoRef} autoPlay loop muted playsInline poster={poster} preload="metadata">
        <source src={src} type="video/mp4" />
      </video>
    </section>
  );
}
