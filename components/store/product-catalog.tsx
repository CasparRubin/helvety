"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { GitHubIcon } from "@/components/brand/helvety-mark";
import { ProductPreview } from "@/components/store/product-preview";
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
            className="group hover:border-foreground/25 flex flex-col overflow-hidden py-0 transition-colors"
          >
            <Link
              href={`/store/products/${product.slug}`}
              className="block focus:outline-none"
              tabIndex={-1}
            >
              <ProductPreview productId={product.id} />
            </Link>

            <CardHeader className="pt-5 pb-2">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <Badge variant="secondary" className="font-normal">
                  {product.categoryLabel}
                </Badge>
                <span className="text-muted-foreground font-mono text-[11px]">
                  {product.runsOn}
                </span>
              </div>
              <CardTitle className="text-base">
                <Link
                  href={`/store/products/${product.slug}`}
                  className="hover:underline"
                >
                  {product.name}
                </Link>
              </CardTitle>
              <CardDescription className="pt-1 leading-relaxed">
                {product.shortDescription}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 pt-2 pb-4">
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
                render={<Link href={`/store/products/${product.slug}`} />}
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
