import { LayoutGrid, List } from "lucide-react";
import type { ReactNode } from "react";
import { Connect } from "../components/Connect";
import { Highlight } from "../components/Highlight";
import { LocalLink } from "../components/LocalLink";
import { home, projects, type Project } from "../content/home";
import type { Lang } from "../lib/i18n";
import { setProjectView, useProjectView } from "../lib/preferences";

function Hobby({ children, color }: { children: ReactNode; color: string }) {
  return (
    <span className="hobby" style={{ ["--hobby-bg" as string]: `var(--${color})` }}>
      {children}
    </span>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const t = home[lang].hero;
  return (
    <section className="mx-auto max-w-6xl px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-6">
      <h1 className="text-[1.875rem] font-semibold leading-[1.2] tracking-tight text-foreground sm:text-4xl sm:leading-[1.25] md:text-[2.75rem]">
        <span className="block">
          {t.greeting} <Highlight color="marker-yellow">{t.name}</Highlight>
        </span>
        <span className="mt-1 block">
          {t.before}
          {/* Punctuation and the Hebrew "and" stay on the same line as their word */}
          <span className="whitespace-nowrap">
            <Hobby color="hobby-design">{t.design}</Hobby>
            <span className="ms-[0.07em]">,</span>
          </span>{" "}
          <span className="whitespace-nowrap">
            <Hobby color="hobby-code">{t.code}</Hobby>
            <span className="ms-[0.07em]">,</span>
          </span>{" "}
          <span className="whitespace-nowrap">
            <Hobby color="hobby-books">{t.books}</Hobby>
            {t.comma && <span className="ms-[0.07em]">{t.comma}</span>}
          </span>{" "}
          <span className="whitespace-nowrap">
            <span className="me-[0.04em]">{t.and}</span>
            <Hobby color="hobby-bees">{t.bees}</Hobby>
            <span className="ms-[0.07em]">.</span>
          </span>
        </span>
      </h1>
    </section>
  );
}

function Intro({ lang }: { lang: Lang }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 pb-8 text-start sm:px-6 sm:pb-9">
      <p className="max-w-3xl text-base leading-relaxed text-foreground/80 sm:text-lg rtl:lg:max-w-none rtl:lg:max-xl:text-base">
        {home[lang].intro}
      </p>
    </section>
  );
}

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = home[lang];
  const badge = project.page ? t.caseStudy : project.href ? null : t.comingSoon;

  // One markup for both views. The `list:` classes apply when <html data-view="list">.
  // In list view the thumbnail comes first: left of the text in English, right of it in Hebrew.
  const inner = (
    <div
      style={{ ["--tile" as string]: `var(--${project.tile})` }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-(--tile) p-5 transition duration-300 hover:-translate-y-1 list:flex-row list:items-center list:gap-4 list:bg-transparent list:px-2 list:py-3 list:hover:translate-y-0 list:hover:bg-accent sm:list:gap-6"
    >
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-foreground/5 list:mb-0 list:w-20 list:shrink-0 list:rounded-lg list:bg-(--tile) list:p-1 sm:list:w-24">
        {project.image && (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 list:rounded-md list:group-hover:scale-100"
          />
        )}
        {badge && (
          <span className="absolute end-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-semibold text-foreground shadow-sm list:hidden">
            {badge}
          </span>
        )}
      </div>
      <div className="min-w-0 list:flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-foreground list:text-base">
            <bdi>{project.title[lang]}</bdi>
          </h3>
          {badge && (
            <span className="hidden rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-foreground list:inline">
              {badge}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80 list:mt-1 list:leading-snug">
          {project.subtitle[lang]}
        </p>
      </div>
    </div>
  );

  const linkCls =
    "block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  if (project.page) {
    return (
      <LocalLink to={project.page} lang={lang} className={linkCls}>
        {inner}
      </LocalLink>
    );
  }

  if (!project.href) return inner;

  return (
    <a href={project.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {inner}
    </a>
  );
}

function ViewToggle({ lang }: { lang: Lang }) {
  const t = home[lang].view;
  const view = useProjectView();
  const options = [
    { value: "grid", label: t.grid, Icon: LayoutGrid },
    { value: "list", label: t.list, Icon: List },
  ] as const;
  return (
    <div
      role="group"
      aria-label={t.label}
      className="flex shrink-0 gap-1 rounded-full border border-border p-1"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          title={label}
          aria-pressed={view === value}
          onClick={() => setProjectView(value)}
          className="flex h-8 w-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
        >
          <Icon className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function Work({ lang }: { lang: Lang }) {
  const t = home[lang];
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground rtl:text-base rtl:tracking-normal">
            {t.projectsTitle}
          </h2>
          <span className="text-sm text-muted-foreground">{t.years}</span>
        </div>
        <ViewToggle lang={lang} />
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 list:grid-cols-1 list:gap-0 list:divide-y list:divide-border list:border-y list:border-border">
        {projects.map((p) => (
          <li key={p.title.en}>
            <ProjectCard project={p} lang={lang} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <main>
      <Hero lang={lang} />
      <Intro lang={lang} />
      <Work lang={lang} />
      <Connect lang={lang} />
    </main>
  );
}
