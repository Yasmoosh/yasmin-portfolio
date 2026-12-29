import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutGrid, List } from "lucide-react";
import { Connect } from "../components/Connect";
import { setProjectView, useProjectView } from "../lib/preferences";

import img1 from "../assets/project-1.png.asset.json";
import img2 from "../assets/project-2.png.asset.json";
import img3 from "../assets/project-3.png.asset.json";
import img4 from "../assets/project-4.png.asset.json";
import img5 from "../assets/project-5.png.asset.json";
import img6 from "../assets/project-6.png.asset.json";
import img7 from "../assets/project-7.png.asset.json";
import img8 from "../assets/project-8.png.asset.json";
import imgGarden from "../assets/community-garden.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yasmin Greenholts" },
      {
        name: "description",
        content:
          "I design learning experiences, write code, read books, and keep bees. Portfolio of Yasmin Greenholts, HIT Learning Technologies.",
      },
      { property: "og:title", content: "Yasmin Greenholts" },
      {
        property: "og:description",
        content: "Selected work in gamified learning, instructional design, and UI/UX.",
      },
    ],
  }),
  component: Home,
});

type Project = {
  title: string;
  subtitle: string;
  href?: string;
  page?: "/projects/packet-bistro" | "/projects/blip" | "/projects/attack-on-kraken"; // in-site case study, used instead of href
  image?: string;
  tile: string; // color variable name in styles.css
};

const projects: Project[] = [
  {
    title: "Packet Bistro",
    subtitle:
      "A pixel-art game that teaches the TCP/IP model through a busy restaurant (Canvas & JS).",
    page: "/projects/packet-bistro",
    image: "/packet-bistro.png",
    tile: "tile-7",
  },
  {
    title: "Flipped Classroom - Digital Course",
    subtitle: "Landing page and asynchronous Moodle course for high-school humanities teachers.",
    href: "https://telemview.telem-hit.net/product/4458",
    image: img3.url,
    tile: "tile-2",
  },
  {
    title: "Attack on Kraken",
    subtitle: "A 2D interactive sorting-game generator built on a custom CMS (Unity & C#).",
    page: "/projects/attack-on-kraken",
    image: img7.url,
    tile: "tile-1",
  },
  {
    title: "Microlearning: Two-Way Data Binding in Blazor",
    subtitle: "An animated microlearning explainer decoding the @bind attribute.",
    href: "https://lnkd.in/p/dyFkqEBj",
    image: "/blazor-microlearning.svg",
    tile: "tile-10",
  },
  {
    title: "Blip",
    subtitle: "UI/UX spec and prototype for a body-language training site (Figma).",
    page: "/projects/blip",
    image: img5.url,
    tile: "tile-6",
  },
  {
    title: "ShipEat",
    subtitle: "Arcade game built during a Game Jam (Web & JS).",
    href: "https://yasmoosh.github.io/ShipEat/",
    image: img6.url,
    tile: "tile-4",
  },
  {
    title: "Flipped Classroom Lab",
    subtitle: "An interactive digital environment for teacher training (Lovable & HTML/CSS).",
    href: "https://classroom-flip-lab.lovable.app/",
    image: img2.url,
    tile: "tile-3",
  },
  {
    title: "Community Garden Safety",
    subtitle: "A gamified learning module for children ages 6–12, built in Storyline.",
    href: "https://360.articulate.com/review/content/f778666f-56da-4532-a303-65097b2a4dd0/review",
    image: imgGarden.url,
    tile: "tile-5",
  },
  {
    title: "Short Film: Following Wild Bees",
    subtitle: "Script, production and editing of a short film on wild bees' ecological role.",
    href: "https://www.youtube.com/watch?v=cVAxVDtsCn4",
    image: img8.url,
    tile: "tile-7",
  },
  {
    title: "Cats & Dogs Adoption Site",
    subtitle:
      "Interactive front-end and dynamic UI for a social-impact initiative (HTML, CSS & JS).",
    href: "https://yasmoosh.github.io/Adoption-Site/",
    image: img1.url,
    tile: "tile-9",
  },
  {
    title: "5 Ways to Integrate AI in the Classroom",
    subtitle: "A visual, methodology-focused guide for educators (Canva).",
    href: "https://canva.link/rtzpruqz8jtp9ys",
    image: img4.url,
    tile: "tile-10",
  },
];

function HobbySpan({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span
      className="relative inline-block cursor-default rounded-md px-1 transition-colors duration-300"
      style={
        {
          // use CSS var directly for hover; hover handled via inline style-less class:
        }
      }
    >
      <span
        className="pointer-events-none absolute inset-0 -z-10 rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundColor: `var(--${color})` }}
      />
      {children}
    </span>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-6">
      <h1 className="text-[1.875rem] font-semibold leading-[1.2] tracking-tight text-foreground sm:text-4xl sm:leading-[1.25] md:text-[2.75rem]">
        <span className="block">
          Hi, I'm{" "}
          <span
            className="relative inline-block px-2"
            style={{
              background: "var(--marker-yellow)",
              color: "var(--highlight-foreground)",
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
            }}
          >
            Yasmin
          </span>
        </span>
        <span className="mt-1 block">
          <span>
            I <Hoverable color="hobby-design">design learning</Hoverable>
          </span>
          {", "}
          <Hoverable color="hobby-code">write code</Hoverable>
          {", "}
          <Hoverable color="hobby-books">read books</Hoverable>
          {", and "}
          <Hoverable color="hobby-bees">keep bees</Hoverable>.
        </span>
      </h1>
    </section>
  );
}

function Hoverable({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span className="hobby" style={{ ["--hobby-bg" as string]: `var(--${color})` }}>
      {children}
    </span>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 pb-8 text-start sm:px-6 sm:pb-9">
      <p className="max-w-3xl text-base leading-relaxed text-foreground/80 sm:text-lg">
        I'm a Learning Technologies student based in Israel. I create learning games, digital
        courses, and interactive tools, combining pedagogy, code, and AI.
      </p>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  // One markup for both views. The `list:` classes apply when <html data-view="list">.
  const inner = (
    <div
      style={{ ["--tile" as string]: `var(--${project.tile})` }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-(--tile) p-5 transition duration-300 hover:-translate-y-1 list:flex-row-reverse list:items-center list:gap-4 list:bg-transparent list:px-2 list:py-3 list:hover:translate-y-0 list:hover:bg-accent sm:list:gap-6 list:rtl:flex-row"
    >
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-foreground/5 list:mb-0 list:w-20 list:shrink-0 list:rounded-lg list:bg-(--tile) list:p-1 sm:list:w-24">
        {project.image && (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 list:rounded-md list:group-hover:scale-100"
          />
        )}
        {project.page && (
          <span className="absolute end-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-semibold text-foreground shadow-sm list:hidden">
            Case study
          </span>
        )}
      </div>
      <div className="min-w-0 list:flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-foreground list:text-base">{project.title}</h3>
          {project.page && (
            <span className="hidden rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-foreground list:inline">
              Case study
            </span>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80 list:mt-1 list:leading-snug">
          {project.subtitle}
        </p>
      </div>
    </div>
  );

  const linkCls =
    "block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  if (project.page) {
    return (
      <Link to={project.page} className={linkCls}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={project.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {inner}
    </a>
  );
}

function ViewToggle() {
  const view = useProjectView();
  const options = [
    { value: "grid", label: "Grid view", Icon: LayoutGrid },
    { value: "list", label: "List view", Icon: List },
  ] as const;
  return (
    <div
      role="group"
      aria-label="Project layout"
      className="flex shrink-0 gap-1 rounded-full border border-border p-1"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          title={label}
          aria-pressed={view === value}
          onClick={() => setProjectView(value)}
          className="flex h-8 w-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
            MY RECENT PROJECTS
          </h2>
          <span className="text-sm text-muted-foreground">2024 – 2026</span>
        </div>
        <ViewToggle />
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 list:grid-cols-1 list:gap-0 list:divide-y list:divide-border list:border-y list:border-border">
        {projects.map((p) => (
          <li key={p.title}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Connect />
    </main>
  );
}
