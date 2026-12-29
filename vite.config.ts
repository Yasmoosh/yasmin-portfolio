// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Prerender every page in both languages to its own static HTML file, so
    // GitHub Pages can serve it and link previews read the right language.
    // New pages are found by following the links on the site.
    pages: [{ path: "/" }, { path: "/he" }],
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoSubfolderIndex: false,
      filter: ({ path }: { path: string }) => !path.includes("#"),
    },
    // Unknown addresses get an empty shell (404.html) and the client router
    // shows the "page not found" screen in the right language.
    spa: {
      enabled: true,
      maskPath: "/?shell",
      prerender: { outputPath: "/404" },
    },
  },
  // Skip the Nitro server bundle entirely. Without it, TanStack Start uses its
  // native Vite output layout (dist/client + dist/server), which the SPA shell
  // prerenderer needs. A postbuild step lifts dist/client up to ./dist.
  nitro: false,
});
