import type { ReactNode } from "react";
import { ui } from "../content/ui";
import { dirOf, type Lang } from "../lib/i18n";
import { Connect } from "./Connect";
import { LocalLink } from "./LocalLink";

// Shared building blocks for the in-site project pages.

type Action = { label: string; href: string };
type Person = { name: string; email?: string };

const yasmin: Person = { name: "Yasmin Greenholts", email: "yasmin295g@gmail.com" };
export const ori: Person = { name: "Ori Aharoni", email: "oriaharoni585@gmail.com" };
export const omer: Person = { name: "Omer Barzilay", email: "omerbarzilay1@gmail.com" };
export const tal: Person = { name: "Tal Matania", email: "talmatania6@gmail.com" };
export const mika: Person = { name: "Mika Hadani", email: "mika.hadany@gmail.com" };

export function CaseStudyPage({
  lang,
  title,
  titleLang = "en",
  tile,
  lead,
  actions,
  hero,
  facts,
  partners,
  children,
}: {
  lang: Lang;
  title: { before?: string; highlight: string };
  titleLang?: Lang; // project names are in English unless stated otherwise
  tile: string; // color variable name in styles.css
  lead: string;
  actions: Action[];
  hero: { src: string; alt: string };
  facts: { label: string; value: string }[];
  partners: Person[];
  children: ReactNode;
}) {
  return (
    <>
      <main className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pt-8">
        <LocalLink
          to="/"
          lang={lang}
          hash="work"
          className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
        >
          {ui[lang].caseStudy.back}
        </LocalLink>

        <header className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            <bdi dir={dirOf(titleLang)}>
              {title.before}
              <span className="inline-block px-2" style={{ background: `var(--${tile})` }}>
                {title.highlight}
              </span>
            </bdi>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80 sm:text-xl">{lead}</p>
          <div className="mt-8 flex flex-wrap gap-3 empty:hidden">
            {actions.map((action, i) => (
              <a
                key={action.href}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  i === 0
                    ? "rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                    : "rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                }
              >
                {action.label}
              </a>
            ))}
          </div>
        </header>

        <div className="mt-12 rounded-2xl p-3 sm:p-6" style={{ background: `var(--${tile})` }}>
          <img src={hero.src} alt={hero.alt} className="block h-auto w-full rounded-xl" />
        </div>

        <dl className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 text-base font-medium text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>

        {children}

        {partners.length > 0 && (
          <Section title={ui[lang].caseStudy.creators}>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[yasmin, ...partners].map((p) => (
                <li key={p.name} className="min-w-0">
                  <span className="block font-semibold text-foreground">{p.name}</span>
                  {p.email && (
                    <a
                      href={`mailto:${p.email}`}
                      className="mt-1 block break-words text-sm underline underline-offset-4 hover:text-foreground"
                    >
                      {p.email}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}
      </main>
      <Connect lang={lang} />
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 gap-5 border-t border-border py-12 sm:py-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="min-w-0 space-y-5 text-base leading-relaxed text-foreground/80">
        {children}
      </div>
    </section>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full rounded-xl" />
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export function Steps({
  steps,
  className = "space-y-5",
}: {
  steps: { title: string; text: string }[];
  className?: string;
}) {
  return (
    <ol className={className}>
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3">
          <span className="text-muted-foreground">{i + 1}</span>
          <div>
            <h3 className="font-semibold text-foreground">{s.title}</h3>
            <p className="mt-1">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-foreground underline underline-offset-4"
    >
      {children}
    </a>
  );
}
