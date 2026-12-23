"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

type WideRibbonVideoSource = {
  readonly source: string;
  readonly dashUrl?: string;
  readonly poster: string;
  readonly ariaLabel?: string;
  readonly controls?: boolean;
};

type WideRibbonImageSource = {
  readonly source: string;
  readonly alt: string;
};

type WideRibbonVideoProps = {
  readonly title: string;
  readonly description: ReactNode;
  readonly video?: WideRibbonVideoSource;
  readonly image?: WideRibbonImageSource;
  readonly tone?: "soft" | "brand";
  readonly className?: string;
};

export function WideRibbonVideo({ title, description, video, image, tone = "soft", className = "" }: WideRibbonVideoProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);

  const toggleInlineVideo = () => {
    const element = inlineVideoRef.current;

    if (!element) {
      return;
    }

    if (element.paused) {
      void element.play().catch(() => undefined);
      return;
    }

    element.pause();
  };

  return (
    <article className={`wide-ribbon-video ${tone === "brand" ? "wide-ribbon-video--brand" : ""} ${className}`.trim()}>
      <header className="wide-ribbon-video__copy welcome-card__copy">
        <h2>{title}</h2>
        {description}
      </header>

      <div className="wide-ribbon-video__media welcome-card__media group">
        {image ? (
          <Image
            src={image.source}
            alt={image.alt}
            fill
            sizes="(max-width: 899px) 100vw, 52vw"
            className="wide-ribbon-video__image object-cover"
          />
        ) : video ? (
          <>
            <video
              controls={video.controls}
              controlsList={video.controls ? "nodownload" : undefined}
              playsInline
              preload="metadata"
              poster={video.poster}
              data-dash-url={video.dashUrl}
              className="relative z-[2]"
              aria-label={video.ariaLabel ?? title}
              onClick={toggleInlineVideo}
              onPlay={() => setIsVideoPlaying(true)}
              onPause={() => setIsVideoPlaying(false)}
            >
              <source src={video.source} type="video/mp4" />
            </video>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[url('/assets/elementary-rotating-video-icon.svg')] bg-cover bg-center bg-no-repeat opacity-0 [transform-origin:50%_50%] [transform:rotate(17.17deg)] shadow-[12px_13px_19.3px_rgba(0,0,0,0)] transition-[transform,opacity,box-shadow] duration-[600ms] ease-in-out group-hover:opacity-100 group-hover:[transform:rotate(5deg)] group-hover:shadow-[12px_13px_19.3px_rgba(0,0,0,0.25)] group-focus-within:opacity-100 group-focus-within:[transform:rotate(5deg)] group-focus-within:shadow-[12px_13px_19.3px_rgba(0,0,0,0.25)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[10] bg-black opacity-0 transition-opacity duration-[600ms] ease-in-out group-hover:opacity-20 group-focus-within:opacity-20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[11] bg-gradient-to-b from-transparent via-transparent to-black/65 opacity-0 transition-opacity duration-[600ms] ease-in-out group-hover:opacity-100 group-focus-within:opacity-100"
            />
            <button
              type="button"
              className={`video-inline-play group/play absolute bottom-[30px] right-[30px] z-[200] block h-[57px] w-[57px] border-0 bg-transparent p-0 outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-brand-soft ${
                isVideoPlaying
                  ? "pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
                  : "pointer-events-auto opacity-100"
              }`}
              aria-label={isVideoPlaying ? `Pause ${title} video` : `Play ${title} video`}
              onClick={(event) => {
                event.stopPropagation();
                toggleInlineVideo();
              }}
            >
              <span className="pointer-events-none absolute inset-0 z-[1] h-[57px] w-[57px] rounded-full bg-brand-soft transition-transform duration-[600ms] ease-in-out group-hover:[transform:scale(0.9298245614)] group-focus-within:[transform:scale(0.9298245614)]" />
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-[10] h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-brand"
                focusable="false"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                {isVideoPlaying ? (
                  <>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </>
                ) : (
                  <path d="M8 5v14l11-7z" />
                )}
              </svg>
              <span className="pointer-events-none absolute right-[100px] top-1/2 z-[5] block -translate-y-1/2 whitespace-nowrap font-ui text-[12px] font-extrabold uppercase leading-none tracking-[0.95px] text-surface opacity-0 transition-[right,opacity] duration-[600ms] ease-in-out group-hover:right-[64px] group-hover:opacity-100 group-focus-within:right-[64px] group-focus-within:opacity-100">
                {isVideoPlaying ? "Pause Video" : "Play Video"}
              </span>
            </button>
          </>
        ) : null}
      </div>
    </article>
  );
}
