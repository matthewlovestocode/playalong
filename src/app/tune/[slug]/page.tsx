import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Player from "@/components/Player";
import PrintButton from "@/components/PrintButton";
import { licenceOf, rightsNotice } from "@/lib/licence";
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
  const licence = licenceOf(tune);
  const download = `/scores/${tune.slug}.musicxml`;
  // Lets search engines and other software read the licence.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MusicComposition",
    name: tune.title,
    composer: tune.composer || undefined,
    license: licence.url,
    isAccessibleForFree: true,
    encoding: {
      "@type": "MediaObject",
      contentUrl: download,
      encodingFormat: "application/vnd.recordare.musicxml+xml",
      license: licence.url,
    },
  };

  return (
    <div className="flex flex-col gap-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div>
        <Link
          href={
            tune.group
              ? `/scales#${tune.group}`
              : genre
                ? `/#${genre.id}`
                : "/"
          }
          className="text-sm text-muted hover:text-ink print:hidden"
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
        <p className="mt-1 text-sm text-muted">
          {licence.id === "CC0-1.0"
            ? "Free to print, copy and share: this sheet music is in the public domain under "
            : "Free to print, copy and share, with the credit above, under "}
          <a
            href={licence.url}
            rel="license noreferrer"
            className="underline underline-offset-2 hover:text-ink"
          >
            {licence.name}
          </a>
          .
        </p>
        <div className="mt-3 flex flex-wrap gap-2 print:hidden">
          <a
            href={download}
            download
            className="rounded-full border border-line px-4 py-1.5 text-sm font-medium transition hover:bg-white"
          >
            Download MusicXML
          </a>
          <PrintButton className="rounded-full border border-line px-4 py-1.5 text-sm font-medium transition hover:bg-white" />
        </div>
      </div>
      <Player source={tuneToMusicXml(tune, rightsNotice(tune))} bpm={tune.bpm} />
    </div>
  );
}
