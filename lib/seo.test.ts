import { describe, expect, it } from "vitest";

import { COMPANY, SITE_URL } from "./config";
import { getAllProducts } from "./products";
import {
  buildHomeJsonLd,
  buildPageMetadata,
  buildProductCatalogJsonLd,
  buildProductJsonLd,
  buildWebToolJsonLd,
  serializeJsonLd,
} from "./seo";

describe("SEO metadata and JSON-LD builders", () => {
  it("builds canonical, Open Graph, and Twitter metadata for subpages", () => {
    const meta = buildPageMetadata({
      title: "Solutions",
      description: "Catalog description",
      path: "/solutions",
    });
    expect(meta.title).toBe("Solutions");
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/solutions`);
    expect(meta.openGraph?.url).toBe(`${SITE_URL}/solutions`);
    expect(meta.openGraph?.title).toBe(`Solutions | ${COMPANY.shortName}`);
    expect(meta.twitter?.title).toBe(`Solutions | ${COMPANY.shortName}`);
    const image = { url: `${SITE_URL}/opengraph-image` };
    expect(meta.openGraph?.images).toMatchObject([image]);
    expect(meta.twitter?.images).toMatchObject([image]);
  });

  it("builds valid Organization and WebSite JSON-LD for the homepage", () => {
    const jsonLd = buildHomeJsonLd();
    const serialized = serializeJsonLd(jsonLd);
    expect(serialized).toContain(COMPANY.name);
    expect(serialized).toContain(COMPANY.duns);
    expect(serialized).toContain("Organization");
    expect(serialized).toContain("WebSite");
  });

  it("builds SoftwareApplication and BreadcrumbList JSON-LD for every product", () => {
    const products = getAllProducts();
    const catalog = serializeJsonLd(buildProductCatalogJsonLd(products));
    expect(catalog).toContain("CollectionPage");
    expect(catalog).toContain("ItemList");

    for (const product of products) {
      const serialized = serializeJsonLd(buildProductJsonLd(product));
      expect(serialized).toContain("SoftwareApplication");
      expect(serialized).toContain("BreadcrumbList");
      expect(serialized).toContain(product.name);
      expect(serialized).toContain(product.githubUrl);
    }
  });

  it("builds WebApplication JSON-LD and escapes `<` in JSON-LD output", () => {
    const webApp = buildWebToolJsonLd({
      name: "PDF Tools",
      path: "/pdf",
      description: "Local PDF tools <script>",
      featureList: ["Merge PDFs"],
    });
    const serialized = serializeJsonLd(webApp);
    expect(serialized).toContain("WebApplication");
    expect(serialized).not.toContain("<script>");
    expect(serialized).toContain("\\u003cscript>");
  });
});
