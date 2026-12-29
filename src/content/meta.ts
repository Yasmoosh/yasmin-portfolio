import { localizePath, type Lang, type Localized, type PagePath } from "../lib/i18n";

// Page titles, descriptions and link previews. Everything here ends up in the
// static HTML, so link previews on WhatsApp, LinkedIn etc. read it.

const SITE = "https://yasmin.greenholts.com";

type PageMeta = {
  type: "website" | "profile" | "article";
  image: Localized<string>;
  text: Localized<{
    title: string;
    description: string;
    shareTitle?: string;
    shareDescription?: string;
  }>;
};

const sameImage = (src: string): Localized<string> => ({ en: src, he: src });

const pages: Record<PagePath, PageMeta> = {
  "/": {
    type: "website",
    image: { en: "/og/home-en.png", he: "/og/home-he.png" },
    text: {
      en: {
        title: "Yasmin Greenholts",
        description:
          "I design learning experiences, write code, read books, and keep bees. Portfolio of Yasmin Greenholts, HIT Learning Technologies.",
        shareDescription: "Selected work in gamified learning, instructional design, and UI/UX.",
      },
      he: {
        title: "Yasmin Greenholts",
        description:
          "אני מעצבת למידה, כותבת קוד, קוראת ספרים ומגדלת דבורים. תיק העבודות של יסמין, סטודנטית לטכנולוגיות למידה ב-HIT.",
        shareDescription: "עבודות נבחרות בלמידה משחקית, בעיצוב למידה וב-UI/UX.",
      },
    },
  },
  "/about": {
    type: "profile",
    image: { en: "/og/about-en.png", he: "/og/about-he.png" },
    text: {
      en: {
        title: "About - Yasmin Greenholts",
        description:
          "About Yasmin Greenholts - Learning Technologies student at HIT, instructional designer, and programmer. Experience, military service, and education.",
        shareDescription:
          "Learning Technologies student at HIT with a background in instructional design, training leadership, and development.",
      },
      he: {
        title: "אודות - Yasmin Greenholts",
        description:
          "סטודנטית לטכנולוגיות למידה ב-HIT, מעצבת למידה ומתכנתת. ניסיון, שירות צבאי והשכלה.",
        shareDescription:
          "סטודנטית לטכנולוגיות למידה ב-HIT עם רקע בעיצוב למידה, בהובלת הדרכות ובפיתוח.",
      },
    },
  },
  "/books": {
    type: "website",
    image: { en: "/og/books-en.png", he: "/og/books-he.png" },
    text: {
      en: {
        title: "Books - Yasmin Greenholts",
        description:
          "Book recommendations from Yasmin Greenholts - a personal reading gallery with ratings across fantasy, literary fiction, and non-fiction.",
        shareTitle: "Books - Yasmin's Recommendations",
        shareDescription:
          "A curated gallery of books I've read and loved, with personal star ratings.",
      },
      he: {
        title: "ספרים - Yasmin Greenholts",
        description: "המלצות הקריאה של יסמין: גלריה אישית עם דירוגים, מפנטזיה ועד ספרי עיון.",
        shareTitle: "ספרים - ההמלצות של יסמין",
        shareDescription: "גלריה של ספרים שקראתי ואהבתי, עם דירוג אישי בכוכבים.",
      },
    },
  },
  "/bees": {
    type: "website",
    image: { en: "/og/bees-en.png", he: "/og/bees-he.png" },
    text: {
      en: {
        title: "Bees - Yasmin Greenholts",
        description:
          "Why I grow bees - Yasmin's personal commitment to wild pollinators, backyard hives, and ecological balance.",
        shareDescription:
          "A scrapbook from the hive: photos, clips, and notes on beekeeping and wild pollinators.",
      },
      he: {
        title: "דבורים - Yasmin Greenholts",
        description:
          "למה אני מגדלת דבורים: המחויבות האישית שלי למאביקי הבר, לכוורת בחצר ולאיזון האקולוגי.",
        shareDescription: "אלבום מהכוורת: תמונות, סרטונים ומחשבות על גידול דבורים ועל מאביקי הבר.",
      },
    },
  },
  "/projects/garden-keepers": {
    type: "article",
    image: sameImage("/garden-keepers/preview.jpg"),
    text: {
      en: {
        title: "Garden Keepers - Yasmin Greenholts",
        description:
          "How I designed an outdoor scavenger hunt that helps children ages 6–12 explore a community garden.",
        shareDescription:
          "An outdoor scavenger hunt for community gardens: scan QR codes, observe the garden and repair a broken key.",
      },
      he: {
        title: "שומרי הגינה - Yasmin Greenholts",
        description: "איך עיצבתי משחק שטח שעוזר לילדים בגילי 6–12 לחקור גינה קהילתית.",
        shareDescription:
          "משחק שטח לגינות קהילתיות: סורקים קודי QR, מתבוננים בגינה ומשלימים מפתח שבור.",
      },
    },
  },
  "/projects/made-to-measure": {
    type: "article",
    image: sameImage("/made-to-measure/preview.jpg"),
    text: {
      en: {
        title: "Learning Made to Measure - Yasmin Greenholts",
        description:
          "How we designed a generator that turns a company's existing compliance courses into short, personal refreshers.",
        shareDescription:
          "A generator that turns existing courses into short, personal refreshers. See how feedback turned a shorter course into a tool.",
      },
      he: {
        title: "לומדה במידה - Yasmin Greenholts",
        description:
          "איך עיצבנו מחולל שהופך את הלומדות הרגולטוריות הקיימות של חברה לריענון קצר ואישי.",
        shareDescription:
          "מחולל שהופך לומדות קיימות לריענון קצר ואישי. כך הפידבק הפך לומדה מקוצרת לכלי.",
      },
    },
  },
  "/projects/packet-bistro": {
    type: "article",
    image: sameImage("/packet-bistro/preview.png"),
    text: {
      en: {
        title: "Packet Bistro - Yasmin Greenholts",
        description:
          "How we designed Packet Bistro, a pixel-art game that teaches the TCP/IP model to high-school students through a busy restaurant.",
        shareDescription:
          "A pixel-art game that teaches the TCP/IP model through a busy restaurant. See how it was designed, from idea to final game.",
      },
      he: {
        title: "Packet Bistro - Yasmin Greenholts",
        description:
          "איך עיצבנו את Packet Bistro, משחק פיקסל-ארט שמלמד תלמידי תיכון את מודל TCP/IP דרך מסעדה עמוסה.",
        shareDescription:
          "משחק פיקסל-ארט שמלמד את מודל TCP/IP דרך מסעדה עמוסה. כך הוא עוצב, מהרעיון ועד המשחק הסופי.",
      },
    },
  },
  "/projects/blip": {
    type: "article",
    image: sameImage("/blip/preview.png"),
    text: {
      en: {
        title: "Blip - Yasmin Greenholts",
        description:
          "How we designed Blip, an interactive site that teaches students body language for presentations.",
        shareDescription:
          "A site that teaches students body language for presentations. See how the design changed through feedback, from first version to final prototype.",
      },
      he: {
        title: "Blip - Yasmin Greenholts",
        description: "איך עיצבנו את Blip, אתר אינטראקטיבי שמלמד סטודנטים שפת גוף לפרזנטציות.",
        shareDescription:
          "אתר שמלמד סטודנטים שפת גוף לפרזנטציות. כך השתנה העיצוב בעקבות משוב, מהגרסה הראשונה ועד אב הטיפוס הסופי.",
      },
    },
  },
  "/projects/attack-on-kraken": {
    type: "article",
    image: sameImage("/attack-on-kraken/preview.jpg"),
    text: {
      en: {
        title: "Attack on Kraken - Yasmin Greenholts",
        description:
          "How we designed and built Attack on Kraken, a pirate sorting game with an authoring tool for teachers.",
        shareDescription:
          "A pirate sorting game and the authoring tool that lets teachers fill it with their own content. See how we designed and built both.",
      },
      he: {
        title: "Attack on Kraken - Yasmin Greenholts",
        description: "איך עיצבנו ובנינו את Attack on Kraken, משחק מיון פיראטי עם כלי עריכה למורים.",
        shareDescription:
          "משחק מיון פיראטי, וכלי עריכה שמאפשר למורים למלא אותו בתוכן משלהם. כך עיצבנו ובנינו את שניהם.",
      },
    },
  },
};

export function pageHead(path: PagePath, lang: Lang) {
  const page = pages[path];
  const {
    title,
    description,
    shareTitle = title,
    shareDescription = description,
  } = page.text[lang];
  const image = SITE + page.image[lang];
  const urlFor = (l: Lang) => SITE + localizePath(path, l);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: page.type },
      { property: "og:url", content: urlFor(lang) },
      { property: "og:locale", content: lang === "he" ? "he_IL" : "en_US" },
      { property: "og:title", content: shareTitle },
      { property: "og:description", content: shareDescription },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: shareTitle },
      { name: "twitter:description", content: shareDescription },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: urlFor("en") },
      { rel: "alternate", hrefLang: "he", href: urlFor("he") },
      { rel: "alternate", hrefLang: "x-default", href: urlFor("en") },
    ],
  };
}
