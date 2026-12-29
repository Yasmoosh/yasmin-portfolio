import {
  CaseStudyPage,
  Figure,
  Section,
  Steps,
  TextLink,
  mika,
  omer,
  ori,
  tal,
} from "../components/CaseStudy";
import { madeToMeasure } from "../content/made-to-measure";
import type { Lang } from "../lib/i18n";

// Set this to the generator's address to show the links to it.
const TOOL_URL: string | null = null;
const img = (name: string) => `/made-to-measure/${name}.jpg`;

export function MadeToMeasurePage({ lang }: { lang: Lang }) {
  const t = madeToMeasure[lang];
  return (
    <CaseStudyPage
      lang={lang}
      title={t.title}
      titleLang={lang}
      tile="tile-3"
      lead={t.lead}
      actions={TOOL_URL ? [{ label: t.open, href: TOOL_URL }] : []}
      hero={{ src: img("mapping"), alt: t.heroAlt }}
      facts={t.facts}
      partners={[ori, omer, tal, mika]}
    >
      <Section title={t.background.title}>
        <p>{t.background.p}</p>
      </Section>

      <Section title={t.challenge.title}>
        <p>{t.challenge.p[0]}</p>
        <p>{t.challenge.p[1]}</p>
      </Section>

      <Section title={t.insight.title}>
        <p>{t.insight.p}</p>
        <ul className="!mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.insight.groups.map((g) => (
            <li key={g.name} className="rounded-xl bg-foreground/[0.04] p-5">
              <h3 className="font-semibold text-foreground">{g.name}</h3>
              <p className="mt-2">{g.need}</p>
              <p className="mt-2 font-medium text-foreground">{g.answer}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.evolution.title}>
        <p>{t.evolution.p}</p>
        <Steps steps={t.evolution.steps} className="!mt-8 space-y-5" />
      </Section>

      <Section title={t.feedback.title}>
        <p>{t.feedback.p}</p>
        <ul className="!mt-8 divide-y divide-border border-y border-border">
          {t.feedback.rows.map((r) => (
            <li key={r.heard} className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-2 sm:gap-6">
              <div>
                <span className="block text-sm text-muted-foreground">{t.feedback.heard}</span>
                <span className="mt-1 block">{r.heard}</span>
              </div>
              <div>
                <span className="block text-sm text-muted-foreground">{t.feedback.changed}</span>
                <span className="mt-1 block font-semibold text-foreground">{r.changed}</span>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.generator.title}>
        <p>{t.generator.p}</p>
        <Steps steps={t.generator.steps} className="!mt-8 space-y-5" />
        <p className="!mt-8">{t.generator.after}</p>
      </Section>

      <Section title={t.learner.title}>
        <p>{t.learner.p[0]}</p>
        <div className="!mt-8">
          <Figure src={img("questions")} {...t.learner.questions} />
        </div>
        <p className="!mt-8">{t.learner.p[1]}</p>
        <div className="!mt-8 space-y-8">
          <Figure src={img("adaptive")} {...t.learner.adaptive} />
          <Figure src={img("scene")} {...t.learner.scene} />
        </div>
      </Section>

      <Section title={t.balance.title}>
        <p>{t.balance.p[0]}</p>
        <p>{t.balance.p[1]}</p>
        <div className="!mt-8">
          <Figure src={img("balance")} {...t.balance.figure} />
        </div>
      </Section>

      <Section title={t.launch.title}>
        <p>{t.launch.p}</p>
        <Steps steps={t.launch.steps} className="!mt-8 space-y-5" />
        <p className="!mt-8">{t.launch.after}</p>
      </Section>

      <Section title={t.learned.title}>
        <p>{t.learned.p[0]}</p>
        <p>{t.learned.p[1]}</p>
        {TOOL_URL && (
          <p>
            <TextLink href={TOOL_URL}>{t.learned.link}</TextLink>
          </p>
        )}
      </Section>
    </CaseStudyPage>
  );
}
