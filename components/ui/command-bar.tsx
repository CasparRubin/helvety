"use client";

import type * as React from "react";

import { cn } from "@/lib/utils";

export function CommandBar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "solid" | "translucent";
}) {
  return (
    <nav
      className={cn(
        "border-border bg-surface-toolbar z-30 w-full shrink-0 border-b",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[2000px] px-4 py-2 sm:px-6 md:py-0">
        <div className="flex items-center gap-1.5 md:h-12 md:gap-2">
          {children}
        </div>
      </div>
    </nav>
  );
}

export function CommandBarSpacer() {
  return <div className="flex-1" />;
}
