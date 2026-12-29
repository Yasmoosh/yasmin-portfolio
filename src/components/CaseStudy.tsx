import type { ReactNode } from "react";

// Shared building blocks for the in-site project pages.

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

type Person = { name: string; email: string };

const yasmin: Person = { name: "Yasmin Greenholts", email: "yasmin295g@gmail.com" };
export const ori: Person = { name: "Ori Aharoni", email: "oriaharoni585@gmail.com" };
export const omer: Person = { name: "Omer Barzilay", email: "omerbarzilay1@gmail.com" };

export function Creators({ partners }: { partners: Person[] }) {
  return (
    <Section title="Project creators">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[yasmin, ...partners].map((p) => (
          <li key={p.email} className="min-w-0">
            <span className="block font-semibold text-foreground">{p.name}</span>
            <a
              href={`mailto:${p.email}`}
              className="mt-1 block break-words text-sm underline underline-offset-4 hover:text-foreground"
            >
              {p.email}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
