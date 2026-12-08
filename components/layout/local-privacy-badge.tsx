"use client";

import {
  ArrowUpRight,
  Ban,
  CloudOff,
  Code2,
  Cpu,
  EyeOff,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { COMPANY, HELVETY_REPO_URL } from "@/lib/config";

const PRIVACY_GUARANTEES = [
  {
    icon: CloudOff,
    title: "Nothing is uploaded",
    detail: "Your files never leave your device or touch a server.",
  },
  {
    icon: Cpu,
    title: "100% on-device processing",
    detail: "Every edit, render, and export runs locally in your browser.",
  },
  {
    icon: EyeOff,
    title: "We cannot read your files",
    detail: "Helvety has zero access to what you open or export.",
  },
  {
    icon: Trash2,
    title: "Nothing is saved",
    detail: "Files stay in local memory only and clear when you close the tab.",
  },
  {
    icon: Ban,
    title: "No tracking or analytics",
    detail: "No accounts, no trackers, and no AI training on your files.",
  },
  {
    icon: Code2,
    title: "100% open source",
    detail: "Verify every claim yourself by inspecting the public source code.",
  },
] as const;

export function LocalPrivacyBadge() {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        openOnHover
        delay={120}
        closeDelay={180}
        aria-label="100% On-Device — privacy details"
        className="focus-visible:border-ring focus-visible:ring-ring/50 inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 text-xs font-medium text-emerald-700 transition-colors outline-none hover:border-emerald-600/40 hover:bg-emerald-500/15 focus-visible:ring-3 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-400/15"
      >
        <ShieldCheck className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <span className="hidden sm:inline">100% On-Device</span>
        <span className="sm:hidden">On-Device</span>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        side="bottom"
        sideOffset={8}
        className="w-80 gap-3.5 p-4"
      >
        <PopoverHeader className="gap-1">
          <PopoverTitle className="flex items-center gap-2 text-sm font-semibold">
            <ShieldCheck className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>Private, On-Device Processing</span>
          </PopoverTitle>
          <PopoverDescription className="text-xs leading-relaxed">
            This tool runs entirely inside your browser. Nothing is ever sent to
            our servers.
          </PopoverDescription>
        </PopoverHeader>

        <ul className="space-y-2.5">
          {PRIVACY_GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="flex items-start gap-2.5">
                <Icon className="text-muted-foreground mt-0.5 size-3.5 shrink-0" />
                <div className="text-xs leading-snug">
                  <span className="text-foreground font-medium">
                    {item.title}.
                  </span>{" "}
                  <span className="text-muted-foreground">{item.detail}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="border-border flex items-center justify-between gap-2 border-t pt-2.5 text-[11px]">
          <span className="text-muted-foreground">{COMPANY.valuesTagline}</span>
          <div className="flex items-center gap-3">
            <a
              href={HELVETY_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="text-foreground inline-flex items-center gap-0.5 font-medium underline-offset-4 hover:underline"
            >
              Source
              <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href="/privacy"
              onClick={() => setOpen(false)}
              className="text-foreground font-medium underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
