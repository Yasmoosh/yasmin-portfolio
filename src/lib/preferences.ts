import { useSyncExternalStore } from "react";

// Visitor preferences live as attributes on <html> (set before first paint by
// preferencesScript) and are remembered in localStorage.

export type ProjectView = "grid" | "list";

// Runs inline in <head>, so the page never flashes the wrong theme or view.
export const preferencesScript = `(function(){var d=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}};var t=g("theme");d.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches);if(g("project-view")==="list")d.dataset.view="list"})()`;

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
}

function hasSavedTheme() {
  try {
    return localStorage.getItem("theme") !== null;
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-view"],
  });
  // Until the visitor picks a theme, keep following the system setting.
  const system = matchMedia("(prefers-color-scheme: dark)");
  const followSystem = () => {
    if (!hasSavedTheme()) document.documentElement.classList.toggle("dark", system.matches);
  };
  system.addEventListener("change", followSystem);
  return () => {
    observer.disconnect();
    system.removeEventListener("change", followSystem);
  };
}

export function useIsDark() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}

export function setDark(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  save("theme", dark ? "dark" : "light");
}

export function useProjectView(): ProjectView {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.view === "list" ? "list" : "grid"),
    () => "grid",
  );
}

export function setProjectView(view: ProjectView) {
  if (view === "list") document.documentElement.dataset.view = "list";
  else delete document.documentElement.dataset.view;
  save("project-view", view);
}
