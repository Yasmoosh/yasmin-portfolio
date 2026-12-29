import type { Localized } from "../lib/i18n";

const en = {
  title: { before: "Learning ", highlight: "Made to Measure" },
  lead: "A generator that turns existing compliance courses into short, personal refreshers. We designed it for a real company, around a problem it was facing.",
  open: "Open the generator",
  heroAlt:
    "The topic mapping step in the generator: the AI has split a working-at-height procedure into topics, ready for editing",
  facts: [
    { label: "Context", value: "Training Solutions course, with a real company" },
    { label: "Audience", value: "Experienced employees who repeat the same courses every year" },
    { label: "Team", value: "Five students, 2026" },
    { label: "My role", value: "Content development and the internal launch plan" },
  ],
  background: {
    title: "The brief",
    p: "This project was created in collaboration with a real company, which shared an existing problem it was experiencing. As part of the Training Solutions course in our degree, we were asked to create a mockup of a relevant solution that would help.",
  },
  challenge: {
    title: "The challenge",
    p: [
      "Every year, employees complete required compliance training. The system records that the course was completed, but a record doesn't show whether the material was understood or is being applied at work.",
      "It is easy to put this kind of course off until the last minute and then click through it quickly. We set out to close the gap between completing a course and understanding it.",
    ],
  },
  insight: {
    title: "One course, two needs",
    p: "We realized that the same course was serving two very different people. Giving both of them the same thing means ignoring the time and experience of the one who already knows the material.",
    groups: [
      {
        name: "New employees",
        need: "Need to learn everything from the beginning.",
        answer: "They keep the seven full courses, unchanged.",
      },
      {
        name: "Experienced employees",
        need: "Meet familiar content again every year.",
        answer: "They get a short refresher that focuses on what they know less well.",
      },
    ],
  },
  evolution: {
    title: "From a shorter course to a tool",
    p: "We didn't reach the solution in one jump. Each idea answered one question and raised the next:",
    steps: [
      {
        title: "Shorter courses",
        text: "Our first direction was to replace the existing courses with new, shorter ones.",
      },
      {
        title: "Videos",
        text: "We wanted a lighter experience, but worried that videos would run long and miss the real problem: the time learning takes out of the workday.",
      },
      {
        title: "One-pagers",
        text: "One short summary page for each course. This solved the length, and led us to ask how the organization could keep the material fresh on its own.",
      },
      {
        title: "A generator",
        text: "Instead of handing over finished pages, we built a tool that creates them from any course, year after year.",
      },
    ],
  },
  feedback: {
    title: "What we heard, what we changed",
    p: "We presented an early version to the company's team. Two comments changed the project:",
    heard: "We heard",
    changed: "We changed",
    rows: [
      {
        heard: "How will you make sure it is comfortable to use and fits each learner?",
        changed:
          "Seven scrolling sites became one generator that adapts the content to the learner.",
      },
      {
        heard: "The main message wasn't clear.",
        changed:
          "We wrote a launch plan around one message: this year the task is shorter and more useful.",
      },
    ],
  },
  generator: {
    title: "From existing material to a refresher",
    p: "The person who runs training in the organization works through a guided process, with no programming:",
    steps: [
      {
        title: "Upload what already exists",
        text: "Presentations, PDFs, screenshots or plain text.",
      },
      {
        title: "Let the AI map it",
        text: "It divides the material into topics, summarizes the essentials, and points out what is missing or needs an expert's review.",
      },
      {
        title: "Edit and approve",
        text: "Every topic, question and scene can be changed. The last word stays with people.",
      },
      {
        title: "Export",
        text: "As a single HTML file, or as a SCORM package for the learning management system.",
      },
    ],
    after:
      "Once a year, the project file can be opened again to replace the “case of the year”: a real event that connects the rules to reality.",
  },
  learner: {
    title: "Go deeper only where needed",
    p: [
      "The refresher opens with six short questions, one for each topic. They describe situations from work, and not all of them include a violation, so it's worth reading to the end.",
      "A topic answered correctly appears in brief. A topic that is less familiar opens in full, with an illustrated scene and a check question at the end. The whole refresher takes up to 10 minutes.",
    ],
    questions: {
      alt: "Opening questions about situations at work, with one answer selected in each",
      caption: "Opening questions: situations from work",
    },
    adaptive: {
      alt: "The refresher page: topic 2 appears as one line, and topic 3 is open with cards and a scene",
      caption: "Topic 2 was answered correctly and stays short. Topic 3 opens in full",
    },
    scene: {
      alt: "An illustrated scene: a worker in a helmet stands on scaffolding and has to decide where to attach the harness",
      caption: "A scene with a choice: where do you attach the harness?",
    },
  },
  balance: {
    title: "Questions without giveaways",
    p: [
      "A good question doesn't give its answer away. If the man always breaks the rule, or the correct answer is always the longest, it can be guessed without knowing the material. So the tool includes a built-in check.",
      "It makes sure that men and women appear equally in the main role, that the situations include correct behavior, violations and borderline cases, and that the correct answer doesn't stand out by its length.",
    ],
    figure: {
      alt: "The balance checker: a table showing that the questions are divided equally between men and women and between types of situations",
      caption: "The balance checker, above the question editor",
    },
  },
  launch: {
    title: "Getting people to open it",
    p: "Even a good tool needs people to come in, so we also planned the internal launch:",
    steps: [
      {
        title: "A week before",
        text: "Short messages and local signs announce that this year it's shorter.",
      },
      { title: "Launch", text: "Direct managers send a WhatsApp message with a direct link." },
      {
        title: "Along the way",
        text: "Instead of “X days left”, the reminder is a dilemma from the field.",
      },
      {
        title: "Toward the end",
        text: "Each department sees where it stands, and a personal reminder goes to anyone who hasn't finished.",
      },
    ],
    after:
      "The first division in which everyone finishes wins an evening out, so learning becomes a shared goal and not only a personal task.",
  },
  learned: {
    title: "What we learned",
    p: [
      "Listening made the solution more precise. The feedback from the organization changed the product itself, not only its design.",
      "We also learned that a tool can be worth more than a finished product. A single course goes out of date, while a tool can serve the organization year after year. Above all, we learned to treat employees' time as the most valuable resource.",
    ],
    link: "Open the generator",
  },
};

const he: typeof en = {
  title: { before: "לומדה ", highlight: "במידה" },
  lead: "מחולל שהופך לומדות רגולטוריות קיימות לריענון קצר ואישי. עיצבנו אותו עבור חברה אמיתית, סביב בעיה שהיא מתמודדת איתה.",
  open: "למחולל",
  heroAlt: "שלב מיפוי הנושאים במחולל: ה-AI חילק נוהל עבודה בגובה לנושאים שאפשר לערוך",
  facts: [
    { label: "מסגרת", value: "קורס פתרונות הדרכה, בשיתוף חברה אמיתית" },
    { label: "קהל יעד", value: "עובדים ותיקים שחוזרים על אותן לומדות מדי שנה" },
    { label: "צוות", value: "חמישה סטודנטים, 2026" },
    { label: "התפקיד שלי", value: "פיתוח התוכן ותוכנית ההשקה הפנים-ארגונית" },
  ],
  background: {
    title: "על הפרויקט",
    p: "הפרויקט נוצר בשיתוף עם חברה אמיתית, שהציגה לנו בעיה קיימת שהיא חווה. כחלק מקורס פתרונות הדרכה בתואר, התבקשנו ליצור עבורה מוקאפ של פתרון רלוונטי שיעזור לה.",
  },
  challenge: {
    title: "האתגר",
    p: [
      "מדי שנה עובדים משלימים הדרכות רגולטוריות. המערכת מתעדת שההדרכה בוצעה, אבל התיעוד לא מראה אם החומר הובן ואם מיישמים אותו בעבודה.",
      "קל לדחות לומדה כזו לרגע האחרון, ואז לעבור עליה מהר ובלי להעמיק. את הפער הזה, בין ביצוע להבנה, יצאנו לפתור.",
    ],
  },
  insight: {
    title: "לומדה אחת, שני צרכים",
    p: "הבנו שאותה לומדה משרתת שני אנשים שונים מאוד. כשנותנים לשניהם בדיוק אותו דבר, מתעלמים מהזמן ומהניסיון של מי שכבר מכיר את החומר.",
    groups: [
      {
        name: "עובדים חדשים",
        need: "צריכים להכיר הכול, מההתחלה.",
        answer: "ממשיכים עם שבע הלומדות המלאות, ללא שינוי.",
      },
      {
        name: "עובדים ותיקים",
        need: "פוגשים שוב, מדי שנה, תוכן מוכר.",
        answer: "מקבלים ריענון קצר שמתמקד במה שהם מכירים פחות.",
      },
    ],
  },
  evolution: {
    title: "מלומדה קצרה לכלי",
    p: "לא הגענו לפתרון בקפיצה אחת. כל רעיון ענה על שאלה אחת ועורר את הבאה:",
    steps: [
      {
        title: "לומדות קצרות",
        text: "הכיוון הראשון היה להחליף את הלומדות הקיימות בלומדות חדשות וקצרות יותר.",
      },
      {
        title: "סרטונים",
        text: "רצינו חוויה קלילה יותר, אבל חששנו שהסרטונים ייצאו ארוכים ולא יפתרו את הבעיה האמיתית: הזמן שהלמידה תופסת ביום העבודה.",
      },
      {
        title: "וואן פייג׳רים",
        text: "עמוד תקציר קצר לכל לומדה. זה פתר את האורך, והוביל אותנו לשאול איך הארגון יוכל לרענן את החומר בעצמו לאורך זמן.",
      },
      {
        title: "מחולל",
        text: "במקום למסור עמודים מוכנים, בנינו כלי שיוצר אותם מכל לומדה, שנה אחרי שנה.",
      },
    ],
  },
  feedback: {
    title: "מה שמענו ומה שינינו",
    p: "הצגנו גרסה מוקדמת לצוות של החברה. שתי הערות שינו את הפרויקט:",
    heard: "שמענו",
    changed: "שינינו",
    rows: [
      {
        heard: "איך מבטיחים ממשק נוח ולמידה שמותאמת לכל לומד?",
        changed: "שבעה אתרים נגללים הפכו למחולל אחד, שמתאים את התוכן ללומד.",
      },
      {
        heard: "המסר המרכזי לא היה ברור.",
        changed: "כתבנו תוכנית השקה סביב מסר אחד: השנה המטלה קצרה ויעילה יותר.",
      },
    ],
  },
  generator: {
    title: "מחומר קיים לריענון מוכן",
    p: "אחראי ההדרכה בארגון עובר תהליך מודרך, בלי לתכנת:",
    steps: [
      { title: "מעלים את מה שיש", text: "מצגות, קובצי PDF, צילומי מסך או טקסט." },
      {
        title: "ה-AI ממפה",
        text: "הוא מחלק את החומר לנושאים, מתמצת את העיקר ומסמן מה חסר ומה דורש בדיקה של מומחה.",
      },
      {
        title: "עורכים ומאשרים",
        text: "אפשר לשנות כל נושא, שאלה וסצנה. המילה האחרונה נשארת אצל בני אדם.",
      },
      {
        title: "מייצאים",
        text: "כקובץ HTML אחד, או כחבילת SCORM למערכת ניהול הלמידה.",
      },
    ],
    after:
      "פעם בשנה אפשר לפתוח שוב את קובץ הפרויקט ולהחליף את ״המקרה של השנה״: אירוע אמיתי שמחבר את הכללים למציאות.",
  },
  learner: {
    title: "מתעמקים רק איפה שצריך",
    p: [
      "הריענון נפתח בשש שאלות קצרות, אחת לכל נושא. הן מתארות מצבים מהעבודה, ולא בכולן יש הפרה, ולכן כדאי לקרוא עד הסוף.",
      "נושא שענו עליו נכון מופיע בקצרה. נושא מוכר פחות נפתח במלואו, עם סצנה מאוירת ושאלת בדיקה בסופו. כל הריענון לוקח עד 10 דקות.",
    ],
    questions: {
      alt: "שאלות פתיחה על מצבים מהעבודה, ובכל אחת מסומנת תשובה",
      caption: "שאלות הפתיחה: מצבים מהעבודה",
    },
    adaptive: {
      alt: "עמוד הריענון: נושא 2 מופיע בשורה אחת, ונושא 3 פתוח עם כרטיסים וסצנה",
      caption: "על נושא 2 ענו נכון, ולכן הוא נשאר קצר. נושא 3 נפתח במלואו",
    },
    scene: {
      alt: "סצנה מאוירת: עובד עם קסדה עומד על פיגום וצריך להחליט לאן לחבר את הרתמה",
      caption: "סצנה עם בחירה: לאן מחברים את הרתמה?",
    },
  },
  balance: {
    title: "שאלות שלא מסגירות את התשובה",
    p: [
      "שאלה טובה לא מסגירה את התשובה. אם הגבר תמיד מפר את הכלל, או שהתשובה הנכונה תמיד הארוכה ביותר, אפשר לנחש בלי להכיר את החומר. לכן יש בכלי בדיקה מובנית.",
      "היא מוודאת שגברים ונשים מופיעים במידה שווה בתפקיד הראשי, שיש גם התנהגות נכונה, גם הפרות וגם מקרי גבול, ושהתשובה הנכונה לא בולטת באורך שלה.",
    ],
    figure: {
      alt: "בודק האיזון: טבלה שמראה שהשאלות מחולקות שווה בין גברים לנשים ובין סוגי מצבים",
      caption: "בודק האיזון, מעל עורך השאלות",
    },
  },
  launch: {
    title: "איך גורמים לאנשים להיכנס",
    p: "גם כלי טוב צריך שייכנסו אליו, ולכן תכננו גם את ההשקה בתוך הארגון:",
    steps: [
      { title: "שבוע לפני", text: "מסרים קצרים ושילוט מקומי מבשרים שהשנה זה קצר יותר." },
      { title: "השקה", text: "המנהלים הישירים שולחים הודעת וואטסאפ עם קישור ישיר." },
      {
        title: "תוך כדי",
        text: "במקום ״נשארו לך X ימים״, התזכורת היא שאלת דילמה מהשטח.",
      },
      {
        title: "לקראת הסיום",
        text: "כל מחלקה רואה את תמונת המצב שלה, ומי שעוד לא סיים מקבל תזכורת אישית.",
      },
    ],
    after:
      "החטיבה הראשונה שכל עובדיה מסיימים זוכה בערב גיבוש, וכך הלמידה הופכת ממטלה אישית להישג צוותי.",
  },
  learned: {
    title: "מה למדנו",
    p: [
      "ההקשבה דייקה את הפתרון. הפידבק מהארגון שינה את המוצר עצמו, ולא רק את העיצוב שלו.",
      "למדנו גם שכלי יכול להיות שווה יותר מתוצר מוכן. לומדה אחת מתיישנת, וכלי ממשיך לשרת את הארגון שנה אחרי שנה. ומעל הכול, למדנו להתייחס לזמן של העובדים כמשאב החשוב ביותר.",
    ],
    link: "למחולל הלומדות",
  },
};

export const madeToMeasure: Localized<typeof en> = { en, he };
