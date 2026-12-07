import type { Tune } from "./tunes";

/**
 * Scales and arpeggios, generated for every key rather than typed out.
 *
 * Each one starts on the lowest tonic the violin can play (from the open G
 * string upwards) and is spelled the way the key signature spells it, so
 * G-sharp harmonic minor really does get its F double-sharp.
 */

export type ScaleGroup = { id: string; title: string; blurb: string };

export const scaleGroups: ScaleGroup[] = [
  {
    id: "major-1",
    title: "Major scales, one octave",
    blurb: "Quarter notes, up and down.",
  },
  {
    id: "major-2",
    title: "Major scales, two octaves",
    blurb: "Eighth notes, up and down.",
  },
  {
    id: "major-3",
    title: "Major scales, three octaves",
    blurb: "For shifting practice, in the keys that fit the fingerboard.",
  },
  {
    id: "minor-natural",
    title: "Natural minor scales, two octaves",
    blurb: "The key signature, with nothing raised.",
  },
  {
    id: "minor-harmonic",
    title: "Harmonic minor scales, two octaves",
    blurb: "Raised seventh in both directions.",
  },
  {
    id: "minor-melodic",
    title: "Melodic minor scales, two octaves",
    blurb: "Raised sixth and seventh going up, natural coming down.",
  },
  {
    id: "arpeggio-major",
    title: "Major arpeggios, two octaves",
    blurb: "Root, third and fifth.",
  },
  {
    id: "arpeggio-minor",
    title: "Minor arpeggios, two octaves",
    blurb: "Root, minor third and fifth.",
  },
  {
    id: "chromatic",
    title: "Chromatic scales, two octaves",
    blurb: "Every semitone: sharps going up, flats coming down.",
  },
];

const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const NATURAL = [0, 2, 4, 5, 7, 9, 11];
/** MIDI number of the violin's open G string. */
const LOWEST = 55;

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const NATURAL_MINOR = [0, 2, 3, 5, 7, 8, 10];
const HARMONIC_MINOR = [0, 2, 3, 5, 7, 8, 11];
const MELODIC_MINOR = [0, 2, 3, 5, 7, 9, 11];

/** Keys in order of their lowest tonic on the violin: [tonic, fifths]. */
const MAJOR_KEYS: [string, number][] = [
  ["G", 1],
  ["Ab", -4],
  ["A", 3],
  ["Bb", -2],
  ["B", 5],
  ["C", 0],
  ["Db", -5],
  ["D", 2],
  ["Eb", -3],
  ["E", 4],
  ["F", -1],
  ["F#", 6],
];
const MINOR_KEYS: [string, number][] = [
  ["G", -2],
  ["G#", 5],
  ["A", 0],
  ["Bb", -5],
  ["B", 2],
  ["C", -3],
  ["C#", 4],
  ["D", -1],
  ["Eb", -6],
  ["E", 1],
  ["F", -4],
  ["F#", 3],
];

type Tonic = { name: string; letter: number; midi: number };

function parseTonic(name: string): Tonic {
  const letter = LETTERS.indexOf(name[0]);
  const alter = name.endsWith("#") ? 1 : name.endsWith("b") ? -1 : 0;
  const pitchClass = (NATURAL[letter] + alter + 12) % 12;
  let midi = LOWEST;
  while (midi % 12 !== pitchClass) midi++;
  return { name, letter, midi };
}

/** Spells a MIDI note using the given letter name, e.g. (66, F) -> "F#4". */
function spell(midi: number, letter: number): string {
  const alter = ((((midi % 12) - NATURAL[letter] + 18) % 12) + 12) % 12 - 6;
  const octave = Math.floor((midi - alter) / 12) - 1;
  const accidental = alter > 0 ? "#".repeat(alter) : "b".repeat(-alter);
  return `${LETTERS[letter % 7]}${accidental}${octave}`;
}

/** The note on a scale degree; degree 7 is the tonic an octave up. */
function degree(tonic: Tonic, steps: number[], index: number): string {
  const midi = tonic.midi + 12 * Math.floor(index / 7) + steps[index % 7];
  return spell(midi, (tonic.letter + index) % 7);
}

/** Up `octaves` octaves and back down, visiting only the given degrees. */
function upAndDown(
  tonic: Tonic,
  up: number[],
  down: number[],
  octaves: number,
  degrees: number[] = [0, 1, 2, 3, 4, 5, 6],
): string[] {
  const indices: number[] = [];
  for (let octave = 0; octave < octaves; octave++) {
    for (const d of degrees) indices.push(octave * 7 + d);
  }
  const top = octaves * 7;
  return [
    ...indices.map((i) => degree(tonic, up, i)),
    degree(tonic, up, top),
    ...indices.reverse().map((i) => degree(tonic, down, i)),
  ];
}

const SHARP_NAMES = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
const FLAT_NAMES = [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6];

function chromatic(tonic: Tonic, octaves: number): string[] {
  const span = octaves * 12;
  const name = (offset: number, letters: number[]) =>
    offset % 12 === 0
      ? spell(tonic.midi + offset, tonic.letter)
      : spell(tonic.midi + offset, letters[(tonic.midi + offset) % 12]);
  const notes: string[] = [];
  for (let i = 0; i <= span; i++) notes.push(name(i, SHARP_NAMES));
  for (let i = span - 1; i >= 0; i--) notes.push(name(i, FLAT_NAMES));
  return notes;
}

/** Gives every note the same length, except a longer final note. */
function rhythm(notes: string[], unit: string, last: string): string {
  return notes
    .map((note, i) => `${note}:${i === notes.length - 1 ? last : unit}`)
    .join(" ");
}

const pretty = (name: string) => name.replace("#", "♯").replace("b", "♭");
const slugify = (name: string) =>
  name[0].toLowerCase() +
  (name.endsWith("#") ? "-sharp" : name.length > 1 ? "-flat" : "");

const OCTAVES = ["", "one octave", "two octaves", "three octaves"];

function scale(
  group: string,
  kind: string,
  [name, fifths]: [string, number],
  mode: "major" | "minor",
  octaves: number,
  notes: string,
  time: [number, number] = [4, 4],
): Tune {
  return {
    slug: `scale-${slugify(name)}-${kind.replace(/ /g, "-")}-${octaves}`,
    title: `${pretty(name)} ${kind}, ${OCTAVES[octaves]}`,
    composer: "",
    key: `${pretty(name)} ${mode}`,
    fifths,
    time,
    bpm: octaves === 1 ? 72 : 80,
    level: "Warm-up",
    group,
    short: pretty(name),
    notes,
  };
}

function build(): Tune[] {
  const out: Tune[] = [];

  for (const key of MAJOR_KEYS) {
    const tonic = parseTonic(key[0]);
    out.push(
      scale(
        "major-1",
        "major scale",
        key,
        "major",
        1,
        rhythm(upAndDown(tonic, MAJOR, MAJOR, 1), "q", "h"),
      ),
      scale(
        "major-2",
        "major scale",
        key,
        "major",
        2,
        rhythm(upAndDown(tonic, MAJOR, MAJOR, 2), "e", "h"),
      ),
    );
    // Three octaves from D4 already reaches D7; higher keys run out of string.
    if (tonic.midi <= 62) {
      out.push(
        scale(
          "major-3",
          "major scale",
          key,
          "major",
          3,
          rhythm(upAndDown(tonic, MAJOR, MAJOR, 3), "e", "h."),
        ),
      );
    }
    out.push(
      scale(
        "arpeggio-major",
        "major arpeggio",
        key,
        "major",
        2,
        rhythm(upAndDown(tonic, MAJOR, MAJOR, 2, [0, 2, 4]), "q", "h."),
        [3, 4],
      ),
    );
  }

  for (const key of MINOR_KEYS) {
    const tonic = parseTonic(key[0]);
    const minor = (group: string, kind: string, up: number[], down: number[]) =>
      scale(
        group,
        kind,
        key,
        "minor",
        2,
        rhythm(upAndDown(tonic, up, down, 2), "e", "h"),
      );
    out.push(
      minor(
        "minor-natural",
        "natural minor scale",
        NATURAL_MINOR,
        NATURAL_MINOR,
      ),
      minor(
        "minor-harmonic",
        "harmonic minor scale",
        HARMONIC_MINOR,
        HARMONIC_MINOR,
      ),
      minor(
        "minor-melodic",
        "melodic minor scale",
        MELODIC_MINOR,
        NATURAL_MINOR,
      ),
      scale(
        "arpeggio-minor",
        "minor arpeggio",
        key,
        "minor",
        2,
        rhythm(
          upAndDown(tonic, NATURAL_MINOR, NATURAL_MINOR, 2, [0, 2, 4]),
          "q",
          "h.",
        ),
        [3, 4],
      ),
    );
  }

  for (const [name] of MAJOR_KEYS) {
    const tonic = parseTonic(name);
    out.push({
      ...scale(
        "chromatic",
        "chromatic scale",
        [name, 0],
        "major",
        2,
        rhythm(chromatic(tonic, 2), "e", "w"),
      ),
      key: `From ${pretty(name)}`,
    });
  }

  return out;
}

export const scales: Tune[] = build();
