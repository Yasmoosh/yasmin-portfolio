import gameImage from "../assets/project-7.png.asset.json";
import {
  CaseStudyPage,
  Figure,
  Section,
  Steps,
  TextLink,
  omer,
  ori,
} from "../components/CaseStudy";
import { kraken } from "../content/attack-on-kraken";
import type { Lang } from "../lib/i18n";

const GAME_URL = "https://triangle.telem-hit.net/2026/AttackOnKraken_YasminOriOmer/";
const img = (name: string) => `/attack-on-kraken/${name}.jpg`;

export function AttackOnKrakenPage({ lang }: { lang: Lang }) {
  const t = kraken[lang];
  return (
    <CaseStudyPage
      lang={lang}
      title={{ before: "Attack on ", highlight: "Kraken" }}
      tile="tile-1"
      lead={t.lead}
      actions={[{ label: t.play, href: GAME_URL }]}
      hero={{ src: gameImage.url, alt: t.heroAlt }}
      facts={t.facts}
      partners={[ori, omer]}
    >
      <Section title={t.challenge.title}>
        <p>{t.challenge.p[0]}</p>
        <p>{t.challenge.p[1]}</p>
      </Section>

      <Section title={t.how.title}>
        <Steps steps={t.how.steps} />
        <p>{t.how.p}</p>
      </Section>

      <Section title={t.editor.title}>
        <p>{t.editor.p[0]}</p>
        <p>{t.editor.p[1]}</p>
        <ul className="!mt-8 divide-y divide-border border-y border-border">
          {t.editor.rules.map((r) => (
            <li key={r.rule} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-2 sm:gap-6">
              <span className="font-semibold text-foreground">{r.rule}</span>
              <span>{r.reason}</span>
            </li>
          ))}
        </ul>
        <p className="!mt-8">{t.editor.after[0]}</p>
        <p>{t.editor.after[1]}</p>
        <div className="!mt-8">
          <Figure src={img("editor")} {...t.editor.figure} />
        </div>
      </Section>

      <Section title={t.connecting.title}>
        <p>{t.connecting.p}</p>
      </Section>

      <Section title={t.deck.title}>
        <p>{t.deck.p[0]}</p>
        <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure src={img("opening-v1")} {...t.deck.openingBefore} />
          <Figure src={img("opening-final")} {...t.deck.openingAfter} />
        </div>
        <p className="!mt-8">{t.deck.p[1]}</p>
        <div className="!mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
          <Figure src={img("deck-v1")} {...t.deck.deckBefore} />
          <Figure src={img("deck-final")} {...t.deck.deckAfter} />
        </div>
      </Section>

      <Section title={t.story.title}>
        <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,1fr)_220px]">
          <p>{t.story.p[0]}</p>
          <img
            src={img("parrot")}
            alt={t.story.parrotAlt}
            loading="lazy"
            className="block h-auto w-full max-w-[220px] rounded-xl"
          />
        </div>
        <p>{t.story.p[1]}</p>
        <div className="!mt-8">
          <Figure src={img("opening-animation")} {...t.story.film} />
        </div>
      </Section>

      <Section title={t.summary.title}>
        <p>{t.summary.p}</p>
        <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure src={img("summary-v1")} {...t.summary.before} />
          <Figure src={img("summary-final")} {...t.summary.after} />
        </div>
      </Section>

      <Section title={t.learned.title}>
        <p>{t.learned.p[0]}</p>
        <p>{t.learned.p[1]}</p>
        <p>
          <TextLink href={GAME_URL}>{t.learned.link}</TextLink>
        </p>
      </Section>
    </CaseStudyPage>
  );
}
