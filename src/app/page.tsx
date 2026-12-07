import Link from "next/link";
import { scaleGroups, scales } from "@/lib/scales";
import { tunes, type Tune } from "@/lib/tunes";

const groups: { id: string; title: string; levels: Tune["level"][] }[] = [
  { id: "first-tunes", title: "First tunes", levels: ["Warm-up", "Beginner"] },
  { id: "easy", title: "Easy classics", levels: ["Easy"] },
  { id: "intermediate", title: "Intermediate", levels: ["Intermediate"] },
  { id: "advanced", title: "Advanced", levels: ["Advanced"] },
];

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
          in five short lessons.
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

      {groups
        .filter((group) =>
          tunes.some((tune) => group.levels.includes(tune.level)),
        )
        .map((group) => (
        <section key={group.title} aria-labelledby={group.id}>
          <h2 id={group.id} className="mb-4 text-xl font-semibold">
            {group.title}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tunes
              .filter((tune) => group.levels.includes(tune.level))
              .map((tune) => (
                <li key={tune.slug}>
                  <Link
                    href={`/tune/${tune.slug}`}
                    className="flex h-full flex-col rounded-xl border border-line bg-white p-5 transition hover:border-accent hover:shadow-sm"
                  >
                    <span className="text-lg font-semibold">{tune.title}</span>
                    <span className="text-sm text-muted">{tune.composer}</span>
                    <span className="mt-auto pt-3 text-sm text-muted">
                      {tune.key} · {tune.time[0]}/{tune.time[1]} · {tune.bpm}{" "}
                      bpm
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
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
