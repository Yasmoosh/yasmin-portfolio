import type { Localized } from "../lib/i18n";

import b1 from "../assets/books/image1.png.asset.json";
import b2 from "../assets/books/image2.png.asset.json";
import b3 from "../assets/books/image3.png.asset.json";
import b4 from "../assets/books/image4.png.asset.json";
import b5 from "../assets/books/image5.png.asset.json";
import b6 from "../assets/books/image6.png.asset.json";
import b7 from "../assets/books/image7.png.asset.json";
import b8 from "../assets/books/image8.png.asset.json";
import b9 from "../assets/books/image9.png.asset.json";
import b10 from "../assets/books/image10.png.asset.json";
import b11 from "../assets/books/image11.png.asset.json";
import b12 from "../assets/books/image12.png.asset.json";
import b13 from "../assets/books/image13.png.asset.json";
import b14 from "../assets/books/image14.png.asset.json";
import b15 from "../assets/books/image15.png.asset.json";
import b16 from "../assets/books/image16.png.asset.json";
import b17 from "../assets/books/image17.png.asset.json";
import b18 from "../assets/books/image18.png.asset.json";
import b19 from "../assets/books/image19.png.asset.json";
import b20 from "../assets/books/image20.png.asset.json";

export type Book = {
  title: string;
  author: string;
  he?: { title: string; author: string }; // published Hebrew edition, when verified
  rating: number;
  image: string;
};

export const books: Book[] = [
  { title: "Heap Earth Upon It", author: "Chloe Michelle Howarth", rating: 4.75, image: b5.url },
  {
    title: "The Alloy of Law",
    author: "Brandon Sanderson",
    he: { title: "חוק ומסג", author: "ברנדון סנדרסון" },
    rating: 4,
    image: b10.url,
  },
  { title: "The Gate of the Feral Gods", author: "Matt Dinniman", rating: 4, image: b12.url },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    he: { title: "פרויקט הייל מרי", author: "אנדי וייר" },
    rating: 4.75,
    image: b8.url,
  },
  { title: "Dungeon Crawler Carl", author: "Matt Dinniman", rating: 5, image: b4.url },
  {
    title: "The Well of Ascension",
    author: "Brandon Sanderson",
    he: { title: "באר האלוהות", author: "ברנדון סנדרסון" },
    rating: 5,
    image: b13.url,
  },
  {
    title: "The Final Empire",
    author: "Brandon Sanderson",
    he: { title: "האימפריה האחרונה", author: "ברנדון סנדרסון" },
    rating: 5,
    image: b15.url,
  },
  {
    title: "Emily Wilde's Encyclopaedia of Faeries",
    author: "Heather Fawcett",
    rating: 3.75,
    image: b1.url,
  },
  {
    title: "Atlas: The Story of Pa Salt",
    author: "Harry Whittaker, Lucinda Riley",
    he: { title: "אטלס - סיפורו של פא סולט", author: "הארי ויטאקר, לוסינדה ריילי" },
    rating: 4.75,
    image: b2.url,
  },
  { title: "The Secret Garden", author: "Frances Hodgson Burnett", rating: 3.5, image: b20.url },
  {
    title: "The Seven Sisters",
    author: "Lucinda Riley",
    he: { title: "שבע האחיות", author: "לוסינדה ריילי" },
    rating: 4.5,
    image: b14.url,
  },
  {
    title: "The Gardener's Year",
    author: "Karel Čapek",
    he: { title: "שנת הגנן", author: "קארל צ׳אפק" },
    rating: 4,
    image: b3.url,
  },
  { title: "Shark Heart: A Love Story", author: "Emily Habeck", rating: 5, image: b17.url },
  { title: "How to Build a Car", author: "Adrian Newey", rating: 4, image: b18.url },
  { title: "The Wedding People", author: "Alison Espach", rating: 4.5, image: b19.url },
  { title: "Sunburn", author: "Chloe Michelle Howarth", rating: 5, image: b9.url },
  { title: "Everything is Tuberculosis", author: "John Green", rating: 4.5, image: b7.url },
  { title: "A Beautifully Foolish Endeavor", author: "Hank Green", rating: 4.5, image: b11.url },
  {
    title: "World Cup Wishes",
    author: "Eshkol Nevo",
    he: { title: "משאלה אחת ימינה", author: "אשכול נבו" },
    rating: 4.75,
    image: b6.url,
  },
  { title: "The Anthropocene Reviewed", author: "John Green", rating: 4.5, image: b16.url },
];

const en = {
  title: { highlight: "Books", after: " I've loved" },
  intro:
    "A scattered shelf of recent reads - mostly fantasy, some literary fiction, and the occasional non-fiction detour. Ratings are entirely my own and change with my mood.",
  cover: (title: string) => `Cover of ${title}`,
  rating: (rating: number) => `${rating} out of 5`,
};

const he: typeof en = {
  title: { highlight: "ספרים", after: " שאהבתי" },
  intro:
    "מדף מפוזר של ספרים שקראתי לאחרונה: בעיקר פנטזיה, קצת ספרות יפה, ומדי פעם גיחה לספרי עיון. הדירוגים אישיים לגמרי ומשתנים לפי מצב הרוח.",
  cover: (title) => `הכריכה של ${title}`,
  rating: (rating) => `${rating} מתוך 5`,
};

export const booksPage: Localized<typeof en> = { en, he };
