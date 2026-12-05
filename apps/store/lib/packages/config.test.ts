import { describe, expect, it } from "vitest";

import { getPackageInfo } from "./config";

describe("store package config", () => {
  it("exposes only canonical public download package ids", () => {
    const spo = getPackageInfo("spo-explorer");
    expect(spo).toBeDefined();
    expect(spo?.isPublic).toBe(true);
    expect(spo?.version).toBe("2.3.0.0");
    expect(spo?.filename).toBe("helvety-spo-explorer.sppkg");
    expect(spo?.downloadUrl).toBe(
      "https://github.com/Helvety-by-Rubin/SharePoint-Online-Explorer/releases/latest/download/helvety-spo-explorer.sppkg"
    );
    expect(getPackageInfo("power-platform-configurator")).toBeUndefined();
    expect(getPackageInfo("power-automate-editor-preference")).toBeUndefined();
    expect(getPackageInfo("power-automate-force-v3-false")).toBeUndefined();
    expect(
      getPackageInfo("power-automate-editor-version-enforcer")
    ).toBeUndefined();
  });
});
