"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { GitHubIcon } from "@/components/brand/helvety-mark";
import { PlatformIcons } from "@/components/solutions/platform-icons";
import { ProductMedia } from "@/components/solutions/product-media";
import { ProductPreview } from "@/components/solutions/product-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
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

      {/* One full-width section per product, all in the same layout */}
      <div className="divide-border divide-y">
        {filtered.map((product, index) => (
          <ProductSection
            key={product.id}
            product={product}
            priority={index === 0}
          />
        ))}
      </div>
    </div>
  );
}

function ProductSection({
  product,
  priority,
}: {
  product: Product;
  priority: boolean;
}) {
  const href = `/solutions/${product.slug}`;
  const headingId = `${product.id}-heading`;
  const lead = product.tour?.[0];

  return (
    <section
      id={product.id}
      aria-labelledby={headingId}
      className="group scroll-mt-20 space-y-8 py-16 first:pt-8 last:pb-8 sm:py-24"
    >
      <div className="max-w-2xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="secondary" className="font-normal">
            {product.categoryLabel}
          </Badge>
          <PlatformIcons platforms={product.platformTargets} />
        </div>
        <h2
          id={headingId}
          className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h2>
        <p className="text-muted-foreground text-base leading-relaxed">
          {product.shortDescription}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button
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
            variant="outline"
            nativeButton={false}
            render={<Link href={href} />}
          >
            Details
          </Button>
          <Button
            size="icon"
            variant="ghost"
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
            <GitHubIcon className="size-4" />
          </Button>
        </div>
      </div>

      {lead ? (
        <ProductMedia item={lead} priority={priority} showLabel />
      ) : (
        <ProductPreview productId={product.id} />
      )}
    </section>
  );
}
