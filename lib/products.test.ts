import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { COMPANY, CONTACT_EMAIL, POWER_PLATFORM_CONFIGURATOR } from "./config";
import {
  getAllProducts,
  getFeaturedProduct,
  getProductBySlug,
} from "./products";

describe("Helvety product catalog", () => {
  it("exposes all six core Helvety products", () => {
    const products = getAllProducts();
    expect(products).toHaveLength(6);
    expect(products.map((p) => p.slug)).toEqual([
      "helvety-screen-tools",
      "maguna",
      "helvety-image-editor",
      "helvety-pdf",
      "helvety-power-platform-configurator",
      "helvety-spo-explorer",
    ]);
  });

  it("resolves products by slug", () => {
    expect(getProductBySlug("helvety-pdf")?.name).toBe("PDF Tools");
    expect(getProductBySlug("maguna")?.name).toBe("Maguna");
    expect(getProductBySlug("non-existent")).toBeUndefined();
  });

  it("keeps canonical company and Power Platform copy intact", () => {
    expect(COMPANY.name).toBe("Helvety by Rubin");
    expect(COMPANY.uid).toBe("CHE-356.266.592");
    expect(CONTACT_EMAIL).toBe("contact@helvety.com");
    expect(
      POWER_PLATFORM_CONFIGURATOR.publicSummary.length
    ).toBeLessThanOrEqual(132);
  });

  it("never uses em-dashes in public product or company copy", () => {
    const serialized = JSON.stringify({
      company: COMPANY,
      products: getAllProducts(),
    });
    expect(serialized).not.toContain("\u2014");
  });

  it("features Screen Tools only", () => {
    expect(getAllProducts().filter((p) => p.featured)).toHaveLength(1);
    const featured = getFeaturedProduct();
    expect(featured?.slug).toBe("helvety-screen-tools");
    expect(featured?.tour?.length).toBeGreaterThan(1);
  });

  it("has every tour file in place", () => {
    const files = getAllProducts()
      .flatMap((product) => [
        product.shareImage?.src,
        ...(product.tour ?? []).flatMap((item) => [
          item.image.src,
          item.video,
          item.art?.src,
        ]),
      ])
      .filter((file) => file !== undefined);
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(
        true
      );
    }
  });

  it("declares at least one unified platform target for every product", () => {
    for (const product of getAllProducts()) {
      expect(product.platformTargets.length).toBeGreaterThan(0);
    }
  });
});
