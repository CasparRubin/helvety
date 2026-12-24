"use client";

import {
  ArrowRight,
  FileText,
  Image as ImageIcon,
  Menu,
  Camera,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { GitHubIcon, HelvetyIdentifier } from "@/components/brand/helvety-mark";
import { InstallAppButton } from "@/components/layout/install-app-button";
import { LocalPrivacyBadge } from "@/components/layout/local-privacy-badge";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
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

const SOLUTION_LINKS: ReadonlyArray<{
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    href: "/solutions/helvety-screen-tools",
    label: "Screen Tools",
    description: "Desktop app to capture, mark up, and draw.",
    icon: Camera,
  },
  {
    href: "/solutions/maguna",
    label: "Maguna",
    description: "Desktop app to run open-weight AI models locally.",
    icon: MessageSquare,
  },
  {
    href: "/pdf",
    label: "PDF Tools",
    description: "Merge, reorder, and rotate PDFs in your browser.",
    icon: FileText,
  },
  {
    href: "/image-editor",
    label: "Image Editor",
    description: "Annotate, crop, and resize images in your browser.",
    icon: ImageIcon,
  },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/impressum", label: "Impressum" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const inSolutions =
    isActive("/solutions") || SOLUTION_LINKS.some(({ href }) => isActive(href));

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

          <NavigationMenu
            aria-label="Main navigation"
            className="hidden md:flex"
          >
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "h-8 bg-transparent",
                    !inSolutions && "text-muted-foreground"
                  )}
                >
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="w-96">
                    {SOLUTION_LINKS.map((link) => (
                      <li key={link.href}>
                        <NavigationMenuLink
                          closeOnClick
                          active={isActive(link.href)}
                          className="items-start gap-3 p-3"
                          render={<Link href={link.href} />}
                        >
                          <span className="bg-background border-border flex size-9 shrink-0 items-center justify-center rounded-md border">
                            <link.icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="space-y-0.5">
                            <span className="text-foreground block font-medium">
                              {link.label}
                            </span>
                            <span className="text-muted-foreground block text-xs leading-relaxed">
                              {link.description}
                            </span>
                          </span>
                        </NavigationMenuLink>
                      </li>
                    ))}
                    <li className="border-border mt-1 border-t pt-1">
                      <NavigationMenuLink
                        closeOnClick
                        active={pathname === "/solutions"}
                        className="justify-between px-3 py-2.5 font-medium"
                        render={<Link href="/solutions" />}
                      >
                        All Solutions
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  active={isActive("/about")}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "h-8 bg-transparent",
                    !isActive("/about") && "text-muted-foreground"
                  )}
                  render={<Link href="/about" />}
                >
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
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
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 overflow-y-auto px-2 pb-6"
                >
                  <p className="text-muted-foreground px-3 py-2 text-xs font-medium">
                    Solutions
                  </p>
                  {SOLUTION_LINKS.map((link) => (
                    <MobileLink
                      key={link.href}
                      href={link.href}
                      active={isActive(link.href)}
                      onNavigate={() => setOpen(false)}
                    >
                      <link.icon className="size-4" aria-hidden="true" />
                      {link.label}
                    </MobileLink>
                  ))}
                  <MobileLink
                    href="/solutions"
                    active={pathname === "/solutions"}
                    onNavigate={() => setOpen(false)}
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                    All Solutions
                  </MobileLink>
                  <p className="border-border text-muted-foreground mt-3 border-t px-3 pt-5 pb-2 text-xs font-medium">
                    Company
                  </p>
                  {COMPANY_LINKS.map((link) => (
                    <MobileLink
                      key={link.href}
                      href={link.href}
                      active={isActive(link.href)}
                      onNavigate={() => setOpen(false)}
                    >
                      {link.label}
                    </MobileLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileLink({
  href,
  active,
  onNavigate,
  children,
}: {
  href: string;
  active: boolean;
  onNavigate: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
        active
          ? "bg-muted text-foreground font-medium"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}
