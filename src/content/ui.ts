import type { Localized } from "../lib/i18n";

const en = {
  nav: {
    label: "Main navigation",
    toggle: "Toggle navigation menu",
    home: "Home",
    projects: "Projects",
    play: "Play",
    books: "Books",
    bees: "Bees",
    about: "About",
  },
  darkMode: "Dark mode",
  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },
  error: {
    title: "This page didn't load",
    text: "Something went wrong on our end. You can try refreshing or head back home.",
    retry: "Try again",
    home: "Go home",
  },
  connect: {
    title: "Let's connect!",
    text: "Open to collaborations, job offers, and thoughtful projects in learning design and technology.",
    email: "Email Yasmin",
    linkedin: "Yasmin on LinkedIn",
  },
  caseStudy: {
    back: "← All projects",
    creators: "Project creators",
  },
};

const he: typeof en = {
  nav: {
    label: "ניווט ראשי",
    toggle: "פתיחה וסגירה של תפריט הניווט",
    home: "בית",
    projects: "פרויקטים",
    play: "תחביבים",
    books: "ספרים",
    bees: "דבורים",
    about: "אודות",
  },
  darkMode: "מצב כהה",
  notFound: {
    title: "העמוד לא נמצא",
    text: "העמוד שחיפשתם לא קיים או שעבר למקום אחר.",
    home: "לעמוד הבית",
  },
  error: {
    title: "העמוד לא נטען",
    text: "משהו השתבש אצלנו. אפשר לרענן את העמוד או לחזור לעמוד הבית.",
    retry: "לנסות שוב",
    home: "לעמוד הבית",
  },
  connect: {
    title: "בואו נדבר!",
    text: "אשמח לשמוע על שיתופי פעולה, הצעות עבודה ופרויקטים מעניינים בעיצוב למידה ובטכנולוגיה.",
    email: "שליחת אימייל ליסמין",
    linkedin: "יסמין בלינקדאין",
  },
  caseStudy: {
    back: "→ כל הפרויקטים",
    creators: "יוצרי הפרויקט",
  },
};

export const ui: Localized<typeof en> = { en, he };
