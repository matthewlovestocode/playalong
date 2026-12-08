import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { stats } from "@/lib/stats";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why musicteacher.tech transcribes sheet music from old public-domain books, what teachers may do with it (anything), and where each piece comes from.",
};

const books = [
  {
    title: "O’Neill’s Music of Ireland",
    detail: "Chicago, 1903. Jigs, reels, hornpipes and airs.",
  },
  {
    title: "Howe’s Musician’s Omnibus",
    detail: "Boston, 19th century. Old-time and American fiddle tunes.",
  },
  {
    title: "Bach-Gesellschaft Ausgabe",
    detail:
      "Leipzig, 1851–1899. The first complete Bach edition: the partitas, suites, Brandenburgs and concertos here, and the string parts of the Air.",
  },
  {
    title: "Old Time Jigs and Reels",
    detail: "Ditson, Boston. Dance tunes for fiddle.",
  },
  {
    title: "L’estro armonico and other first editions",
    detail:
      "Vivaldi, Handel, Beethoven and Wohlfahrt, from scans of 18th- and 19th-century prints.",
  },
  {
    title: "The Mutopia Project and Project Gutenberg",
    detail:
      "Volunteer-typeset public-domain editions, used where they are free of copyleft terms.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-14">
      <header>
        <p className="text-sm font-medium text-accent">About the project</p>
        <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          Free music from old books, for every music lesson.
        </h1>
        <p className="mt-5 text-lg text-muted">
          {site.name} transcribes sheet music from public-domain music books,
          some well over a century old, and turns it into scores you can play
          along with in the browser: a cursor that follows the music, a tempo
          you can slow right down, recorded string accompaniment, and grading
          as you play. Then you can print it, as many copies as you like.
        </p>
      </header>

      <section aria-labelledby="why">
        <h2 id="why" className="font-display text-2xl font-semibold">
          Why
        </h2>
        <div className="lesson mt-3 text-muted">
          <p>
            Most of the music students learn from is long out of copyright.
            The tunes in a fiddle book from 1903 or a Bach concerto belong to
            everyone. Yet most of it reaches students through sites that sell
            each piece as a download, often a few dollars per sheet, and
            licensed for one person. A teacher with twenty students pays twenty
            times for a page of music nobody owns.
          </p>
          <p className="mt-3">
            The old printed editions are still there, scanned in libraries and
            on the Internet Archive. This project reads them note by note,
            writes them out again as clean modern notation, checks every bar,
            and gives the result away.
          </p>
        </div>
      </section>

      <section
        id="teachers"
        aria-labelledby="teachers-heading"
        className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 sm:p-8"
      >
        <h2
          id="teachers-heading"
          className="font-display text-2xl font-semibold"
        >
          For music teachers
        </h2>
        <p className="mt-3 text-muted">
          Everything here is yours to use, in lessons and out of them. You
          don’t need an account, a subscription, or anyone’s permission.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Print a class set", "Use the Print button on any piece. Choose which parts to show first: the full score, or one part for each player. Make as many copies as you have students."],
            ["Hand it out and share it", "Email it to parents, put it in a shared folder, post it on your studio’s website."],
            ["Change it", "Download the MusicXML and open it in MuseScore, Finale, Sibelius or Dorico to add fingerings, bowings or a simpler version."],
            ["Sell or publish it, if you want", "Use it in your own method book or workbook. You don’t have to credit us."],
            ["Assign practice", "Send a student a link. They can slow it down, loop it, play with the accompaniment and have “Check me” grade each note."],
            ["Keep it", "The site and its code are open source, so the music can’t be taken away or put behind a paywall later."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-2xl bg-paper p-4">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <div className="lesson mt-6 text-sm text-muted">
          <p>
            <strong className="text-ink">The legal part, in plain words.</strong>{" "}
            The music is in the public domain, and our transcriptions are
            dedicated to it too, under{" "}
            <a href="https://creativecommons.org/publicdomain/zero/1.0/">
              Creative Commons CC0
            </a>
            . That means no rights are reserved: you may copy, print,
            distribute, adapt and perform it for any purpose, including
            commercial use, without asking and without credit. One exception:
            Pachelbel’s Canon is built on Creative Commons Attribution editions,
            so its page asks you to credit them (CC BY 4.0). Each piece’s page
            states its licence, and so does its MusicXML file.
          </p>
        </div>
      </section>

      <section aria-labelledby="features">
        <h2 id="features" className="font-display text-2xl font-semibold">
          What a play-along score does
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            ["Follows you through the music", "Real engraved notation. The sounding note lights up and the page scrolls for you, through repeats and first and second endings."],
            ["Slows down", "Any tempo from 30 to 200 beats a minute, changed while it plays. Loop a passage, or count in a bar first."],
            ["Plays with you", `Recorded violin, viola and cello. ${stats.accompanied} pieces have accompaniment: the other string parts of the original, from second violin to continuo, four-part harmony for carols, or a bass line from the piano part, with a mixer to set each one’s volume.`],
            ["Lets you play alone", "Mute the melody and play it yourself over the accompaniment or a metronome."],
            ["Grades each note", "“Check me” listens through your microphone and marks every note as right, early, late, sharp, flat, wrong or not heard, with a tally at the end. Hover a note to see how far off it was."],
            ["Teaches the basics", "Six lessons on reading music and holding the bow, a tuner, and scales and arpeggios in every key."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-line p-5">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 text-sm text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="sources"
        aria-labelledby="sources-heading"
        className="scroll-mt-24"
      >
        <h2
          id="sources-heading"
          className="font-display text-2xl font-semibold"
        >
          Where the music comes from
        </h2>
        <p className="mt-3 text-muted">
          {stats.fromBooks} of the {stats.tunes} pieces were transcribed from
          scans of printed books. The rest come from volunteer public-domain
          editions or are traditional tunes. Each piece links to the edition it
          was checked against. Among the books:
        </p>
        <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
          {books.map((book) => (
            <li key={book.title} className="p-4">
              <span className="font-semibold">{book.title}</span>
              <span className="block text-sm text-muted">{book.detail}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          The full list, piece by piece, is in{" "}
          <a
            href={`${site.repo}/blob/main/SOURCES.md`}
            className="font-medium text-accent underline underline-offset-2"
          >
            SOURCES.md
          </a>
          . Only public-domain music goes in: modern
          arrangements and editions, and tunes written in the bluegrass era,
          stay out.
        </p>
      </section>

      <section aria-labelledby="open">
        <h2 id="open" className="font-display text-2xl font-semibold">
          Open source, no strings
        </h2>
        <div className="lesson mt-3 text-muted">
          <p>
            No accounts, no ads, no tracking. The site is static files: nothing
            you play or record leaves your browser. The code is MIT-licensed
            and on <a href={site.repo}>GitHub</a>, where you can suggest a tune,
            report a wrong note, or add a transcription yourself. The string
            recordings are Versilian Studios’ VSCO 2 Community Edition (CC0),
            and the notation is drawn by{" "}
            <a href="https://opensheetmusicdisplay.org/">
              OpenSheetMusicDisplay
            </a>
            .
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/#library"
            className="rounded-full bg-accent px-5 py-2.5 font-semibold text-paper transition hover:bg-accent-dark"
          >
            Browse the library
          </Link>
          <a
            href={site.repo}
            className="rounded-full border border-line bg-white px-5 py-2.5 font-semibold transition hover:border-ink"
          >
            View on GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
