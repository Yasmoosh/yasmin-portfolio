import { CaseStudyPage, Figure, Section, Steps, TextLink, omer } from "../components/CaseStudy";
import { packetBistro } from "../content/packet-bistro";
import type { Lang } from "../lib/i18n";

const GAME_URL = "https://yasmoosh.github.io/TCP-IP-model-game-/";
const CODE_URL = "https://github.com/Yasmoosh/TCP-IP-model-game-";
const img = (name: string) => `/packet-bistro/${name}.png`;

const palette = [
  "#c89b58",
  "#6e411f",
  "#9e978b",
  "#3f1e10",
  "#0a0b10",
  "#29b6f6",
  "#2ecc71",
  "#f39c12",
  "#9b59b6",
  "#e74c3c",
  "#ffd700",
];

export function PacketBistroPage({ lang }: { lang: Lang }) {
  const t = packetBistro[lang];
  return (
    <CaseStudyPage
      lang={lang}
      title={{ before: "Packet ", highlight: "Bistro" }}
      tile="tile-7"
      lead={t.lead}
      actions={[
        { label: t.play, href: GAME_URL },
        { label: t.code, href: CODE_URL },
      ]}
      hero={{ src: img("restaurant-view"), alt: t.heroAlt }}
      facts={t.facts}
      partners={[omer]}
    >
      <Section title={t.challenge.title}>
        <p>{t.challenge.p[0]}</p>
        <p>{t.challenge.p[1]}</p>
      </Section>

      <Section title={t.idea.title}>
        <p>{t.idea.p[0]}</p>
        <p>{t.idea.p[1]}</p>
        <ul className="!mt-8 space-y-3">
          {t.idea.layers.map((l) => (
            <li
              key={l.name}
              className="grid grid-cols-1 gap-1 rounded-xl bg-foreground/[0.04] p-4 sm:grid-cols-[130px_190px_minmax(0,1fr)] sm:items-center sm:gap-4"
            >
              <span className="flex items-center gap-2.5 font-semibold text-foreground">
                <span
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ backgroundColor: l.color }}
                  aria-hidden="true"
                />
                {l.name}
              </span>
              <span className="text-foreground">{l.role}</span>
              <span className="text-sm">{l.idea}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.faults.title}>
        <p>{t.faults.p[0]}</p>
        <ol className="!mt-8 divide-y divide-border">
          {t.faults.stages.map((s, i) => (
            <li
              key={s.concept}
              className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 py-4 sm:grid-cols-[28px_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <span className="text-muted-foreground">{i + 1}</span>
              <span>{s.event}</span>
              <span className="col-start-2 font-semibold text-foreground sm:col-start-3">
                {s.concept}
              </span>
            </li>
          ))}
        </ol>
        <p>{t.faults.p[1]}</p>
      </Section>

      <Section title={t.world.title}>
        <p>{t.world.p}</p>
        <div className="!mt-8 space-y-8">
          <Figure src={img("restaurant-view")} {...t.world.restaurant} />
          <Figure src={img("network-view")} {...t.world.network} />
        </div>
      </Section>

      <Section title={t.visual.title}>
        <p>{t.visual.p[0]}</p>
        <p>{t.visual.p[1]}</p>
        <div
          className="!mt-8 flex h-20 overflow-hidden rounded-xl"
          role="img"
          aria-label={t.visual.paletteAlt}
        >
          {palette.map((c) => (
            <span key={c} className="flex-1" style={{ backgroundColor: c }} />
          ))}
        </div>
      </Section>

      <Section title={t.text.title}>
        <p>{t.text.p}</p>
        <div className="!mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
          <Figure src={img("onboarding-before")} {...t.text.before} />
          <Figure src={img("onboarding-after")} {...t.text.after} />
        </div>
      </Section>

      <Section title={t.ai.title}>
        <p>{t.ai.p}</p>
        <Steps steps={t.ai.steps} className="!mt-8 space-y-6" />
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
