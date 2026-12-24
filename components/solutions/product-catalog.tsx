"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { GitHubIcon } from "@/components/brand/helvety-mark";
import { PlatformIcons } from "@/components/solutions/platform-icons";
import { ProductPreview } from "@/components/solutions/product-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
  type ProductTourItem,
} from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCatalog({ products }: { products: readonly Product[] }) {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "all" | ProductCategory
  >("all");

  const filtered = React.useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Category filter pills */}
      <div
        role="tablist"
        aria-label="Filter products by category"
        className="flex flex-wrap items-center gap-2"
      >
        {PRODUCT_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.value;
          const count =
            cat.value === "all"
              ? products.length
              : products.filter((p) => p.category === cat.value).length;

          return (
            <button
              key={cat.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.value)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span>{cat.label}</span>
              <span
                className={cn(
                  "font-mono text-xs",
                  active
                    ? "text-primary-foreground/75"
                    : "text-muted-foreground/75"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <Card
            key={product.id}
            className={cn(
              "group hover:border-foreground/25 flex flex-col overflow-hidden py-0 transition-colors",
              product.featured && "md:col-span-2",
              // Next to a full catalog it is as tall as two cards.
              product.featured && selectedCategory === "all" && "lg:row-span-2"
            )}
          >
            <Link
              href={`/solutions/${product.slug}`}
              className="block focus:outline-none"
              tabIndex={-1}
            >
              {product.featured && product.tour ? (
                <FeaturedPreview tour={product.tour} />
              ) : product.tour?.[0] ? (
                <TourPreview item={product.tour[0]} />
              ) : (
                <ProductPreview productId={product.id} />
              )}
            </Link>

            <CardHeader className="pt-5 pb-2">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <Badge variant="secondary" className="font-normal">
                  {product.categoryLabel}
                </Badge>
                <PlatformIcons platforms={product.platformTargets} />
              </div>
              <CardTitle
                className={product.featured ? "text-2xl" : "text-base"}
              >
                <Link
                  href={`/solutions/${product.slug}`}
                  className="hover:underline"
                >
                  {product.name}
                </Link>
              </CardTitle>
              <CardDescription
                className={cn(
                  "pt-1 leading-relaxed",
                  product.featured && "text-base"
                )}
              >
                {product.shortDescription}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col justify-between gap-6 pt-2 pb-4">
              {product.featured && product.tour ? (
                <ul className="border-border grid gap-x-8 gap-y-5 border-t pt-5 sm:grid-cols-2">
                  {product.tour.map((item) => (
                    <li key={item.id} className="space-y-0.5 text-sm">
                      <p className="text-foreground font-medium">
                        {item.label}
                      </p>
                      <p className="text-muted-foreground">{item.heading}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
                <span className="bg-muted rounded px-2 py-0.5 font-mono text-[11px]">
                  Free
                </span>
                <span className="bg-muted rounded px-2 py-0.5 font-mono text-[11px]">
                  AGPL-3.0
                </span>
              </div>
            </CardContent>

            <CardFooter className="border-border flex items-center justify-between gap-2 border-t py-3.5">
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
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
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowRight className="size-3.5" />
                  )}
                </Button>
                <Button
                  size="icon-sm"
                  variant="outline"
                  nativeButton={false}
                  render={
                    <a
                      href={product.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.name} source code on GitHub`}
                    />
                  }
                >
                  <GitHubIcon className="size-3.5" />
                </Button>
              </div>
              <Button
                size="sm"
                variant="ghost"
                nativeButton={false}
                render={<Link href={`/solutions/${product.slug}`} />}
              >
                Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

/** Lead screenshot of a product that is not featured. */
function TourPreview({ item }: { item: ProductTourItem }) {
  return (
    <div className="border-border bg-muted border-b">
      <Image
        src={item.image.src}
        width={item.image.width}
        height={item.image.height}
        alt=""
        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Lead screenshot with the product's other tools below it. */
function FeaturedPreview({ tour }: { tour: readonly ProductTourItem[] }) {
  // Clips do not play here, so a screenshot leads.
  const lead = tour.find((item) => !item.video) ?? tour[0];
  const others = tour.filter((item) => item !== lead);
  if (!lead) return null;
  return (
    <div className="border-border bg-muted border-b">
      <Image
        src={lead.image.src}
        width={lead.image.width}
        height={lead.image.height}
        alt=""
        unoptimized
        preload
        className="block h-auto w-full"
      />
      <div className="border-border bg-border hidden grid-cols-4 gap-px border-t sm:grid">
        {others.map((item) => (
          <Image
            key={item.id}
            src={item.image.src}
            width={item.image.width}
            height={item.image.height}
            alt=""
            unoptimized
            className="block aspect-video size-full object-cover object-top"
          />
        ))}
      </div>
    </div>
  );
}
