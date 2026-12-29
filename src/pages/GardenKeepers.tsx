import { CaseStudyPage, Figure, Section, Steps, TextLink } from "../components/CaseStudy";
import { gardenKeepers } from "../content/garden-keepers";
import type { Lang } from "../lib/i18n";

const GAME_URL = "https://yasmoosh.github.io/gardenKeepersGame/";
const img = (name: string) => `/garden-keepers/${name}.webp`;

export function GardenKeepersPage({ lang }: { lang: Lang }) {
  const t = gardenKeepers[lang];
  return (
    <CaseStudyPage
      lang={lang}
      title={t.title}
      titleLang={lang}
      tile="tile-5"
      lead={t.lead}
      actions={[{ label: t.open, href: GAME_URL }]}
      hero={{ src: img("hero"), alt: t.heroAlt }}
      facts={t.facts}
      partners={[]}
    >
      <Section title={t.challenge.title}>
        <p>{t.challenge.p[0]}</p>
        <p>{t.challenge.p[1]}</p>
      </Section>

      <Section title={t.story.title}>
        <p>{t.story.p[0]}</p>
        <p>{t.story.p[1]}</p>
      </Section>

      <Section title={t.station.title}>
        <Steps steps={t.station.steps} />
        <div className="!mt-10">
          <Figure src={img("station")} {...t.station.figure} />
        </div>
      </Section>

      <Section title={t.ages.title}>
        <p>{t.ages.p}</p>
        <ul className="!mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.ages.groups.map((g) => (
            <li key={g.name} className="rounded-xl bg-foreground/[0.04] p-5">
              <h3 className="font-semibold text-foreground">{g.name}</h3>
              <img
                src={img(g.image)}
                alt={g.alt}
                loading="lazy"
                className="mt-4 block h-auto w-full rounded-lg"
              />
              <ul className="mt-5 list-disc space-y-2 ps-5">
                {g.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.outdoors.title}>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {t.outdoors.points.map((p) => (
            <li key={p.title}>
              <h3 className="font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.ending.title}>
        <p>{t.ending.p[0]}</p>
        <p>{t.ending.p[1]}</p>
        <div className="!mt-8">
          <Figure src={img("certificate")} {...t.ending.figure} />
        </div>
      </Section>

      <Section title={t.tryIt.title}>
        <p>
          {t.tryIt.before}
          <bdi lang="he">{t.tryIt.button}</bdi>
          {t.tryIt.after}
        </p>
        <table className="!my-8 w-full max-w-md border-y border-border text-start">
          <thead>
            <tr className="text-sm text-muted-foreground">
              <th scope="col" className="py-3 pe-4 text-start font-normal">
                {t.tryIt.station}
              </th>
              <th scope="col" className="py-3 text-start font-normal">
                {t.tryIt.code}
              </th>
            </tr>
          </thead>
          <tbody>
            {t.tryIt.codes.map((s) => (
              <tr key={s.code} className="border-t border-border">
                <td className="py-3 pe-4">{s.name}</td>
                <td className="py-3 font-semibold tabular-nums text-foreground">{s.code}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <TextLink href={GAME_URL}>{t.open}</TextLink>
        </p>
      </Section>
    </CaseStudyPage>
  );
}
