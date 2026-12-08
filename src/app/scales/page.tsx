import type { Metadata } from "next";
import Link from "next/link";
import { scaleGroups, scales } from "@/lib/scales";

export const metadata: Metadata = {
  title: "Scales and arpeggios",
  description:
    "Play-along violin scales and arpeggios in every key: major, minor, chromatic, one to three octaves.",
};

export default function ScalesPage() {
  return (
    <div className="flex flex-col gap-10">
      <section className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Scales and arpeggios
        </h1>
        <p className="mt-2 text-muted">
          Every key, starting from the lowest one the violin can play. Slow the
          tempo right down, switch on the metronome, and mute the melody when
          you are ready to play alone.
        </p>
      </section>

      {scaleGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className="scroll-mt-6"
        >
          <h2 id={`${group.id}-heading`} className="text-xl font-semibold">
            {group.title}
          </h2>
          <p className="mb-3 text-sm text-muted">{group.blurb}</p>
          <ul className="flex flex-wrap gap-2">
            {scales
              .filter((scale) => scale.group === group.id)
              .map((scale) => (
                <li key={scale.slug}>
                  <Link
                    href={`/tune/${scale.slug}`}
                    aria-label={scale.title}
                    className="inline-block min-w-14 rounded-lg border border-line bg-white px-3 py-2 text-center font-semibold transition hover:border-accent hover:shadow-sm"
                  >
                    {scale.short}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
