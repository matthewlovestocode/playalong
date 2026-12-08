import type { Tune } from "./tunes";

/**
 * The licence the sheet music on this site is shared under.
 *
 * Every tune is public-domain music, and this project's own transcriptions
 * are dedicated to the public domain under CC0: anyone may copy, print,
 * share, adapt and use them, for any purpose, without asking or giving
 * credit. Tunes transcribed from a Creative Commons Attribution edition
 * (those with a `credit`) can't be passed on more freely than that, so they
 * are shared under CC BY 4.0, with the credit. See LICENSE-CONTENT.md.
 */
export type Licence = {
  /** SPDX identifier. */
  id: "CC0-1.0" | "CC-BY-4.0";
  name: string;
  url: string;
  /** What it lets people do, in a few words. */
  summary: string;
};

export const CC0: Licence = {
  id: "CC0-1.0",
  name: "CC0 1.0",
  url: "https://creativecommons.org/publicdomain/zero/1.0/",
  summary: "No rights reserved: free to copy, print, share and adapt for any purpose, without asking.",
};

export const CC_BY: Licence = {
  id: "CC-BY-4.0",
  name: "CC BY 4.0",
  url: "https://creativecommons.org/licenses/by/4.0/",
  summary: "Free to copy, print, share and adapt for any purpose, crediting the source.",
};

export function licenceOf(tune: Tune): Licence {
  return tune.credit ? CC_BY : CC0;
}

/** The licence notice carried inside a tune's MusicXML file. */
export function rightsNotice(tune: Tune): string {
  const licence = licenceOf(tune);
  return [
    `${licence.name}. ${licence.summary}`,
    tune.credit,
    licence.url,
  ]
    .filter(Boolean)
    .join(" ");
}
