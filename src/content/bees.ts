import type { Localized } from "../lib/i18n";

import img1 from "../assets/bees/image1.png.asset.json";
import img2 from "../assets/bees/image2.png.asset.json";
import img3 from "../assets/bees/image3.png.asset.json";
import img4 from "../assets/bees/image4.png.asset.json";
import vid1 from "../assets/bees/video1.mov.asset.json";
import vid2 from "../assets/bees/video2.mov.asset.json";

export type MediaItem =
  { kind: "image"; src: string; alt: Localized<string> } | { kind: "video"; src: string };

export const gallery: MediaItem[] = [
  { kind: "image", src: img1.url, alt: { en: "Bee close-up", he: "דבורים מקרוב" } },
  { kind: "video", src: vid1.url },
  { kind: "image", src: img2.url, alt: { en: "Hive frame", he: "מסגרת מהכוורת" } },
  { kind: "image", src: img3.url, alt: { en: "Beekeeping moment", he: "רגע של גידול דבורים" } },
  { kind: "video", src: vid2.url },
  { kind: "image", src: img4.url, alt: { en: "In the apiary", he: "במכוורת" } },
];

const en = {
  title: { before: "Why I grow ", highlight: "bees" },
  paragraphs: [
    "My fascination with wild bees began during my agricultural work, where I first witnessed the vital role of bumblebees in crop pollination. Driven by curiosity, I took a beekeeping course, got my own educational hive, and dove deep into bee biology and their critical ecological impact.",
    "Learning about the global threat of wild bee extinction - often worsened by the over-crowding of honeybee hives, which spreads diseases - changed everything for me. Today, my backyard hive isn't just a hobby; it's my personal commitment to protecting these incredible pollinators and raising awareness about ecological balance.",
  ],
};

const he: typeof en = {
  title: { before: "למה אני מגדלת ", highlight: "דבורים" },
  paragraphs: [
    "דבורי הבר כבשו אותי כשעבדתי בחקלאות. שם ראיתי לראשונה כמה דבורי הבומבוס חיוניות להאבקת גידולים. מתוך סקרנות יצאתי לקורס גידול דבורים, הבאתי הביתה כוורת לימודית וצללתי לביולוגיה של הדבורים ולהשפעה האקולוגית העצומה שלהן.",
    "כשלמדתי שדבורי הבר נמצאות בסכנת הכחדה עולמית, ושצפיפות של כוורות דבורי דבש מפיצה מחלות ולעיתים קרובות מחריפה את המצב, הכול השתנה מבחינתי. היום הכוורת בחצר שלי היא לא רק תחביב. היא המחויבות האישית שלי להגן על המאביקות המופלאות האלה ולהעלות את המודעות לאיזון האקולוגי.",
  ],
};

export const bees: Localized<typeof en> = { en, he };
