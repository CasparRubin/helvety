import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { GitHubIcon, HelvetyLogo } from "@/components/brand/helvety-mark";
import { FeaturedProduct } from "@/components/solutions/featured-product";
import { PlatformIcons } from "@/components/solutions/platform-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroGrid } from "@/components/ui/hero-grid";
import { SwissDivider } from "@/components/ui/swiss-divider";
import { COMPANY, GITHUB_ORG_URL } from "@/lib/config";
import { getFeaturedProduct, PRODUCTS } from "@/lib/products";
import { buildHomeJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  description: `${COMPANY.description}. ${COMPANY.closingLine} Free, open-source desktop apps, local browser tools, and extensions.`,
  path: "/",
});

const VALUES = [
  {
    label: "Private",
    detail: "No accounts, no uploads, no analytics.",
  },
  {
    label: "Simple",
    detail: "Calm, focused interfaces built to get out of your way.",
  },
  {
    label: "Clean",
    detail: "Quality, verifiable open-source code.",
  },
] as const;

export default function HomePage() {
  const featured = getFeaturedProduct();
  const homeJsonLd = serializeJsonLd(buildHomeJsonLd());

  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeJsonLd }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <HeroGrid />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
          <div className="max-w-3xl space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <HelvetyLogo className="border-border/60 h-9 w-auto rounded-md border shadow-2xs sm:h-10" />
              <div className="bg-muted/60 border-border inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
                <span
                  className="bg-swiss-red inline-block size-1.5 rounded-full"
                  aria-hidden="true"
                />
                <span>Made in {COMPANY.country}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">
                  {COMPANY.licenseShort}
                </span>
              </div>
            </div>

            <h1 className="text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Open-source software, engineered in Switzerland.
            </h1>

            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg">
              {COMPANY.description}. Free desktop apps, local browser tools, and
              extensions.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Button
                size="lg"
                nativeButton={false}
                render={
                  <Link
                    href={
                      featured ? `/solutions/${featured.slug}` : "/solutions"
                    }
                  />
                }
              >
                {featured ? featured.name : "Browse Solutions"}
                <ArrowRight className="size-4" />
              </Button>
              {featured ? (
                <Button
                  size="lg"
                  variant="outline"
                  nativeButton={false}
                  render={<Link href="/solutions" />}
                >
                  All Solutions
                </Button>
              ) : null}
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/pdf" />}
              >
                PDF Tools
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/image-editor" />}
              >
                Image Editor
              </Button>
              <Button
                size="lg"
                variant="ghost"
                nativeButton={false}
                render={
                  <a
                    href={GITHUB_ORG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <GitHubIcon className="size-4" />
                GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SwissDivider accent fade />

      {featured ? (
        <>
          <FeaturedProduct product={featured} />
          <SwissDivider fade delayMs={1200} />
        </>
      ) : null}

      {/* Compact Swiss Values Strip */}
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="divide-border grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {VALUES.map((item, idx) => (
              <div
                key={item.label}
                className="py-10 md:px-12 md:py-14 md:first:pl-0 md:last:pr-0"
              >
                <div className="mb-2.5 flex items-baseline gap-2.5">
                  <span className="text-muted-foreground/60 font-mono text-[11px] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-foreground text-sm font-semibold tracking-tight">
                    {item.label}
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SwissDivider direction="rtl" fade delayMs={2500} />

      {/* Editorial Product Directory (distinct from visual Solutions cards) */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-36">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              Index
            </p>
            <h2 className="text-foreground text-2xl font-semibold tracking-tight">
              Software &amp; Extensions
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/solutions" />}
          >
            View all Solutions
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <div className="border-border divide-border divide-y border-y">
          {PRODUCTS.map((product, index) => (
            <div
              key={product.id}
              className="hover:bg-muted/35 grid grid-cols-1 items-center gap-4 px-2 py-7 transition-colors md:grid-cols-12 md:gap-6 md:px-3"
            >
              {/* Index + Name + Tagline */}
              <div className="flex items-start gap-4 md:col-span-6">
                <span className="text-muted-foreground/60 mt-1 shrink-0 font-mono text-xs tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 space-y-1.5">
                  <Link
                    href={`/solutions/${product.slug}`}
                    className="text-foreground text-base font-medium tracking-tight hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="text-muted-foreground text-sm">
                    {product.tagline}
                  </p>
                </div>
              </div>

              {/* Category + Platform */}
              <div className="flex flex-wrap items-center gap-2.5 pl-8 md:col-span-3 md:pl-0">
                <Badge variant="secondary" className="font-normal">
                  {product.categoryLabel}
                </Badge>
                <PlatformIcons platforms={product.platformTargets} />
              </div>

              {/* Direct Actions */}
              <div className="flex items-center gap-2 pl-8 md:col-span-3 md:justify-end md:pl-0">
                <Button
                  size="sm"
                  variant="ghost"
                  nativeButton={false}
                  render={<Link href={`/solutions/${product.slug}`} />}
                >
                  Details
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  nativeButton={false}
                  render={
                    product.primaryAction.external ? (
                      <a
                        href={product.primaryAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    ) : (
                      <Link href={product.primaryAction.href} />
                    )
                  }
                >
                  {product.primaryAction.external ? "Get" : "Open"}
                  {product.primaryAction.external ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowRight className="size-3.5" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
