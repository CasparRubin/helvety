"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { GitHubIcon, HelvetyIdentifier } from "@/components/brand/helvety-mark";
import { InstallAppButton } from "@/components/layout/install-app-button";
import { LocalPrivacyBadge } from "@/components/layout/local-privacy-badge";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { GITHUB_ORG_URL } from "@/lib/config";
import { cn } from "@/lib/utils";
import { getWebTool } from "@/lib/web-tools";

const SCREEN_TOOLS_PATH = "/solutions/helvety-screen-tools";

const NAV_LINKS = [
  { href: SCREEN_TOOLS_PATH, label: "Screen Tools" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pdf", label: "PDF Tools" },
  { href: "/image-editor", label: "Image Editor" },
] as const;

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const isActive = (href: string) =>
    href === "/solutions"
      ? pathname.startsWith("/solutions") && pathname !== SCREEN_TOOLS_PATH
      : pathname === href || pathname.startsWith(`${href}/`);

  const tool = getWebTool(pathname);

  return (
    <header className="border-border bg-background/85 sticky top-0 z-50 h-14 w-full shrink-0 border-b backdrop-blur-md">
      <div
        className={cn(
          "mx-auto flex h-full w-full items-center justify-between px-4 sm:px-6",
          tool ? "max-w-[2000px]" : "max-w-7xl"
        )}
      >
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-85"
          >
            <HelvetyIdentifier className="border-border/60 size-6 shrink-0 rounded-[4px] border shadow-2xs" />
            <span>Helvety</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-muted text-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          {tool ? (
            <>
              <InstallAppButton key={tool.path} tool={tool} />
              <LocalPrivacyBadge />
            </>
          ) : null}

          <Button
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            render={
              <a
                href={GITHUB_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Helvety on GitHub"
              />
            }
          >
            <GitHubIcon className="size-4" />
          </Button>

          <ThemeToggle />

          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Open menu"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-left">
                    <HelvetyIdentifier className="size-5 rounded-[3px]" />
                    Helvety
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1 px-2">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm transition-colors",
                      pathname === "/"
                        ? "bg-muted text-foreground font-medium"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                  >
                    Home
                  </Link>
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2 text-sm transition-colors",
                        isActive(link.href)
                          ? "bg-muted text-foreground font-medium"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="border-border my-3 border-t" />
                  <Link
                    href="/impressum"
                    onClick={() => setOpen(false)}
                    className="text-muted-foreground hover:text-foreground rounded-md px-3 py-2 text-sm"
                  >
                    Impressum
                  </Link>
                  <Link
                    href="/privacy"
                    onClick={() => setOpen(false)}
                    className="text-muted-foreground hover:text-foreground rounded-md px-3 py-2 text-sm"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    onClick={() => setOpen(false)}
                    className="text-muted-foreground hover:text-foreground rounded-md px-3 py-2 text-sm"
                  >
                    Terms of Service
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
