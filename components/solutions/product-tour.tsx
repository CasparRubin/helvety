import { ProductMedia } from "@/components/solutions/product-media";
import type { ProductTourItem } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Walks through a product one tool at a time, with real screenshots and clips.
 */
export function ProductTour({ items }: { items: readonly ProductTourItem[] }) {
  return (
    <div className="space-y-16 sm:space-y-24">
      {items.map((item, index) => (
        <section
          key={item.id}
          id={item.id}
          aria-labelledby={`${item.id}-heading`}
          className="grid scroll-mt-20 items-center gap-6 lg:grid-cols-12 lg:gap-12"
        >
          <div
            className={cn(
              "space-y-3 lg:col-span-4",
              index % 2 === 1 && "lg:order-2"
            )}
          >
            <p className="text-muted-foreground font-mono text-xs">
              {item.label}
              {item.note ? ` · ${item.note}` : ""}
            </p>
            <h2
              id={`${item.id}-heading`}
              className="text-foreground text-2xl font-semibold tracking-tight text-balance"
            >
              {item.heading}
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              {item.body}
            </p>
          </div>
          <ProductMedia item={item} className="lg:col-span-8" />
        </section>
      ))}
    </div>
  );
}
