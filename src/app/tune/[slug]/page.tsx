import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Player from "@/components/Player";
import { tuneToMusicXml } from "@/lib/musicxml";
import { allTunes, genres, getTune } from "@/lib/tunes";

export function generateStaticParams() {
  return allTunes.map((tune) => ({ slug: tune.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tune/[slug]">): Promise<Metadata> {
  const tune = getTune((await params).slug);
  return tune ? { title: tune.title } : {};
}

export default function TunePage({ params }: PageProps<"/tune/[slug]">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <TuneView params={params} />
    </Suspense>
  );
}

async function TuneView({ params }: { params: Promise<{ slug: string }> }) {
  const tune = getTune((await params).slug);
  if (!tune) notFound();
  const genre = genres.find((g) => g.id === tune.genre);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <Link
          href={
            tune.group
              ? `/scales#${tune.group}`
              : genre
                ? `/#${genre.id}`
                : "/"
          }
          className="text-sm text-muted hover:text-ink"
        >
          {tune.group ? "← All scales" : `← ${genre?.title ?? "All tunes"}`}
        </Link>
        <p className="mt-2 text-sm text-muted">
          {tune.group ? "Scale" : tune.level}
          {genre && ` · ${genre.title}`} · {tune.key} · {tune.time[0]}/
          {tune.time[1]}
        </p>
        {tune.source && (
          <p className="mt-1 text-sm text-muted">
            Public-domain music. Transcription checked against{" "}
            <a
              href={tune.source}
              className="underline underline-offset-2 hover:text-ink"
              rel="noreferrer"
            >
              {new URL(tune.source).hostname.replace(/^www\./, "")}
            </a>
            .
          </p>
        )}
        {tune.credit && (
          <p className="mt-1 text-sm text-muted">{tune.credit}</p>
        )}
      </div>
      <Player source={tuneToMusicXml(tune)} bpm={tune.bpm} />
    </div>
  );
}
