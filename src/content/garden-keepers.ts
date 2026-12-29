import type { Localized } from "../lib/i18n";

const en = {
  title: { before: "Garden ", highlight: "Keepers" },
  lead: "A scavenger hunt that invites children to explore a community garden. They search for stations, look closely and piece together the garden key.",
  open: "Play the game",
  heroAlt:
    "Three screens from the game: choosing a track with Basil the bee, the map of the garden stations, and a composting question",
  facts: [
    { label: "Context", value: "Independent project for the community gardens in my city" },
    { label: "Audience", value: "Children ages 6–12, in two tracks" },
    { label: "Platform", value: "Mobile browser, no download or sign-up" },
    { label: "My role", value: "Everything: concept, content, design and development" },
  ],
  challenge: {
    title: "The challenge",
    p: [
      "A community garden has a lot to teach about trees, compost, insects and pollinators. But it is easy to walk past all of it without stopping to look.",
      "I wanted the phone to help children notice what is around them. One principle guided the design: eyes on the garden, fingers on the screen. Every station starts with something to see, feel or look for in the garden itself.",
    ],
  },
  story: {
    title: "A reason to go looking",
    p: [
      "Basil, a wild bee, looks after the garden key. A storm broke it into six pieces overnight. Without a complete key, the gate will not open again.",
      "The children set out to six stations: trees and shade, reused wood, the composter, insects, pollinators and garden tools. Each one earns them a piece, and the key at the top of the screen gradually fills with color.",
    ],
  },
  station: {
    title: "Inside a station",
    steps: [
      {
        title: "Get a clue",
        text: "Choose a station on the map and find out where to look for it.",
      },
      {
        title: "Get there and scan",
        text: "The task opens only with the QR code on the sign, or the three digits next to it.",
      },
      {
        title: "Observe",
        text: "A short field task, then a photo, a recording or a few written words.",
      },
      {
        title: "Answer",
        text: "A question about what they saw, using choice, sorting, matching or sequencing.",
      },
      {
        title: "Discover",
        text: "A short “Did you know?” and another piece of the key.",
      },
    ],
    figure: {
      alt: "Three screens from a station: entering the code, a field task at the composter, and a new piece of the key",
      caption: "Arriving at a station, the field task, and the piece of the key at the end",
    },
  },
  ages: {
    title: "One station, two age groups",
    p: "A six-year-old and a twelve-year-old read and think differently, but in the garden they stand in front of the same sign. So I wrote two versions of every station. This is how it works at the composter:",
    groups: [
      {
        name: "Younger, 6–8",
        image: "younger",
        alt: "The question for ages 6–8: drag into the composter only the items that belong there",
        points: [
          "They peek inside, hands out, and mark the colors they see.",
          "They drag in only what belongs there: a banana peel, yes. A plastic bag, no.",
          "They can listen to the task and the question, and a hint appears after a mistake.",
        ],
      },
      {
        name: "Older, 9–12",
        image: "older",
        alt: "The question for ages 9–12: put the three composting steps in order",
        points: [
          "They study the layers and write down what they can identify.",
          "They put the steps in order, from food scraps to rich soil.",
          "They read on their own and ask for a hint only when they want one.",
        ],
      },
    ],
  },
  outdoors: {
    title: "Designed for the outdoors",
    points: [
      {
        title: "Readable in sunlight",
        text: "Large, dark brown text on a light background.",
      },
      {
        title: "Small hands",
        text: "Large, rounded buttons, with the main action always at the bottom of the screen.",
      },
      {
        title: "When the camera won't open",
        text: "Every sign also has a three-digit code, so nobody gets stuck.",
      },
      {
        title: "Several families at once",
        text: "Stations can be visited in any order, so people don't crowd around the same sign.",
      },
    ],
  },
  ending: {
    title: "Something to take home",
    p: [
      "At the end, players get a Garden Keepers certificate with their name, and a journal that collects the photos, recordings and answers from along the way.",
      "Everything they record stays on the device. There is no sign-up, and the name on the certificate is not saved.",
    ],
    figure: {
      alt: "The Garden Keepers certificate, with Basil holding a golden key and a name in the center",
      caption: "The certificate players receive at the end",
    },
  },
  tryIt: {
    title: "Try it from home",
    before:
      "The game was built for a garden with signs, but you can try the stations from anywhere. Choose a track, tap ",
    button: "“מצאתי תחנה!”",
    after: " (“Found a station!”) and enter a code from the table. The game is in Hebrew.",
    station: "Station",
    code: "Code",
    codes: [
      { name: "Trees and shade", code: "412" },
      { name: "Reused wood", code: "738" },
      { name: "The composter", code: "295" },
      { name: "Insect detectives", code: "619" },
      { name: "Pollinators and nectar plants", code: "850" },
      { name: "Garden tools", code: "924" },
    ],
  },
};

const he: typeof en = {
  title: { before: "שומרי ", highlight: "הגינה" },
  lead: "משחק ״חפש את המטמון״ שמזמין ילדים לחקור גינה קהילתית. הם מחפשים תחנות, מתבוננים מקרוב ומשלימים את המפתח של הגינה.",
  open: "למשחק",
  heroAlt: "שלושה מסכים מהמשחק: בחירת מסלול עם בזיל הדבורה, מפת התחנות בגינה ושאלה על הקומפוסטר",
  facts: [
    { label: "מסגרת", value: "פרויקט עצמאי עבור הגינות הקהילתיות בעיר שלי" },
    { label: "קהל יעד", value: "ילדים בגילי 6–12, בשני מסלולים" },
    { label: "פלטפורמה", value: "דפדפן הטלפון, בלי התקנה ובלי הרשמה" },
    { label: "התפקיד שלי", value: "הכול: אפיון, תוכן, עיצוב ופיתוח" },
  ],
  challenge: {
    title: "האתגר",
    p: [
      "בגינה קהילתית יש הרבה מה ללמוד על עצים, קומפוסט, חרקים ומאביקים. אבל קל לעבור ליד כל אלה בלי לעצור ולהסתכל.",
      "רציתי שהטלפון יעזור לילדים לשים לב למה שסביבם. את האפיון הוביל עיקרון אחד: עיניים בשטח, אצבעות במסך. כל תחנה מתחילה במשהו שצריך לראות, להרגיש או לחפש בגינה עצמה.",
    ],
  },
  story: {
    title: "סיבה לצאת לחפש",
    p: [
      "בזיל, דבורת בר, שומרת על המפתח של הגינה. בלילה השתוללה סערה, והמפתח נשבר לשישה חלקים. בלי מפתח שלם, השער לא ייפתח שוב.",
      "הילדים יוצאים לשש תחנות: עצים וצל, שימוש חוזר בעץ, קומפוסטר, חרקים, מאביקים וכלי גינה. בכל תחנה הם מקבלים חלק אחד, והמפתח בראש המסך הולך ונצבע.",
    ],
  },
  station: {
    title: "מה קורה בתחנה",
    steps: [
      { title: "מקבלים רמז", text: "בוחרים תחנה במפה ומגלים איפה לחפש אותה." },
      {
        title: "מגיעים וסורקים",
        text: "המשימה נפתחת רק עם קוד ה-QR שעל השלט, או עם שלוש הספרות שלידו.",
      },
      {
        title: "מתבוננים",
        text: "משימת שטח קצרה, ואחריה תיעוד בצילום, בהקלטה או בכתיבה.",
      },
      {
        title: "עונים",
        text: "שאלה שקשורה למה שראו, עם בחירה, מיון, התאמה או סידור רצף.",
      },
      { title: "מגלים", text: "הסבר קצר, ״הידעת?״, וחלק נוסף של המפתח." },
    ],
    figure: {
      alt: "שלושה מסכים מתחנה: הקלדת הקוד, משימת שטח ליד הקומפוסטר וחלק מפתח חדש",
      caption: "ההגעה לתחנה, משימת השטח וחלק המפתח שמקבלים בסוף",
    },
  },
  ages: {
    title: "תחנה אחת, שני גילים",
    p: "ילדה בת 6 וילד בן 12 קוראים וחושבים אחרת, אבל בגינה הם עומדים מול אותו שלט. לכן לכל תחנה כתבתי שתי גרסאות. כך זה נראה בקומפוסטר:",
    groups: [
      {
        name: "צעירים, 6–8",
        image: "younger",
        alt: "השאלה לגילי 6–8: גוררים אל הקומפוסטר רק את מה שמותר להכניס",
        points: [
          "מציצים פנימה בלי להכניס ידיים ומסמנים אילו צבעים רואים.",
          "גוררים לקומפוסטר רק מה שמותר להכניס: קליפת בננה כן, שקית ניילון לא.",
          "אפשר להאזין למשימה ולשאלה, ואחרי טעות מופיע רמז.",
        ],
      },
      {
        name: "בוגרים, 9–12",
        image: "older",
        alt: "השאלה לגילי 9–12: מסדרים את שלושת שלבי הכנת הקומפוסט",
        points: [
          "מתבוננים בשכבות וכותבים מה הם מזהים בהן.",
          "מסדרים את שלבי ההכנה, משאריות מזון ועד אדמה עשירה.",
          "קוראים בעצמם, ומבקשים רמז רק כשהם רוצים.",
        ],
      },
    ],
  },
  outdoors: {
    title: "עיצוב לשימוש בחוץ",
    points: [
      { title: "קריאות בשמש", text: "טקסט חום כהה וגדול על רקע בהיר." },
      {
        title: "ידיים קטנות",
        text: "כפתורים גדולים ומעוגלים, והפעולה הראשית תמיד בתחתית המסך.",
      },
      {
        title: "כשהמצלמה לא נפתחת",
        text: "על כל שלט יש גם קוד בן שלוש ספרות, כדי שאף אחד לא ייתקע.",
      },
      {
        title: "כמה משפחות יחד",
        text: "אפשר לבקר בתחנות בכל סדר, כדי שלא יצטופפו ליד אותו שלט.",
      },
    ],
  },
  ending: {
    title: "מה לוקחים הביתה",
    p: [
      "בסיום מקבלים תעודת שומרי הגינה עם השם, ויומן שאוסף את התמונות, ההקלטות והתשובות מהדרך.",
      "כל התיעוד נשמר במכשיר בלבד. אין הרשמה, והשם שבתעודה לא נשמר.",
    ],
    figure: {
      alt: "תעודת שומרי הגינה: בזיל מחזיקה מפתח זהב, ובמרכז מופיע השם",
      caption: "התעודה שמקבלים בסיום",
    },
  },
  tryIt: {
    title: "אפשר לנסות גם מהבית",
    before: "המשחק נבנה לגינה עם שלטים, אבל אפשר להתנסות בתחנות מכל מקום. בחרו מסלול, לחצו על ",
    button: "״מצאתי תחנה!״",
    after: " והקלידו קוד מהטבלה.",
    station: "תחנה",
    code: "קוד",
    codes: [
      { name: "עצים וצל", code: "412" },
      { name: "שימוש חוזר בעץ", code: "738" },
      { name: "הקומפוסטר", code: "295" },
      { name: "בלשי חרקים", code: "619" },
      { name: "מאביקים וצמחי צוף", code: "850" },
      { name: "כלי גינה", code: "924" },
    ],
  },
};

export const gardenKeepers: Localized<typeof en> = { en, he };
