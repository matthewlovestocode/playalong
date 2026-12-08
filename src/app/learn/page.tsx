import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Learn to read sheet music",
  description:
    "Six short lessons on reading sheet music for violin: the staff, rhythm, key signatures, repeats, where the notes are on the instrument, and how to hold the bow.",
};

export default function LearnPage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Learn to read sheet music
        </h1>
        <p className="mt-2 text-lg text-muted">
          Six short lessons that take you from “what are these dots?” to
          playing your first tune. Every example has a Play button, so you can
          hear what the notation means.
        </p>
      </section>

      <ol className="grid gap-3 sm:grid-cols-2">
        {lessons.map((lesson, index) => (
          <li key={lesson.slug}>
            <Link
              href={`/learn/${lesson.slug}`}
              className="flex h-full flex-col rounded-xl border border-line bg-white p-5 transition hover:border-accent hover:shadow-sm"
            >
              <span className="text-sm text-muted">Lesson {index + 1}</span>
              <span className="text-lg font-semibold">{lesson.title}</span>
              <span className="mt-1 text-sm text-muted">{lesson.blurb}</span>
            </Link>
          </li>
        ))}
      </ol>

      <section className="max-w-2xl rounded-xl border border-dashed border-line p-5">
        <h2 className="text-lg font-semibold">How to practise with this site</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
          <li>
            Open a tune and press Play. The highlighted bar on the score shows
            the note that is sounding.
          </li>
          <li>
            Drag the tempo slider down. Slow and correct beats fast and wrong.
          </li>
          <li>
            Follow along with your eyes first, then with your instrument, then
            switch Melody off and play it yourself over the metronome.
          </li>
          <li>Use Loop to go round a tune without stopping.</li>
        </ul>
      </section>
    </div>
  );
}
