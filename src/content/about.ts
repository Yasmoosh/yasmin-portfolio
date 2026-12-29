import type { Localized } from "../lib/i18n";

export type Entry = {
  year: string;
  title: string;
  org: string;
  dates?: string;
  bullets: string[];
};

type AboutContent = {
  intro: string;
  skills: string[];
  timeline: { title: string; entries: Entry[] }[];
};

const en: AboutContent = {
  intro:
    "👋 Hi, I'm Yasmin. I went from leading training in the Navy to designing and coding digital learning. What I love most is making complex ideas clear and interactive.",
  skills: [
    "Unity 2D",
    "C# Programming",
    "HTML5 & CSS3",
    "JavaScript",
    "Figma (UI/UX)",
    "Articulate Storyline",
    "Moodle LMS",
    "Lovable.dev",
    "Adobe Illustrator",
    "GitHub Pages",
    "Advanced Excel",
    "Canva",
    "UI/UX Design",
    "Gamification",
    "Content Scripting",
    "Training & Onboarding",
    "Public Speaking",
    "Vibe Coding",
  ],
  timeline: [
    {
      title: "Experience",
      entries: [
        {
          year: "2026–Present",
          title: "Digital Learning Developer",
          org: "720 Chemistry Program · Center for Educational Technology (CET)",
          bullets: [
            "Transforms lesson plans into digital learning materials and publishes them in a content management system.",
            "Designs, edits, and adapts visual assets to illustrate learning content in digital environments.",
            "Develops HTML and CSS micro-interactions, study cards, and digital components to enrich the learning experience.",
          ],
        },
        {
          year: "2026–Present",
          title: "Programming Course Tutor",
          org: "Holon Institute of Technology (HIT)",
          bullets: [
            "Provides academic support and mentorship to students in programming courses within the Learning Technologies degree program.",
            "Explains technical concepts, guides hands-on practice, and helps students troubleshoot coding problems.",
          ],
        },
        {
          year: "2024",
          title: "Research Support Technician",
          org: "Hazera Ltd.",
          dates: "Mar 2024 – Nov 2024",
          bullets: [
            "Coordinated multi-site trials, managing timelines and resolving issues as they arose.",
            "Documented, tracked, and analyzed trial results in Excel.",
            "Organized equipment and inventory to support efficient operations.",
          ],
        },
      ],
    },
    {
      title: "Military Service",
      entries: [
        {
          year: "2020–2023",
          title: "Naval Intelligence Analyst",
          org: "Israeli Navy · Staff Sergeant",
          bullets: [
            "Instructional design & development: broke down complex content, wrote lesson plans, and built large-scale simulation exercises for a reserve force of 100+ personnel.",
            "Command & training management: directly commanded an advanced intelligence course and ran professional training programs for operators before operational activity.",
            "Mentoring & knowledge retention: managed onboarding, training, and refresher days.",
            "Learning events: planned and produced peak-days, workshops, and professional lectures to deepen unit expertise.",
          ],
        },
      ],
    },
    {
      title: "Education",
      entries: [
        {
          year: "2024 – Present",
          title: "B.A. Learning Technologies",
          org: "Holon Institute of Technology (HIT)",
          bullets: [
            "Third-year student focusing on instructional methodology, development and programming, and UI/UX design.",
          ],
        },
        {
          year: "2017–2020",
          title: "High School Diploma",
          org: "ORT High School",
          bullets: [
            "Full matriculation certificate, including 10 units in Software Engineering. Awarded a Technological Matriculation Diploma and a Mofet Excellence Certificate.",
          ],
        },
      ],
    },
  ],
};

const he: AboutContent = {
  intro:
    "👋 היי, אני יסמין. התחלתי את דרכי בהובלת הדרכות בחיל הים, והיום אני מעצבת ומפתחת למידה דיגיטלית. אני אוהבת להפוך רעיונות מורכבים לברורים ואינטראקטיביים.",
  skills: [
    "Unity 2D",
    "תכנות ב-C#\u200e",
    "HTML5 ו-CSS3",
    "JavaScript",
    "Figma (UI/UX)",
    "Articulate Storyline",
    "Moodle LMS",
    "Lovable.dev",
    "Adobe Illustrator",
    "GitHub Pages",
    "Excel מתקדם",
    "Canva",
    "עיצוב UI/UX",
    "משחוק",
    "כתיבת תסריטי למידה",
    "הדרכה וקליטת עובדים",
    "עמידה מול קהל",
    "Vibe Coding",
  ],
  timeline: [
    {
      title: "ניסיון",
      entries: [
        {
          year: "2026 עד היום",
          title: "מפתחת למידה דיגיטלית",
          org: "תוכנית 720 בכימיה · מטח, המרכז לטכנולוגיה חינוכית",
          bullets: [
            "הופכת מערכי שיעור לחומרי למידה דיגיטליים ומפרסמת אותם במערכת לניהול תוכן.",
            "מעצבת, עורכת ומתאימה חומרים חזותיים שממחישים את תוכני הלימוד בסביבות דיגיטליות.",
            "מפתחת ב-HTML וב-CSS מיקרו-אינטראקציות, כרטיסיות לימוד ורכיבים דיגיטליים שמעשירים את חוויית הלמידה.",
          ],
        },
        {
          year: "2026 עד היום",
          title: "מתרגלת בקורסי תכנות",
          org: "המכון הטכנולוגי חולון (HIT)",
          bullets: [
            "מלווה סטודנטים בקורסי התכנות של התואר בטכנולוגיות למידה ונותנת להם תמיכה לימודית.",
            "מסבירה מושגים טכניים, מנחה תרגול מעשי ועוזרת לפתור בעיות בקוד.",
          ],
        },
        {
          year: "2024",
          title: "טכנאית תמיכה במחקר",
          org: "הזרע",
          dates: "מרץ 2024 עד נובמבר 2024",
          bullets: [
            "תיאמתי ניסויים בכמה אתרים במקביל, ניהלתי לוחות זמנים ופתרתי בעיות תוך כדי תנועה.",
            "תיעדתי תוצאות ניסויים, עקבתי אחריהן וניתחתי אותן ב-Excel.",
            "ארגנתי ציוד ומלאי כדי שהעבודה תתנהל ביעילות.",
          ],
        },
      ],
    },
    {
      title: "שירות צבאי",
      entries: [
        {
          year: "2020-2023",
          title: "אנליסטית מודיעין ימי",
          org: "חיל הים · סמלת ראשונה",
          bullets: [
            "עיצוב ופיתוח הדרכה: פירקתי תכנים מורכבים, כתבתי מערכי שיעור ובניתי תרגילי סימולציה רחבי היקף לכוח מילואים של יותר מ-100 איש ואישה.",
            "פיקוד וניהול הדרכה: פיקדתי ישירות על קורס מודיעין מתקדם וניהלתי הכשרות מקצועיות למפעילים לפני פעילות מבצעית.",
            "חניכה ושימור ידע: ניהלתי קליטה, הכשרות וימי רענון.",
            "אירועי למידה: תכננתי והפקתי ימי שיא, סדנאות והרצאות מקצועיות להעמקת המומחיות ביחידה.",
          ],
        },
      ],
    },
    {
      title: "השכלה",
      entries: [
        {
          year: "2024 עד היום",
          title: "תואר ראשון בטכנולוגיות למידה",
          org: "המכון הטכנולוגי חולון (HIT)",
          bullets: ["סטודנטית שנה ג׳, עם דגש על מתודולוגיות הוראה, פיתוח ותכנות ועיצוב UI/UX."],
        },
        {
          year: "2017-2020",
          title: "תעודת בגרות",
          org: "תיכון אורט",
          bullets: [
            "בגרות מלאה, כולל 10 יחידות לימוד בהנדסת תוכנה. קיבלתי תעודת בגרות טכנולוגית ותעודת הצטיינות של תוכנית מופ״ת.",
          ],
        },
      ],
    },
  ],
};

export const about: Localized<AboutContent> = { en, he };
