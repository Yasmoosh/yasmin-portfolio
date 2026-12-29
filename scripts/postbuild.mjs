// Post-build step for static hosting (GitHub Pages).
//
// `vite build` (TanStack Start, prerendered) emits:
//   dist/client  -> the static site (index.html + hashed assets)
//   dist/server  -> a server bundle only used to prerender the pages (not deployed)
//
// This script flattens dist/client up into ./dist, drops the server bundle, and
// adds the files GitHub Pages needs:
//   - he/index.html : the Hebrew home page, next to its he/ folder
//   - .nojekyll  : stop GitHub from stripping files/folders that start with "_"
//   - CNAME      : carried over from the repo root for the custom domain
//
// It deliberately never deletes the ./dist directory itself (only its contents),
// because on Windows an editor/file-watcher can hold a handle on the folder and
// make removing the root fail with EPERM.
import {
  existsSync,
  copyFileSync,
  readFileSync,
  writeFileSync,
  renameSync,
  rmSync,
  readdirSync,
} from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const client = join(dist, "client");
const server = join(dist, "server");

if (!existsSync(client)) {
  throw new Error(`Expected build output at ${client}. Did "vite build" run first?`);
}

// Retry helper: Windows file locks (editor/indexer) can make fs ops fail
// transiently with EPERM/EBUSY. A couple of short synchronous retries clears it.
function withRetry(fn) {
  for (let attempt = 0; ; attempt++) {
    try {
      return fn();
    } catch (err) {
      if (attempt >= 5 || !["EPERM", "EBUSY", "ENOTEMPTY"].includes(err.code)) throw err;
      const until = Date.now() + 100;
      while (Date.now() < until) {} // brief synchronous back-off
    }
  }
}

// Move each top-level entry of dist/client up into dist/, replacing any existing.
for (const name of readdirSync(client)) {
  const to = join(dist, name);
  withRetry(() => rmSync(to, { recursive: true, force: true }));
  withRetry(() => renameSync(join(client, name), to));
}

// Drop the now-empty client dir and the (undeployed) server bundle.
withRetry(() => rmSync(client, { recursive: true, force: true }));
withRetry(() => rmSync(server, { recursive: true, force: true }));

// "/he" shares its name with the he/ folder, so it needs an index.html inside it too.
copyFileSync(join(dist, "he.html"), join(dist, "he", "index.html"));

// Fail the deployment rather than publish a page without its language or link preview.
const pages = readdirSync(dist, { recursive: true })
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => file.endsWith(".html") && file !== "404.html");
for (const page of pages) {
  const html = readFileSync(join(dist, page), "utf8");
  const lang = page === "he.html" || page.startsWith("he/") ? "he" : "en";
  const required = [`lang="${lang}"`, "og:image", "og:url", "hrefLang"];
  for (const text of required) {
    if (!html.toLowerCase().includes(text.toLowerCase())) {
      throw new Error(`postbuild: ${page} is missing ${text}`);
    }
  }
}
if (!existsSync(join(dist, "404.html"))) throw new Error("postbuild: 404.html was not generated");

writeFileSync(join(dist, ".nojekyll"), "");

const cname = join(root, "CNAME");
if (existsSync(cname)) {
  copyFileSync(cname, join(dist, "CNAME"));
}

console.log("postbuild: dist/ is ready for GitHub Pages");
