import type { Localized } from "../lib/i18n";

const en = {
  lead: "A pixel-art game that teaches high-school students how computer networks work, by putting them in charge of orders in a busy restaurant.",
  play: "Play the game",
  code: "View the code",
  heroAlt: "The restaurant in the game: dining room, central hall and kitchen",
  facts: [
    { label: "Audience", value: "High-school students, no prior knowledge" },
    { label: "Format", value: "Browser game in Hebrew, 3 or 5 stages" },
    { label: "Team", value: "Two-person course project" },
    { label: "Tools", value: "ChatGPT, Gemini, Antigravity, Cartesia" },
  ],
  challenge: {
    title: "The challenge",
    p: [
      "The TCP/IP model is abstract. Students often meet it as a list of layers to memorize, without seeing why each one exists or what happens when something goes wrong.",
      "We wanted them to understand it by playing. One rule guided us from the first brief: this could not be a multiple-choice quiz with nice graphics. Every interaction had to teach something.",
    ],
  },
  idea: {
    title: "Choosing the idea",
    p: [
      "We considered a network control center, the journey of a single data packet, a network detective game and a build-your-own-network game. We chose a restaurant because teenagers already know how one works: an order passes through several people, each with a clear job, and everyone notices when it gets lost.",
      "Each layer of the model became a role in the restaurant:",
    ],
    // Layer colors are the ones used inside the game itself.
    layers: [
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
    ],
  },
  faults: {
    title: "Learning through faults",
    p: [
      "A network is easiest to understand when it breaks. Each stage is built around one fault, caused by a mysterious man in a top hat, and one concept that explains how the network recovers.",
      "The easy game includes the first three stages and the hard game all five. After a fault, feedback always answers two questions: what happened in the restaurant, and what that means in a real network.",
    ],
    stages: [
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
    ],
  },
  world: {
    title: "One world at a time",
    p: "Early versions showed restaurant names and network terms together, and the screen became cluttered. We separated them. The game starts in the restaurant world, and pressing Ctrl switches the names of rooms and characters to their network equivalents. Students can follow the story first and check the technical term when they need it.",
    restaurant: {
      alt: "Game map with restaurant names",
      caption: "Restaurant view, the default",
    },
    network: { alt: "Game map with network terms", caption: "Network view, after pressing Ctrl" },
  },
  visual: {
    title: "Visual design",
    p: [
      "The first results looked like a generic website. To get a real game, we defined a visual language before building again: cozy pixel art, a restaurant seen as an open dollhouse on a black background, and dark teal panels with gold borders.",
      "Floors and walls stay warm and muted, so bright colors can do a job. Each layer has its own color, and the character the player controls is highlighted.",
    ],
    paletteAlt:
      "The game's palette: wood, stone and mahogany tones, followed by the five layer colors and gold",
  },
  text: {
    title: "Less text, faster start",
    p: "The first opening screen had five tabs and a lot of explanation before the game even began. We cut it to three, removed what players didn't need yet, and moved the introduction to the rooms and characters into a guided tour with Felix.",
    before: { alt: "Early opening screen with five tabs and dense text", caption: "Before" },
    after: { alt: "Later opening screen with three tabs and two clear choices", caption: "After" },
  },
  ai: {
    title: "Working with AI",
    p: "The game was created in a course on generative AI and prompt engineering, so the process mattered as much as the result.",
    steps: [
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
    ],
  },
  learned: {
    title: "What we learned",
    p: [
      "The hardest part was the content. To connect every restaurant event to the right network concept, we first had to understand the model ourselves, so we read about it and kept questioning the analogy until it held.",
      "We also learned how to stay in control of a large project with AI. Keeping the spec and the design in separate files, and asking for small, precise changes, gave us far better results than broad requests.",
    ],
    link: "Play Packet Bistro",
  },
};

const he: typeof en = {
  lead: "משחק פיקסל-ארט שמלמד תלמידי תיכון איך עובדות רשתות מחשבים, ונותן להם לנהל את ההזמנות במסעדה עמוסה.",
  play: "למשחק",
  code: "לקוד",
  heroAlt: "המסעדה במשחק: חדר הסועדים, האולם המרכזי והמטבח",
  facts: [
    { label: "קהל יעד", value: "תלמידי תיכון, ללא ידע מוקדם" },
    { label: "פורמט", value: "משחק דפדפן בעברית, 3 או 5 שלבים" },
    { label: "צוות", value: "פרויקט קורס בזוג" },
    { label: "כלים", value: "ChatGPT, Gemini, Antigravity, Cartesia" },
  ],
  challenge: {
    title: "האתגר",
    p: [
      "מודל TCP/IP הוא מופשט. תלמידים פוגשים אותו לעיתים קרובות כרשימה של שכבות לשינון, בלי להבין למה כל שכבה קיימת ומה קורה כשמשהו משתבש.",
      "רצינו שהם יבינו אותו תוך כדי משחק. כלל אחד הנחה אותנו מההתחלה: זה לא יהיה מבחן אמריקאי עם גרפיקה יפה. כל אינטראקציה צריכה ללמד משהו.",
    ],
  },
  idea: {
    title: "בוחרים רעיון",
    p: [
      "שקלנו מרכז בקרה של רשת, מסע של חבילת מידע אחת, משחק בלשים ברשת ומשחק שבו בונים רשת לבד. בחרנו במסעדה כי בני נוער כבר מכירים אותה: הזמנה עוברת בין כמה אנשים, לכל אחד יש תפקיד ברור, וכולם שמים לב כשהיא הולכת לאיבוד.",
      "כל שכבה במודל הפכה לתפקיד במסעדה:",
    ],
    layers: [
      {
        name: "שכבת היישום",
        color: "#29b6f6",
        role: "הסועדים והתפריט",
        idea: "יוצרת את ההודעה: מה הלקוח באמת רוצה",
      },
      {
        name: "שכבת התעבורה",
        color: "#2ecc71",
        role: "פליקס, אחראי המשמרת",
        idea: "מחלקת את ההזמנה לפתקים ממוספרים ומוודאת שכל אחד מהם מגיע",
      },
      {
        name: "שכבת הרשת",
        color: "#f39c12",
        role: "שירה, המארחת",
        idea: "מוסיפה את כתובת היעד ובוחרת את המסלול",
      },
      {
        name: "שכבת הקו",
        color: "#9b59b6",
        role: "המלצרים, אחד בכל חדר",
        idea: "מעבירה את הפתק תחנה אחר תחנה ובודקת שלא נפגם",
      },
      {
        name: "השכבה הפיזית",
        color: "#e74c3c",
        role: "הרצפה, הדלתות והמסוע",
        idea: "התשתית שהכול נע עליה",
      },
    ],
  },
  faults: {
    title: "לומדים מתקלות",
    p: [
      "הכי קל להבין רשת כשהיא מתקלקלת. כל שלב בנוי סביב תקלה אחת, שגורם לה איש מסתורי במגבעת, ומושג אחד שמסביר איך הרשת מתאוששת.",
      "המשחק הקל כולל את שלושת השלבים הראשונים, והמשחק הקשה את כל החמישה. אחרי כל תקלה המשוב עונה על שתי שאלות: מה קרה במסעדה, ומה זה אומר ברשת אמיתית.",
    ],
    stages: [
      { event: "הזמנה נחטפת בדרך למטבח", concept: "אובדן חבילות ושידור חוזר ב-TCP" },
      { event: "רוטב נשפך על הפתק", concept: "זיהוי שגיאות בעזרת CRC" },
      { event: "האולם המרכזי חסום", concept: "ניתוב דינמי" },
      { event: "המטבח מקבל את אותה הזמנה פעמיים", concept: "מספרי רצף וחבילות כפולות" },
      { event: "הפתקים מגיעים בסדר הלא נכון", concept: "הרכבה מחדש" },
    ],
  },
  world: {
    title: "עולם אחד בכל פעם",
    p: "בגרסאות הראשונות הופיעו יחד שמות מהמסעדה ומונחים מעולם הרשתות, והמסך נעשה עמוס. הפרדנו ביניהם. המשחק מתחיל בעולם המסעדה, ולחיצה על Ctrl מחליפה את שמות החדרים והדמויות במונחים המקבילים ברשת. כך אפשר קודם לעקוב אחרי הסיפור, ולבדוק את המונח הטכני כשצריך.",
    restaurant: {
      alt: "מפת המשחק עם השמות מהמסעדה",
      caption: "תצוגת המסעדה, ברירת המחדל",
    },
    network: { alt: "מפת המשחק עם מונחי הרשת", caption: "תצוגת הרשת, אחרי לחיצה על Ctrl" },
  },
  visual: {
    title: "עיצוב חזותי",
    p: [
      "התוצאות הראשונות נראו כמו אתר גנרי. כדי לקבל משחק אמיתי, הגדרנו שפה חזותית לפני שבנינו שוב: פיקסל-ארט חמים, מסעדה שנראית כמו בית בובות פתוח על רקע שחור, ולוחות בטורקיז כהה עם מסגרות זהב.",
      "הרצפות והקירות נשארים חמים ועדינים, כדי שלצבעים הבוהקים יהיה תפקיד. לכל שכבה יש צבע משלה, והדמות שהשחקן מפעיל מודגשת.",
    ],
    paletteAlt: "פלטת הצבעים של המשחק: גוני עץ, אבן ומהגוני, ואחריהם צבעי חמש השכבות וזהב",
  },
  text: {
    title: "פחות טקסט, התחלה מהירה",
    p: "במסך הפתיחה הראשון היו חמש לשוניות והרבה הסברים עוד לפני שהמשחק התחיל. צמצמנו לשלוש, הסרנו את מה שהשחקנים עדיין לא צריכים, והעברנו את ההיכרות עם החדרים והדמויות לסיור מודרך עם פליקס.",
    before: { alt: "מסך פתיחה מוקדם עם חמש לשוניות וטקסט צפוף", caption: "לפני" },
    after: { alt: "מסך פתיחה מאוחר יותר עם שלוש לשוניות ושתי בחירות ברורות", caption: "אחרי" },
  },
  ai: {
    title: "עבודה עם AI",
    p: "המשחק נוצר בקורס על בינה מלאכותית יוצרת והנדסת פרומפטים, ולכן התהליך היה חשוב לא פחות מהתוצאה.",
    steps: [
      {
        title: "מוצאים את הרעיון",
        text: "השווינו כיוונים ובחנו אנלוגיות בשיחות פתוחות עם ChatGPT, לפני שנכתבה שורת קוד אחת.",
      },
      {
        title: "כותבים אפיון",
        text: "יחד עם Gemini הפכנו את הרעיון למסמך אפיון תוכן: מטרות למידה, מיפוי השכבות, מהלך המשחק והמשוב.",
      },
      {
        title: "מגדירים את המראה",
        text: "אספנו ארבע תמונות השראה ממשחקים שאהבנו, זיקקנו מהן שפה חזותית משותפת וכתבנו מסמך עיצוב נפרד.",
      },
      {
        title: "בונים ומשפרים",
        text: "Antigravity בנה את אב הטיפוס הראשון משני המסמכים. משם תיקנו בכל פעם בעיה אחת מוגדרת, וציינו מה לשנות ומה חייב להישאר.",
      },
      {
        title: "מוסיפים מדריך",
        text: "כתבנו סיור מודרך בהובלת פליקס, ויצרנו לו קריינות ב-Cartesia שמסונכרנת לטקסט לפי חותמות זמן.",
      },
    ],
  },
  learned: {
    title: "מה למדנו",
    p: [
      "החלק הקשה ביותר היה התוכן. כדי לחבר כל אירוע במסעדה למושג הנכון ברשת, היינו צריכים קודם להבין את המודל בעצמנו. קראנו עליו, והמשכנו לבחון את האנלוגיה עד שהיא החזיקה.",
      "למדנו גם איך לשמור על שליטה בפרויקט גדול שנבנה עם AI. כששמרנו את האפיון ואת העיצוב בקבצים נפרדים וביקשנו שינויים קטנים ומדויקים, קיבלנו תוצאות טובות בהרבה מאשר עם בקשות כלליות.",
    ],
    link: "לשחק ב-Packet Bistro",
  },
};

export const packetBistro: Localized<typeof en> = { en, he };
