// Post-build step for static hosting (GitHub Pages).
//
// `vite build` (TanStack Start, SPA mode) emits:
//   dist/client  -> the static site (index.html + hashed assets)
//   dist/server  -> a server bundle only used to prerender the shell (not deployed)
//
// This script flattens dist/client up into ./dist, drops the server bundle, and
// adds the files GitHub Pages needs:
//   - 404.html   : copy of index.html so client-side routes work on hard refresh
//   - .nojekyll  : stop GitHub from stripping files/folders that start with "_"
//   - CNAME      : carried over from the repo root for the custom domain
//
// It deliberately never deletes the ./dist directory itself (only its contents),
// because on Windows an editor/file-watcher can hold a handle on the folder and
// make removing the root fail with EPERM.
import {
  existsSync,
  copyFileSync,
  mkdirSync,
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

const indexHtml = join(dist, "index.html");
if (!existsSync(indexHtml)) {
  throw new Error(`Missing ${indexHtml} after build — SPA shell was not prerendered.`);
}

// SPA fallback: unknown paths (e.g. /about on refresh) get index.html and let
// the client router take over.
copyFileSync(indexHtml, join(dist, "404.html"));

// Give every in-site page its own HTML file, so GitHub Pages serves it with a
// 200 status (not the 404 fallback) and link previews show the right title.
// When you add a route, add it here too.
const SITE = "https://yasmin.greenholts.com";
const pages = [
  {
    path: "about",
    title: "About - Yasmin Greenholts",
    description:
      "Learning Technologies student at HIT with a background in instructional design, training leadership, and development.",
  },
  {
    path: "books",
    title: "Books - Yasmin's Recommendations",
    description: "A curated gallery of books I've read and loved, with personal star ratings.",
  },
  {
    path: "bees",
    title: "Bees - Yasmin Greenholts",
    description:
      "A scrapbook from the hive: photos, clips, and notes on beekeeping and wild pollinators.",
  },
  {
    path: "projects/packet-bistro",
    title: "Packet Bistro - Yasmin Greenholts",
    description:
      "A pixel-art game that teaches the TCP/IP model through a busy restaurant. See how it was designed, from idea to final game.",
    image: "/packet-bistro/preview.png",
  },
  {
    path: "projects/blip",
    title: "Blip - Yasmin Greenholts",
    description:
      "A site that teaches students body language for presentations. See how the design changed through feedback, from first version to final prototype.",
    image: "/blip/preview.png",
  },
  {
    path: "projects/attack-on-kraken",
    title: "Attack on Kraken - Yasmin Greenholts",
    description:
      "A pirate sorting game and the authoring tool that lets teachers fill it with their own content. See how we designed and built both.",
    image: "/attack-on-kraken/preview.jpg",
  },
];

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceTag(html, pattern, tag) {
  if (!pattern.test(html)) throw new Error(`postbuild: ${pattern} not found in index.html`);
  return html.replace(pattern, () => tag);
}

const shell = readFileSync(indexHtml, "utf8");
for (const page of pages) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  let html = shell;
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = replaceTag(
    html,
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${description}"/>`,
  );
  html = replaceTag(
    html,
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${title}"/>`,
  );
  html = replaceTag(
    html,
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${description}"/>`,
  );
  let extra = `<meta property="og:url" content="${SITE}/${page.path}"/>`;
  if (page.image) extra += `<meta property="og:image" content="${SITE}${page.image}"/>`;
  html = replaceTag(html, /<\/head>/, `${extra}</head>`);
  const file = join(dist, `${page.path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

writeFileSync(join(dist, ".nojekyll"), "");

const cname = join(root, "CNAME");
if (existsSync(cname)) {
  copyFileSync(cname, join(dist, "CNAME"));
}

console.log("postbuild: dist/ is ready for GitHub Pages");
