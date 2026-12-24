import type { Metadata } from "next";

import {
  COMPANY,
  CONTACT_EMAIL,
  GITHUB_ORG_URL,
  HELVETY_REPO_URL,
  SITE_URL,
} from "./config";
import type { Product, ProductCategory } from "./products";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
/** Page-level Open Graph data replaces the root image file, so every page names it. */
const SHARE_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${COMPANY.shortName} - ${COMPANY.description}`,
};
const AGPL_LICENSE_URL = "https://www.gnu.org/licenses/agpl-3.0.html";

export interface PageMetadataOptions {
  title?: string;
  description: string;
  path: string;
  /** Web app manifest, for pages that install as their own app. */
  manifest?: string;
  /** Site path of a 1200 x 630 image that replaces the default share image. */
  shareImage?: { path: string; alt: string };
}

/**
 * Builds consistent canonical, Open Graph, and Twitter metadata for a route.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  manifest,
  shareImage,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonical = `${SITE_URL}${normalizedPath}`;
  const image = shareImage
    ? {
        ...SHARE_IMAGE,
        url: `${SITE_URL}${shareImage.path}`,
        alt: shareImage.alt,
      }
    : SHARE_IMAGE;
  const fullTitle = title
    ? `${title} | ${COMPANY.shortName}`
    : `${COMPANY.shortName} | ${COMPANY.description}`;

  return {
    ...(title ? { title } : {}),
    description,
    ...(manifest ? { manifest } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: COMPANY.shortName,
      url: canonical,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/**
 * Safely serializes JSON-LD for inline script tags by escaping `<`.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getSchemaApplicationCategory(category: ProductCategory): string {
  switch (category) {
    case "desktop":
      return "UtilitiesApplication";
    case "web-app":
      return "UtilitiesApplication";
    case "extension":
      return "BrowserApplication";
    case "microsoft-365":
      return "BusinessApplication";
  }
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: COMPANY.name,
        alternateName: COMPANY.shortName,
        url: SITE_URL,
        logo: `${SITE_URL}/helvety_identifier.png`,
        email: CONTACT_EMAIL,
        description: COMPANY.description,
        duns: COMPANY.duns,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Basel",
          addressCountry: "CH",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: CONTACT_EMAIL,
          contactType: "customer support",
        },
        sameAs: [GITHUB_ORG_URL, HELVETY_REPO_URL],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: COMPANY.shortName,
        url: SITE_URL,
        description: `${COMPANY.description}. ${COMPANY.closingLine}`,
        inLanguage: "en",
        publisher: {
          "@id": ORGANIZATION_ID,
        },
      },
    ],
  };
}

export function buildProductCatalogJsonLd(
  products: readonly Product[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/solutions#webpage`,
        url: `${SITE_URL}/solutions`,
        name: `Solutions | ${COMPANY.shortName}`,
        description: `Open-source desktop apps, browser tools, and extensions by ${COMPANY.name}. ${COMPANY.closingLine}`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: products.length,
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: `${SITE_URL}/solutions/${product.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: COMPANY.shortName,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Solutions",
            item: `${SITE_URL}/solutions`,
          },
        ],
      },
    ],
  };
}

export function buildProductJsonLd(product: Product): Record<string, unknown> {
  const productUrl = `${SITE_URL}/solutions/${product.slug}`;
  const actionUrl = product.primaryAction.external
    ? product.primaryAction.href
    : `${SITE_URL}${product.primaryAction.href}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${productUrl}#software`,
        name: product.name,
        description: product.shortDescription,
        url: productUrl,
        applicationCategory: getSchemaApplicationCategory(product.category),
        operatingSystem: product.platforms.join(", "),
        datePublished: product.releaseDate,
        license: AGPL_LICENSE_URL,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "CHF",
        },
        author: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: COMPANY.name,
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: COMPANY.name,
          url: SITE_URL,
        },
        ...(product.primaryAction.external
          ? { downloadUrl: actionUrl }
          : { installUrl: actionUrl }),
        sameAs: [product.githubUrl],
        featureList: product.features,
        ...(product.tour
          ? {
              screenshot: product.tour.map(
                (item) => `${SITE_URL}${item.image.src}`
              ),
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: COMPANY.shortName,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Solutions",
            item: `${SITE_URL}/solutions`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: productUrl,
          },
        ],
      },
    ],
  };
}

export function buildWebToolJsonLd({
  name,
  path,
  description,
  featureList,
}: {
  name: string;
  path: string;
  description: string;
  featureList: readonly string[];
}): Record<string, unknown> {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name,
    url,
    description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and a modern web browser.",
    license: AGPL_LICENSE_URL,
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CHF",
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: COMPANY.name,
      url: SITE_URL,
    },
    featureList: [...featureList],
  };
}
