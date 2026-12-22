/**
 * Writes public/sw.js after `next build`: the service worker source plus the
 * list of files this build needs to run the browser tools offline.
 */
import { access, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const UNHASHED_FILES = [
  "/pdf.worker.min.mjs",
  "/icons/helvety-192.png",
  "/icons/helvety-512.png",
];

const cwd = process.cwd();
const staticDir = path.join(cwd, ".next", "static");

const entries = await readdir(staticDir, {
  recursive: true,
  withFileTypes: true,
});
const hashed = entries
  .filter((entry) => entry.isFile() && /\.(css|js|woff2)$/.test(entry.name))
  .map((entry) => path.join(entry.parentPath, entry.name))
  .map((file) => path.relative(staticDir, file).split(path.sep).join("/"))
  .map((file) => `/_next/static/${file}`)
  .sort();

if (hashed.length === 0) {
  throw new Error(`No static assets found in ${staticDir}`);
}
await Promise.all(
  UNHASHED_FILES.map((file) => access(path.join(cwd, "public", file)))
);

const build = {
  id: (await readFile(path.join(cwd, ".next", "BUILD_ID"), "utf8")).trim(),
  hashed,
  unhashed: UNHASHED_FILES,
};
const source = await readFile(
  path.join(cwd, "workers", "tool-service-worker.js"),
  "utf8"
);

await writeFile(
  path.join(cwd, "public", "sw.js"),
  `const BUILD = ${JSON.stringify(build)};\n${source}`
);
console.log(`Generated public/sw.js (${hashed.length} static assets)`);
