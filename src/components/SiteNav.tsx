import type { SyntheticEvent } from "react";
import { ui } from "../content/ui";
import { localizePath, useCurrentPage, type PagePath } from "../lib/i18n";
import { LocalLink } from "./LocalLink";
import { ThemeToggle } from "./ThemeToggle";

const linkCls =
  "text-sm tracking-[0.18em] uppercase font-medium text-foreground/80 hover:text-foreground transition-colors rtl:text-base rtl:tracking-normal";
const dropdownCls =
  "block px-4 py-2 text-sm tracking-[0.18em] uppercase font-medium text-foreground/80 hover:text-foreground rtl:text-base rtl:tracking-normal";
const mobileCls =
  "block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.12em] text-foreground/80 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rtl:text-base rtl:tracking-normal";

const closeMenu = (event: SyntheticEvent<HTMLElement>) =>
  event.currentTarget.closest("details")?.removeAttribute("open");

/** Opens the same page in the other language. */
function LanguageLink() {
  const { lang, path } = useCurrentPage();
  const other = lang === "en" ? "he" : "en";
  return (
    <a
      href={localizePath(path, other)}
      lang={other}
      hrefLang={other}
      className="flex h-10 shrink-0 items-center rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {other === "he" ? "עברית" : "English"}
    </a>
  );
}

export function SiteNav() {
  const { lang } = useCurrentPage();
  const t = ui[lang].nav;
  const projectsHref = `${localizePath("/", lang)}#work`;
  const mobileLinks: { to: PagePath; label: string }[] = [
    { to: "/books", label: t.books },
    { to: "/bees", label: t.bees },
    { to: "/about", label: t.about },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-background">
      <nav
        aria-label={t.label}
        className="relative mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-10"
      >
        <LocalLink
          to="/"
          lang={lang}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground min-[400px]:whitespace-nowrap sm:text-sm sm:tracking-[0.18em]"
        >
          Yasmin Greenholts
        </LocalLink>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-10">
          <li>
            <LocalLink to="/" lang={lang} activeOptions={{ exact: true }} className={linkCls}>
              {t.home}
            </LocalLink>
          </li>
          <li>
            <a href={projectsHref} className={linkCls}>
              {t.projects}
            </a>
          </li>
          <li className="group relative">
            <button type="button" className={`${linkCls} inline-flex items-center gap-1`}>
              {t.play}
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                className="transition-transform group-hover:rotate-180"
                aria-hidden="true"
              >
                <path
                  d="M1 3l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="invisible absolute left-1/2 top-full z-20 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="min-w-[140px] rounded-xl border border-border bg-background py-2 shadow-lg">
                <LocalLink
                  to="/books"
                  lang={lang}
                  className={`${dropdownCls} hover:bg-hobby-books/40`}
                >
                  {t.books}
                </LocalLink>
                <LocalLink
                  to="/bees"
                  lang={lang}
                  className={`${dropdownCls} hover:bg-hobby-bees/40`}
                >
                  {t.bees}
                </LocalLink>
              </div>
            </div>
          </li>
          <li>
            <LocalLink to="/about" lang={lang} className={linkCls}>
              {t.about}
            </LocalLink>
          </li>
          <li className="flex items-center gap-2">
            <LanguageLink />
            <ThemeToggle label={ui[lang].darkMode} />
          </li>
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
          <LanguageLink />
          <ThemeToggle label={ui[lang].darkMode} />
          <details className="group relative">
            <summary
              aria-label={t.toggle}
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <ul className="absolute end-0 top-full z-30 mt-3 flex min-w-52 flex-col gap-1 rounded-2xl border border-border bg-background p-2 shadow-xl">
              <li>
                <LocalLink
                  to="/"
                  lang={lang}
                  activeOptions={{ exact: true }}
                  onClick={closeMenu}
                  className={mobileCls}
                >
                  {t.home}
                </LocalLink>
              </li>
              <li>
                <a href={projectsHref} onClick={closeMenu} className={mobileCls}>
                  {t.projects}
                </a>
              </li>
              {mobileLinks.map(({ to, label }) => (
                <li key={to}>
                  <LocalLink to={to} lang={lang} onClick={closeMenu} className={mobileCls}>
                    {label}
                  </LocalLink>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
