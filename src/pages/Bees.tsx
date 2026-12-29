import { Copyright } from "../components/Copyright";
import { Highlight } from "../components/Highlight";
import { bees, gallery, type MediaItem } from "../content/bees";
import type { Lang } from "../lib/i18n";

const offsets = [0, 28, 8, 36, 12, 20];
const widths = [220, 260, 210, 250, 230, 240];

function GalleryItem({ item, i, lang }: { item: MediaItem; i: number; lang: Lang }) {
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
          {item.kind === "image" ? (
            <img
              src={item.src}
              alt={item.alt[lang]}
              loading="lazy"
              className="block h-auto w-full object-cover"
            />
          ) : (
            <video
              src={item.src}
              className="block h-auto w-full object-cover"
              muted
              loop
              playsInline
              autoPlay
              controls
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function BeesPage({ lang }: { lang: Lang }) {
  const t = bees[lang];
  return (
    <>
      <main className="mx-auto max-w-[1400px] px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-8 lg:px-10">
        <header className="mb-12 max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {t.title.before}
            <Highlight color="hobby-bees">{t.title.highlight}</Highlight>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-foreground/75">{t.paragraphs[0]}</p>
          <p className="mt-4 text-base leading-relaxed text-foreground/75">{t.paragraphs[1]}</p>
        </header>

        <div className="[column-fill:_balance] columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((item, i) => (
            <GalleryItem key={i} item={item} i={i} lang={lang} />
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
