import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { localizePath, type Lang, type PagePath } from "../lib/i18n";

type Props = Omit<ComponentProps<typeof Link>, "to"> & { to: PagePath; lang: Lang };

/** Link to an in-site page that stays in the visitor's language. */
export function LocalLink({ to, lang, ...rest }: Props) {
  // Every page has a route in both languages, so the localized path is always valid.
  return <Link {...(rest as object)} to={localizePath(to, lang) as PagePath} />;
}
