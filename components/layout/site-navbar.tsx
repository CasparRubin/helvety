"use client";

import {
  ArrowRight,
  Building2,
  Camera,
  FileText,
  FolderSearch,
  Image as ImageIcon,
  Mail,
  Menu,
  MessageSquare,
  ReceiptText,
  ShieldCheck,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { GitHubIcon, HelvetyIdentifier } from "@/components/brand/helvety-mark";
import { InstallAppButton } from "@/components/layout/install-app-button";
import { LocalPrivacyBadge } from "@/components/layout/local-privacy-badge";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { PlatformIcon } from "@/components/solutions/platform-icons";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  COMPANY,
  COMPANY_VALUES,
  CONTACT_EMAIL,
  GITHUB_ORG_URL,
} from "@/lib/config";
import type { PlatformId } from "@/lib/products";
import { cn } from "@/lib/utils";
import { getWebTool } from "@/lib/web-tools";

interface NavLink {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

interface DesktopAppLink extends NavLink {
  image: string;
  platforms: readonly PlatformId[];
}

const DESKTOP_APPS: readonly DesktopAppLink[] = [
  {
    href: "/solutions/helvety-screen-tools",
    label: "Screen Tools",
    description: "Capture, record, and draw on your live screen.",
    icon: Camera,
    image: "/screen-tools/live-draw.webp",
    platforms: ["windows", "macos", "linux"],
  },
  {
    href: "/solutions/maguna",
    label: "Maguna",
    description: "Run open-weight AI models locally on your device.",
    icon: MessageSquare,
    image: "/maguna/chat.webp",
    platforms: ["windows", "macos", "linux"],
  },
];

const LINK_GROUPS: ReadonlyArray<{
  heading: string;
  links: readonly NavLink[];
}> = [
  {
    heading: "In your browser",
    links: [
      {
        href: "/pdf",
        label: "PDF Tools",
        description: "Merge, reorder, and rotate PDFs.",
        icon: FileText,
      },
      {
        href: "/image-editor",
        label: "Image Editor",
        description: "Annotate, crop, and resize images.",
        icon: ImageIcon,
      },
    ],
  },
  {
    heading: "For Microsoft 365",
    links: [
      {
        href: "/solutions/helvety-power-platform-configurator",
        label: "Power Platform Configurator",
        description: "Extension for Power Automate and Power Apps.",
        icon: SlidersHorizontal,
      },
      {
        href: "/solutions/helvety-spo-explorer",
        label: "SPO Explorer",
        description: "Jump between SharePoint sites.",
        icon: FolderSearch,
      },
    ],
  },
];

const SOLUTION_GROUPS = [
  { heading: "Desktop apps", links: DESKTOP_APPS },
  ...LINK_GROUPS,
];

const COMPANY_LINKS: readonly NavLink[] = [
  {
    href: "/about",
    label: "About",
    description: "Who we are and what we value.",
    icon: Building2,
  },
  {
    href: "/impressum",
    label: "Impressum",
    description: "Company details and legal notice.",
    icon: ReceiptText,
  },
  {
    href: "/privacy",
    label: "Privacy Policy",
    description: "How your data is handled.",
    icon: ShieldCheck,
  },
  {
    href: "/terms",
    label: "Terms of Service",
    description: "Terms for our site and software.",
    icon: FileText,
  },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const flyoutOpenedAt = React.useRef(0);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const inSolutions =
    isActive("/solutions") ||
    SOLUTION_GROUPS.some(({ links }) =>
      links.some(({ href }) => isActive(href))
    );
  const inCompany = COMPANY_LINKS.some(({ href }) => isActive(href));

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
            onValueChange={(value, details) => {
              if (value !== null) {
                flyoutOpenedAt.current = details.event.timeStamp;
              } else if (
                details.reason === "trigger-press" &&
                details.event.timeStamp - flyoutOpenedAt.current < 500
              ) {
                // Moving to a trigger already switched to its flyout; the click
                // that follows should not close it again.
                details.cancel();
              }
            }}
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
                  <SolutionsFlyout pathname={pathname} isActive={isActive} />
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "h-8 bg-transparent",
                    !inCompany && "text-muted-foreground"
                  )}
                >
                  About
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <AboutFlyout isActive={isActive} />
                </NavigationMenuContent>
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
                  <Link
                    href="/solutions"
                    onClick={() => setOpen(false)}
                    aria-current={
                      pathname === "/solutions" ? "page" : undefined
                    }
                    className={cn(
                      ALL_SOLUTIONS_CLASS,
                      "px-3 py-3 text-sm font-semibold"
                    )}
                  >
                    All Solutions
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  {SOLUTION_GROUPS.map((group) => (
                    <React.Fragment key={group.heading}>
                      <p className="text-muted-foreground px-3 pt-3 pb-1 text-xs font-medium">
                        {group.heading}
                      </p>
                      {group.links.map((link) => (
                        <MobileLink
                          key={link.href}
                          href={link.href}
                          active={isActive(link.href)}
                          onNavigate={() => setOpen(false)}
                        >
                          <link.icon
                            className="size-4 shrink-0"
                            aria-hidden="true"
                          />
                          {link.label}
                        </MobileLink>
                      ))}
                    </React.Fragment>
                  ))}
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

type IsActive = (href: string) => boolean;

/** Scrolls on short windows instead of running off the screen. */
const FLYOUT_CLASS = "max-h-[calc(100svh-5rem)] overflow-y-auto";

/** Filled like a primary button, in every state of the link. */
const ALL_SOLUTIONS_CLASS =
  "group/all bg-primary text-primary-foreground hover:bg-primary/90 focus:bg-primary/90 data-active:bg-primary data-active:hover:bg-primary/90 data-active:focus:bg-primary/90 flex items-center justify-between gap-3 rounded-md";

function SolutionsFlyout({
  pathname,
  isActive,
}: {
  pathname: string;
  isActive: IsActive;
}) {
  return (
    <div className={cn(FLYOUT_CLASS, "w-[min(42rem,calc(100vw-2rem))]")}>
      {/* The main entry of the flyout; the products below are shortcuts. */}
      <NavigationMenuLink
        closeOnClick
        active={pathname === "/solutions"}
        className={cn(ALL_SOLUTIONS_CLASS, "mb-1 p-4")}
        render={<Link href="/solutions" />}
      >
        <span className="space-y-0.5">
          <span className="block text-base font-semibold tracking-tight">
            All Solutions
          </span>
          <span className="block text-xs opacity-75">
            See every app, tool, and extension. Free and open source.
          </span>
        </span>
        <ArrowRight
          className="size-5 text-current transition-transform group-hover/all:translate-x-0.5"
          aria-hidden="true"
        />
      </NavigationMenuLink>

      <FlyoutHeading>Desktop apps</FlyoutHeading>
      <ul className="grid grid-cols-2 gap-1">
        {DESKTOP_APPS.map((app) => (
          <li key={app.href}>
            <NavigationMenuLink
              closeOnClick
              active={isActive(app.href)}
              className="h-full flex-col items-stretch gap-3 p-3"
              render={<Link href={app.href} />}
            >
              <Image
                src={app.image}
                alt=""
                width={640}
                height={360}
                sizes="320px"
                className="border-border aspect-video w-full rounded-md border"
              />
              <span className="space-y-0.5">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-foreground font-medium">
                    {app.label}
                  </span>
                  <span className="text-muted-foreground flex items-center gap-2">
                    {app.platforms.map((id) => (
                      <PlatformIcon key={id} id={id} className="size-3" />
                    ))}
                    <span className="sr-only">Windows, macOS, and Linux</span>
                  </span>
                </span>
                <span className="text-muted-foreground block text-xs leading-relaxed">
                  {app.description}
                </span>
              </span>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>

      <div className="border-border mt-1 grid grid-cols-2 gap-1 border-t pt-1">
        {LINK_GROUPS.map((group) => (
          <div key={group.heading}>
            <FlyoutHeading>{group.heading}</FlyoutHeading>
            <ul>
              {group.links.map((link) => (
                <FlyoutLink
                  key={link.href}
                  link={link}
                  active={isActive(link.href)}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutFlyout({ isActive }: { isActive: IsActive }) {
  return (
    <div className={cn(FLYOUT_CLASS, "w-[min(38rem,calc(100vw-2rem))]")}>
      <div className="grid grid-cols-2 gap-1">
        <div className="bg-muted/50 flex flex-col gap-4 rounded-md p-4">
          <p className="text-foreground text-sm font-medium">{COMPANY.name}</p>
          <dl className="space-y-3">
            {COMPANY_VALUES.map((value) => (
              <div key={value.label} className="space-y-0.5">
                <dt className="text-foreground text-xs font-medium">
                  {value.label}
                </dt>
                <dd className="text-muted-foreground text-xs leading-relaxed">
                  {value.detail}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-muted-foreground mt-auto flex items-center gap-2 text-xs">
            <span
              className="bg-swiss-red size-2 shrink-0 rounded-full"
              aria-hidden="true"
            />
            {COMPANY.closingLine}
          </p>
        </div>
        <ul>
          {COMPANY_LINKS.map((link) => (
            <FlyoutLink
              key={link.href}
              link={link}
              active={isActive(link.href)}
            />
          ))}
        </ul>
      </div>

      <div className="border-border mt-1 grid grid-cols-2 gap-1 border-t pt-1">
        <NavigationMenuLink
          closeOnClick
          className="px-3 py-2.5"
          render={<a href={`mailto:${CONTACT_EMAIL}`} />}
        >
          <Mail className="size-4" aria-hidden="true" />
          {CONTACT_EMAIL}
        </NavigationMenuLink>
        <NavigationMenuLink
          closeOnClick
          className="px-3 py-2.5"
          render={
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <GitHubIcon className="size-4" />
          Source on GitHub
        </NavigationMenuLink>
      </div>
    </div>
  );
}

function FlyoutHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground px-3 pt-2 pb-1 text-xs font-medium">
      {children}
    </p>
  );
}

function FlyoutLink({ link, active }: { link: NavLink; active: boolean }) {
  return (
    <li>
      <NavigationMenuLink
        closeOnClick
        active={active}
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
