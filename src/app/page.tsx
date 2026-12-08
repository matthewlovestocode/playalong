import Link from "next/link";
import Library, { type LibraryTune } from "@/components/Library";
import { stats } from "@/lib/stats";
import { genres, tunes } from "@/lib/tunes";

const libraryTunes: LibraryTune[] = tunes.map((tune) => ({
  slug: tune.slug,
  title: tune.title,
  composer: tune.composer,
  genre: tune.genre,
  level: tune.level,
  key: tune.key,
  time: `${tune.time[0]}/${tune.time[1]}`,
  accompanied: Boolean(tune.accompaniment?.length),
}));

const steps = [
  {
    title: "Rescued from old books",
    text: "Tunes are transcribed note by note from public-domain collections: O’Neill’s Music of Ireland (1903), Howe’s Musician’s Omnibus, the 1885 Bach-Gesellschaft edition and more.",
  },
  {
    title: "Played along with",
    text: "Real engraved notation with a cursor that follows the music. Slow it down, loop it, and play with recorded violin, viola and cello parts.",
  },
  {
    title: "Checked as you play",
    text: "“Check me” listens through the microphone, grades every note (right, early, late, sharp, flat or missed) and shows how far off each one was. Lessons and practice tips cover the rest.",
  },
  {
    title: "Printed and shared, free",
    text: "Every score is public domain. Print a class set, hand it out, post it on your own site. No account, no fee per copy, no permission needed.",
  },
];

const tools = [
  {
    href: "/scales",
    title: "Scales and arpeggios",
    text: `${stats.scales} warm-ups in every key, one to three octaves.`,
  },
  {
    href: "/learn",
    title: "Learn to read music",
    text: "Six short lessons, from the staff to holding the bow.",
  },
  {
    href: "/tuner",
    title: "Tuner",
    text: "For violin, viola and cello, with reference tones.",
  },
  {
    href: "/compose",
    title: "Compose",
    text: "Click notes onto a staff and play them back.",
  },
  {
    href: "/open",
    title: "Open your own file",
    text: "Play along with any MusicXML file. It never leaves your device.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <section className="staff-paper -mx-4 -mt-8 border-b border-line px-4 pt-14 pb-16 sm:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="inline-block rounded-full border border-line bg-white px-3 py-1 text-sm font-medium text-accent">
              Free sheet music for music teachers and students
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.1] font-semibold tracking-tight sm:text-6xl">
              Old music books, brought back to play.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              We transcribe music from public-domain books into scores you can
              play along with, have graded as you play, and print for every
              student, free, with no licence fees per copy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#library"
                className="rounded-full bg-accent px-6 py-3 font-semibold text-paper transition hover:bg-accent-dark"
              >
                Browse the library
              </a>
              <Link
                href="/about#teachers"
                className="rounded-full border border-ink/20 bg-white px-6 py-3 font-semibold transition hover:border-ink"
              >
                For music teachers
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              { value: stats.tunes, label: "pieces to play" },
              { value: stats.scales, label: "scales and arpeggios" },
              { value: stats.accompanied, label: "with string accompaniment" },
              { value: "$0", label: "per copy, per student" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-line bg-white p-5 shadow-sm"
              >
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-semibold text-accent">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="how-heading">
        <h2
          id="how-heading"
          className="font-display text-3xl font-semibold tracking-tight"
        >
          From a 120-year-old page to your music stand
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-white p-5"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">
                {index + 1}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="teachers-heading"
        className="rounded-3xl bg-ink px-6 py-10 text-paper sm:px-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <h2
              id="teachers-heading"
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Teaching shouldn’t cost a few dollars a page, per student.
            </h2>
            <p className="mt-4 text-paper/75">
              Sheet music sites charge for every copy, and a studio of twenty
              students pays twenty times. The music here is already in the
              public domain, and so are our transcriptions. Print as many as
              you need, put them in your method book, email them to parents,
              upload them to your own site. Nobody will ever send you a bill.
            </p>
          </div>
          <ul className="space-y-3 text-paper/90">
            {[
              "Free to print, copy and hand out",
              "Free to redistribute and adapt",
              "MusicXML download for MuseScore, Finale, Sibelius and Dorico",
              "No accounts, ads or tracking",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                {item}
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/about#teachers"
                className="inline-block rounded-full bg-paper px-5 py-2.5 font-semibold text-ink transition hover:bg-white"
              >
                What you can do with the music
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="library" aria-labelledby="library-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="library-heading"
              className="font-display text-3xl font-semibold tracking-tight"
            >
              The library
            </h2>
            <p className="mt-1 text-muted">
              Classical pieces, fiddle tunes, folk songs, carols and études.
              Every one plays along, and prints.
            </p>
          </div>
        </div>
        <Library
          tunes={libraryTunes}
          genres={genres.map((g) => ({
            id: g.id,
            title: g.title,
            blurb: g.blurb,
          }))}
        />
      </section>

      <section aria-labelledby="tools-heading">
        <h2
          id="tools-heading"
          className="font-display text-3xl font-semibold tracking-tight"
        >
          Practice tools
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:border-accent hover:shadow-md"
              >
                <span className="font-semibold">{tool.title}</span>
                <span className="mt-1 text-sm text-muted">{tool.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
