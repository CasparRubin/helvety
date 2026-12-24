/**
 * Canonical company, brand, URL, and licensing constants for helvety.com.
 */

export const SITE_URL = "https://helvety.com" as const;
export const CONTACT_EMAIL = "contact@helvety.com" as const;
export const GITHUB_ORG_URL = "https://github.com/Helvety-by-Rubin" as const;
export const HELVETY_REPO_URL =
  "https://github.com/CasparRubin/helvety" as const;

export const COMPANY = {
  name: "Helvety by Rubin",
  shortName: "Helvety",
  legalForm: "Einzelunternehmen",
  uid: "CHE-356.266.592",
  referenceNumber: "CH-270.1.021.985-7",
  duns: "48-102-4122",
  country: "Switzerland",
  description:
    "Swiss Software Engineering - Applications, Extensions and Process Automation",
  closingLine: "Engineered, Designed & Made in Switzerland.",
  valuesTagline: "private · simple · clean",
  copyright: "Copyright (C) 2026 Helvety by Rubin",
  licenseSpdx: "AGPL-3.0-or-later",
  licenseShort: "AGPL-3.0",
  licenseLegalName:
    "GNU Affero General Public License version 3 (AGPL-3.0) or later",
} as const;

/** Where the Services are offered. Keep it in line with the markets chosen in third-party stores. */
export const SERVICE_AREA = {
  offered:
    "Switzerland, the United States, Canada, Australia, New Zealand, Japan, and Singapore",
  notOffered:
    "the European Union, the European Economic Area (EU/EEA), or the United Kingdom",
} as const;

/** What "private · simple · clean" means in practice. */
export const COMPANY_VALUES = [
  {
    label: "Private",
    detail: "No accounts, no uploads, no analytics.",
  },
  {
    label: "Simple",
    detail: "Calm, focused interfaces built to get out of your way.",
  },
  {
    label: "Clean",
    detail: "Quality, verifiable open-source code.",
  },
] as const;

/** Canonical Power Platform Configurator copy (synced with extension manifest). */
export const POWER_PLATFORM_CONFIGURATOR = {
  chromeWebStoreUrl:
    "https://chromewebstore.google.com/detail/power-platform-configurat/mdneakhceachnimmejciaehnfjfabang",
  publicSummary:
    "Choose classic or new designer for Power Automate flow/run URLs. Control survey flags. Reveal or enable Power Apps form elements.",
  solutionCardSuffix:
    "Power Automate: choose Classic Designer, New Designer, or Paused; Hide sets v3survey=false on rewrites, while Show only normalizes an existing parameter. Power Apps: reveal hidden tabs, sections, and controls or enable disabled controls on supported model-driven record forms.",
  seoDescription:
    "Choose a Power Automate flow/run designer and survey behavior. Reveal hidden elements or enable disabled controls on model-driven Power Apps forms.",
} as const;

/** Shared file limits for browser tools. */
export const PDF_FILE_SIZE_LIMIT_BYTES = 100 * 1024 * 1024;
export const PDF_MAX_OPEN_FILES = 20;
export const PDF_MAX_PAGES_PER_FILE = 200;
export const PDF_WORKSPACE_LIMITS_COPY =
  "up to 100 MB per file, 20 open files, 200 pages per file";

export const IMAGE_FILE_SIZE_LIMIT_BYTES = 25 * 1024 * 1024;
export const IMAGE_FILE_SIZE_LIMIT_COPY = "up to 25 MB";
