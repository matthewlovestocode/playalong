import { rightsNotice } from "@/lib/licence";
import { tuneToMusicXml } from "@/lib/musicxml";
import { allTunes, getTune } from "@/lib/tunes";

// Each tune's score as a MusicXML file (/scores/<slug>.musicxml), written
// out at build time, for opening in notation software or printing.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return allTunes.map((tune) => ({ file: `${tune.slug}.musicxml` }));
}

export async function GET(_request: Request, ctx: RouteContext<"/scores/[file]">) {
  const { file } = await ctx.params;
  const tune = getTune(file.replace(/\.musicxml$/, ""));
  if (!tune) return new Response("Not found", { status: 404 });
  return new Response(tuneToMusicXml(tune, rightsNotice(tune)), {
    headers: { "Content-Type": "application/vnd.recordare.musicxml+xml" },
  });
}
