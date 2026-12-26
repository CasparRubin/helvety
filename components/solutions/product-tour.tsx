import { ProductMedia } from "@/components/solutions/product-media";
import type { ProductTourItem } from "@/lib/products";

/**
 * Walks through a product one tool at a time, with real screenshots and clips.
 * Every tool is stacked the same way: text first, full-width media below.
 */
export function ProductTour({ items }: { items: readonly ProductTourItem[] }) {
  return (
    <div className="space-y-20 sm:space-y-28">
      {items.map((item, index) => (
        <section
          key={item.id}
          id={item.id}
          aria-labelledby={`${item.id}-heading`}
          className="scroll-mt-20 space-y-8"
        >
          <div className="max-w-2xl space-y-3">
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
          <ProductMedia item={item} priority={index === 0} />
        </section>
      ))}
    </div>
  );
}
