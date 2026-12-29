import { createFileRoute, Link } from "@tanstack/react-router";
import gameImage from "../assets/project-7.png.asset.json";
import { Creators, Figure, Section, ori, omer } from "../components/CaseStudy";
import { Connect } from "../components/Connect";

const GAME_URL = "https://triangle.telem-hit.net/2026/AttackOnKraken_YasminOriOmer/";

export const Route = createFileRoute("/projects/attack-on-kraken")({
  head: () => ({
    meta: [
      { title: "Attack on Kraken - Yasmin Greenholts" },
      {
        name: "description",
        content:
          "How we designed and built Attack on Kraken, a pirate sorting game with an authoring tool for teachers.",
      },
      { property: "og:title", content: "Attack on Kraken - design case study" },
      {
        property: "og:description",
        content: "Learning design, authoring tool and iterations behind a Unity sorting game.",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: KrakenPage,
});

const facts = [
  { label: "Audience", value: "Students in grades 7–9 and their teachers" },
  { label: "Team", value: "Three-person course project, 2026" },
  {
    label: "My role",
    value: "Developed the authoring tool, contributed to the game's code and design",
  },
  { label: "Built with", value: "Unity, C#, Blazor, Figma" },
];

const play = [
  {
    title: "Enter a code",
    text: "Each game has its own code, so a teacher can send a class straight to the right content.",
  },
  {
    title: "Aim and fire",
    text: "Every item is a cannonball and every category is a tentacle. The player decides where the item belongs and fires.",
  },
  {
    title: "See what happened",
    text: "The Kraken and the pirate react right away. A wrong answer sends the item back into the mix for another try.",
  },
  {
    title: "Review",
    text: "The summary shows every item by category, with a different color for those answered correctly the first time.",
  },
];

const rules = [
  {
    rule: "At least 2 categories with 2 items each",
    reason: "A game can't be published if it's too thin to be a challenge.",
  },
  {
    rule: "Up to 6 categories with 6 items each",
    reason: "Limits overload and helps teachers focus on what matters.",
  },
  {
    rule: "15, 30 or 45 seconds per item, or no limit",
    reason: "Teachers control the pressure and the difficulty.",
  },
  {
    rule: "Images up to 500 KB",
    reason: "Games load quickly and run well on students' computers.",
  },
];

function KrakenPage() {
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
            Attack on{" "}
            <span className="inline-block px-2" style={{ background: "var(--tile-1)" }}>
              Kraken
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80 sm:text-xl">
            A pirate game where students sort what they've learned by firing cannonballs at a
            Kraken, and an authoring tool that lets teachers fill it with any subject.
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
          </div>
        </header>

        <div className="mt-12 rounded-2xl bg-tile-1 p-3 sm:p-6">
          <img
            src={gameImage.url}
            alt="Gameplay: the Kraken holds two categories while the player aims a cannon loaded with an item"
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
            Practice at the end of a unit often feels like one more worksheet. We wanted to give
            middle-school students something closer to the games they already play, without losing
            the learning.
          </p>
          <p>
            We also didn't want to build a game about one topic. Teachers needed to create their own
            versions, in any subject, with no programming knowledge. So the project became two
            connected products: a game and an editor.
          </p>
        </Section>

        <Section title="How it plays">
          <ol className="space-y-5">
            {play.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3">
                <span className="text-muted-foreground">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-1">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p>
            The Kraken's life bar is also the progress bar: it shows how many items are left to
            sort. Immediate feedback and second chances let students learn by trial and error, and
            the timer keeps the game moving if they get stuck.
          </p>
        </Section>

        <Section title="The authoring tool">
          <p>
            This was my part of the project. I developed the web editor where teachers create a
            game, add categories and items as text or images, set the timer, and publish it with a
            code.
          </p>
          <p>The editor guides teachers toward a good activity through a few simple rules:</p>
          <ul className="!mt-8 divide-y divide-border border-y border-border">
            {rules.map((r) => (
              <li key={r.rule} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                <span className="font-semibold text-foreground">{r.rule}</span>
                <span>{r.reason}</span>
              </li>
            ))}
          </ul>
          <p className="!mt-8">
            These rules are visible while teachers work: a checklist at the top shows which
            publishing conditions are met, and counters show how much room is left.
          </p>
          <p>
            The editor also protects their work. Deleting always asks for confirmation, leaving with
            unsaved changes shows a warning, and errors appear in plain language. It shares the
            game's pirate world, so creating content feels like part of the adventure.
          </p>
          <div className="!mt-8">
            <Figure
              src="/attack-on-kraken/editor.jpg"
              alt="The game editor: categories on the right, items as cannonballs, timer options, and a checklist of publishing conditions"
              caption="The editor: categories, items, timer and publishing conditions on one screen"
            />
          </div>
        </Section>

        <Section title="Connecting the two">
          <p>
            The editor saves each game to a database. When a student enters a code, the Unity game
            asks the server for it, and only published games are returned. The game then builds
            itself from that content: it creates one tentacle for each category, downloads the
            images and shuffles the items. Teachers can update a game without anyone touching the
            code.
          </p>
        </Section>

        <Section title="Clearing the deck">
          <p>
            Our first design was rich in detail, and that was the problem. Clouds, waves and props
            competed with the characters and the question. From one version to the next, we
            simplified the background and gave every object on screen a reason to be there.
          </p>
          <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Figure
              src="/attack-on-kraken/opening-v1.jpg"
              alt="First opening screen: a stormy, detailed scene with a small code field"
              caption="Opening screen, before"
            />
            <Figure
              src="/attack-on-kraken/opening-final.jpg"
              alt="Final opening screen: a calmer scene with a large code panel and sample codes"
              caption="After: more room for the code, with sample games to try"
            />
          </div>
          <p className="!mt-8">
            A pyramid of cannonballs kept raising questions about what it was for. We replaced it
            with a treasure chest that holds the instructions, so the same space now helps the
            player.
          </p>
          <div className="!mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
            <Figure
              src="/attack-on-kraken/deck-v1.jpg"
              alt="Early deck with a large pyramid of cannonballs"
              caption="Before"
            />
            <Figure
              src="/attack-on-kraken/deck-final.jpg"
              alt="Final deck with an open treasure chest showing the instructions"
              caption="After"
            />
          </div>
        </Section>

        <Section title="Keeping it in the story">
          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,1fr)_220px]">
            <p>
              Our lecturer suggested making the settings buttons feel like part of the story. We
              gave them to a parrot: he holds pause and mute like pocket watches, and when the sound
              is off, his beak is tied shut.
            </p>
            <img
              src="/attack-on-kraken/parrot.jpg"
              alt="A parrot with a tied beak holding the mute and pause buttons"
              loading="lazy"
              className="block h-auto w-full max-w-[220px] rounded-xl"
            />
          </div>
          <p>
            The same thinking shaped the rest of the game. Static reactions became animations, the
            cannon follows the player's aim, and opening and closing films tell the story of the
            battle.
          </p>
          <div className="!mt-8">
            <Figure
              src="/attack-on-kraken/opening-animation.jpg"
              alt="Scene from the opening film: the Kraken rises behind a frightened pirate"
              caption="From the opening film"
            />
          </div>
        </Section>

        <Section title="A summary that teaches">
          <p>
            The final screen does more than show a score. Students see which items they knew right
            away and which they should go over again. We replaced the rolled-up map with an open
            one, which freed space for the part that matters.
          </p>
          <div className="!mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Figure
              src="/attack-on-kraken/summary-v1.jpg"
              alt="Early summary with small results inside a decorated scroll"
              caption="Before"
            />
            <Figure
              src="/attack-on-kraken/summary-final.jpg"
              alt="Final summary with large, readable results by category"
              caption="After"
            />
          </div>
        </Section>

        <Section title="What I learned">
          <p>
            I loved seeing static Figma screens turn into a living product. It took a lot of trial
            and error, including running the project again and again just to move one object
            slightly to the left.
          </p>
          <p>
            The most interesting challenge was the editor's logic: what should happen when someone
            edits, replaces or deletes something, and how to make it feel simple. Working closely as
            a team, with each of us leading a part, let us take the project further than any of us
            could have alone.
          </p>
          <p>
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Play Attack on Kraken
            </a>
          </p>
        </Section>

        <Creators partners={[ori, omer]} />
      </main>
      <Connect />
    </>
  );
}
