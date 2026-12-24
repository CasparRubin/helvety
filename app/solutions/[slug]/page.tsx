import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Scale,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GitHubIcon } from "@/components/brand/helvety-mark";
import { DownloadButtons } from "@/components/solutions/download-buttons";
import { PlatformIcons } from "@/components/solutions/platform-icons";
import { ProductMedia } from "@/components/solutions/product-media";
import { ProductShowcase } from "@/components/solutions/product-showcase";
import { ProductTour } from "@/components/solutions/product-tour";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SwissDivider } from "@/components/ui/swiss-divider";
import { COMPANY } from "@/lib/config";
import { getAllProducts, getProductBySlug, type Product } from "@/lib/products";
import {
  buildPageMetadata,
  buildProductJsonLd,
  serializeJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: "Solution Not Found",
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/solutions/${product.slug}`,
    ...(product.shareImage
      ? {
          shareImage: {
            path: product.shareImage.src,
            alt: product.shareImage.alt,
          },
        }
      : {}),
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const [lead, ...tour] = product.tour ?? [];
  const productJsonLd = serializeJsonLd(buildProductJsonLd(product));

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: productJsonLd }}
      />
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          href="/solutions"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          Back to Solutions
        </Link>
      </nav>

      {/* Product Hero */}
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div
          className={cn("space-y-6", lead ? "lg:col-span-8" : "lg:col-span-6")}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.categoryLabel}</Badge>
            <Badge variant="outline" className="font-mono text-xs font-normal">
              Free
            </Badge>
            <Badge variant="outline" className="font-mono text-xs font-normal">
              {COMPANY.licenseShort}
            </Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed">
              {product.intro}
            </p>
          </div>

          <DownloadButtons product={product} className="pt-1" />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {product.downloads ? null : (
              <Button
                size="lg"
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
                {product.primaryAction.label}
                {product.primaryAction.external ? (
                  <ArrowUpRight className="size-4" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </Button>
            )}

            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href={product.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GitHubIcon className="size-4" />
              Source on GitHub
            </Button>
          </div>

          {/* Quick specs */}
          <div className="border-border grid grid-cols-2 gap-4 border-t pt-6 text-sm">
            <div className="space-y-1.5">
              <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <Monitor className="size-3.5" />
                Platforms
              </div>
              <PlatformIcons platforms={product.platformTargets} showLabels />
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <Scale className="size-3.5" />
                License
              </div>
              <p className="text-foreground font-mono text-xs font-medium">
                {product.license}
              </p>
            </div>
          </div>
        </div>

        {lead ? null : <InteractiveDemo product={product} />}
      </div>

      {lead ? (
        <div className="mt-12 space-y-16 sm:space-y-24">
          <figure id={lead.id} className="scroll-mt-20 space-y-5">
            <ProductMedia item={lead} priority />
            <figcaption className="grid gap-2 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-2 lg:col-span-4">
                <p className="text-muted-foreground font-mono text-xs">
                  {lead.label}
                  {lead.note ? ` · ${lead.note}` : ""}
                </p>
                <h2 className="text-foreground text-2xl font-semibold tracking-tight text-balance">
                  {lead.heading}
                </h2>
              </div>
              <p className="text-muted-foreground text-base leading-relaxed lg:col-span-8 lg:pt-6">
                {lead.body}
              </p>
            </figcaption>
          </figure>
          <ProductTour items={tour} />
        </div>
      ) : null}

      <SwissDivider accent fade className={lead ? "my-16 sm:my-24" : "my-12"} />

      {/* Features & Details */}
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          {/* Key Capabilities: Swiss specification grid */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-foreground text-xl font-semibold tracking-tight">
                Key capabilities
              </h2>
              <span className="text-muted-foreground font-mono text-xs">
                {String(product.features.length).padStart(2, "0")} specs
              </span>
            </div>

            <div className="border-border bg-border grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2">
              {product.features.map((feature, index) => (
                <div
                  key={feature}
                  className="bg-card hover:bg-muted/30 flex items-start gap-3.5 p-4 transition-colors sm:p-5"
                >
                  <span className="text-muted-foreground/60 mt-0.5 shrink-0 font-mono text-[11px] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground text-sm leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
              {product.features.length % 2 === 1 && (
                <div className="bg-card hidden sm:block" aria-hidden="true" />
              )}
            </div>
          </section>

          {/* Narrative Sections */}
          <div className="divide-border border-border divide-y border-t">
            {product.sections.map((section) => (
              <section
                key={section.heading}
                className="space-y-3 py-7 first:pt-7"
              >
                <h2 className="text-foreground text-base font-semibold tracking-tight">
                  {section.heading}
                </h2>
                {section.kind === "paragraph" && section.body && (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {section.body}
                  </p>
                )}
                {section.kind === "bullets" && section.items && (
                  <ul className="space-y-2.5">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="text-muted-foreground flex items-start gap-3 text-sm leading-relaxed"
                      >
                        <span
                          className="bg-foreground/40 mt-2 size-1 shrink-0 rounded-full"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Sidebar: Requirements & Installation */}
        <aside className="space-y-6 lg:col-span-5">
          {lead ? <InteractiveDemo product={product} /> : null}

          {product.installationSteps &&
            product.installationSteps.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Installation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ol className="space-y-4">
                    {product.installationSteps.map((step, index) => (
                      <li key={step.title} className="flex gap-3 text-sm">
                        <span className="bg-muted text-foreground flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium">
                          {index + 1}
                        </span>
                        <div className="space-y-1">
                          <p className="text-foreground font-medium">
                            {step.title}
                          </p>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            )}

          {product.requirements && product.requirements.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-muted-foreground list-disc space-y-1.5 pl-4 text-sm">
                  {product.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Designed for</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {product.targetAudience.map((audience) => (
                <Badge
                  key={audience}
                  variant="secondary"
                  className="font-normal"
                >
                  {audience}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function InteractiveDemo({ product }: { product: Product }) {
  return (
    <div className="space-y-3 lg:col-span-6">
      <div className="border-border overflow-hidden rounded-xl border shadow-xs">
        <ProductShowcase productId={product.id} />
      </div>
      <div className="flex items-center gap-2">
        <Sparkles className="text-swiss-red size-3.5 shrink-0" />
        <p className="text-muted-foreground text-xs">Interactive Demo</p>
      </div>
    </div>
  );
}
