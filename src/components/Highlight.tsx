import type { ReactNode } from "react";

/** Marker-style highlight behind a word in a title. `color` is a variable name in styles.css. */
export function Highlight({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span
      className="relative inline-block px-2"
      style={{ background: `var(--${color})`, color: "var(--highlight-foreground)" }}
    >
      {children}
    </span>
  );
}
