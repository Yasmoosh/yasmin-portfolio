import type { Localized } from "../lib/i18n";

const en = {
  lead: "An interactive site that helps students use body language with confidence when they present. The name stands for Body Language In Presentation.",
  open: "Open the prototype",
  heroAlt: "Blip home page: the site's guide next to the headline, on a navy background",
  facts: [
    { label: "Audience", value: "University students aged 20–30" },
    { label: "Format", value: "Interactive website prototype in Hebrew" },
    { label: "Team", value: "Three-person course project" },
    { label: "Tools", value: "Figma" },
  ],
  challenge: {
    title: "The challenge",
    p: [
      "Presentations are a regular part of a degree, and for many students they are also a source of stress. Some have never presented before, others have only basic experience, and the grade makes the pressure worse.",
      "We wanted to give them simple, visual tools they could use right away, in a place that feels supportive and not like another lecture.",
    ],
  },
  path: {
    title: "The learning path",
    p: "The site moves from motivation to practice, one step at a time:",
    steps: [
      {
        title: "See why it matters",
        text: "A short video shows the difference body language makes.",
      },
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
    ],
  },
  guide: {
    title: "A guide who shows it",
    p: [
      "A site about body language should use body language. One presenter appears on almost every page, and his pose always matches the message: pointing, encouraging, thinking, reacting to your answer.",
      "His replies appear in speech bubbles, so feedback feels like it comes from a person. The typography follows the same idea: handwriting for a friendly, informal tone, and a clean typeface for instructions and explanations.",
    ],
    figure: {
      alt: "Tips page: eight illustrated buttons and the guide answering in a speech bubble",
      caption: "Choosing a tip changes what the guide says",
    },
  },
  quiz: {
    title: "Rethinking the quiz",
    p: [
      "The self-check went through three versions. The first used heavy round emojis that didn't fit the site, and the question disappeared once feedback arrived, so users had to remember what they were asked.",
      "Next we tried a slider. It looked cleaner, and the question stayed visible next to the answer, but we couldn't link the slider's position to the right response in the prototype.",
      "The final version returns to buttons and keeps what worked: hand-drawn faces, a text label on every option, named navigation arrows, and the question and response shown together.",
    ],
    v1: {
      alt: "First quiz version with large round emojis",
      caption: "Version 1: round emojis",
    },
    v2: { alt: "Second quiz version with a red slider", caption: "Version 2: slider" },
    final: {
      alt: "Final quiz with three labeled face buttons and the guide's response",
      caption: "Final version",
    },
  },
  principles: {
    title: "Six principles, six poses",
    p: [
      "Voice, movement, hands, gaze, confidence and enthusiasm. In Hebrew, their first letters form an acronym that is easy to remember.",
      "At first the letters surrounded one figure who had to change with each of them, and the interaction felt messy. The solution was to give every principle its own silhouette. Hover over one and it lights up in the matching pose. Click it and a short video opens.",
    ],
    final: {
      alt: "Six silhouettes in a row, with the voice pose lit up in color",
      caption: "Final version, with “voice” highlighted",
    },
    v1: {
      alt: "First version with letters around a single figure",
      caption: "Version 1: one figure, six letters",
    },
  },
  visual: {
    title: "Visual language",
    p: [
      "While building the moodboard, we noticed that body-language sites tend to share a few things: people who accompany the user, a light illustrated feel, strong contrast and clear separation between sections. We used these as design rules.",
      "In peer review, the site was described as a little crowded. We removed many of the decorative stars, replaced the sharp ones with softer, hand-drawn shapes, and swapped generic icons for illustrated ones with a short label under each.",
    ],
    colors: [
      { hex: "#191144", name: "Navy", use: "Serious and trustworthy" },
      { hex: "#6159d4", name: "Purple", use: "Stars and highlights" },
      { hex: "#ecebf9", name: "Lavender", use: "Calm background" },
      { hex: "#ff3366", name: "Pink-red", use: "Where you are, what you chose" },
    ],
    before: {
      alt: "Early tips page with solid icons, no labels and several stars",
      caption: "Before",
    },
    after: { alt: "Final tips page with illustrated icons and labels", caption: "After" },
  },
  everyone: {
    title: "Designing for everyone",
    items: [
      "Moving images can be paused or changed by hand.",
      "Icons have text labels, so meaning never depends on the drawing alone.",
      "Navigation arrows say where they lead.",
      "Form errors appear as a message, not only as a red border.",
    ],
  },
  learned: {
    title: "What we learned",
    p: [
      "Color can do more than decorate. Used with restraint, one strong accent is enough to show people where they are and what they chose. We also learned how much a consistent grid adds to a design, even when nobody notices it.",
      "And sometimes less precise is better. The slightly imperfect, hand-drawn stars gave the site the lightness that the polished ones didn't.",
    ],
    link: "Open the Blip prototype",
  },
};

const he: typeof en = {
  lead: "אתר אינטראקטיבי שעוזר לסטודנטים להשתמש בשפת גוף בביטחון כשהם מציגים. השם הוא ראשי התיבות של Body Language In Presentation.",
  open: "לאב הטיפוס",
  heroAlt: "עמוד הבית של Blip: המדריך של האתר לצד הכותרת, על רקע כחול כהה",
  facts: [
    { label: "קהל יעד", value: "סטודנטים בגילי 20-30" },
    { label: "פורמט", value: "אב טיפוס של אתר אינטראקטיבי בעברית" },
    { label: "צוות", value: "פרויקט קורס של שלושה סטודנטים" },
    { label: "כלים", value: "Figma" },
  ],
  challenge: {
    title: "האתגר",
    p: [
      "פרזנטציות הן חלק קבוע מהתואר, ולסטודנטים רבים הן גם מקור ללחץ. יש מי שמעולם לא הציגו, לאחרים יש רק ניסיון בסיסי, והציון מגביר את הלחץ.",
      "רצינו לתת להם כלים פשוטים וחזותיים שאפשר להשתמש בהם מיד, במקום שמרגיש תומך ולא כמו עוד הרצאה.",
    ],
  },
  path: {
    title: "מסלול הלמידה",
    p: "האתר מתקדם ממוטיבציה לתרגול, צעד אחר צעד:",
    steps: [
      { title: "למה זה חשוב", text: "סרטון קצר מראה איזה הבדל עושה שפת הגוף." },
      { title: "בודקים את עצמכם", text: "חמש שאלות על ביטחון וידע, עם תגובה אישית לכל תשובה." },
      {
        title: "לומדים את העקרונות",
        text: "שישה יסודות של שפת גוף, ולכל אחד סרטון קצר משלו.",
      },
      {
        title: "מקבלים טיפים מעשיים",
        text: "עצות קצרות להצגה, וכרטיסים מתהפכים להתמודדות עם פחד ולחץ.",
      },
      {
        title: "לוקחים הלאה",
        text: "צ׳ק ליסט להכנה וטופס פידבק, להורדה ולשימוש בפרזנטציה האמיתית.",
      },
    ],
  },
  guide: {
    title: "מדריך שמדגים בעצמו",
    p: [
      "אתר על שפת גוף צריך להשתמש בשפת גוף. מציג אחד מלווה כמעט כל עמוד, והתנוחה שלו תמיד מתאימה למסר: מצביע, מעודד, חושב או מגיב לתשובה.",
      "התשובות שלו מופיעות בבועות דיבור, כך שהמשוב מרגיש כאילו הוא מגיע מאדם. גם הטיפוגרפיה הולכת בכיוון הזה: כתב יד לטון חברי ולא רשמי, וגופן נקי להוראות ולהסברים.",
    ],
    figure: {
      alt: "עמוד הטיפים: שמונה כפתורים מאוירים והמדריך עונה בבועת דיבור",
      caption: "כל טיפ שבוחרים משנה את מה שהמדריך אומר",
    },
  },
  quiz: {
    title: "חושבים מחדש על השאלון",
    p: [
      "השאלון העצמי עבר שלוש גרסאות. בראשונה היו אימוג׳ים עגולים וכבדים שלא התאימו לאתר, והשאלה נעלמה ברגע שהופיע המשוב, כך שהמשתמשים היו צריכים לזכור מה נשאלו.",
      "אחר כך ניסינו סליידר. הוא נראה נקי יותר, והשאלה נשארה לצד התשובה, אבל לא הצלחנו לחבר באב הטיפוס בין המיקום של הסליידר לתגובה המתאימה.",
      "הגרסה הסופית חוזרת לכפתורים ושומרת על מה שעבד: פרצופים מצוירים ביד, תווית טקסט לכל אפשרות, חצי ניווט עם שמות, והשאלה והתגובה מוצגות יחד.",
    ],
    v1: {
      alt: "הגרסה הראשונה של השאלון, עם אימוג׳ים עגולים וגדולים",
      caption: "גרסה 1: אימוג׳ים עגולים",
    },
    v2: { alt: "הגרסה השנייה של השאלון, עם סליידר אדום", caption: "גרסה 2: סליידר" },
    final: {
      alt: "השאלון הסופי עם שלושה כפתורי פרצופים עם תוויות והתגובה של המדריך",
      caption: "הגרסה הסופית",
    },
  },
  principles: {
    title: "שישה עקרונות, שש תנוחות",
    p: [
      "קול, תנועה, ידיים, מבט, ביטחון והתלהבות. האותיות הראשונות יוצרות יחד את ראשי התיבות קתימב״ה, שקל לזכור.",
      "בהתחלה האותיות הקיפו דמות אחת שהשתנתה עם כל אות, והאינטראקציה הרגישה מבולגנת. הפתרון היה לתת לכל עיקרון צללית משלו. כשעוברים עליה עם העכבר היא נצבעת בתנוחה המתאימה, ובלחיצה נפתח סרטון קצר.",
    ],
    final: {
      alt: "שש צלליות בשורה, והתנוחה של ״קול״ מוארת בצבע",
      caption: "הגרסה הסופית, כשהעיקרון ״קול״ מודגש",
    },
    v1: { alt: "הגרסה הראשונה, עם אותיות סביב דמות אחת", caption: "גרסה 1: דמות אחת, שש אותיות" },
  },
  visual: {
    title: "שפה חזותית",
    p: [
      "כשבנינו את לוח ההשראה, שמנו לב שלאתרים על שפת גוף יש כמה מאפיינים משותפים: אנשים שמלווים את המשתמש, תחושה קלילה ומאוירת, ניגודיות חזקה והפרדה ברורה בין חלקים. הפכנו אותם לכללי העיצוב שלנו.",
      "במשוב עמיתים האתר תואר כקצת עמוס. הסרנו הרבה מהכוכבים הדקורטיביים, החלפנו את החדים בצורות רכות שצוירו ביד, ובמקום אייקונים כלליים שמנו אייקונים מאוירים עם תווית קצרה מתחת לכל אחד.",
    ],
    colors: [
      { hex: "#191144", name: "כחול כהה", use: "רציני ומעורר אמון" },
      { hex: "#6159d4", name: "סגול", use: "כוכבים והדגשות" },
      { hex: "#ecebf9", name: "לבנדר", use: "רקע רגוע" },
      { hex: "#ff3366", name: "ורוד-אדום", use: "איפה אתם ומה בחרתם" },
    ],
    before: {
      alt: "עמוד טיפים מוקדם עם אייקונים מלאים, בלי תוויות ועם כמה כוכבים",
      caption: "לפני",
    },
    after: { alt: "עמוד הטיפים הסופי עם אייקונים מאוירים ותוויות", caption: "אחרי" },
  },
  everyone: {
    title: "עיצוב לכולם",
    items: [
      "אפשר לעצור תמונות מתחלפות או להחליף אותן ידנית.",
      "לאייקונים יש תוויות טקסט, כך שהמשמעות אף פעם לא תלויה רק בציור.",
      "חצי הניווט אומרים לאן הם מובילים.",
      "שגיאות בטופס מופיעות כהודעה, ולא רק כמסגרת אדומה.",
    ],
  },
  learned: {
    title: "מה למדנו",
    p: [
      "צבע יכול לעשות יותר מלקשט. כשמשתמשים בו באיפוק, הדגשה חזקה אחת מספיקה כדי להראות לאנשים איפה הם ומה הם בחרו. למדנו גם כמה גריד עקבי תורם לעיצוב, אפילו כשאף אחד לא שם לב אליו.",
      "ולפעמים פחות מדויק זה יותר טוב. דווקא הכוכבים הלא מושלמים, שצוירו ביד, נתנו לאתר את הקלילות שהייתה חסרה בכוכבים המלוטשים.",
    ],
    link: "לאב הטיפוס של Blip",
  },
};

export const blip: Localized<typeof en> = { en, he };
