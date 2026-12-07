import { tuneToMusicXml } from "./musicxml";

/** The lessons of the Learn section, in reading order. */
export const lessons = [
  {
    slug: "staff",
    title: "The staff and note names",
    blurb: "Five lines, a clef, and the seven letters that name every note.",
  },
  {
    slug: "rhythm",
    title: "Rhythm: how long notes last",
    blurb: "Note values, rests, dots, ties and time signatures.",
  },
  {
    slug: "keys",
    title: "Sharps, flats and key signatures",
    blurb: "What ♯, ♭ and ♮ do, and how to read the signs after the clef.",
  },
  {
    slug: "road-map",
    title: "Bar lines, repeats and other signs",
    blurb: "Finding your way through a piece, and the marks around the notes.",
  },
  {
    slug: "violin",
    title: "From the page to the violin",
    blurb: "Where each written note lives on the four strings.",
  },
  {
    slug: "bow",
    title: "Holding the bow",
    blurb: "Where each finger goes, with a photo and a diagram.",
  },
] as const;

export type LessonSlug = (typeof lessons)[number]["slug"];

type ExampleOptions = {
  fifths?: number;
  time?: [number, number];
  bpm?: number;
  pickup?: number;
};

/** MusicXML for a short example written in the tune notation. */
export function example(notes: string, options: ExampleOptions = {}): string {
  return tuneToMusicXml({
    slug: "example",
    title: "Example",
    composer: "",
    key: "",
    fifths: options.fifths ?? 0,
    time: options.time ?? [4, 4],
    bpm: options.bpm ?? 80,
    pickup: options.pickup,
    level: "Beginner",
    notes,
  });
}
