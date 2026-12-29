import { Connect } from "../components/Connect";
import { about, type Entry } from "../content/about";
import type { Lang } from "../lib/i18n";

const pillColors = ["hobby-design", "hobby-code", "hobby-books", "hobby-bees"];

function SkillsMarquee({ skills }: { skills: string[] }) {
  // The second copy makes the loop seamless; it is hidden from screen readers.
  const track = [...skills, ...skills];
  return (
    <div className="marquee-wrapper py-10">
      <div className="marquee">
        <div className="marquee-track">
          {track.map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="skill-pill"
              aria-hidden={i >= skills.length || undefined}
              style={{
                ["--pill-bg" as string]: `var(--${pillColors[(i % skills.length) % pillColors.length]})`,
              }}
            >
              <bdi dir={/[א-ת]/.test(skill) ? "rtl" : "ltr"}>{skill}</bdi>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineSection({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="mt-20">
      <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
      <div className="mt-8 flex flex-col gap-12">
        {entries.map((e) => (
          <div
            key={`${e.year}-${e.title}`}
            className="grid min-w-0 grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-6 md:grid-cols-[120px_minmax(0,1fr)] md:gap-10"
          >
            <div className="text-sm font-medium text-muted-foreground">{e.year}</div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">{e.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {e.org}
                {e.dates ? ` · ${e.dates}` : ""}
              </p>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground/40" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutPage({ lang }: { lang: Lang }) {
  const t = about[lang];
  return (
    <main>
      <SkillsMarquee skills={t.skills} />
      <section className="mx-auto max-w-3xl px-6 pt-8">
        <p className="text-lg leading-relaxed text-foreground/85 sm:text-xl">{t.intro}</p>
      </section>

      <div className="mx-auto max-w-3xl px-6 pb-24">
        {t.timeline.map((section) => (
          <TimelineSection key={section.title} {...section} />
        ))}
      </div>
      <Connect lang={lang} />
    </main>
  );
}
