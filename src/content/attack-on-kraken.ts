import type { Localized } from "../lib/i18n";

const en = {
  lead: "A pirate game where students sort what they've learned by firing cannonballs at a Kraken, and an authoring tool that lets teachers fill it with any subject.",
  play: "Play the game",
  heroAlt:
    "Gameplay: the Kraken holds two categories while the player aims a cannon loaded with an item",
  facts: [
    { label: "Audience", value: "Students in grades 7–9 and their teachers" },
    { label: "Team", value: "Three-person course project, 2026" },
    {
      label: "My role",
      value: "Developed the authoring tool, contributed to the game's code and design",
    },
    { label: "Built with", value: "Unity, C#, Blazor, Figma" },
  ],
  challenge: {
    title: "The challenge",
    p: [
      "Practice at the end of a unit often feels like one more worksheet. We wanted to give middle-school students something closer to the games they already play, without losing the learning.",
      "We also didn't want to build a game about one topic. Teachers needed to create their own versions, in any subject, with no programming knowledge. So the project became two connected products: a game and an editor.",
    ],
  },
  how: {
    title: "How it plays",
    steps: [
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
    ],
    p: "The Kraken's life bar is also the progress bar: it shows how many items are left to sort. Immediate feedback and second chances let students learn by trial and error, and the timer keeps the game moving if they get stuck.",
  },
  editor: {
    title: "The authoring tool",
    p: [
      "This was my part of the project. I developed the web editor where teachers create a game, add categories and items as text or images, set the timer, and publish it with a code.",
      "The editor guides teachers toward a good activity through a few simple rules:",
    ],
    rules: [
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
    ],
    after: [
      "These rules are visible while teachers work: a checklist at the top shows which publishing conditions are met, and counters show how much room is left.",
      "The editor also protects their work. Deleting always asks for confirmation, leaving with unsaved changes shows a warning, and errors appear in plain language. It shares the game's pirate world, so creating content feels like part of the adventure.",
    ],
    figure: {
      alt: "The game editor: categories on the right, items as cannonballs, timer options, and a checklist of publishing conditions",
      caption: "The editor: categories, items, timer and publishing conditions on one screen",
    },
  },
  connecting: {
    title: "Connecting the two",
    p: "The editor saves each game to a database. When a student enters a code, the Unity game asks the server for it, and only published games are returned. The game then builds itself from that content: it creates one tentacle for each category, downloads the images and shuffles the items. Teachers can update a game without anyone touching the code.",
  },
  deck: {
    title: "Clearing the deck",
    p: [
      "Our first design was rich in detail, and that was the problem. Clouds, waves and props competed with the characters and the question. From one version to the next, we simplified the background and gave every object on screen a reason to be there.",
      "A pyramid of cannonballs kept raising questions about what it was for. We replaced it with a treasure chest that holds the instructions, so the same space now helps the player.",
    ],
    openingBefore: {
      alt: "First opening screen: a stormy, detailed scene with a small code field",
      caption: "Opening screen, before",
    },
    openingAfter: {
      alt: "Final opening screen: a calmer scene with a large code panel and sample codes",
      caption: "After: more room for the code, with sample games to try",
    },
    deckBefore: { alt: "Early deck with a large pyramid of cannonballs", caption: "Before" },
    deckAfter: {
      alt: "Final deck with an open treasure chest showing the instructions",
      caption: "After",
    },
  },
  story: {
    title: "Keeping it in the story",
    p: [
      "Our lecturer suggested making the settings buttons feel like part of the story. We gave them to a parrot: he holds pause and mute like pocket watches, and when the sound is off, his beak is tied shut.",
      "The same thinking shaped the rest of the game. Static reactions became animations, the cannon follows the player's aim, and opening and closing films tell the story of the battle.",
    ],
    parrotAlt: "A parrot with a tied beak holding the mute and pause buttons",
    film: {
      alt: "Scene from the opening film: the Kraken rises behind a frightened pirate",
      caption: "From the opening film",
    },
  },
  summary: {
    title: "A summary that teaches",
    p: "The final screen does more than show a score. Students see which items they knew right away and which they should go over again. We replaced the rolled-up map with an open one, which freed space for the part that matters.",
    before: {
      alt: "Early summary with small results inside a decorated scroll",
      caption: "Before",
    },
    after: {
      alt: "Final summary with large, readable results by category",
      caption: "After",
    },
  },
  learned: {
    title: "What I learned",
    p: [
      "I loved seeing static Figma screens turn into a living product. It took a lot of trial and error, including running the project again and again just to move one object slightly to the left.",
      "The most interesting challenge was the editor's logic: what should happen when someone edits, replaces or deletes something, and how to make it feel simple. Working closely as a team, with each of us leading a part, let us take the project further than any of us could have alone.",
    ],
    link: "Play Attack on Kraken",
  },
};

const he: typeof en = {
  lead: "משחק פיראטים שבו תלמידים ממיינים את מה שלמדו ויורים פגזי תותח על קראקן, וכלי עריכה שמאפשר למורים למלא אותו בתוכן מכל מקצוע.",
  play: "למשחק",
  heroAlt: "מתוך המשחק: הקראקן מחזיק שתי קטגוריות, והשחקן מכוון תותח שטעון בפריט",
  facts: [
    { label: "קהל יעד", value: "תלמידי כיתות ז׳-ט׳ והמורים שלהם" },
    { label: "צוות", value: "פרויקט קורס של שלושה סטודנטים, 2026" },
    { label: "התפקיד שלי", value: "פיתוח כלי העריכה, והשתתפות בקוד ובעיצוב של המשחק" },
    { label: "כלים", value: "Unity, C#\u200e, Blazor, Figma" },
  ],
  challenge: {
    title: "האתגר",
    p: [
      "תרגול בסוף יחידת לימוד מרגיש לעיתים קרובות כמו עוד דף עבודה. רצינו לתת לתלמידי חטיבת הביניים משהו שקרוב יותר למשחקים שהם כבר משחקים, בלי לוותר על הלמידה.",
      "גם לא רצינו לבנות משחק על נושא אחד. המורים היו צריכים ליצור גרסאות משלהם, בכל מקצוע ובלי ידע בתכנות. כך הפך הפרויקט לשני מוצרים מחוברים: משחק ועורך.",
    ],
  },
  how: {
    title: "איך משחקים",
    steps: [
      {
        title: "מזינים קוד",
        text: "לכל משחק יש קוד משלו, כך שהמורה יכול לשלוח את הכיתה ישר לתוכן הנכון.",
      },
      {
        title: "מכוונים ויורים",
        text: "כל פריט הוא פגז תותח וכל קטגוריה היא זרוע. השחקן מחליט לאן הפריט שייך ויורה.",
      },
      {
        title: "רואים מה קרה",
        text: "הקראקן והפיראט מגיבים מיד. אחרי תשובה שגויה הפריט חוזר לתור לניסיון נוסף.",
      },
      {
        title: "מסכמים",
        text: "מסך הסיכום מציג את כל הפריטים לפי קטגוריה, ומסמן בצבע אחר את אלה שנענו נכון כבר בפעם הראשונה.",
      },
    ],
    p: "מד החיים של הקראקן הוא גם מד ההתקדמות: הוא מראה כמה פריטים נשארו למיין. המשוב המיידי וההזדמנות השנייה מאפשרים ללמוד בניסוי וטעייה, והטיימר שומר על הקצב גם כשנתקעים.",
  },
  editor: {
    title: "כלי העריכה",
    p: [
      "זה היה החלק שלי בפרויקט. פיתחתי את עורך הרשת שבו המורים יוצרים משחק, מוסיפים קטגוריות ופריטים כטקסט או כתמונות, קובעים את הזמן ומפרסמים את המשחק עם קוד.",
      "העורך מכוון את המורים לפעילות טובה בעזרת כמה כללים פשוטים:",
    ],
    rules: [
      {
        rule: "לפחות 2 קטגוריות עם 2 פריטים בכל אחת",
        reason: "אי אפשר לפרסם משחק דל מכדי להיות אתגר.",
      },
      {
        rule: "עד 6 קטגוריות עם 6 פריטים בכל אחת",
        reason: "מונע עומס ועוזר למורים להתמקד בעיקר.",
      },
      {
        rule: "15, 30 או 45 שניות לפריט, או ללא הגבלה",
        reason: "המורים שולטים בלחץ וברמת הקושי.",
      },
      {
        rule: "תמונות עד 500KB",
        reason: "המשחקים נטענים מהר ורצים היטב במחשבים של התלמידים.",
      },
    ],
    after: [
      "הכללים גלויים תוך כדי העבודה: רשימה בראש המסך מראה אילו תנאי פרסום כבר מתקיימים, ומונים מראים כמה מקום נשאר.",
      "העורך גם שומר על העבודה של המורים. לפני כל מחיקה מופיעה בקשת אישור, יציאה בלי לשמור מקפיצה אזהרה, והשגיאות מנוסחות בשפה פשוטה. הוא מעוצב בעולם הפיראטי של המשחק, כך שגם יצירת התוכן מרגישה כמו חלק מההרפתקה.",
    ],
    figure: {
      alt: "עורך המשחק: קטגוריות מימין, פריטים בצורת פגזי תותח, אפשרויות זמן ורשימת תנאים לפרסום",
      caption: "העורך: קטגוריות, פריטים, זמן ותנאי פרסום במסך אחד",
    },
  },
  connecting: {
    title: "החיבור בין השניים",
    p: "העורך שומר כל משחק במסד נתונים. כשתלמיד מזין קוד, המשחק ב-Unity מבקש אותו מהשרת, ורק משחקים שפורסמו חוזרים. אז המשחק בונה את עצמו מהתוכן: הוא יוצר זרוע לכל קטגוריה, מוריד את התמונות ומערבב את הפריטים. המורים יכולים לעדכן משחק בלי שאיש ייגע בקוד.",
  },
  deck: {
    title: "מפנים את הסיפון",
    p: [
      "העיצוב הראשון שלנו היה עשיר בפרטים, וזו הייתה הבעיה. עננים, גלים ואביזרים התחרו בדמויות ובשאלה. מגרסה לגרסה פישטנו את הרקע, ונתנו לכל חפץ על המסך סיבה להיות שם.",
      "ערימה של פגזי תותח עוררה שוב ושוב את השאלה למה היא משמשת. החלפנו אותה בתיבת אוצר עם ההוראות, וכך אותו מקום על המסך עוזר לשחקן.",
    ],
    openingBefore: {
      alt: "מסך הפתיחה הראשון: סצנה סוערת ועמוסה עם שדה קוד קטן",
      caption: "מסך הפתיחה, לפני",
    },
    openingAfter: {
      alt: "מסך הפתיחה הסופי: סצנה רגועה יותר עם לוח קוד גדול וקודים לדוגמה",
      caption: "אחרי: יותר מקום לקוד, ומשחקים לדוגמה להתנסות",
    },
    deckBefore: { alt: "הסיפון בגרסה מוקדמת, עם ערימה גדולה של פגזי תותח", caption: "לפני" },
    deckAfter: { alt: "הסיפון הסופי, עם תיבת אוצר פתוחה שמציגה את ההוראות", caption: "אחרי" },
  },
  story: {
    title: "נשארים בתוך הסיפור",
    p: [
      "המרצה שלנו הציע שכפתורי ההגדרות ירגישו כמו חלק מהסיפור. נתנו אותם לתוכי: הוא מחזיק את כפתורי ההשהיה וההשתקה כמו שעוני כיס, וכשהצליל כבוי המקור שלו קשור.",
      "אותה חשיבה עיצבה גם את שאר המשחק. תגובות סטטיות הפכו לאנימציות, התותח עוקב אחרי הכיוון של השחקן, וסרטוני פתיחה וסיום מספרים את סיפור הקרב.",
    ],
    parrotAlt: "תוכי עם מקור קשור מחזיק את כפתורי ההשתקה וההשהיה",
    film: {
      alt: "סצנה מסרטון הפתיחה: הקראקן מתרומם מאחורי פיראט מבוהל",
      caption: "מתוך סרטון הפתיחה",
    },
  },
  summary: {
    title: "סיכום שמלמד",
    p: "המסך האחרון לא מסתפק בציון. התלמידים רואים אילו פריטים ידעו מיד ועל אילו כדאי לחזור. החלפנו את המפה המגולגלת במפה פתוחה, וכך התפנה מקום לחלק החשוב.",
    before: { alt: "מסך סיכום מוקדם עם תוצאות קטנות בתוך מגילה מעוטרת", caption: "לפני" },
    after: { alt: "מסך הסיכום הסופי עם תוצאות גדולות וקריאות לפי קטגוריה", caption: "אחרי" },
  },
  learned: {
    title: "מה למדתי",
    p: [
      "אהבתי לראות מסכים סטטיים ב-Figma הופכים למוצר חי. זה דרש הרבה ניסוי וטעייה, כולל להריץ את הפרויקט שוב ושוב רק כדי להזיז אובייקט אחד קצת שמאלה.",
      "האתגר המעניין ביותר היה ההיגיון של העורך: מה צריך לקרות כשמישהו עורך, מחליף או מוחק משהו, ואיך גורמים לזה להרגיש פשוט. עבדנו בצמוד כצוות, כל אחד הוביל חלק, וכך הגענו רחוק יותר משכל אחד מאיתנו היה מגיע לבד.",
    ],
    link: "לשחק ב-Attack on Kraken",
  },
};

export const kraken: Localized<typeof en> = { en, he };
