import { createFileRoute, Link } from "@tanstack/react-router";
import { Creators, Figure, Section, omer } from "../components/CaseStudy";
import { Connect } from "../components/Connect";

const GAME_URL = "https://yasmoosh.github.io/TCP-IP-model-game-/";
const CODE_URL = "https://github.com/Yasmoosh/TCP-IP-model-game-";

export const Route = createFileRoute("/projects/packet-bistro")({
  head: () => ({
    meta: [
      { title: "Packet Bistro - Yasmin Greenholts" },
      {
        name: "description",
        content:
          "How we designed Packet Bistro, a pixel-art game that teaches the TCP/IP model to high-school students through a busy restaurant.",
      },
      { property: "og:title", content: "Packet Bistro - design case study" },
      {
        property: "og:description",
        content: "Learning design, visual design and process behind a TCP/IP learning game.",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: PacketBistroPage,
});

const facts = [
  { label: "Audience", value: "High-school students, no prior knowledge" },
  { label: "Format", value: "Browser game in Hebrew, 3 or 5 stages" },
  { label: "Team", value: "Two-person course project" },
  { label: "Tools", value: "ChatGPT, Gemini, Antigravity, Cartesia" },
];

// Layer colors are the ones used inside the game itself.
const layers = [
  {
    name: "Application",
    color: "#29b6f6",
    role: "The diner and the menu",
    idea: "Creates the message: what the customer actually wants",
  },
  {
    name: "Transport",
    color: "#2ecc71",
    role: "Felix, the shift manager",
    idea: "Splits the order into numbered tickets and checks that each one arrives",
  },
  {
    name: "Network",
    color: "#f39c12",
    role: "Shira, the hostess",
    idea: "Adds the destination address and chooses the route",
  },
  {
    name: "Data Link",
    color: "#9b59b6",
    role: "The waiters, one per room",
    idea: "Carry the ticket one hop at a time and check it isn't damaged",
  },
  {
    name: "Physical",
    color: "#e74c3c",
    role: "Floors, doors and conveyor",
    idea: "The infrastructure everything moves on",
  },
];

const stages = [
  {
    event: "An order is snatched on its way to the kitchen",
    concept: "Packet loss and TCP retransmission",
  },
  { event: "Sauce spills on the ticket", concept: "Error detection with CRC" },
  { event: "The main hall is blocked", concept: "Dynamic routing" },
  {
    event: "The kitchen receives the same order twice",
    concept: "Sequence numbers and duplicates",
  },
  { event: "Tickets arrive in the wrong order", concept: "Reassembly" },
];

const steps = [
  {
    title: "Find the idea",
    text: "We compared directions and tested analogies in open conversations with ChatGPT before writing any code.",
  },
  {
    title: "Write the spec",
    text: "With Gemini, we turned the idea into a content spec: learning goals, layer mapping, game flow and feedback.",
  },
  {
    title: "Define the look",
    text: "We collected four reference images from games we liked, extracted their shared visual language and wrote a separate design document.",
  },
  {
    title: "Build and refine",
    text: "Antigravity built the first prototype from both documents. From there we fixed one specific problem at a time, stating what to change and what had to stay.",
  },
  {
    title: "Add a guide",
    text: "We wrote a guided tour led by Felix and used Cartesia to create its narration, synced to the text with timestamps.",
  },
];

function PacketBistroPage() {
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
            Packet{" "}
            <span className="inline-block px-2" style={{ background: "var(--tile-7)" }}>
              Bistro
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80 sm:text-xl">
            A pixel-art game that teaches high-school students how computer networks work, by
            putting them in charge of orders in a busy restaurant.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85"
            >
              Play the game
            </a>
            <a
              href={CODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              View the code
            </a>
          </div>
        </header>

        <div className="mt-12 rounded-2xl bg-tile-7 p-3 sm:p-6">
          <img
            src="/packet-bistro/restaurant-view.png"
            alt="The restaurant in the game: dining room, central hall and kitchen"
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
            The TCP/IP model is abstract. Students often meet it as a list of layers to memorize,
            without seeing why each one exists or what happens when something goes wrong.
          </p>
          <p>
            We wanted them to understand it by playing. One rule guided us from the first brief:
            this could not be a multiple-choice quiz with nice graphics. Every interaction had to
            teach something.
          </p>
        </Section>

        <Section title="Choosing the idea">
          <p>
            We considered a network control center, the journey of a single data packet, a network
            detective game and a build-your-own-network game. We chose a restaurant because
            teenagers already know how one works: an order passes through several people, each with
            a clear job, and everyone notices when it gets lost.
          </p>
          <p>Each layer of the model became a role in the restaurant:</p>
          <ul className="!mt-8 space-y-3">
            {layers.map((l) => (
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

        <Section title="Learning through faults">
          <p>
            A network is easiest to understand when it breaks. Each stage is built around one fault,
            caused by a mysterious man in a top hat, and one concept that explains how the network
            recovers.
          </p>
          <ol className="!mt-8 divide-y divide-border">
            {stages.map((s, i) => (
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
          <p>
            The easy game includes the first three stages and the hard game all five. After a fault,
            feedback always answers two questions: what happened in the restaurant, and what that
            means in a real network.
          </p>
        </Section>

        <Section title="One world at a time">
          <p>
            Early versions showed restaurant names and network terms together, and the screen became
            cluttered. We separated them. The game starts in the restaurant world, and pressing Ctrl
            switches the names of rooms and characters to their network equivalents. Students can
            follow the story first and check the technical term when they need it.
          </p>
          <div className="!mt-8 space-y-8">
            <Figure
              src="/packet-bistro/restaurant-view.png"
              alt="Game map with restaurant names"
              caption="Restaurant view, the default"
            />
            <Figure
              src="/packet-bistro/network-view.png"
              alt="Game map with network terms"
              caption="Network view, after pressing Ctrl"
            />
          </div>
        </Section>

        <Section title="Visual design">
          <p>
            The first results looked like a generic website. To get a real game, we defined a visual
            language before building again: cozy pixel art, a restaurant seen as an open dollhouse
            on a black background, and dark teal panels with gold borders.
          </p>
          <p>
            Floors and walls stay warm and muted, so bright colors can do a job. Each layer has its
            own color, and the character the player controls is highlighted.
          </p>
          <div
            className="!mt-8 flex h-20 overflow-hidden rounded-xl"
            role="img"
            aria-label="The game's palette: wood, stone and mahogany tones, followed by the five layer colors and gold"
          >
            {[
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
            ].map((c) => (
              <span key={c} className="flex-1" style={{ backgroundColor: c }} />
            ))}
          </div>
        </Section>

        <Section title="Less text, faster start">
          <p>
            The first opening screen had five tabs and a lot of explanation before the game even
            began. We cut it to three, removed what players didn't need yet, and moved the
            introduction to the rooms and characters into a guided tour with Felix.
          </p>
          <div className="!mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
            <Figure
              src="/packet-bistro/onboarding-before.png"
              alt="Early opening screen with five tabs and dense text"
              caption="Before"
            />
            <Figure
              src="/packet-bistro/onboarding-after.png"
              alt="Later opening screen with three tabs and two clear choices"
              caption="After"
            />
          </div>
        </Section>

        <Section title="Working with AI">
          <p>
            The game was created in a course on generative AI and prompt engineering, so the process
            mattered as much as the result.
          </p>
          <ol className="!mt-8 space-y-6">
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
        </Section>

        <Section title="What we learned">
          <p>
            The hardest part was the content. To connect every restaurant event to the right network
            concept, we first had to understand the model ourselves, so we read about it and kept
            questioning the analogy until it held.
          </p>
          <p>
            We also learned how to stay in control of a large project with AI. Keeping the spec and
            the design in separate files, and asking for small, precise changes, gave us far better
            results than broad requests.
          </p>
          <p>
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Play Packet Bistro
            </a>
          </p>
        </Section>

        <Creators partners={[omer]} />
      </main>
      <Connect />
    </>
  );
}
