/**
 * Chromium-only APIs for installed web apps that TypeScript's DOM library does
 * not include. All of them are optional: feature-detect before use.
 */

interface LaunchParams {
  readonly files: readonly FileSystemFileHandle[];
}

interface LaunchQueue {
  setConsumer(consumer: (params: LaunchParams) => void): void;
}

interface Navigator {
  /** Web Install API (Chromium 158+): installs the current document's app. */
  install?: () => Promise<unknown>;
}

interface Window {
  /** Launch Handler API: receives files opened from the operating system. */
  readonly launchQueue?: LaunchQueue;
}
