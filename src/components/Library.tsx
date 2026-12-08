"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  idlePreview,
  previewState,
  stopPreview,
  subscribePreview,
  togglePreview,
} from "@/lib/previewPlayer";

export type LibraryTune = {
  slug: string;
  title: string;
  composer: string;
  genre: string;
  level: string;
  key: string;
  time: string;
  accompanied: boolean;
};

type Genre = { id: string; title: string; blurb: string };

const levelGroups = [
  { id: "first", title: "First tunes", levels: ["Warm-up", "Beginner"] },
  { id: "easy", title: "Easy", levels: ["Easy"] },
  { id: "intermediate", title: "Intermediate", levels: ["Intermediate"] },
  { id: "advanced", title: "Advanced", levels: ["Advanced"] },
];

// The chosen genre lives in the address (#classical), so it can be linked to
// and the Back button works.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** Lower-cases and strips accents, so "fur elise" finds "Für Elise". */
function fold(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export default function Library({
  tunes,
  genres,
}: {
  tunes: LibraryTune[];
  genres: Genre[];
}) {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
  const genre = genres.find((g) => g.id === hash)?.id ?? null;
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<string | null>(null);
  const preview = useSyncExternalStore(subscribePreview, previewState, () => idlePreview);
  // Leaving the library (e.g. opening a tune) ends any preview.
  useEffect(() => stopPreview, []);

  const matches = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    const levels = levelGroups.find((l) => l.id === level)?.levels;
    return tunes.filter(
      (tune) =>
        (!genre || tune.genre === genre) &&
        (!levels || levels.includes(tune.level)) &&
        words.every((word) =>
          fold(`${tune.title} ${tune.composer} ${tune.key}`).includes(word),
        ),
    );
  }, [tunes, genre, level, query]);

  const shelves = genres
    .map((g) => ({ ...g, tunes: matches.filter((t) => t.genre === g.id) }))
    .filter((shelf) => shelf.tunes.length > 0);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search the library</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, composer or key"
              className="w-full rounded-full border border-line bg-paper px-4 py-2.5 text-base outline-none focus:border-accent"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            Level
            <select
              value={level ?? ""}
              onChange={(event) => setLevel(event.target.value || null)}
              className="rounded-full border border-line bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="">Any</option>
              {levelGroups.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </label>
        </div>
        <nav aria-label="Genres">
          <ul className="flex flex-wrap gap-2">
            <li>
              <a
                href="#library"
                aria-current={genre === null ? "true" : undefined}
                className={chip(genre === null)}
              >
                All <span className="opacity-60">{tunes.length}</span>
              </a>
            </li>
            {genres.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  aria-current={genre === g.id ? "true" : undefined}
                  className={chip(genre === g.id)}
                >
                  {g.title}{" "}
                  <span className="opacity-60">
                    {tunes.filter((t) => t.genre === g.id).length}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="-mt-4 text-sm text-muted" aria-live="polite">
        {matches.length === tunes.length
          ? `${tunes.length} pieces, easiest first.`
          : `${matches.length} of ${tunes.length} pieces.`}
      </p>

      {shelves.length === 0 && (
        <p className="rounded-2xl border border-dashed border-line p-8 text-center text-muted">
          Nothing{" "}
          {genre ? `in ${genres.find((g) => g.id === genre)?.title}` : ""}{" "}
          matches. Try another word, or{" "}
          <a
            href="#library"
            className="font-medium text-accent underline underline-offset-2"
            onClick={() => {
              // Across the whole library, keep the words being searched for.
              if (!genre) setQuery("");
              setLevel(null);
            }}
          >
            {genre ? "search the whole library" : "clear the search"}
          </a>
          .
        </p>
      )}

      {shelves.map((shelf) => (
        <section
          key={shelf.id}
          id={shelf.id}
          aria-labelledby={`${shelf.id}-heading`}
          className="flex flex-col gap-5"
        >
          <div className="border-b border-line pb-2">
            <h3
              id={`${shelf.id}-heading`}
              className="font-display text-2xl font-semibold"
            >
              {shelf.title}
            </h3>
            <p className="text-sm text-muted">{shelf.blurb}</p>
          </div>
          {levelGroups
            .map((l) => ({
              ...l,
              tunes: shelf.tunes.filter((t) => l.levels.includes(t.level)),
            }))
            .filter((l) => l.tunes.length > 0)
            .map((l) => (
              <div key={l.id}>
                <h4 className="mb-3 text-xs font-semibold tracking-wider text-muted uppercase">
                  {l.title}
                </h4>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {l.tunes.map((tune) => (
                    <li key={tune.slug}>
                      <TuneCard
                        tune={tune}
                        preview={preview.slug === tune.slug ? preview.status : "idle"}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}

function chip(active: boolean) {
  return `inline-block rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
    active
      ? "border-ink bg-ink text-paper"
      : "border-line bg-paper hover:border-accent"
  }`;
}

function TuneCard({
  tune,
  preview,
}: {
  tune: LibraryTune;
  preview: "idle" | "loading" | "playing";
}) {
  const active = preview !== "idle";
  return (
    <div className="group relative h-full">
      <Link
        href={`/tune/${tune.slug}`}
        className={`flex h-full flex-col rounded-xl border bg-white p-4 pr-11 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md ${
          active ? "border-accent shadow-md" : "border-line"
        }`}
      >
        <span className="font-semibold leading-snug group-hover:text-accent">
          {tune.title}
        </span>
        <span className="mt-0.5 text-sm text-muted">{tune.composer}</span>
        <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-3 text-xs text-muted">
          <span className="rounded-full bg-paper px-2 py-0.5">{tune.key}</span>
          <span className="rounded-full bg-paper px-2 py-0.5">{tune.time}</span>
          {tune.accompanied && (
            <span className="rounded-full bg-accent/10 px-2 py-0.5 font-medium text-accent">
              With accompaniment
            </span>
          )}
        </span>
      </Link>
      <button
        type="button"
        onClick={() => void togglePreview(tune.slug)}
        aria-label={`${active ? "Stop" : "Listen to"} ${tune.title}${
          tune.accompanied && !active ? ", with accompaniment" : ""
        }`}
        aria-pressed={active}
        title={active ? "Stop" : tune.accompanied ? "Listen, with accompaniment" : "Listen"}
        className={`absolute top-3.5 right-3.5 flex size-7 items-center justify-center rounded-full transition group-hover:-translate-y-0.5 ${
          active
            ? "bg-accent text-white"
            : "border border-line bg-paper text-ink hover:border-accent hover:bg-accent hover:text-white"
        }`}
      >
        {preview === "loading" ? (
          <span
            aria-hidden="true"
            className="size-3 animate-spin rounded-full border-2 border-white/40 border-t-white"
          />
        ) : preview === "playing" ? (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-2.5 fill-current">
            <rect x="3" y="3" width="10" height="10" rx="1.5" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-px size-2.5 fill-current">
            <path d="M4 2.5v11a.5.5 0 0 0 .76.43l9-5.5a.5.5 0 0 0 0-.86l-9-5.5A.5.5 0 0 0 4 2.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}
