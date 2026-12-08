import { scales } from "./scales";
import { tunes } from "./tunes";

/** Numbers shown on the home and About pages, counted from the library. */
export const stats = {
  tunes: tunes.length,
  scales: scales.length,
  accompanied: tunes.filter((tune) => tune.accompaniment?.length).length,
  /** Tunes transcribed from a scanned printed book. */
  fromBooks: tunes.filter((tune) =>
    /archive\.org|digitale-sammlungen|gutenberg|wikimedia/.test(
      tune.source ?? "",
    ),
  ).length,
};
