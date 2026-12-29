import homeImage from "../assets/project-5.png.asset.json";
import {
  CaseStudyPage,
  Figure,
  Section,
  Steps,
  TextLink,
  omer,
  ori,
} from "../components/CaseStudy";
import { blip } from "../content/blip";
import type { Lang } from "../lib/i18n";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/GrDRhGlJ96MXBc2eOAj53v/Blip?page-id=1915%3A15269&node-id=1915-19663&viewport=1595%2C-634%2C0.03&t=b6oryNdMyQIYYKzW-1&scaling=scale-down&content-scaling=fixed";
const img = (name: string) => `/blip/${name}.png`;

export function BlipPage({ lang }: { lang: Lang }) {
  const t = blip[lang];
  return (
    <CaseStudyPage
      lang={lang}
      title={{ highlight: "Blip" }}
      tile="tile-6"
      lead={t.lead}
      actions={[{ label: t.open, href: PROTOTYPE_URL }]}
      hero={{ src: homeImage.url, alt: t.heroAlt }}
      facts={t.facts}
      partners={[ori, omer]}
    >
      <Section title={t.challenge.title}>
        <p>{t.challenge.p[0]}</p>
        <p>{t.challenge.p[1]}</p>
      </Section>

      <Section title={t.path.title}>
        <p>{t.path.p}</p>
        <Steps steps={t.path.steps} className="!mt-8 space-y-5" />
      </Section>

      <Section title={t.guide.title}>
        <p>{t.guide.p[0]}</p>
        <p>{t.guide.p[1]}</p>
        <div className="!mt-8">
          <Figure src={img("tips-final")} {...t.guide.figure} />
        </div>
      </Section>

      <Section title={t.quiz.title}>
        <p>{t.quiz.p[0]}</p>
        <p>{t.quiz.p[1]}</p>
        <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure src={img("quiz-v1")} {...t.quiz.v1} />
          <Figure src={img("quiz-v2")} {...t.quiz.v2} />
        </div>
        <p className="!mt-8">{t.quiz.p[2]}</p>
        <Figure src={img("quiz-final")} {...t.quiz.final} />
      </Section>

      <Section title={t.principles.title}>
        <p>{t.principles.p[0]}</p>
        <p>{t.principles.p[1]}</p>
        <div className="!mt-8 space-y-8">
          <Figure src={img("principles-hover")} {...t.principles.final} />
          <div className="sm:max-w-[50%]">
            <Figure src={img("principles-v1")} {...t.principles.v1} />
          </div>
        </div>
      </Section>

      <Section title={t.visual.title}>
        <p>{t.visual.p[0]}</p>
        <ul className="!mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.visual.colors.map((c) => (
            <li key={c.hex}>
              <span
                className="block h-20 rounded-xl"
                style={{ backgroundColor: c.hex }}
                aria-hidden="true"
              />
              <span className="mt-3 block font-semibold text-foreground">{c.name}</span>
              <span className="block text-sm">{c.use}</span>
            </li>
          ))}
        </ul>
        <p className="!mt-8">{t.visual.p[1]}</p>
        <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure src={img("tips-v1")} {...t.visual.before} />
          <Figure src={img("tips-final")} {...t.visual.after} />
        </div>
      </Section>

      <Section title={t.everyone.title}>
        <ul className="list-disc space-y-3 ps-5">
          {t.everyone.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.learned.title}>
        <p>{t.learned.p[0]}</p>
        <p>{t.learned.p[1]}</p>
        <p>
          <TextLink href={PROTOTYPE_URL}>{t.learned.link}</TextLink>
        </p>
      </Section>
    </CaseStudyPage>
  );
}
