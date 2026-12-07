"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Button } from "@/components/ui/button";
import type { ProductScreenshot } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ScreenshotGallery({
  screenshots,
}: {
  screenshots: readonly ProductScreenshot[];
}) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = screenshots[activeIndex];

  if (!current) return null;

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? screenshots.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === screenshots.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-3">
      <div className="bg-muted/40 border-border relative aspect-[16/10] w-full overflow-hidden rounded-xl border">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-2"
          priority={activeIndex === 0}
        />

        {screenshots.length > 1 && (
          <>
            <Button
              type="button"
              variant="secondary"
              size="icon-sm"
              onClick={prev}
              aria-label="Previous screenshot"
              className="absolute top-1/2 left-3 -translate-y-1/2 shadow-sm"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon-sm"
              onClick={next}
              aria-label="Next screenshot"
              className="absolute top-1/2 right-3 -translate-y-1/2 shadow-sm"
            >
              <ChevronRight className="size-4" />
            </Button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-muted-foreground text-xs">
          {current.caption ?? current.alt}
        </p>
        {screenshots.length > 1 && (
          <div className="flex items-center gap-1.5">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View screenshot ${idx + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === activeIndex
                    ? "bg-foreground w-5"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/60 w-1.5"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
