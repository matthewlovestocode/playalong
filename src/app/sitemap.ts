import type { MetadataRoute } from "next";
import { lessons } from "@/lib/lessons";
import { site } from "@/lib/site";
import { allTunes } from "@/lib/tunes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about/",
    "/scales/",
    "/learn/",
    ...lessons.map((lesson) => `/learn/${lesson.slug}/`),
    "/tuner/",
    "/compose/",
    "/open/",
    ...allTunes.map((tune) => `/tune/${tune.slug}/`),
  ];
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
