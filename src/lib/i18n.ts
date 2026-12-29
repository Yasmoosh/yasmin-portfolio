import { useRouterState } from "@tanstack/react-router";

export type Lang = "en" | "he";
export type Localized<T> = Record<Lang, T>;

/** In-site paths, always written without the language prefix. */
export type PagePath =
  | "/"
  | "/about"
  | "/books"
  | "/bees"
  | "/projects/made-to-measure"
  | "/projects/garden-keepers"
  | "/projects/packet-bistro"
  | "/projects/blip"
  | "/projects/attack-on-kraken";

export const dirOf = (lang: Lang) => (lang === "he" ? "rtl" : "ltr");

/** "/about" becomes "/he/about" in Hebrew and stays as it is in English. */
export function localizePath(path: string, lang: Lang) {
  if (lang === "en") return path;
  return path === "/" ? "/he" : `/he${path}`;
}

export function splitPath(pathname: string): { lang: Lang; path: string } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/he") return { lang: "he", path: "/" };
  if (clean.startsWith("/he/")) return { lang: "he", path: clean.slice(3) };
  return { lang: "en", path: clean };
}

export function useCurrentPage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return splitPath(pathname);
}
