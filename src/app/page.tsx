import Link from "next/link";
import { scaleGroups, scales } from "@/lib/scales";
import { genres, tunes, type Tune } from "@/lib/tunes";

const levels: { title: string; levels: Tune["level"][] }[] = [
  { title: "First tunes", levels: ["Warm-up", "Beginner"] },
  { title: "Easy", levels: ["Easy"] },
  { title: "Intermediate", levels: ["Intermediate"] },
  { title: "Advanced", levels: ["Advanced"] },
];

const shelves = genres
  .map((genre) => ({
    ...genre,
    tunes: tunes.filter((tune) => tune.genre === genre.id),
  }))
  .filter((shelf) => shelf.tunes.length > 0);

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight">
          Play-along sheet music for violin
        </h1>
        <p className="mt-3 text-lg text-muted">
          Pick a tune, slow it down as much as you like, and follow the cursor
          while you play. Free, with no account needed.
        </p>
        <p className="mt-3 text-muted">
          New to reading music?{" "}
          <Link
            href="/learn"
            className="font-medium text-accent underline underline-offset-2"
          >
            Learn to read sheet music
          </Link>{" "}
          in six short lessons.
        </p>
      </section>

      <section aria-labelledby="scales-heading">
        <h2 id="scales-heading" className="mb-1 text-xl font-semibold">
          Scales and arpeggios
        </h2>
        <p className="mb-4 text-muted">
          {scales.length} warm-ups in every key, each with the same play-along
          controls.
        </p>
        <ul className="flex flex-wrap gap-2">
          {scaleGroups.map((group) => (
            <li key={group.id}>
              <Link
                href={`/scales#${group.id}`}
                className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition hover:border-accent"
              >
                {group.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Genres">
        <h2 className="mb-1 text-xl font-semibold">Tunes by genre</h2>
        <p className="mb-4 text-muted">
          {tunes.length} tunes, each sorted from easiest to hardest.
        </p>
        <ul className="flex flex-wrap gap-2">
          {shelves.map((shelf) => (
            <li key={shelf.id}>
              <a
                href={`#${shelf.id}`}
                className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition hover:border-accent"
              >
                {shelf.title}{" "}
                <span className="text-muted">{shelf.tunes.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {shelves.map((shelf) => (
        <section
          key={shelf.id}
          aria-labelledby={shelf.id}
          className="flex scroll-mt-6 flex-col gap-5"
        >
          <div>
            <h2 id={shelf.id} className="text-2xl font-semibold">
              {shelf.title}
            </h2>
            <p className="mt-1 text-muted">{shelf.blurb}</p>
          </div>
          {levels
            .map((level) => ({
              ...level,
              tunes: shelf.tunes.filter((tune) =>
                level.levels.includes(tune.level),
              ),
            }))
            .filter((level) => level.tunes.length > 0)
            .map((level) => (
              <div key={level.title}>
                <h3 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">
                  {level.title}
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {level.tunes.map((tune) => (
                    <li key={tune.slug}>
                      <Link
                        href={`/tune/${tune.slug}`}
                        className="flex h-full flex-col rounded-xl border border-line bg-white p-5 transition hover:border-accent hover:shadow-sm"
                      >
                        <span className="text-lg font-semibold">
                          {tune.title}
                        </span>
                        <span className="text-sm text-muted">
                          {tune.composer}
                        </span>
                        <span className="mt-auto pt-3 text-sm text-muted">
                          {tune.key} · {tune.time[0]}/{tune.time[1]} ·{" "}
                          {tune.bpm} bpm
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </section>
      ))}

      <section className="rounded-xl border border-dashed border-line p-5">
        <h2 className="text-lg font-semibold">Write your own tune</h2>
        <p className="mt-1 text-muted">
          Click notes onto a staff, then play your tune back with the same
          controls. It is saved in your browser.
        </p>
        <Link
          href="/compose"
          className="mt-3 inline-block rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
        >
          Compose
        </Link>
      </section>

      <section className="rounded-xl border border-dashed border-line p-5">
        <h2 className="text-lg font-semibold">Have your own sheet music?</h2>
        <p className="mt-1 text-muted">
          Open any MusicXML file (.musicxml, .xml or .mxl) exported from
          MuseScore, Finale, Sibelius or Dorico and play along with it. The file
          stays on your device.
        </p>
        <Link
          href="/open"
          className="mt-3 inline-block rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
        >
          Open a file
        </Link>
      </section>
    </div>
  );
}
