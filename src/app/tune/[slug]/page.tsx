import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Player from "@/components/Player";
import PrintButton from "@/components/PrintButton";
import PrintParts from "@/components/PrintParts";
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
  if (!tune) return {};
  const description = `${tune.title}${tune.composer ? ` by ${tune.composer}` : ""}: free play-along sheet music in ${tune.key}. Play it slowly, have each note checked, then print or download it.`;
  return {
    title: tune.title,
    description,
    alternates: { canonical: `/tune/${tune.slug}/` },
    openGraph: { title: tune.title, description, url: `/tune/${tune.slug}/` },
  };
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
      <div className="rounded-2xl border border-line bg-white p-5 print:hidden">
        <nav aria-label="Breadcrumb" className="text-sm text-muted print:hidden">
          <Link href={tune.group ? "/scales" : "/#library"} className="hover:text-ink">
            {tune.group ? "Scales" : "Library"}
          </Link>
          {!tune.group && genre && (
            <>
              <span aria-hidden="true" className="mx-1.5">/</span>
              <Link href={`/#${genre.id}`} className="hover:text-ink">
                {genre.title}
              </Link>
            </>
          )}
        </nav>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl print:sr-only">
          {tune.title}
        </h1>
        {tune.composer && (
          <p className="text-muted print:hidden">{tune.composer}</p>
        )}
        <ul className="mt-3 flex flex-wrap gap-1.5 text-xs print:hidden">
          {[tune.group ? "Scale" : tune.level, tune.key, `${tune.time[0]}/${tune.time[1]}`, `${tune.bpm} bpm`].map(
            (item) => (
              <li key={item} className="rounded-full bg-paper px-2.5 py-1 text-muted">
                {item}
              </li>
            ),
          )}
          {tune.accompaniment?.length ? (
            <li className="rounded-full bg-accent/10 px-2.5 py-1 font-medium text-accent">
              With {tune.accompaniment.map((part) => part.name).join(", ")}
            </li>
          ) : null}
        </ul>
        <div className="mt-4 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between print:border-0 print:pt-0">
          <div className="space-y-1 text-sm text-muted">
            {tune.source && (
              <p>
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
            {tune.credit && <p>{tune.credit}</p>}
            <p>
              {licence.id === "CC0-1.0"
                ? "Free to print, copy and share: public domain under "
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
          </div>
          <div className="flex shrink-0 flex-wrap gap-2 print:hidden">
            <a
              href={download}
              download
              className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-ink"
            >
              Download MusicXML
            </a>
            {!tune.accompaniment?.length && (
              <PrintButton className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-ink/85" />
            )}
          </div>
        </div>
        {tune.accompaniment?.length ? (
          <div className="mt-4">
            <PrintParts
              parts={[tune.part ?? "Violin", ...tune.accompaniment.map((part) => part.name)]}
            />
          </div>
        ) : null}
      </div>
      <Player source={tuneToMusicXml(tune, rightsNotice(tune))} bpm={tune.bpm} />
      {/* The licence in each printed page's bottom-left margin. */}
      <style>{`@page { @bottom-left { content: "${
        licence.id === "CC0-1.0" ? "Public domain (CC0)" : "CC BY 4.0"
      }"; font: 8pt system-ui, sans-serif; color: #6b625a; } }`}</style>
    </div>
  );
}
