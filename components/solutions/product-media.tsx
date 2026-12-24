"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import type { ProductTourItem } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Screenshot or short silent clip of a product, in a shared frame. Items with
 * a painting are matted on it, softened so the screenshot stays in focus.
 */
export function ProductMedia({
  item,
  priority = false,
  showLabel = false,
  className,
}: {
  item: ProductTourItem;
  priority?: boolean;
  /** Names the tool below the frame, where no text next to it does. */
  showLabel?: boolean;
  className?: string;
}) {
  const frame = (
    <div className="group/clip border-border bg-muted relative overflow-hidden rounded-lg border shadow-xl sm:rounded-xl">
      {item.video ? (
        <ProductClip item={item} />
      ) : (
        <Image
          src={item.image.src}
          width={item.image.width}
          height={item.image.height}
          alt={item.alt}
          // Already small and lossless; recompressing would blur interface text.
          unoptimized
          preload={priority}
          className="block h-auto w-full"
        />
      )}
    </div>
  );
  if (!item.art) return <div className={className}>{frame}</div>;

  return (
    <div className={cn("@container", className)}>
      <div className="relative isolate overflow-hidden rounded-xl p-4 @md:p-8 @2xl:px-14 @2xl:py-12 @5xl:px-22 @5xl:py-18">
        <Image
          src={item.art.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          preload={priority}
          className="-z-10 object-cover saturate-[.65]"
        />
        <div aria-hidden className="bg-background/50 absolute inset-0 -z-10" />
        {frame}
      </div>
      <div className="text-muted-foreground mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 text-xs">
        {showLabel ? (
          <p>
            {item.label}
            {item.note ? ` · ${item.note}` : ""}
          </p>
        ) : null}
        <p className="ml-auto">Background: {item.art.credit}</p>
      </div>
    </div>
  );
}

/** Plays only while visible, and waits for a click when reduced motion is on. */
function ProductClip({ item }: { item: ProductTourItem }) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const pausedByUser = React.useRef(false);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausedByUser.current = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          video.pause();
        } else if (!pausedByUser.current) {
          // Browsers may refuse autoplay; the button still works.
          video.play().catch(() => undefined);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) {
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        src={item.video}
        poster={item.image.src}
        width={item.image.width}
        height={item.image.height}
        aria-label={item.alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${item.label} video`}
        className={cn(
          "border-border bg-background/90 text-foreground hover:bg-background focus-visible:ring-ring absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full border shadow-sm transition focus-visible:ring-2 focus-visible:outline-none",
          // Would cover part of the interface while a clip plays.
          playing &&
            "[@media(hover:hover)]:not-group-hover/clip:not-focus-visible:opacity-0"
        )}
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </>
  );
}
