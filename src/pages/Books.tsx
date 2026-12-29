import { Copyright } from "../components/Copyright";
import { Highlight } from "../components/Highlight";
import { books, booksPage, type Book } from "../content/books";
import type { Lang } from "../lib/i18n";

// Deterministic per-index vertical offset for a staggered, non-grid feel.
const offsets = [0, 24, 8, 32, 0, 20, 12, 28, 4, 16, 0, 24, 8, 32, 4, 20, 12, 28, 0, 16];
const widths = [
  180, 210, 170, 200, 190, 220, 180, 200, 175, 205, 195, 185, 210, 180, 200, 190, 215, 175, 205,
  195,
];

function Stars({ rating, label }: { rating: number; label: string }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.25 && rating - full < 0.75;
  const extraFull = rating - full >= 0.75 ? 1 : 0;
  const totalFull = full + extraFull;
  const empty = 5 - totalFull - (half ? 1 : 0);
  return (
    <div
      className="flex items-center gap-0.5 text-[0.9rem] leading-none"
      role="img"
      aria-label={label}
    >
      {Array.from({ length: totalFull }).map((_, i) => (
        <span key={`f${i}`} className="text-[hsl(45_90%_50%)]">
          ★
        </span>
      ))}
      {half && <span className="inline-block text-[hsl(45_90%_50%)] rtl:-scale-x-100">⯨</span>}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`e${i}`} className="text-foreground/20">
          ★
        </span>
      ))}
      <span className="ms-1.5 text-xs text-foreground/60">{rating}</span>
    </div>
  );
}

function BookCard({ book, i, lang }: { book: Book; i: number; lang: Lang }) {
  const t = booksPage[lang];
  const { title, author } = (lang === "he" && book.he) || book;
  const top = offsets[i % offsets.length];
  const w = widths[i % widths.length];
  return (
    <div
      className="mb-8 inline-block w-full break-inside-avoid px-2"
      style={{ marginTop: `${top}px` }}
    >
      <div
        className="group mx-auto transition-transform duration-300 hover:-translate-y-1"
        style={{ maxWidth: `${w}px` }}
      >
        <div className="overflow-hidden rounded-md bg-foreground/5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]">
          <img
            src={book.image}
            alt={t.cover(title)}
            loading="lazy"
            className="block h-auto w-full object-cover"
          />
        </div>
        <div className="mt-3 px-1">
          <h3 className="text-sm font-semibold leading-snug text-foreground">
            <bdi>{title}</bdi>
          </h3>
          <p className="mt-0.5 text-xs text-foreground/60">
            <bdi>{author}</bdi>
          </p>
          <div className="mt-1.5">
            <Stars rating={book.rating} label={t.rating(book.rating)} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BooksPage({ lang }: { lang: Lang }) {
  const t = booksPage[lang];
  return (
    <>
      <main className="mx-auto max-w-[1400px] px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-8 lg:px-10">
        <header className="mb-12 max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            <Highlight color="hobby-books">{t.title.highlight}</Highlight>
            {t.title.after}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground/70">{t.intro}</p>
        </header>

        <div className="[column-fill:_balance] columns-2 gap-4 sm:columns-3 lg:columns-4 xl:columns-5">
          {books.map((book, i) => (
            <BookCard key={book.title} book={book} i={i} lang={lang} />
          ))}
        </div>
      </main>
      <footer className="mx-auto max-w-[1400px] px-4 pb-8 pt-4 text-center sm:px-6 sm:pb-10 lg:px-10">
        <p className="text-xs text-muted-foreground">
          <Copyright />
        </p>
      </footer>
    </>
  );
}
