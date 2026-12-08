import { tunePreview } from "@/lib/preview";
import { getTune, tunes } from "@/lib/tunes";

// Each tune's notes in playing order (/previews/<slug>.json), written out at
// build time for the preview buttons in the library.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return tunes.map((tune) => ({ file: `${tune.slug}.json` }));
}

export async function GET(_request: Request, ctx: RouteContext<"/previews/[file]">) {
  const { file } = await ctx.params;
  const tune = getTune(file.replace(/\.json$/, ""));
  if (!tune) return new Response("Not found", { status: 404 });
  return Response.json(tunePreview(tune));
}
