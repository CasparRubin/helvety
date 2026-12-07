/**
 * Browser blob download helpers with path-safe filename sanitization.
 */

export interface DownloadFilenameLimits {
  readonly maxLength: number;
  readonly defaultName: string;
}

export function sanitizeDownloadFilename(
  filename: string,
  limits: DownloadFilenameLimits
): string {
  let sanitized = filename
    .replace(/[/\\?%*:|"<>]/g, "")
    .replace(/\0/g, "")
    .replace(/[\x00-\x1f\x7f-\x9f]/g, "")
    .trim();

  if (sanitized.length > limits.maxLength) {
    const dotIndex = sanitized.lastIndexOf(".");
    if (dotIndex > 0) {
      const ext = sanitized.slice(dotIndex);
      const name = sanitized.slice(0, dotIndex);
      sanitized =
        name.slice(0, Math.max(0, limits.maxLength - ext.length)) + ext;
    } else {
      sanitized = sanitized.slice(0, limits.maxLength);
    }
  }

  if (!sanitized || sanitized === "." || sanitized === "..") {
    sanitized = limits.defaultName;
  }

  return sanitized;
}

export function downloadBlob(
  blob: Blob,
  filename: string,
  limits: DownloadFilenameLimits,
  cleanupDelay: number = 100
): void {
  const sanitizedFilename = sanitizeDownloadFilename(filename, limits);
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = sanitizedFilename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, cleanupDelay);
}
