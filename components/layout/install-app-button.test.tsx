import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { InstallAppButton } from "@/components/layout/install-app-button";
import { toast } from "@/components/ui/sonner";
import { WEB_TOOLS } from "@/lib/web-tools";

const NAME = "Install PDF Tools as an app";

function setup({
  install,
  standalone = false,
}: {
  install?: () => Promise<unknown>;
  standalone?: boolean;
}) {
  vi.stubGlobal("matchMedia", () => ({
    matches: standalone,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  if (install) {
    Object.defineProperty(navigator, "install", {
      configurable: true,
      value: install,
    });
  }
  render(<InstallAppButton tool={WEB_TOOLS[0]} />);
}

describe("InstallAppButton", () => {
  beforeEach(() => {
    vi.spyOn(toast, "error").mockReturnValue("");
  });

  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "install");
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("is hidden when the browser cannot install apps", () => {
    setup({});
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("is hidden inside the installed app", () => {
    setup({ install: async () => {}, standalone: true });
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("disappears after a successful install", async () => {
    const install = vi.fn(async () => {});
    setup({ install });
    fireEvent.click(screen.getByRole("button", { name: NAME }));
    await waitFor(() => expect(screen.queryByRole("button")).toBeNull());
    expect(install).toHaveBeenCalledOnce();
  });

  it("stays quiet when the user cancels, and reports real failures", async () => {
    const install = vi
      .fn()
      .mockRejectedValueOnce(new DOMException("", "AbortError"))
      .mockRejectedValueOnce(new DOMException("", "DataError"));
    setup({ install });
    const button = screen.getByRole("button", { name: NAME });

    fireEvent.click(button);
    await Promise.resolve();
    expect(toast.error).not.toHaveBeenCalled();

    fireEvent.click(button);
    await waitFor(() => expect(toast.error).toHaveBeenCalledOnce());
    expect(button).toBeInTheDocument();
  });
});
