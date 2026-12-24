import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { PlatformIcons } from "@/components/solutions/platform-icons";
import { ProductMedia } from "@/components/solutions/product-media";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/products";

/** Homepage section for the main product: its lead screenshot and its tools. */
export function FeaturedProduct({ product }: { product: Product }) {
  const [lead] = product.tour ?? [];
  if (!lead) return null;
  const href = `/solutions/${product.slug}`;

  return (
    <section
      aria-labelledby="featured-heading"
      className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <PlatformIcons platforms={product.platformTargets} />
          <h2
            id="featured-heading"
            className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {product.name}
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">
            {product.shortDescription}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" nativeButton={false} render={<Link href={href} />}>
            See {product.name}
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={
              <a
                href={product.primaryAction.href}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            {product.primaryAction.label}
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>

      <ProductMedia item={lead} />

      <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
        {product.tour?.map((item) => (
          <li key={item.id}>
            <Link href={`${href}#${item.id}`} className="group block space-y-1">
              <span className="text-foreground text-sm font-medium group-hover:underline">
                {item.label}
              </span>
              <span className="text-muted-foreground block text-sm leading-relaxed">
                {item.heading}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
