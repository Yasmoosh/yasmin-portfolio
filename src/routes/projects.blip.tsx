import { createFileRoute, Link } from "@tanstack/react-router";
import homeImage from "../assets/project-5.png.asset.json";
import { Creators, Figure, Section, ori, omer } from "../components/CaseStudy";
import { Connect } from "../components/Connect";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/GrDRhGlJ96MXBc2eOAj53v/Blip?page-id=1915%3A15269&node-id=1915-19663&viewport=1595%2C-634%2C0.03&t=b6oryNdMyQIYYKzW-1&scaling=scale-down&content-scaling=fixed";

export const Route = createFileRoute("/projects/blip")({
  head: () => ({
    meta: [
      { title: "Blip - Yasmin Greenholts" },
      {
        name: "description",
        content:
          "How we designed Blip, an interactive site that teaches students body language for presentations.",
      },
      { property: "og:title", content: "Blip - design case study" },
      {
        property: "og:description",
        content: "UX decisions, visual design and iterations behind a body-language learning site.",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: BlipPage,
});

const facts = [
  { label: "Audience", value: "University students aged 20–30" },
  { label: "Format", value: "Interactive website prototype in Hebrew" },
  { label: "Team", value: "Three-person course project" },
  { label: "Tools", value: "Figma" },
];

const journey = [
  { title: "See why it matters", text: "A short video shows the difference body language makes." },
  {
    title: "Check yourself",
    text: "Five questions about confidence and knowledge, each with a personal response.",
  },
  {
    title: "Learn the principles",
    text: "Six basics of body language, each with its own short video.",
  },
  {
    title: "Get practical tips",
    text: "Quick advice for presenting, and flip cards for handling fear and pressure.",
  },
  {
    title: "Take it with you",
    text: "A preparation checklist and a feedback form to download and use in real life.",
  },
];

const colors = [
  { hex: "#191144", name: "Navy", use: "Serious and trustworthy" },
  { hex: "#6159d4", name: "Purple", use: "Stars and highlights" },
  { hex: "#ecebf9", name: "Lavender", use: "Calm background" },
  { hex: "#ff3366", name: "Pink-red", use: "Where you are, what you chose" },
];

function BlipPage() {
  return (
    <>
      <main className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pt-8">
        <Link
          to="/"
          hash="work"
          className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
        >
          ← All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            <span className="inline-block px-2" style={{ background: "var(--tile-6)" }}>
              Blip
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80 sm:text-xl">
            An interactive site that helps students use body language with confidence when they
            present. The name stands for Body Language In Presentation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85"
            >
              Open the prototype
            </a>
          </div>
        </header>

        <div className="mt-12 rounded-2xl bg-tile-6 p-3 sm:p-6">
          <img
            src={homeImage.url}
            alt="Blip home page: the site's guide next to the headline, on a navy background"
            className="block h-auto w-full rounded-xl"
          />
        </div>

        <dl className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 text-base font-medium text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>

        <Section title="The challenge">
          <p>
            Presentations are a regular part of a degree, and for many students they are also a
            source of stress. Some have never presented before, others have only basic experience,
            and the grade makes the pressure worse.
          </p>
          <p>
            We wanted to give them simple, visual tools they could use right away, in a place that
            feels supportive and not like another lecture.
          </p>
        </Section>

        <Section title="The learning path">
          <p>The site moves from motivation to practice, one step at a time:</p>
          <ol className="!mt-8 space-y-5">
            {journey.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3">
                <span className="text-muted-foreground">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-1">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="A guide who shows it">
          <p>
            A site about body language should use body language. One presenter appears on almost
            every page, and his pose always matches the message: pointing, encouraging, thinking,
            reacting to your answer.
          </p>
          <p>
            His replies appear in speech bubbles, so feedback feels like it comes from a person. The
            typography follows the same idea: handwriting for a friendly, informal tone, and a clean
            typeface for instructions and explanations.
          </p>
          <div className="!mt-8">
            <Figure
              src="/blip/tips-final.png"
              alt="Tips page: eight illustrated buttons and the guide answering in a speech bubble"
              caption="Choosing a tip changes what the guide says"
            />
          </div>
        </Section>

        <Section title="Rethinking the quiz">
          <p>
            The self-check went through three versions. The first used heavy round emojis that
            didn't fit the site, and the question disappeared once feedback arrived, so users had to
            remember what they were asked.
          </p>
          <p>
            Next we tried a slider. It looked cleaner, and the question stayed visible next to the
            answer, but we couldn't link the slider's position to the right response in the
            prototype.
          </p>
          <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Figure
              src="/blip/quiz-v1.png"
              alt="First quiz version with large round emojis"
              caption="Version 1: round emojis"
            />
            <Figure
              src="/blip/quiz-v2.png"
              alt="Second quiz version with a red slider"
              caption="Version 2: slider"
            />
          </div>
          <p className="!mt-8">
            The final version returns to buttons and keeps what worked: hand-drawn faces, a text
            label on every option, named navigation arrows, and the question and response shown
            together.
          </p>
          <Figure
            src="/blip/quiz-final.png"
            alt="Final quiz with three labeled face buttons and the guide's response"
            caption="Final version"
          />
        </Section>

        <Section title="Six principles, six poses">
          <p>
            Voice, movement, hands, gaze, confidence and enthusiasm. In Hebrew, their first letters
            form an acronym that is easy to remember.
          </p>
          <p>
            At first the letters surrounded one figure who had to change with each of them, and the
            interaction felt messy. The solution was to give every principle its own silhouette.
            Hover over one and it lights up in the matching pose. Click it and a short video opens.
          </p>
          <div className="!mt-8 space-y-8">
            <Figure
              src="/blip/principles-hover.png"
              alt="Six silhouettes in a row, with the voice pose lit up in color"
              caption="Final version, with “voice” highlighted"
            />
            <div className="sm:max-w-[50%]">
              <Figure
                src="/blip/principles-v1.png"
                alt="First version with letters around a single figure"
                caption="Version 1: one figure, six letters"
              />
            </div>
          </div>
        </Section>

        <Section title="Visual language">
          <p>
            While building the moodboard, we noticed that body-language sites tend to share a few
            things: people who accompany the user, a light illustrated feel, strong contrast and
            clear separation between sections. We used these as design rules.
          </p>
          <ul className="!mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {colors.map((c) => (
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
          <p className="!mt-8">
            In peer review, the site was described as a little crowded. We removed many of the
            decorative stars, replaced the sharp ones with softer, hand-drawn shapes, and swapped
            generic icons for illustrated ones with a short label under each.
          </p>
          <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Figure
              src="/blip/tips-v1.png"
              alt="Early tips page with solid icons, no labels and several stars"
              caption="Before"
            />
            <Figure
              src="/blip/tips-final.png"
              alt="Final tips page with illustrated icons and labels"
              caption="After"
            />
          </div>
        </Section>

        <Section title="Designing for everyone">
          <ul className="list-disc space-y-3 pl-5">
            <li>Moving images can be paused or changed by hand.</li>
            <li>Icons have text labels, so meaning never depends on the drawing alone.</li>
            <li>Navigation arrows say where they lead.</li>
            <li>Form errors appear as a message, not only as a red border.</li>
          </ul>
        </Section>

        <Section title="What we learned">
          <p>
            Color can do more than decorate. Used with restraint, one strong accent is enough to
            show people where they are and what they chose. We also learned how much a consistent
            grid adds to a design, even when nobody notices it.
          </p>
          <p>
            And sometimes less precise is better. The slightly imperfect, hand-drawn stars gave the
            site the lightness that the polished ones didn't.
          </p>
          <p>
            <a
              href={PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Open the Blip prototype
            </a>
          </p>
        </Section>

        <Creators partners={[ori, omer]} />
      </main>
      <Connect />
    </>
  );
}
