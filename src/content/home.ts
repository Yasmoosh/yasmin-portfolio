import type { Localized, PagePath } from "../lib/i18n";

import img1 from "../assets/project-1.png.asset.json";
import img2 from "../assets/project-2.png.asset.json";
import img3 from "../assets/project-3.png.asset.json";
import img4 from "../assets/project-4.png.asset.json";
import img5 from "../assets/project-5.png.asset.json";
import img6 from "../assets/project-6.png.asset.json";
import img7 from "../assets/project-7.png.asset.json";
import img8 from "../assets/project-8.png.asset.json";
import imgGarden from "../assets/community-garden.png.asset.json";

const en = {
  hero: {
    greeting: "Hi, I'm",
    name: "Yasmin",
    before: "I ",
    design: "design learning",
    code: "write code",
    books: "read books",
    comma: ",",
    and: "and ",
    bees: "keep bees",
  },
  intro:
    "I'm a final-year Learning Technologies student based in Israel. I create learning games, digital courses, and interactive tools, combining pedagogy, code, and AI.",
  projectsTitle: "My recent projects",
  years: "2024 – 2026",
  caseStudy: "Case study",
  comingSoon: "Coming soon",
  view: { label: "Project layout", grid: "Grid view", list: "List view" },
};

const he: typeof en = {
  hero: {
    greeting: "היי, אני",
    name: "יסמין",
    before: "אני ",
    design: "מעצבת למידה",
    code: "כותבת קוד",
    books: "קוראת ספרים",
    comma: "",
    and: "ו",
    bees: "מגדלת דבורים",
  },
  intro:
    "אני סטודנטית לטכנולוגיות למידה בשנה אחרונה. אני יוצרת משחקי למידה, קורסים דיגיטליים וכלים אינטראקטיביים שמשלבים פדגוגיה, קוד ו-AI.",
  projectsTitle: "הפרויקטים האחרונים שלי",
  years: "2024-2026",
  caseStudy: "מאחורי הפרויקט",
  comingSoon: "בקרוב",
  view: { label: "תצוגת הפרויקטים", grid: "תצוגת כרטיסים", list: "תצוגת רשימה" },
};

export const home: Localized<typeof en> = { en, he };

export type Project = {
  title: Localized<string>;
  subtitle: Localized<string>;
  href?: string;
  page?: PagePath; // in-site case study, used instead of href
  image?: string;
  tile: string; // color variable name in styles.css
};

const sameTitle = (title: string): Localized<string> => ({ en: title, he: title });

export const projects: Project[] = [
  {
    title: { en: "Learning Made to Measure", he: "לומדה במידה" },
    subtitle: {
      en: "An AI-powered generator that turns existing courses into short, personal refreshers, designed for a real company.",
      he: "מחולל מבוסס AI שהופך לומדות קיימות לריענון קצר ואישי, בשיתוף חברה אמיתית.",
    },
    page: "/projects/made-to-measure",
    image: "/made-to-measure/card.webp",
    tile: "tile-3",
  },
  {
    title: { en: "Garden Keepers", he: "שומרי הגינה" },
    subtitle: {
      en: "An outdoor scavenger hunt for community gardens, ages 6–12: scan QR codes, observe the garden and repair a broken key.",
      he: "משחק שטח לגינות קהילתיות, לילדים בגילי 6–12: סורקים קודי QR, מתבוננים בגינה ומשלימים מפתח שבור.",
    },
    page: "/projects/garden-keepers",
    image: "/garden-keepers/card.webp",
    tile: "tile-5",
  },
  {
    title: sameTitle("Packet Bistro"),
    subtitle: {
      en: "A pixel-art game that teaches the TCP/IP model through a busy restaurant (Canvas & JS).",
      he: "משחק פיקסל-ארט שמלמד את מודל TCP/IP דרך מסעדה עמוסה (Canvas ו-JS).",
    },
    page: "/projects/packet-bistro",
    image: "/packet-bistro.png",
    tile: "tile-7",
  },
  {
    title: { en: "Flipped Classroom - Digital Course", he: "כיתה הפוכה - קורס דיגיטלי" },
    subtitle: {
      en: "Landing page and asynchronous Moodle course for high-school humanities teachers.",
      he: "דף נחיתה וקורס א-סינכרוני ב-Moodle על כיתה הפוכה, למורים למקצועות רוח בתיכון.",
    },
    href: "https://telemview.telem-hit.net/product/4458",
    image: img3.url,
    tile: "tile-2",
  },
  {
    title: sameTitle("Attack on Kraken"),
    subtitle: {
      en: "A 2D interactive sorting-game generator built on a custom CMS (Unity & C#).",
      he: "מחולל משחקי מיון דו-ממדיים עם מערכת ניהול תוכן שפיתחנו במיוחד (Unity ו-C#\u200e).",
    },
    page: "/projects/attack-on-kraken",
    image: img7.url,
    tile: "tile-1",
  },
  {
    title: {
      en: "Microlearning: Two-Way Data Binding in Blazor",
      he: "מיקרו למידה: Two-Way Data Binding in Blazor",
    },
    subtitle: {
      en: "An animated microlearning explainer decoding the @bind attribute.",
      he: "הסבר מונפש וקצר שמפענח את המאפיין \u200e@bind.",
    },
    href: "https://lnkd.in/p/dyFkqEBj",
    image: "/blazor-microlearning.svg",
    tile: "tile-10",
  },
  {
    title: sameTitle("Blip"),
    subtitle: {
      en: "UI/UX spec and prototype for a body-language training site (Figma).",
      he: "אפיון UI/UX ואב טיפוס לאתר שמלמד שפת גוף (Figma).",
    },
    page: "/projects/blip",
    image: img5.url,
    tile: "tile-6",
  },
  {
    title: sameTitle("ShipEat"),
    subtitle: {
      en: "Arcade game built during a Game Jam (Web & JS).",
      he: "משחק ארקייד שנבנה במהלך Game Jam (Web ו-JS).",
    },
    href: "https://yasmoosh.github.io/ShipEat/",
    image: img6.url,
    tile: "tile-4",
  },
  {
    title: { en: "Flipped Classroom Lab", he: "מעבדת הכיתה ההפוכה" },
    subtitle: {
      en: "An interactive digital environment for teacher training (Lovable & HTML/CSS).",
      he: "סביבה דיגיטלית אינטראקטיבית להכשרת מורים (Lovable ו-HTML/CSS).",
    },
    href: "https://classroom-flip-lab.lovable.app/",
    image: img2.url,
    tile: "tile-3",
  },
  {
    title: { en: "Community Garden Safety", he: "לומדת בטיחות לגינות קהילתיות" },
    subtitle: {
      en: "A gamified learning module for children ages 6–12, built in Storyline.",
      he: "לומדה משחקית על בטיחות בגינה הקהילתית לילדים בגילי 6-12, שנבנתה ב-Storyline.",
    },
    href: "https://360.articulate.com/review/content/f778666f-56da-4532-a303-65097b2a4dd0/review",
    image: imgGarden.url,
    tile: "tile-5",
  },
  {
    title: { en: "Short Film: Following Wild Bees", he: "סרט קצר – עוקץ דבורת הדבש" },
    subtitle: {
      en: "Script, production and editing of a short film on wild bees' ecological role.",
      he: "תסריט, הפקה ועריכה של סרט קצר על התפקיד האקולוגי של דבורי הבר.",
    },
    href: "https://www.youtube.com/watch?v=cVAxVDtsCn4",
    image: img8.url,
    tile: "tile-7",
  },
  {
    title: { en: "Cats & Dogs Adoption Site", he: "אתר לעמותת אימוץ כלבים וחתולים" },
    subtitle: {
      en: "Interactive front-end and dynamic UI for a social-impact initiative (HTML, CSS & JS).",
      he: "אתר אינטראקטיבי עם ממשק דינמי למען אימוץ כלבים וחתולים (HTML, CSS ו-JS).",
    },
    href: "https://yasmoosh.github.io/Adoption-Site/",
    image: img1.url,
    tile: "tile-9",
  },
  {
    title: {
      en: "5 Ways to Integrate AI in the Classroom",
      he: "סרטון לימודי – 5 דרכים לשלב בינה מלאכותית בכיתה",
    },
    subtitle: {
      en: "A video for teachers about ways to integrate AI in the classroom (Canva).",
      he: "סרטון למורים שמתמקד בשיטות לשילוב AI בכיתה (Canva).",
    },
    href: "https://canva.link/rtzpruqz8jtp9ys",
    image: img4.url,
    tile: "tile-10",
  },
];
