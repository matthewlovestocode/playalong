import type { InstrumentName } from "./samples";
import { scales } from "./scales";

/**
 * Built-in tune library.
 *
 * Every tune here is in the public domain (traditional melodies or composers
 * who died well over a century ago), so the app can be freely redistributed.
 *
 * Tunes are written in a tiny text notation that `musicxml.ts` turns into
 * MusicXML:
 *
 *   <pitch><octave>[:<duration>]   e.g.  A4   F#5:h   Bb3:e   D5:q.
 *   r[:<duration>]                 a rest
 *
 * Durations: w (whole), h (half), q (quarter, the default), e (eighth),
 * s (sixteenth), t (thirty-second). Add "." for a dotted note, "3" for a
 * triplet (three "e3" fill one quarter), and end a note with "~" to tie it to
 * the next one, e.g. "D5:h.~ D5:q".
 *
 * Bar lines ("|") are optional; measures are computed from the time signature
 * and a bar line in the wrong place is an error. Repeats are written "|:" and
 * ":|" (or ":|:" between two repeated strains) and may fall mid-bar, before
 * the pickup to the next strain. "[1" and "[2" open first and second endings.
 * There is no da capo sign: write the return out in full.
 *
 * A tune may have `accompaniment` parts in the same notation, e.g. a cello
 * bass line. They are drawn on staves below the tune and played with it;
 * "Check me" listens only for the tune.
 */
/** The styles the tune library is split into on the home page. */
export const genres = [
  {
    id: "classical",
    title: "Classical",
    blurb: "Concertos, sonatas, partitas and well-loved themes.",
  },
  {
    id: "fiddle",
    title: "Old-time and bluegrass",
    blurb: "American fiddle tunes: reels, breakdowns, hornpipes and waltzes.",
  },
  {
    id: "celtic",
    title: "Celtic fiddle",
    blurb: "Irish and Scottish jigs and reels.",
  },
  {
    id: "folk",
    title: "Folk songs",
    blurb: "Traditional songs and nursery tunes.",
  },
  {
    id: "holiday",
    title: "Hymns and carols",
    blurb: "Christmas carols and hymn tunes.",
  },
  {
    id: "etude",
    title: "Études",
    blurb: "Short studies written to build technique.",
  },
] as const;

export type Genre = (typeof genres)[number]["id"];

export type Tune = {
  slug: string;
  title: string;
  composer: string;
  /** Tunes only: the style it is listed under on the home page. */
  genre?: Genre;
  /** Display name of the key, e.g. "A major". */
  key: string;
  /** Position on the circle of fifths: sharps are positive, flats negative. */
  fifths: number;
  /** Time signature as [beats, beatType]. */
  time: [number, number];
  /** Suggested tempo in quarter notes per minute. */
  bpm: number;
  /** Length of the pickup (anacrusis) in quarter notes, if the tune has one. */
  pickup?: number;
  level: "Warm-up" | "Beginner" | "Easy" | "Intermediate" | "Advanced";
  /** Scales only: the id of the group it is listed under on the Scales page. */
  group?: string;
  /** Scales only: a short label for the list, e.g. "A♭". */
  short?: string;
  /** Where the transcription was checked against, for attribution. */
  source?: string;
  /** Credit a source's licence asks for, shown under the title. */
  credit?: string;
  /** Name of the part you play, if not "Violin" (e.g. "Violin 1"). */
  part?: string;
  /** The part you play. */
  notes: string;
  /**
   * Other instruments' parts, played along with yours and shown on staves
   * below it. Each must last exactly as long as `notes`, bar for bar.
   */
  accompaniment?: Part[];
};

export type Part = {
  /** Shown beside its staff, e.g. "Cello". */
  name: string;
  /** Which recordings play it (a viola part plays on the cello's). */
  instrument: InstrumentName;
  /** Defaults to treble for violin and bass for cello; violas use alto. */
  clef?: Clef;
  notes: string;
};

export type Clef = "treble" | "alto" | "bass";

export const tunes: (Tune & { genre: Genre })[] = [
  {
    slug: "twinkle-twinkle-little-star",
    title: "Twinkle, Twinkle, Little Star",
    composer: "Traditional (French melody, 18th c.)",
    genre: "folk",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 88,
    level: "Beginner",
    notes: `
      A4 A4 E5 E5 | F#5 F#5 E5:h | D5 D5 C#5 C#5 | B4 B4 A4:h |
      E5 E5 D5 D5 | C#5 C#5 B4:h | E5 E5 D5 D5 | C#5 C#5 B4:h |
      A4 A4 E5 E5 | F#5 F#5 E5:h | D5 D5 C#5 C#5 | B4 B4 A4:h
    `,
  },
  {
    slug: "frere-jacques",
    title: "Frère Jacques",
    composer: "Traditional (French round)",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 96,
    level: "Beginner",
    notes: `
      D4 E4 F#4 D4 | D4 E4 F#4 D4 | F#4 G4 A4:h | F#4 G4 A4:h |
      A4:e B4:e A4:e G4:e F#4 D4 | A4:e B4:e A4:e G4:e F#4 D4 |
      D4 A3 D4:h | D4 A3 D4:h
    `,
  },
  {
    slug: "au-clair-de-la-lune",
    title: "Au clair de la lune",
    composer: "Traditional (French folk song)",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 92,
    level: "Beginner",
    notes: `
      D4 D4 D4 E4 | F#4:h E4:h | D4 F#4 E4 E4 | D4:w |
      D4 D4 D4 E4 | F#4:h E4:h | D4 F#4 E4 E4 | D4:w |
      E4 E4 E4 E4 | B3:h B3:h | E4 D4 C#4 B3 | A3:w |
      D4 D4 D4 E4 | F#4:h E4:h | D4 F#4 E4 E4 | D4:w
    `,
  },
  {
    slug: "lightly-row",
    title: "Lightly Row",
    composer: "Traditional (German folk song)",
    genre: "folk",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 100,
    level: "Beginner",
    notes: `
      E5 C#5 C#5:h | D5 B4 B4:h | A4 B4 C#5 D5 | E5 E5 E5:h |
      E5 C#5 C#5:h | D5 B4 B4:h | A4 C#5 E5 E5 | C#5 C#5 C#5:h |
      B4 B4 B4 B4 | B4 C#5 D5:h | C#5 C#5 C#5 C#5 | C#5 D5 E5:h |
      E5 C#5 C#5:h | D5 B4 B4:h | A4 C#5 E5 E5 | A4:w
    `,
  },
  {
    slug: "ode-to-joy",
    title: "Ode to Joy",
    composer: "Ludwig van Beethoven",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 104,
    level: "Easy",
    notes: `
      F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | F#4:q. E4:e E4:h |
      F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4:q. D4:e D4:h |
      E4 E4 F#4 D4 | E4 F#4:e G4:e F#4 D4 | E4 F#4:e G4:e F#4 E4 | D4 E4 A3:h |
      F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4:q. D4:e D4:h
    `,
  },
  {
    slug: "amazing-grace",
    part: "Violin 1",
    title: "Amazing Grace",
    composer: "Traditional (“New Britain”, 1829)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 84,
    pickup: 1,
    level: "Easy",
    notes: `
      D4 |
      G4:h B4:e G4:e | B4:h A4 | G4:h E4 | D4:h D4 |
      G4:h B4:e G4:e | B4:h A4 | D5:h. | D5:h B4 |
      D5:q. B4:e D5:e B4:e | G4:h D4 | E4:q. G4:e G4:e E4:e | D4:h D4 |
      G4:h B4:e G4:e | B4:h A4 | G4:h. | G4:h
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          B3 | B3:h D4 | D4:h C4 | B3:h C4 | B3:h B3 | B3:h B3 | D4:h D4 | D4:h. | D4:h D4 | D4:h D4:e B3:e | D4:h D4 | C4:q. D4:e C4 | B3:h D4 | B3:h D4 | D4:h C4 | B3:h. | B3:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G3 | D3:h G3 | G3:h F#3 | G3:h G3 | G3:h G3 | D3:h G3 | G3:h F#3 | G3:h. | G3:h G3 | B3:h B3 | G3:h G3 | G3:h E3:e G3:e | G3:h G3 | G3:h G3:e B3:e | G3:h F#3 | G3:h. | G3:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G2 | G2:h G2:e B2:e | D3:h D3 | E3:h C3 | G2:h G2 | G2:h G2:e B2:e | D3:h C3 | B2:h. | B2:h G2 | G3:h G3 | B2:h B2 | C3:q. B2:e C3 | G2:h B2 | E3:h D3 | D3:h D3 | G2:h. | G2:h
        `,
      },
    ],
  },
  {
    slug: "petzold-minuet-in-g",
    title: "Minuet in G, BWV Anh. 114",
    composer: "Christian Petzold (1677–1733)",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 110,
    level: "Easy",
    source:
      "https://www.mutopiaproject.org/ftp/BachJS/BWVAnh114/anna-magdalena-04/anna-magdalena-04.ly",
    notes: `
      |: D5 G4:e A4:e B4:e C5:e | D5 G4 G4 | E5 C5:e D5:e E5:e F#5:e | G5 G4 G4 |
      C5 D5:e C5:e B4:e A4:e | B4 C5:e B4:e A4:e G4:e | F#4 G4:e A4:e B4:e G4:e | A4:h. |
      D5 G4:e A4:e B4:e C5:e | D5 G4 G4 | E5 C5:e D5:e E5:e F#5:e | G5 G4 G4 |
      C5 D5:e C5:e B4:e A4:e | B4 C5:e B4:e A4:e G4:e | A4 B4:e A4:e G4:e F#4:e | G4:h. :|:
      B5 G5:e A5:e B5:e G5:e | A5 D5:e E5:e F#5:e D5:e | G5 E5:e F#5:e G5:e D5:e | C#5 B4:e C#5:e A4 |
      A4:e B4:e C#5:e D5:e E5:e F#5:e | G5 F#5 E5 | F#5 A4 C#5 | D5:h. |
      D5 G4:e F#4:e G4 | E5 G4:e F#4:e G4 | D5 C5 B4 | A4:e G4:e F#4:e G4:e A4 |
      D4:e E4:e F#4:e G4:e A4:e B4:e | C5 B4 A4 | B4:e D5:e G4 F#4 | G4:h. :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: G3:h A3 | B3:h. | C4:h. | B3:h. |
          A3:h. | G3:h. | D4 B3 G3 | D4 D3:e C4:e B3:e A3:e |
          B3:h A3 | G3 B3 G3 | C4:h. | B3 C4:e B3:e A3:e G3:e |
          A3:h F#3 | G3:h B3 | C4 D4 D3 | G3:h G2 :|:
          G3:h. | F#3:h. | E3 G3 E3 | A3:h A2 |
          A3:h. | B3 D4 C#4 | D4 F#3 A3 | D4 D3 C4 |
          B3:h B3 | C4:h C4 | B3 A3 G3 | D4:h r |
          D3:h. | E3 G3 F#3 | G3 B2 D3 | G3 D3 G2 :|
        `,
      },
    ],
  },
  {
    slug: "handel-see-the-conquering-hero-comes",
    title: "See, the Conqu’ring Hero Comes",
    composer: "George Frideric Handel (1685–1759), from Judas Maccabaeus",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 100,
    level: "Easy",
    source: "https://archive.org/details/judasmaccabaeuso00hand",
    notes: `
      D5:h B4:q. C5:e | D5:h G4:h | A4:e B4:e C5:e D5:e C5 B4 | A4:w |
      B4:e C5:e D5:e E5:e D5 D5 | G5:h D5:h | C5 B4:e A4:e A4:q. G4:e | G4:w |
      B4:e A4:e B4:e C5:e B4 B4 | A4 B4:e A4:e G4 G4 | C5 B4 A4 G4 | F#4:w |
      E5:e D#5:e E5:e F#5:e E5 F#5 | G5:h E5:h | F#5 E5:e D5:e C#5:q. D5:e | D5:w |
      D5:h B4:q. C5:e | D5:h r G4 | A4:e B4:e C5:e D5:e C5 B4 | A4:w |
      B4:e C5:e D5:e E5:e D5 D5 | G5:h D5:h | C5 B4:e A4:e A4:q. G4:e | G4:w
    `,
  },
  {
    slug: "bach-musette-in-d",
    title: "Musette in D, BWV Anh. 126",
    composer: "J. S. Bach (attrib.), Anna Magdalena Notebook",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 80,
    level: "Intermediate",
    source:
      "https://www.mutopiaproject.org/ftp/BachJS/BWVAnh126/anna-magdalena-22/anna-magdalena-22.ly",
    // The last line is the customary da capo of the first eight bars.
    notes: `
      |: A5 G5:s F#5:s E5:s D5:s | A5 G5:s F#5:s E5:s D5:s | F#4:s G4:s A4:e G4:e F#4:e | E4:e A4:e F#4:e D4:e |
      A5 G5:s F#5:s E5:s D5:s | A5 G5:s F#5:s E5:s D5:s | F#4:s G4:s A4:e G4:e F#4:e | E4:e A4:e D4 :|:
      C#5:s D5:s E5:e C#5:s D5:s E5:e | A5:e E5:e E5 | A5:e E5:e A5:e E5:e | D5:s C#5:s B4:s A4:s B4:e E4:e |
      E5:e D#5:e E4:e D5:e~ | D5:e C#5:e A5:e G#5:e | E5:e D#5:e E4:e D5:e~ | D5:e C#5:e A5:e G#5:e |
      E5:s D#5:s C#5:s D#5:s E5:s D#5:s C#5:s D#5:s | E5:e G#4:e A4:e D5:e | C#5:s D5:s E5:e A4:e D4:e | C#4:s D4:s E4:e A3 :|
      A5 G5:s F#5:s E5:s D5:s | A5 G5:s F#5:s E5:s D5:s | F#4:s G4:s A4:e G4:e F#4:e | E4:e A4:e F#4:e D4:e |
      A5 G5:s F#5:s E5:s D5:s | A5 G5:s F#5:s E5:s D5:s | F#4:s G4:s A4:e G4:e F#4:e | E4:e A4:e D4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: D2:e D3:e D2:e D3:e | D2:e D3:e D2:e D3:e | F#3:s G3:s A3:e G3:e F#3:e | E3:e A3:e F#3:e D3:e |
          D2:e D3:e D2:e D3:e | D2:e D3:e D2:e D3:e | F#3:s G3:s A3:e G3:e F#3:e | E3:e A3:e D3 :|:
          A2:e A3:e A2:e A3:e | A2:e A3:e A2:e A3:e | A2:e A3:e A2:e A3:e | A2:e A3:e E2:e E3:e |
          E2:e E3:e E2:e E3:e | E2:e E3:e E2:e E3:e | E2:e E3:e E2:e E3:e | E2:e E3:e E2:e E3:e |
          E2:e E3:e E2:e E3:e | E2:e D3:e C#3:e D3:e | E3 A2:e D3:e | C#3:s D3:s E3:e A2 :|
          D2:e D3:e D2:e D3:e | D2:e D3:e D2:e D3:e | F#3:s G3:s A3:e G3:e F#3:e | E3:e A3:e F#3:e D3:e |
          D2:e D3:e D2:e D3:e | D2:e D3:e D2:e D3:e | F#3:s G3:s A3:e G3:e F#3:e | E3:e A3:e D3
        `,
      },
    ],
  },
  {
    slug: "brahms-lullaby",
    title: "Lullaby (Wiegenlied), Op. 49 No. 4",
    composer: "Johannes Brahms (1833–1897)",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [3, 4],
    bpm: 80,
    pickup: 1,
    level: "Easy",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1037",
    // Transposed down a semitone from the original E-flat major.
    notes: `
      F#4:e F#4:e |
      A4:q. F#4:e F#4 | A4 r F#4:e A4:e | D5 C#5:q. B4:e | B4 A4 E4:e F#4:e |
      G4 E4 E4:e F#4:e | G4 r E4:e G4:e | C#5:e B4:e A4 C#5 | D5 r D4:e D4:e |
      D5:h B4:e G4:e | A4:h F#4:e D4:e | G4 A4 B4 | A4:h D4:e D4:e |
      D5:h B4:e G4:e | A4:h F#4:e D4:e | G4 F#4 E4 | D4:h
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          A2 | D2 F#3 A2 | D2 F#3 A2 | D2 A3 A2 | D2 E3 A2 | D2 E3 A2 | D2 E3 A2 | D2 A3 A2 | D2 A3 D3 | D2 G3 G2 | D2 F#3 A2 | D2 E3 A2 | D2 F#3 A2 | D2 G3 G2 | D2 F#3 A2 | D2 A3 A2 | D2 A2
        `,
      },
    ],
  },
  {
    slug: "tchaikovsky-old-french-song",
    title: "Old French Song, Op. 39 No. 16",
    composer: "Pyotr Ilyich Tchaikovsky (1840–1893)",
    genre: "classical",
    key: "G minor",
    fifths: -2,
    time: [2, 4],
    bpm: 72,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2080",
    notes: `
      D4:e |
      G4:e A4:e Bb4:e C5:e | D5:q. D5:e | C5:e D5:e Eb5:e C5:e | D5:q. D5:e | C5:e D5:e Eb5:e C5:e | D5:e Eb5:s D5:s C5:e Bb4:e | A4:q.~ A4:s G4:s | G4:q. D4:e |
      G4:e A4:e Bb4:e C5:e | D5:q. D5:e | C5:e D5:e Eb5:e C5:e | D5:q. D5:e | C5:e D5:e Eb5:e C5:e | D5:e Eb5:s D5:s C5:e Bb4:e | A4:q.~ A4:s G4:s | G4:h |
      G4 G4:e A4:e | Bb4:q. Bb4:e | C5 C5 | A4:q. A4:e | D5:q. D5:e | Eb5:e F5:s Eb5:s D5:e C5:e | Bb4 A4:e G4:e | A4:q. D4:e |
      G4:e A4:e Bb4:e C5:e | D5:q. D5:e | C5:e D5:e Eb5:e C5:e | D5:q. D5:e | C5:e D5:e Eb5:e C5:e | D5:e Eb5:s D5:s C5:e Bb4:e | A4:q.~ A4:s G4:s | G4:q.
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | G3:h~ | G3:q G3:q~ | G3:h~ |
          G3:q G3:q~ | G3:h~ | G3:q G3:q | F#3:q D3:q |
          G3:q G2:q | G3:h~ | G3:q G3:q~ | G3:h~ |
          G3:q G3:q~ | G3:h~ | G3:q G3:q | F#3:q D3:q |
          G3:h | C3:e G3:e C4:e Eb4:e | G2:e G3:e C4:e Eb4:e | C3:e G3:e C4:e Eb4:e |
          D3:e A3:e C4:e F#4:e | G3:e D4:e G4:e r:e | C4:h | D4:q r:q |
          D4:q D3:q | G3:h~ | G3:q G3:q~ | G3:h~ |
          G3:q G3:q~ | G3:h~ | G3:q G3:q | C3:q D3:q |
          G2:q.
        `,
      },
    ],
  },
  {
    slug: "schumann-happy-farmer",
    title: "The Happy Farmer, Op. 68 No. 10",
    composer: "Robert Schumann (1810–1856)",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [4, 4],
    bpm: 100,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/b26976821",
    // The tune is in the pianist's left hand; here it is an octave higher.
    notes: `
      C4:e |
      F4:q. A4:e C5:q. F4:e | Bb4:e D5:e F5:e D5:e C5:q. A4:e | Bb4:e G4:e C4:e Bb4:e A4:e F4:e C4:e A4:e | E4 D4 C4 r:e C4:e |
      F4:q. A4:e C5:q. F4:e | Bb4:e D5:e F5:e D5:e C5:q. A4:e | Bb4:e G4:e C4:e Bb4:e A4:e F4:e C4:e A4:e | E4 D4 C4 r:e C4:e |
      Bb4:q. A4:e G4:q. C4:e | Bb4:e A4:e G4:e F4:e G4:q. C4:e | F4:q. A4:e C5:q. F4:e | Bb4:e D5:e F5:e D5:e C5:q. A4:e | Bb4:e G4:e C4:e Bb4:e A4:e F4:e C4:e A4:e | G4 E4 F4 r:e C4:e |
      Bb4:q. A4:e G4:q. C4:e | Bb4:e A4:e G4:e F4:e G4:q. C4:e | F4:q. A4:e C5:q. F4:e | Bb4:e D5:e F5:e D5:e C5:q. A4:e | Bb4:e G4:e C4:e Bb4:e A4:e F4:e C4:e A4:e | G4 E4 F4 r:e
    `,
  },
  {
    slug: "haydn-surprise-symphony",
    title: "“Surprise” Symphony, Andante theme",
    composer: "Joseph Haydn, Symphony No. 94",
    genre: "classical",
    key: "C major",
    fifths: 0,
    time: [2, 4],
    bpm: 72,
    level: "Easy",
    source: "https://archive.org/details/symphonies00hayd",
    // The complete 32-bar theme. Haydn writes both repeats out in full; the
    // first one ends with the famous loud chord.
    notes: `
      C4:e C4:e E4:e E4:e | G4:e G4:e E4 | F4:e F4:e D4:e D4:e | B3:e B3:e G3 |
      C4:e C4:e E4:e E4:e | G4:e G4:e E4 | C5:e C5:e F#4:e F#4:e | G4 G3:e r:e |
      C4:e C4:e E4:e E4:e | G4:e G4:e E4 | F4:e F4:e D4:e D4:e | B3:e B3:e G3 |
      C4:e C4:e E4:e E4:e | G4:e G4:e E4 | C5:e C5:e F#4:e F#4:e | G4:e r:e G5 |
      F4:e G3:s r:s E4:e G3:s r:s | D4:e D4:e D4:s E4:s F4:s G4:s | A4:s G3:s G4:s G3:s F4:s G3:s E4:s G3:s | D4:e D4:e D4:e. D#4:s |
      E4:e E4:e G4:e G4:e | C5:e C5:e E5 | D5:e D5:e B4:e A4:s B4:s | C5:e C5:e C5:e r:e |
      F4:e G3:s r:s E4:e G3:s r:s | D4:e D4:e D4:s E4:s F4:s G4:s | A4:s G3:s G4:s G3:s F4:s G3:s E4:s G3:s | D4:e D4:e D4:e. D#4:s |
      E4:e E4:e G4:e G4:e | C5:e C5:e E5 | D5:e D5:e B4:e A4:s B4:s | C5:e C5:e C5:e r:e
    `,
  },
  {
    slug: "mozart-eine-kleine-nachtmusik-menuetto",
    part: "Violin 1",
    title: "Eine kleine Nachtmusik, Menuetto and Trio",
    composer: "Wolfgang Amadeus Mozart, K. 525",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 112,
    pickup: 1,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2230",
    // Menuetto, Trio (in D major), then the Menuetto again without repeats.
    notes: `
      |: D5 |
      G5 A5 B5 | C6:h A5 | B5 G5 A5 | F#5 E5:e D5:e E5:e F#5:e |
      G5 A5 B5 | C6 A5:e G5:s A5:s B5 | F#5:e E5:s F#5:s A5 F#5 | G5 r :|: B5 |
      A5:e G5:e F#5:e E5:e D#5:e F#5:e | E5:e F#5:e G5:e G#5:e B5:e A5:e |
      G5:e F#5:e E5:e D5:e C#5:e E5:e | D5:e E5:e F#5:e G5:e A5:e F#5:e |
      G5 A5 B5 | C6 A5:e G5:s A5:s B5 | F#5:e E5:s F#5:s A5 F#5 | G5 r :|: F#5:e G5:e |
      A5:h B5:e C#6:e | D6:q. C#6:e B5:e A5:e | G5:e F#5:e G5:e A5:e A#5:e B5:e | E5:q. D#5:e E5:e G5:e |
      F#5:e E#5:e F#5:e G5:e G#5:e A5:e | D5:e C#5:e D5:e E5:e E#5:e F#5:e | E5:e F#5:e G5:e E5:e C#5:e E5:e |
      D5 r :|: C#5:e D5:e |
      E5:e F#5:e G5:e A5:e B5:e A5:e | G5:e F#5:e E5:e D5:e E5:e F#5:e | G#5:e A5:e B5:e C#6:e D6:e C#6:e |
      A5:q. G5:e F#5:e G5:e | A5:q. A#5:e B5:e C#6:e | D6:q. C#6:e B5:e A5:e |
      G5:e F#5:e G5:e A5:e A#5:e B5:e | E5:q. D#5:e E5:e G5:e | F#5:e E#5:e F#5:e G5:e G#5:e A5:e |
      D5:e C#5:e D5:e E5:e E#5:e F#5:e | E5:e F#5:e G5:e E5:e C#5:e E5:e |
      D5 r :| D5 |
      G5 A5 B5 | C6:h A5 | B5 G5 A5 | F#5 E5:e D5:e E5:e F#5:e |
      G5 A5 B5 | C6 A5:e G5:s A5:s B5 | F#5:e E5:s F#5:s A5 F#5 | G5 r B5 |
      A5:e G5:e F#5:e E5:e D#5:e F#5:e | E5:e F#5:e G5:e G#5:e B5:e A5:e |
      G5:e F#5:e E5:e D5:e C#5:e E5:e | D5:e E5:e F#5:e G5:e A5:e F#5:e |
      G5 A5 B5 | C6 A5:e G5:s A5:s B5 | F#5:e E5:s F#5:s A5 F#5 | G5 r
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          |: D4 | G4 A4 B4 | C5:h A4 | B4 G4 A4 | F#4 E4:e D4:e E4:e F#4:e | G4 A4 B4 | C5 F#5:e E5:s F#5:s G5 | B4:e A4:s B4:s C5 A4 | B4 r :|: B4 | A4:e G4:e F#4:e E4:e D#4:e F#4:e | E4:e F#4:e G4:e G#4:e B4:e A4:e | G4:e F#4:e E4:e D4:e C#4:e E4:e | D4:e E4:e F#4:e G4:e A4:e F#4:e | G4 A4 B4 | C5 F#5:e E5:s F#5:s G5 | B4:e A4:s B4:s C5 A4 | B4 r :|: r | F#4:e D4:e F#4:e D4:e F#4:e D4:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | E4:e C#4:e E4:e C#4:e E4:e C#4:e | G4:e A3:e G4:e A3:e G4:e A3:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | G4:e A4:e B4:e G4:e E4:e G4:e | F#4 r :|: C#4:e D4:e | E4:e F#4:e G4:e A4:e B4:e A4:e | G4:e F#4:e E4:e D4:e E4:e F#4:e | G#4:e A4:e B4:e C#5:e D5:e C#5:e | A4:e G4:e F#4:e E4:e D4:e E4:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | E4:e C#4:e E4:e C#4:e E4:e C#4:e | G4:e A3:e G4:e A3:e G4:e A3:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | F#4:e D4:e F#4:e D4:e F#4:e D4:e | G4:e A4:e B4:e G4:e E4:e G4:e | F#4 r :| D4 | G4 A4 B4 | C5:h A4 | B4 G4 A4 | F#4 E4:e D4:e E4:e F#4:e | G4 A4 B4 | C5 F#5:e E5:s F#5:s G5 | B4:e A4:s B4:s C5 A4 | B4 r B4 | A4:e G4:e F#4:e E4:e D#4:e F#4:e | E4:e F#4:e G4:e G#4:e B4:e A4:e | G4:e F#4:e E4:e D4:e C#4:e E4:e | D4:e E4:e F#4:e G4:e A4:e F#4:e | G4 A4 B4 | C5 F#5:e E5:s F#5:s G5 | B4:e A4:s B4:s C5 A4 | B4 r
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          |: r | B4 F#4 G4 | A4 E4 F#4 | G4 E4 C#4 | D4:e A4:e G4:e F#4:e G4:e A4:e | B4 C5 B4:e G4:e | F#4 C5 B4 | r E4 D4 | D4 r :|: r | r r C4 | B3 G3 r | r r Bb3 | A3:e C#4:e D4:e E4:e F#4:e D4:e | D5 F#4 G4 | F#4 C5 B4 | r E4 D4 | D4 r :|: r | D4:e A3:e D4:e A3:e D4:e A3:e | D4:e A3:e D4:e A3:e D4:e A3:e | C#4:e A3:e C#4:e A3:e C#4:e A3:e | E4:e C#4:e E4:e C#4:e E4:e C#4:e | D4:e A3:e D4:e A3:e D4:e A3:e | D4:e B3:e D4:e B3:e D4:e B3:e | E4:e F#4:e G4:e E4:e C#4:e E4:e | D4 r :|: A3:e B3:e | C#4:e D4:e E4:e F#4:e G4:e F#4:e | E4:e D4:e C#4:e D4:e E4:e D#4:e | D4:e C#4:e B3:e A3:e G#3:e D4:e | C#4 r r | D4:e A3:e D4:e A3:e D4:e A3:e | D4:e A3:e D4:e A3:e D4:e A3:e | C#4:e A3:e C#4:e A3:e C#4:e A3:e | E4:e C#4:e E4:e C#4:e E4:e C#4:e | D4:e A3:e D4:e A3:e D4:e A3:e | D4:e B3:e D4:e B3:e D4:e B3:e | E4:e F#4:e G4:e E4:e C#4:e E4:e | D4 r :| r | B4 F#4 G4 | A4 E4 F#4 | G4 E4 C#4 | D4:e A4:e G4:e F#4:e G4:e A4:e | B4 C5 B4:e G4:e | F#4 C5 B4 | r E4 D4 | D4 r r | r r C4 | B3 G3 r | r r Bb3 | A3:e C#4:e D4:e E4:e F#4:e D4:e | D5 F#4 G4 | F#4 C5 B4 | r E4 D4 | D4 r
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          |: r | B3 F#3 G3 | A3 E3 F#3 | G3 E3 C#3 | D3 D4 C4 | B3 F#3 G3 | A3 D3 G3 | E3 C3 D3 | G2 G3 :|: r | r r A3 | G3 E3 r | r r G3 | F#3 D4 C4 | B3 A3 G3 | A3 D3 G3 | E3 C3 D3 | G2 G3 :|: r | D2 D3 r | D2 D3 r | A2 A3 r | A2 A3 r | D3 D4 r | B2 B3 r | G3 E3 A3 | D3 D4 :|: r | A2 r C#3 | D3 r r | E3 r E2 | A2 A3 r | D2 D3 r | D2 D3 r | A2 A3 r | A2 A3 r | D3 D4 r | B2 B3 r | G3 E3 A3 | D3 D4 :| r | B3 F#3 G3 | A3 E3 F#3 | G3 E3 C#3 | D3 D4 C4 | B3 F#3 G3 | A3 D3 G3 | E3 C3 D3 | G2 G3 r | r r A3 | G3 E3 r | r r G3 | F#3 D4 C4 | B3 A3 G3 | A3 D3 G3 | E3 C3 D3 | G2 G3
        `,
      },
    ],
  },
  {
    slug: "beethoven-minuet-in-g",
    title: "Minuet in G, WoO 10 No. 2",
    composer: "Ludwig van Beethoven",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/CSM_00250",
    // Minuet, Trio, then the Minuet again without repeats.
    notes: `
      |: B4:e. C5:s |
      D5:e. C#5:s D5:e. C#5:s D5:e. C#5:s | D5:h E5:e. B4:s | C5:h D5:e. A4:s | B4 r G4:e. A4:s |
      B4:e. A#4:s B4:e. A#4:s B4:e. A#4:s | B4:h A4:e G4:e | G4:e F#4:e F#4:e A4:e G4:e E4:e |
      D4 r :|: D5:e G5:e |
      G5 F#5 G5 | A5:h G5:s F#5:s E5:s D5:s | C5 B4 E5:e. C5:s | B4 A4:e r:e G4:e. A4:s |
      B4:e. A#4:s B4:e. A#4:s B4:e. A#4:s | B4:h C5:e. G#4:s | A4:h B4:e. F#4:s |
      [1 G4 r :|
      [2 G4 r:e |: D5:e C#5:e D5:e |
      B4:e D5:e G4:e B4:e D4:e B4:e | A4:e C5:e F#4:e A4:e D4:e F#4:e | G4:e F#4:e G4:e A4:e B4:e C#5:e |
      D5:e C#5:e D5:e E5:e D5:e C5:e | B4:e A#4:e B4:e C5:e B4:e A4:e | G4:e B4:e A4:e G4:e F#4:e A4:e |
      E4:e F#4:e G4:e E4:e C#4:e A3:e | D4 r:e :|: D5:e C#5:e D5:e |
      E5:e C5:e A4:e B4:e A4:e B4:e | C5:e A4:e F#4:e D5:e C#5:e D5:e | E5:e C5:e A4:e B4:e A4:e B4:e |
      C5:e A4:e F#4:e D5:e C#5:e D5:e | B4:e D5:e G4:e B4:e D4:e G5:e | E5:e G5:e C5:e E5:e A4:e C5:e |
      F#4:e A4:e D4:e E4:e F4:e F#4:e |
      [1 A4 G4:e :|
      [2 A4 G4:e r:e B4:e. C5:s |
      D5:e. C#5:s D5:e. C#5:s D5:e. C#5:s | D5:h E5:e. B4:s | C5:h D5:e. A4:s | B4 r G4:e. A4:s |
      B4:e. A#4:s B4:e. A#4:s B4:e. A#4:s | B4:h A4:e G4:e | G4:e F#4:e F#4:e A4:e G4:e E4:e |
      D4 r D5:e G5:e |
      G5 F#5 G5 | A5:h G5:s F#5:s E5:s D5:s | C5 B4 E5:e. C5:s | B4 A4:e r:e G4:e. A4:s |
      B4:e. A#4:s B4:e. A#4:s B4:e. A#4:s | B4:h C5:e. G#4:s | A4:h B4:e. F#4:s |
      G4 r
    `,
  },
  {
    slug: "pachelbel-canon-in-d",
    part: "Violin 1",
    title: "Canon in D",
    composer: "Johann Pachelbel (1653–1706)",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 92,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/make-table.cgi?searchingfor=pachelbel+canon",
    credit:
      "Transcribed from the Mutopia Project editions typeset by Michael Fischer v. Mollard (CC BY 4.0) and from Jim Paterson, mfiles.co.uk (CC BY 3.0).",
    // The complete first-violin part from its entry, with note values doubled
    // (the original's quarters are halves here) for easier reading.
    notes: `
      F#5:h E5:h | D5:h C#5:h | B4:h A4:h | B4:h C#5:h |
      D5:h C#5:h | B4:h A4:h | G4:h F#4:h | G4:h E4:h |
      D4 F#4 A4 G4 | F#4 D4 F#4 E4 | D4 B3 D4 A4 | G4 B4 A4 G4 |
      F#4 D4 E4 C#5 | D5 F#5 A5 A4 | B4 G4 A4 F#4 | D4 D5 D5:q. C#5:e |
      D5:e C#5:e D5:e D4:e C#4:e A4:e E4:e F#4:e | D4:e D5:e C#5:e B4:e C#5:e F#5:e A5:e B5:e |
      G5:e F#5:e E5:e G5:e F#5:e E5:e D5:e C#5:e | B4:e A4:e G4:e F#4:e E4:e G4:e F#4:e E4:e |
      D4:e E4:e F#4:e G4:e A4:e E4:e A4:e G4:e | F#4:e B4:e A4:e G4:e A4:e G4:e F#4:e E4:e |
      D4:e B3:e B4:e C#5:e D5:e C#5:e B4:e A4:e | G4:e F#4:e E4:e B4:e A4:e B4:e A4:e G4:e |
      F#4 F#5 E5:h | r D5 F#5:h | B5:h A5:h | B5:h C#6:h |
      D6 D5 C#5:h | r B4 D5:h | D5:h. D5 | D5 G5 E5 A5 |
      A5:e F#5:s G5:s A5:e F#5:s G5:s A5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s | F#5:e D5:s E5:s F#5:e F#4:s G4:s A4:s B4:s A4:s G4:s A4:s F#4:s G4:s A4:s |
      G4:e B4:s A4:s G4:e F#4:s E4:s F#4:s E4:s D4:s E4:s F#4:s G4:s A4:s B4:s | G4:e B4:s A4:s B4:e C#5:s D5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s A5:s |
      F#5:e D5:s E5:s F#5:e E5:s D5:s E5:s C#5:s D5:s E5:s F#5:s E5:s D5:s C#5:s | D5:e B4:s C#5:s D5:e D4:s E4:s F#4:s G4:s F#4:s E4:s F#4:s D5:s C#5:s D5:s |
      B4:e D5:s C#5:s B4:e A4:s G4:s A4:s G4:s F#4:s G4:s A4:s B4:s C#5:s D5:s | B4:e D5:s C#5:s D5:e C#5:s B4:s C#5:s D5:s E5:s D5:s C#5:s D5:s B4:s C#5:s |
      D5 r C#5 r | B4 r D5 r | D4 r D4 r | D4 r E4 r |
      r A4 r A4 | r F#4 r A4 | r G4 r F#4 | r G4 r E5 |
      F#5:e F#4:e G4:e F#4:e E4:e E5:e F#5:e E5:e | D5:e F#4:e D4:e B4:e A4:e A3:e G3:e A3:e |
      B3:e B4:e C#5:e B4:e A4:e A3:e G3:e A3:e | B3:e B4:e A4:e B4:e C#5:e C#4:e B3:e C#4:e |
      D4:e D5:e E5:e D5:e C#5:e C#4:e D4:e C#4:e | B3:e B4:e A4:e B4:e C#5:e C#4:e F#4:e E4:e |
      D4:e D5:e E5:e G5:e F#5:e F#4:e A4:e F#5:e | D5:e G5:e F#5:e G5:e E5:e A4:e G4:e A4:e |
      F#4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e A4:e A4:e |
      G4:e G4:e G4:e D5:e D5:e D5:e D5:e D5:e | D5:e D5:e B4:e B4:e A4:e A4:e E5:e C#5:e |
      A4:e F#5:e F#5:e F#5:e E5:e E5:e E5:e E5:e | D5:e D5:e D5:e D5:e A5:e A5:e A5:e A5:e |
      B5:e B5:e B5:e B5:e A5:e A5:e A5:e A5:e | B5:e B5:e B5:e B5:e C#6:e C#5:e C#5:e C#5:e |
      D5:e D4:s E4:s F#4:e D4:e C#4:e C#5:s D5:s E5:e C#5:e | B4:e B3:s C#4:s D4:e B3:e C#4:e A4:s G4:s F#4:e E4:e |
      D4:e G4:s F#4:s E4:e G4:e F#4:e D4:s E4:s F#4:e A4:e | G4:e B4:s A4:s G4:e F#4:e E4:e A4:s G4:s F#4:e E4:e |
      F#4:e D5:s C#5:s D5:e F#4:e A4:e A4:s B4:s C#5:e A4:e | F#4:e D5:s E5:s F#5:e D5:e F#5:e F#5:s E5:s D5:e C#5:e |
      B4:e B4:s A4:s B4:e C#5:e D5:e F#5:s E5:s D5:e F#5:e | G5:e D5:s C#5:s B4:e B4:e A4:e E4:e A4:e A4:e |
      A4:h. A4 | D4:h. A4 | G4:h A4:h | G4 D4 D4:q. C#4:e |
      D4 D5 C#5:h | B4:h A4:h | D4:q. E4:e F#4:h | B4:h E4:q. E4:e |
      F#4:q. F#5:e F#5:e G5:e F#5:e E5:e | D5:q. D5:e D5:e E5:e D5:e C#5:e | B4:h D5:h | D5:e C5:e B4:e C5:e A4:q. A4:e |
      A4:q. A5:e A5:e B5:e A5:e G5:e | F#5:q. F#5:e F#5:e G5:e F#5:e E5:e | D5:e C5:e B4:e C5:e A4:q. A4:e | G4 D5 C#5:q. C#5:e |
      D5 D5:h C#5:q~ | C#5 B4:h A4:q~ | A4 G4:h F#4:q~ | F#4:q. E4:e E4:h |
      F#4 F#5:h E5 | D5 D6:h C6 | B5:h D6 A5 | B5:h A5:h |
      A5:h A4:q. G4:e | F#4:h F#5:q. E5:e | D5:h. D5 | D5:h C#5:h |
      D5 D4 C#4 C#5 | B4 B3 A3 A4 | G4 G5 F#5 F#4 | E4 B4 E4 E5 |
      F#5 F#4 E4 E5 | D5 D4 C#4 C#5 | B4 B5 A5 A4 | G4:q. E5:e A4 A4 |
      A4:h r:h
    `,
    // The second and third violins play the same line, entering four and
    // eight bars later, and each closes with bars of its own. Below them,
    // the ground bass the canon is built on: eight notes, heard 27 times
    // under the first violin, then the final D.
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:w | r:w |
          r:w | r:w |
          F#5:h E5:h | D5:h C#5:h |
          B4:h A4:h | B4:h C#5:h |
          D5:h C#5:h | B4:h A4:h |
          G4:h F#4:h | G4:h E4:h |
          D4 F#4 A4 G4 | F#4 D4 F#4 E4 |
          D4 B3 D4 A4 | G4 B4 A4 G4 |
          F#4 D4 E4 C#5 | D5 F#5 A5 A4 |
          B4 G4 A4 F#4 | D4 D5 D5:q. C#5:e |
          D5:e C#5:e D5:e D4:e C#4:e A4:e E4:e F#4:e | D4:e D5:e C#5:e B4:e C#5:e F#5:e A5:e B5:e |
          G5:e F#5:e E5:e G5:e F#5:e E5:e D5:e C#5:e | B4:e A4:e G4:e F#4:e E4:e G4:e F#4:e E4:e |
          D4:e E4:e F#4:e G4:e A4:e E4:e A4:e G4:e | F#4:e B4:e A4:e G4:e A4:e G4:e F#4:e E4:e |
          D4:e B3:e B4:e C#5:e D5:e C#5:e B4:e A4:e | G4:e F#4:e E4:e B4:e A4:e B4:e A4:e G4:e |
          F#4 F#5 E5:h | r D5 F#5:h |
          B5:h A5:h | B5:h C#6:h |
          D6 D5 C#5:h | r B4 D5:h |
          D5:h. D5 | D5 G5 E5 A5 |
          A5:e F#5:s G5:s A5:e F#5:s G5:s A5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s | F#5:e D5:s E5:s F#5:e F#4:s G4:s A4:s B4:s A4:s G4:s A4:s F#4:s G4:s A4:s |
          G4:e B4:s A4:s G4:e F#4:s E4:s F#4:s E4:s D4:s E4:s F#4:s G4:s A4:s B4:s | G4:e B4:s A4:s B4:e C#5:s D5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s A5:s |
          F#5:e D5:s E5:s F#5:e E5:s D5:s E5:s C#5:s D5:s E5:s F#5:s E5:s D5:s C#5:s | D5:e B4:s C#5:s D5:e D4:s E4:s F#4:s G4:s F#4:s E4:s F#4:s D5:s C#5:s D5:s |
          B4:e D5:s C#5:s B4:e A4:s G4:s A4:s G4:s F#4:s G4:s A4:s B4:s C#5:s D5:s | B4:e D5:s C#5:s D5:e C#5:s B4:s C#5:s D5:s E5:s D5:s C#5:s D5:s B4:s C#5:s |
          D5 r C#5 r | B4 r D5 r |
          D4 r D4 r | D4 r E4 r |
          r A4 r A4 | r F#4 r A4 |
          r G4 r F#4 | r G4 r E5 |
          F#5:e F#4:e G4:e F#4:e E4:e E5:e F#5:e E5:e | D5:e F#4:e D4:e B4:e A4:e A3:e G3:e A3:e |
          B3:e B4:e C#5:e B4:e A4:e A3:e G3:e A3:e | B3:e B4:e A4:e B4:e C#5:e C#4:e B3:e C#4:e |
          D4:e D5:e E5:e D5:e C#5:e C#4:e D4:e C#4:e | B3:e B4:e A4:e B4:e C#5:e C#4:e F#4:e E4:e |
          D4:e D5:e E5:e G5:e F#5:e F#4:e A4:e F#5:e | D5:e G5:e F#5:e G5:e E5:e A4:e G4:e A4:e |
          F#4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e A4:e A4:e |
          G4:e G4:e G4:e D5:e D5:e D5:e D5:e D5:e | D5:e D5:e B4:e B4:e A4:e A4:e E5:e C#5:e |
          A4:e F#5:e F#5:e F#5:e E5:e E5:e E5:e E5:e | D5:e D5:e D5:e D5:e A5:e A5:e A5:e A5:e |
          B5:e B5:e B5:e B5:e A5:e A5:e A5:e A5:e | B5:e B5:e B5:e B5:e C#6:e C#5:e C#5:e C#5:e |
          D5:e D4:s E4:s F#4:e D4:e C#4:e C#5:s D5:s E5:e C#5:e | B4:e B3:s C#4:s D4:e B3:e C#4:e A4:s G4:s F#4:e E4:e |
          D4:e G4:s F#4:s E4:e G4:e F#4:e D4:s E4:s F#4:e A4:e | G4:e B4:s A4:s G4:e F#4:e E4:e A4:s G4:s F#4:e E4:e |
          F#4:e D5:s C#5:s D5:e F#4:e A4:e A4:s B4:s C#5:e A4:e | F#4:e D5:s E5:s F#5:e D5:e F#5:e F#5:s E5:s D5:e C#5:e |
          B4:e B4:s A4:s B4:e C#5:e D5:e F#5:s E5:s D5:e F#5:e | G5:e D5:s C#5:s B4:e B4:e A4:e E4:e A4:e A4:e |
          A4:h. A4 | D4:h. A4 |
          G4:h A4:h | G4 D4 D4:q. C#4:e |
          D4 D5 C#5:h | B4:h A4:h |
          D4:q. E4:e F#4:h | B4:h E4:q. E4:e |
          F#4:q. F#5:e F#5:e G5:e F#5:e E5:e | D5:q. D5:e D5:e E5:e D5:e C#5:e |
          B4:h D5:h | D5:e C5:e B4:e C5:e A4:q. A4:e |
          A4:q. A5:e A5:e B5:e A5:e G5:e | F#5:q. F#5:e F#5:e G5:e F#5:e E5:e |
          D5:e C5:e B4:e C5:e A4:q. A4:e | G4 D5 C#5:q. C#5:e |
          D5 D5:h C#5~ | C#5 B4:h A4~ |
          A4 G4:h F#4~ | F#4:q. E4:e E4:h |
          F#4 F#5:h E5 | D5 D6:h C6 |
          B5:h D6 A5 | B5:h A5:h |
          A5:h A4:q. G4:e | F#4:h F#5:q. E5:e |
          D5:h. D5 | D5:h C#5:h |
          D5 D4 C#4 C#5 | B4 B3 A3 A4 |
          G4 G5 F#5 F#4 | E4 B4 E4 E5 |
          F#5:h r:h
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          r:w | r:w |
          r:w | r:w |
          r:w | r:w |
          r:w | r:w |
          F#5:h E5:h | D5:h C#5:h |
          B4:h A4:h | B4:h C#5:h |
          D5:h C#5:h | B4:h A4:h |
          G4:h F#4:h | G4:h E4:h |
          D4 F#4 A4 G4 | F#4 D4 F#4 E4 |
          D4 B3 D4 A4 | G4 B4 A4 G4 |
          F#4 D4 E4 C#5 | D5 F#5 A5 A4 |
          B4 G4 A4 F#4 | D4 D5 D5:q. C#5:e |
          D5:e C#5:e D5:e D4:e C#4:e A4:e E4:e F#4:e | D4:e D5:e C#5:e B4:e C#5:e F#5:e A5:e B5:e |
          G5:e F#5:e E5:e G5:e F#5:e E5:e D5:e C#5:e | B4:e A4:e G4:e F#4:e E4:e G4:e F#4:e E4:e |
          D4:e E4:e F#4:e G4:e A4:e E4:e A4:e G4:e | F#4:e B4:e A4:e G4:e A4:e G4:e F#4:e E4:e |
          D4:e B3:e B4:e C#5:e D5:e C#5:e B4:e A4:e | G4:e F#4:e E4:e B4:e A4:e B4:e A4:e G4:e |
          F#4 F#5 E5:h | r D5 F#5:h |
          B5:h A5:h | B5:h C#6:h |
          D6 D5 C#5:h | r B4 D5:h |
          D5:h. D5 | D5 G5 E5 A5 |
          A5:e F#5:s G5:s A5:e F#5:s G5:s A5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s | F#5:e D5:s E5:s F#5:e F#4:s G4:s A4:s B4:s A4:s G4:s A4:s F#4:s G4:s A4:s |
          G4:e B4:s A4:s G4:e F#4:s E4:s F#4:s E4:s D4:s E4:s F#4:s G4:s A4:s B4:s | G4:e B4:s A4:s B4:e C#5:s D5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s A5:s |
          F#5:e D5:s E5:s F#5:e E5:s D5:s E5:s C#5:s D5:s E5:s F#5:s E5:s D5:s C#5:s | D5:e B4:s C#5:s D5:e D4:s E4:s F#4:s G4:s F#4:s E4:s F#4:s D5:s C#5:s D5:s |
          B4:e D5:s C#5:s B4:e A4:s G4:s A4:s G4:s F#4:s G4:s A4:s B4:s C#5:s D5:s | B4:e D5:s C#5:s D5:e C#5:s B4:s C#5:s D5:s E5:s D5:s C#5:s D5:s B4:s C#5:s |
          D5 r C#5 r | B4 r D5 r |
          D4 r D4 r | D4 r E4 r |
          r A4 r A4 | r F#4 r A4 |
          r G4 r F#4 | r G4 r E5 |
          F#5:e F#4:e G4:e F#4:e E4:e E5:e F#5:e E5:e | D5:e F#4:e D4:e B4:e A4:e A3:e G3:e A3:e |
          B3:e B4:e C#5:e B4:e A4:e A3:e G3:e A3:e | B3:e B4:e A4:e B4:e C#5:e C#4:e B3:e C#4:e |
          D4:e D5:e E5:e D5:e C#5:e C#4:e D4:e C#4:e | B3:e B4:e A4:e B4:e C#5:e C#4:e F#4:e E4:e |
          D4:e D5:e E5:e G5:e F#5:e F#4:e A4:e F#5:e | D5:e G5:e F#5:e G5:e E5:e A4:e G4:e A4:e |
          F#4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e A4:e A4:e |
          G4:e G4:e G4:e D5:e D5:e D5:e D5:e D5:e | D5:e D5:e B4:e B4:e A4:e A4:e E5:e C#5:e |
          A4:e F#5:e F#5:e F#5:e E5:e E5:e E5:e E5:e | D5:e D5:e D5:e D5:e A5:e A5:e A5:e A5:e |
          B5:e B5:e B5:e B5:e A5:e A5:e A5:e A5:e | B5:e B5:e B5:e B5:e C#6:e C#5:e C#5:e C#5:e |
          D5:e D4:s E4:s F#4:e D4:e C#4:e C#5:s D5:s E5:e C#5:e | B4:e B3:s C#4:s D4:e B3:e C#4:e A4:s G4:s F#4:e E4:e |
          D4:e G4:s F#4:s E4:e G4:e F#4:e D4:s E4:s F#4:e A4:e | G4:e B4:s A4:s G4:e F#4:e E4:e A4:s G4:s F#4:e E4:e |
          F#4:e D5:s C#5:s D5:e F#4:e A4:e A4:s B4:s C#5:e A4:e | F#4:e D5:s E5:s F#5:e D5:e F#5:e F#5:s E5:s D5:e C#5:e |
          B4:e B4:s A4:s B4:e C#5:e D5:e F#5:s E5:s D5:e F#5:e | G5:e D5:s C#5:s B4:e B4:e A4:e E4:e A4:e A4:e |
          A4:h. A4 | D4:h. A4 |
          G4:h A4:h | G4 D4 D4:q. C#4:e |
          D4 D5 C#5:h | B4:h A4:h |
          D4:q. E4:e F#4:h | B4:h E4:q. E4:e |
          F#4:q. F#5:e F#5:e G5:e F#5:e E5:e | D5:q. D5:e D5:e E5:e D5:e C#5:e |
          B4:h D5:h | D5:e C5:e B4:e C5:e A4:q. A4:e |
          A4:q. A5:e A5:e B5:e A5:e G5:e | F#5:q. F#5:e F#5:e G5:e F#5:e E5:e |
          D5:e C5:e B4:e C5:e A4:q. A4:e | G4 D5 C#5:q. C#5:e |
          D5 D5:h C#5~ | C#5 B4:h A4~ |
          A4 G4:h F#4~ | F#4:q. E4:e E4:h |
          F#4 F#5:h E5 | D5 D6:h C6 |
          B5:h D6 A5 | B5:h A5:h |
          A5:h A4:q. G4:e | F#4:h F#5:q. E5:e |
          D5:h. D5 | D5:h C#5:h |
          D5:h r:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `${Array(27).fill("D3:h A2:h | B2:h F#2:h | G2:h D2:h | G2:h A2:h |").join("\n")}
          D3:h r:h`,
      },
    ],
  },
  {
    slug: "gossec-gavotte",
    title: "Gavotte in D",
    composer: "François-Joseph Gossec (1734–1829)",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 100,
    level: "Intermediate",
    source: "https://imslp.org/wiki/Gavotte_in_D_major_(Gossec,_François_Joseph)",
    // Complete, with the return of the opening written out at the end.
    notes: `
      |: A5:e B5:e A5:e F#5:e G5:e A5:e G5:e E5:e | D5 D6 D5 r |
      G5:e A5:e G5:e E5:e F#5:e G5:e F#5:e D5:e | E5 A5 A4 r |
      A5:e B5:e A5:e F#5:e G5:e A5:e G5:e E5:e | D5 D6 D5 r |
      F#5 D5:e B4:e D5 B4:e G#4:e | A4 A5 A4 r :|
      E5:e G5:e F#5:e A5:e G5:e F#5:e E5:e D5:e | C#5 E5 G5 r |
      F#5:e A5:e G5:e B5:e A5:e G5:e F#5:e E5:e | D5 F#5 A5 r |
      B5:e A5:e A5:e G5:e G5:e F#5:e F#5:e E5:e | E5 G5 B5 r |
      A5:e F#5:e C#5:e D5:e G5:e E5:e B4:e C#5:e | D5 D6 D5 r |:
      F#5 F#5 G5 G5 | A5:e D6:e C#6:e D6:e A5 r |
      D5 D5 E5 E5 | F#5:s G5:s G#5:s A5:s B5:s A5:s G5:s F#5:s E5:e A4:e C#5:e A4:e |
      B4 D5:e B4:e B5 B4 | A4 D5:e A4:e A5 A4 |
      G5 A4 F#5 A4 | E5 E5:s F#5:s G5:s F#5:s E5 r :|:
      G5 G5:s F#5:s E5:s D5:s C#5:e r:e C#6:e r:e | D6:e r:e A4:e r:e D5 r |
      G5 G5:s F#5:s E5:s D5:s C#5:e r:e C#6:e r:e | D6:e r:e D5:e r:e F#5 r |
      B4 D5:s C#5:s B4:s A4:s G4:e r:e B5:e r:e | A4 A4:s B4:s A4:s G4:s F#4:e r:e A5:e r:e |
      G5 B5:s A5:s G5:s F#5:s E5:e r:e C#6:e r:e | D6 D5 D4 r :|
      A5:e B5:e A5:e F#5:e G5:e A5:e G5:e E5:e | D5 D6 D5 r |
      G5:e A5:e G5:e E5:e F#5:e G5:e F#5:e D5:e | E5 A5 A4 r |
      A5:e B5:e A5:e F#5:e G5:e A5:e G5:e E5:e | D5 D6 D5 r |
      F#5 D5:e B4:e D5 B4:e G#4:e | A4 A5 A4 r |
      E5:e G5:e F#5:e A5:e G5:e F#5:e E5:e D5:e | C#5 E5 G5 r |
      F#5:e A5:e G5:e B5:e A5:e G5:e F#5:e E5:e | D5 F#5 A5 r |
      B5:e A5:e A5:e G5:e G5:e F#5:e F#5:e E5:e | E5 G5 B5 r |
      A5:e F#5:e C#5:e D5:e G5:e E5:e B4:e C#5:e | D5 D6 D5:h
    `,
  },
  {
    slug: "vivaldi-spring",
    part: "Violin 1",
    title: "Spring, from The Four Seasons (opening theme)",
    composer: "Antonio Vivaldi (1678–1741), Op. 8 No. 1",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [4, 4],
    bpm: 92,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://commons.wikimedia.org/wiki/File:Il_cimento_dell%27armonia_e_delle_inventione_._Concerti_a_4_e_5_consacrati_all%27illustrissimo_signore_il_Signor_Venceslao_conte_di_Marzin..._da_Antonio_Vivaldi..._Opera_ottava._Libro_primo_-_bpt6k320397r_(16_of_40).jpg",
    notes: `
      E5:e |
      G#5:e G#5:e G#5:e F#5:s E5:s B5:q. B5:s A5:s | G#5:e G#5:e G#5:e F#5:s E5:s B5:q. B5:s A5:s |
      G#5:e A5:s B5:s A5:e G#5:e F#5:e D#5:e B4:e E5:e |
      G#5:e G#5:e G#5:e F#5:s E5:s B5:q. B5:s A5:s | G#5:e G#5:e G#5:e F#5:s E5:s B5:q. B5:s A5:s |
      G#5:e A5:s B5:s A5:e G#5:e F#5:q r:e E5:e |
      B5:e A5:s G#5:s A5:e B5:e C#6:e B5:q E5:e | B5:e A5:s G#5:s A5:e B5:e C#6:e B5:q E5:e |
      C#6:e B5:q A5:e G#5:e F#5:s E5:s F#5:q | E5:q r:e E5:e B5:e A5:s G#5:s A5:e B5:e |
      C#6:e B5:q E5:e B5:e A5:s G#5:s A5:e B5:e | C#6:e B5:q E5:e C#6:e B5:q A5:e |
      G#5:e F#5:s E5:s F#5:q E5:q r:e
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          B4:e |
          E5:e E5:e E5:e E5:e G#5:q. G#5:s F#5:s | E5:e E5:e E5:e E5:e G#5:q. G#5:s F#5:s |
          E5:e F#5:s G#5:s F#5:e E5:e D#5:q r:e B4:e |
          E5:e E5:e E5:e E5:e G#5:q. G#5:s F#5:s | E5:e E5:e E5:e E5:e G#5:q. G#5:s F#5:s |
          E5:e F#5:s G#5:s F#5:e E5:e D#5:q r:e G#5:e |
          G#5:e F#5:s E5:s F#5:e G#5:e A5:e G#5:q G#5:e | G#5:e F#5:s E5:s F#5:e G#5:e A5:e G#5:q G#5:e |
          A5:e G#5:q F#5:e E5:q D#5:q | E5:q r:e G#5:e G#5:e F#5:s E5:s F#5:e G#5:e |
          A5:e G#5:q G#5:e G#5:e F#5:s E5:s F#5:e G#5:e | A5:e G#5:q G#5:e A5:e G#5:q F#5:e |
          E5:q D#5:q E5:q r:e
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G#4:e |
          B4:e B4:e B4:e B4:e E4:q. G#4:s A4:s | B4:e B4:e B4:e B4:e E4:q. G#4:s A4:s |
          B4:e B4:e C#5:e C#5:e F#4:q r:e G#4:e |
          B4:e B4:e B4:e B4:e E4:q. G#4:s A4:s | B4:e B4:e B4:e B4:e E4:q. G#4:s A4:s |
          B4:e B4:e C#5:e C#5:e F#4:q r:e G#4:e |
          E4:q E4:q A4:e E4:q E4:e | E4:q E4:q A4:e E4:q E4:e |
          A4:e E4:q D#5:e B4:q B4:q | G#4:q r:e B4:e E4:q E4:q |
          A4:e E4:q B4:e E4:q E4:q | A4:e E4:q E4:e A4:e E4:q D#5:e |
          B4:q B4:q G#4:q r:e
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          E3:e |
          E3 E3 E3 E3 | E3 E3 E3 E3 |
          E3:e E3:e A2:e A#2:e B2:q r:e E3:e |
          E3 E3 E3 E3 | E3 E3 E3 E3 |
          E3:e E3:e A2:e A#2:e B2:q r:e E3:e |
          E3 E3 E3 E3 | E3 E3 E3 E3 |
          E3:q E3:e B2:e E3:e E2:e B3:e B2:e | E2:q r:e E3:e E3:q E3:q |
          E3 E3 E3 E3 | E3 E3 E3 E3 |
          E3:e E2:e B3:e B2:e E2:q r:e
        `,
      },
    ],
  },
  {
    slug: "beethoven-fur-elise",
    title: "Für Elise, WoO 59",
    composer: "Ludwig van Beethoven",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [3, 8],
    bpm: 60,
    pickup: 0.5,
    level: "Intermediate",
    source:
      "https://github.com/MutopiaProject/MutopiaProject/tree/master/ftp/BeethovenLv/WoO59/fur_Elise_WoO59",
    // Complete piece. The left hand's echo notes are folded into the line, and
    // the top of the triplet run is an octave lower than on the piano.
    notes: `
      |: E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s G#4:s B4:s |
      C5:e r:s E4:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s C5:s B4:s |
      [1 A4:q :|
      [2 A4:e r:s B4:s C5:s D5:s |:
      E5:e. G4:s F5:s E5:s |
      D5:e. F4:s E5:s D5:s |
      C5:e. E4:s D5:s C5:s |
      B4:e r:s E4:s E5:s E4:s |
      E5:s E5:s E6:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s G#4:s B4:s |
      C5:e r:s E4:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s C5:s B4:s |
      [1 A4:e r:s B4:s C5:s D5:s :|
      [2 A4:e r:s C5:s C5:s C5:s |
      C5:q F5:s. E5:t |
      E5:e D5:e Bb5:s. A5:t |
      A5:s G5:s F5:s E5:s D5:s C5:s |
      Bb4:e A4:e A4:t G4:t A4:t Bb4:t |
      C5:q D5:s D#5:s |
      E5:e. E5:s F5:s A4:s |
      C5:q D5:s. B4:t |
      C5:t G5:t G4:t G5:t A4:t G5:t B4:t G5:t C5:t G5:t D5:t G5:t |
      E5:t G5:t C6:t B5:t A5:t G5:t F5:t E5:t D5:t G5:t F5:t D5:t |
      C5:t G5:t G4:t G5:t A4:t G5:t B4:t G5:t C5:t G5:t D5:t G5:t |
      E5:t G5:t C6:t B5:t A5:t G5:t F5:t E5:t D5:t G5:t F5:t D5:t |
      E5:t F5:t E5:t D#5:t E5:t B4:t E5:t D#5:t E5:t B4:t E5:t D#5:t |
      E5:e. B4:s E5:s D#5:s |
      E5:e. B4:s E5:s D#5:s |
      E5:s D#5:s E5:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s G#4:s B4:s |
      C5:e r:s E4:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s C5:s B4:s |
      A4:e r:s B4:s C5:s D5:s |
      E5:e. G4:s F5:s E5:s |
      D5:e. F4:s E5:s D5:s |
      C5:e. E4:s D5:s C5:s |
      B4:e r:s E4:s E5:s E4:s |
      E5:s E5:s E6:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s G#4:s B4:s |
      C5:e r:s E4:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s C5:s B4:s |
      A4:e r:q |
      C#5:q. | D5:q E5:s F5:s | F5:q F5:e | E5:q. |
      D5:q C5:s B4:s | A4:q A4:e | A4:e C5:e B4:e | A4:q. |
      C#5:q. | D5:q E5:s F5:s | F5:q F5:e | F5:q. |
      Eb5:q D5:s C5:s | Bb4:q A4:e | G#4:q G#4:e | A4:q r:e |
      B4:e r:q |
      A3:s3 C4:s3 E4:s3 A4:s3 C5:s3 E5:s3 D5:s3 C5:s3 B4:s3 |
      A4:s3 C5:s3 E5:s3 A5:s3 C6:s3 E6:s3 D6:s3 C6:s3 B5:s3 |
      A4:s3 C5:s3 E5:s3 A5:s3 C6:s3 E6:s3 D6:s3 C6:s3 B5:s3 |
      Bb5:s3 A5:s3 G#5:s3 G5:s3 F#5:s3 F5:s3 E5:s3 D#5:s3 D5:s3 |
      C#5:s3 C5:s3 B4:s3 Bb4:s3 A4:s3 G#4:s3 G4:s3 F#4:s3 F4:s3 |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s G#4:s B4:s |
      C5:e r:s E4:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s C5:s B4:s |
      A4:e r:s B4:s C5:s D5:s |
      E5:e. G4:s F5:s E5:s |
      D5:e. F4:s E5:s D5:s |
      C5:e. E4:s D5:s C5:s |
      B4:e r:s E4:s E5:s E4:s |
      E5:s E5:s E6:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s D#5:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s G#4:s B4:s |
      C5:e r:s E4:s E5:s D#5:s |
      E5:s D#5:s E5:s B4:s D5:s C5:s |
      A4:e r:s C4:s E4:s A4:s |
      B4:e r:s E4:s C5:s B4:s |
      A4:q
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: r:e | r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e |
          A2:s E3:s A3:s r:s r:e | r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e |
          [1 A2:s E3:s A3:s r:s :| [2 A2:s E3:s A3:s r:s r:e |: C3:s G3:s C4:s r:s r:e | G2:s G3:s B3:s r:s r:e |
          A2:s E3:s A3:s r:s r:e | E2:s E3:s E4:s r:s r:s r:s | r:q. | r:q. |
          r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e |
          r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e | [1 A2:s E3:s A3:s r:s r:e :|
          [2 A2:s E3:s A3:s Bb3:s A3:s G3:s | F3:s A3:s C4:s A3:s C4:s A3:s | F3:s Bb3:s D4:s Bb3:s D4:s Bb3:s | F3:s E4:s F3:s E4:s F3:s E4:s |
          F3:s A3:s C4:s A3:s C4:s A3:s | F3:s A3:s C4:s A3:s C4:s A3:s | E3:s A3:s C4:s A3:s D3:s F3:s | G3:s E4:s G3:s E4:s G3:s F4:s |
          C4:e r:s F4:s E4:s D4:s | C4:e F3:e G3:e | C4:e r:s F4:s E4:s D4:s | C4:e F3:e G3:e |
          G#3:e r:e r:e | r:q. | r:q. | r:q. |
          r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e |
          r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e |
          C3:s G3:s C4:s r:s r:e | G2:s G3:s B3:s r:s r:e | A2:s E3:s A3:s r:s r:e | E2:s E3:s E4:s r:s r:s r:s |
          r:q. | r:q. | r:q. | A2:s E3:s A3:s r:s r:e |
          E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e | r:q. | A2:s E3:s A3:s r:s r:e |
          E2:s E3:s G#3:s r:s r:e | A2:s A2:s A2:s A2:s A2:s A2:s | A2:s A2:s A2:s A2:s A2:s A2:s | A2:s A2:s A2:s A2:s A2:s A2:s |
          A2:s A2:s A2:s A2:s A2:s A2:s | A2:s A2:s A2:s A2:s A2:s A2:s | D2:s D2:s D2:s D2:s D2:s D2:s | D#2:s D#2:s D#2:s D#2:s D#2:s D#2:s |
          E2:s E2:s E2:s E2:s E2:s E2:s | A2:s A2:s A2:s A2:s A2:s A2:s | A2:s A2:s A2:s A2:s A2:s A2:s | A2:s A2:s A2:s A2:s A2:s A2:s |
          A2:s A2:s A2:s A2:s A2:s A2:s | Bb2:s Bb2:s Bb2:s Bb2:s Bb2:s Bb2:s | Bb2:s Bb2:s Bb2:s Bb2:s Bb2:s Bb2:s | Bb2:s Bb2:s Bb2:s Bb2:s Bb2:s Bb2:s |
          B2:s B2:s B2:s B2:s B2:s B2:s | C3 r:e | E3:e r:e r:e | A2:e r:e A3:e |
          A3:e r:e A3:e | A3:e r:e A3:e | A3:e r:e r:e | r:q. |
          r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e |
          r:q. | A2:s E3:s A3:s r:s r:e | E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e |
          C3:s G3:s C4:s r:s r:e | G2:s G3:s B3:s r:s r:e | A2:s E3:s A3:s r:s r:e | E2:s E3:s E4:s r:s r:s r:s |
          r:q. | r:q. | r:q. | A2:s E3:s A3:s r:s r:e |
          E2:s E3:s G#3:s r:s r:e | A2:s E3:s A3:s r:s r:e | r:q. | A2:s E3:s A3:s r:s r:e |
          E2:s E3:s G#3:s r:s r:e | A2:e r:e
        `,
      },
    ],
  },
  {
    slug: "beethoven-turkish-march",
    title: "Turkish March (theme)",
    composer: "Ludwig van Beethoven, from The Ruins of Athens",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 92,
    level: "Easy",
    source:
      "https://github.com/MutopiaProject/MutopiaProject/tree/master/ftp/BeethovenLv/O76/Six_Variations_Opus76",
    // The theme as Beethoven first wrote it, in the Variations Op. 76.
    notes: `
      |: A4:e F#4:e F#4:e F#4:e | A4:e F#4:e F#4:e F#5:e | E5:s D5:s C#5:s B4:s A4:e G4:e | F#4:e G4:e A4:q |
      A4:e F#4:e F#4:e F#4:e | A4:e F#4:e F#4:e F#5:e | E5:s D5:s C#5:s B4:s A4:e A#4:e |
      [1 B4:q A4:q :|
      [2 B4:q r:q |:
      D5:e B4:e B4:e B4:e | E5:e C#5:e C#5:e C#5:e | E5:e C#5:e E5:e C#5:e | F#5:e D5:e F#5:e D5:e |
      A4:e F#4:e F#4:e F#4:e | A4:e F#4:e F#4:e F#5:e | E5:s D5:s C#5:s B4:s A4:e C#5:e | D5:q r:q :|
    `,
  },
  {
    slug: "beethoven-sonatina-in-g",
    title: "Sonatina in G, 1st movement",
    composer: "Ludwig van Beethoven (attrib.), Anh. 5 No. 1",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 100,
    level: "Easy",
    source: "https://archive.org/details/BSG_4SCSUP5047_8NOR",
    notes: `
      G4:h A4:e G4:e A4:e B4:e | G4:q G5:e D5:e D5:e B4:e B4:e G4:e |
      C5:h B4:e A4:e B4:e C5:e | A4:q D5:e E5:e D5:e B4:e C5:e A4:e |
      G4:h A4:e G4:e A4:e B4:e | C5:h E5:e D5:e E5:e F#5:e |
      G5:e D5:e E5:e C5:e B4:e D5:e C5:e A4:e | A4:h G4:q r:q |:
      A4:h C5:e B4:e A4:e B4:e | D5:e C5:e A5:e G5:e F#5:e E5:e D5:e C5:e |
      B4:h D5:e C5:e B4:e C5:e | E5:e D5:e B5:e A5:e G5:e F#5:e E5:e D5:e |
      C5:q A5:e G5:e F#5:e E5:e D5:e C5:e | B4:q G5:e F#5:e E5:e D5:e C5:e B4:e |
      A4:q D4:e E4:e F#4:e G4:e A4:e B4:e | C5:q B4:e C5:e D5:e C5:e A4:e B4:e |
      G4:h A4:e G4:e A4:e B4:e | G4:q G5:e D5:e D5:e B4:e B4:e G4:e |
      C5:h B4:e A4:e B4:e C5:e | A4:q D5:e E5:e D5:e B4:e C5:e A4:e |
      G4:h A4:e G4:e A4:e B4:e | C5:h E5:e D5:e E5:e F#5:e |
      G5:e D5:e E5:e C5:e B4:e D5:e C5:e A4:e | A4:h G4:q r:q :|
      D5:h D5:q D5:q | D5:h G5:q B5:q | D6:h D6:q D6:q | B5:h r:h |
      D5:h D5:q D5:q | D5:h G5:q B5:q | D6:q r:q F#5:q r:q | G5:q r:q G4:q G4:q |
      G4:h G4:h | G4:w
    `,
  },
  {
    slug: "beethoven-symphony-7-allegretto",
    part: "Violin 2",
    title: "Symphony No. 7, Allegretto (theme)",
    composer: "Ludwig van Beethoven, Op. 92",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [2, 4],
    bpm: 72,
    level: "Easy",
    source:
      "https://github.com/MutopiaProject/MutopiaProject/tree/master/ftp/BeethovenLv/O92/Symphony7_2",
    notes: `
      E4:q E4:e E4:e | E4:q E4:q | E4:q E4:e E4:e | E4:q E4:q |
      E4:q E4:e F#4:e | G4:q G4:q | G4:q G4:e G4:e | G4:q r:q |:
      G4:q G4:e A4:e | B4:q B4:q | F#4:q F#4:e G#4:e | A4:q A4:q |
      E4:q E4:e E4:e | E4:q E4:q | E4:q F#4:e G#4:e | A4:q r:q :|
    `,
    accompaniment: [
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          C4:h | B3:h | D4:q. C4:s B3:s | B3:e C4:e C4 |
          C4:q. C4:s D4:s | D#4:e E4:e E4:e E4:e | F4:q. E4:s D4:s | D4:e E4:e E4 |:
          E4:h | D#4:h | D4:e B3:s C#4:s D4:e E4:s D4:s | D4:e C#4:e C4 |
          C4:h | B3 C4 | D4:q. C4:s B3:s | A3 r :|
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r A2:e A2:e | G#2:e r:e G#3:e r:e | r E2:e E2:e | A2:e r:e A3:e r:e |
          r A2:e A2:e | G2:e r:e G3:e r:e | r G3:e G3:e | C3:e r:e C4:e r:e |:
          r C3:e C3:e | B2:e r:e B3:e r:e | r E3:e E3:e | A2:e r:e A3:e r:e |
          r A2:e A2:e | G#2:e r:e A2:e r:e | r E2:e E2:e | A2:e r:e A3:e r:e :|
        `,
      },
    ],
  },
  {
    slug: "mozart-rondo-alla-turca",
    title: "Rondo alla Turca",
    composer: "Wolfgang Amadeus Mozart, K. 331",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [2, 4],
    bpm: 88,
    pickup: 1,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=108",
    // Complete movement; every strain begins with a pickup, so the repeat
    // signs fall mid-bar.
    notes: `
      B4:s A4:s G#4:s A4:s | C5:e r:e D5:s C5:s B4:s C5:s | E5:e r:e F5:s E5:s D#5:s E5:s | B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s |
      C6 A5:e C6:e | B5:e A5:e G5:e A5:e | B5:e A5:e G5:e A5:e | B5:e A5:e G5:e F#5:e |
      E5 :|: E5:e F5:e | G5:e G5:e A5:s G5:s F5:s E5:s | D5 E5:e F5:e |
      G5:e G5:e A5:s G5:s F5:s E5:s | D5 C5:e D5:e | E5:e E5:e F5:s E5:s D5:s C5:s | B4 C5:e D5:e |
      E5:e E5:e F5:s E5:s D5:s C5:s | B4 B4:s A4:s G#4:s A4:s | C5:e r:e D5:s C5:s B4:s C5:s | E5:e r:e F5:s E5:s D#5:s E5:s |
      B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s | C6 A5:e B5:e | C6:e B5:e A5:e G#5:e | A5:e E5:e F5:e D5:e |
      C5 B4:e. A4:t B4:t | A4 :|: A5:e B5:e | C#6 A5:e B5:e |
      C#6:e B5:e A5:e G#5:e | F#5:e G#5:e A5:e B5:e | G#5:e E5:e A5:e B5:e | C#6 A5:e B5:e |
      C#6:e B5:e A5:e G#5:e | F#5:e B5:e G#5:e E5:e | A5 :|: C#6:s D6:s C#6:s B5:s |
      A5:s B5:s A5:s G#5:s F#5:s A5:s G#5:s F#5:s | E#5:s F#5:s G#5:s E#5:s C#5:s D#5:s E#5:s C#5:s | F#5:s E#5:s F#5:s G#5:s A5:s G#5:s A5:s B5:s | C#6:s B#5:s C#6:s B#5:s C#6:s D6:s C#6:s B5:s |
      A5:s B5:s A5:s G#5:s F#5:s A5:s G#5:s F#5:s | E5:s F#5:s G#5:s E5:s C#5:s D#5:s E5:s C#5:s | D#5:s E5:s F#5:s D#5:s B#4:s C#5:s D#5:s B#4:s | C#5 :|:
      E5:s D5:s C#5:s B4:s | A4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A5:s | A5:s G#5:s F#5:s E5:s E5:s D5:s C#5:s B4:s | A4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A5:s |
      A#5:e B5:e E5:s D5:s C#5:s B4:s | A4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A5:s | A5:s G#5:s F#5:s E5:s E5:s D5:s C#5:s B4:s | C#5:s E5:s A4:s C#5:s B4:s D5:s G#4:s B4:s |
      A4 C#6:s D6:s C#6:s B5:s | A5:s B5:s A5:s G#5:s F#5:s A5:s G#5:s F#5:s | E#5:s F#5:s G#5:s E#5:s C#5:s D#5:s E#5:s C#5:s | F#5:s E#5:s F#5:s G#5:s A5:s G#5:s A5:s B5:s |
      C#6:s B#5:s C#6:s B#5:s C#6:s B#5:s C#6:s A#5:s | D6:s C#6:s D6:s C#6:s D6:s C#6:s D6:s C#6:s | D6:s C#6:s B5:s A5:s G#5:s A5:s B5:s G#5:s | A5:s B5:s C#6:s F#5:s E#5:s F#5:s G#5:s E#5:s |
      F#5 :|: A5:e B5:e | C#6 A5:e B5:e | C#6:e B5:e A5:e G#5:e |
      F#5:e G#5:e A5:e B5:e | G#5:e E5:e A5:e B5:e | C#6 A5:e B5:e | C#6:e B5:e A5:e G#5:e |
      F#5:e B5:e G#5:e E5:e | A5 :|: B4:s A4:s G#4:s A4:s | C5:e r:e D5:s C5:s B4:s C5:s |
      E5:e r:e F5:s E5:s D#5:s E5:s | B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s | C6 A5:e C6:e | B5:e A5:e G5:e A5:e |
      B5:e A5:e G5:e A5:e | B5:e A5:e G5:e F#5:e | E5 :|: E5:e F5:e |
      G5:e G5:e A5:s G5:s F5:s E5:s | D5 E5:e F5:e | G5:e G5:e A5:s G5:s F5:s E5:s | D5 C5:e D5:e |
      E5:e E5:e F5:s E5:s D5:s C5:s | B4 C5:e D5:e | E5:e E5:e F5:s E5:s D5:s C5:s | B4 B4:s A4:s G#4:s A4:s |
      C5:e r:e D5:s C5:s B4:s C5:s | E5:e r:e F5:s E5:s D#5:s E5:s | B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s | C6 A5:e B5:e |
      C6:e B5:e A5:e G#5:e | A5:e E5:e F5:e D5:e | C5 B4:e. A4:t B4:t | A4 :|:
      A4:s A5:s B4:s B5:s | C#5:s C#6:s r:e A4:s A5:s B4:s B5:s | C#5:s C#6:s B4:s B5:s A4:s A5:s G#4:s G#5:s | F#4:s F#5:s G#4:s G#5:s A4:s A5:s B4:s B5:s |
      G#4:s G#5:s E4:s E5:s A4:s A5:s B4:s B5:s | C#5:s C#6:s r:e A4:s A5:s B4:s B5:s | C#5:s C#6:s B4:s B5:s A4:s A5:s G#4:s G#5:s | F#4:s F#5:s B4:s B5:s G#4:s G#5:s E4:s E5:s |
      [1 A5 :| [2 A5 C#6:e. C#6:s | C#6:h | C#6:h |
      D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s | D6:h | C#6:e C#6:e C#6:e C#6:e | B5:q. E6:e |
      C#6:h | C#6:h | D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s | D6:h |
      C#6:h | B5:e B5:e B5:e B5:e | A5 C#6:e. C#6:s | C#6:h |
      C#6:h | D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s | D6:h | C#6:e C#6:e C#6:e C#6:e |
      B5:q. E6:e | C#6:h | C#6:h | D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s |
      D6:h | C#6:h | B5:e B5:e B5:e B5:e | A5:q. C#6:e |
      A5:q. E6:e | A5:q. C#6:e | A5:e C#6:e A5:e E6:e | A5 A5 |
      A5 r
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r | A3:h | A3:h | A3 A3 | A3:h | E3:h | E3:h | E3 B2:e B3:e | E3 :|: r | C3:e C4:e E3:e E4:e | G3 r | C3:e C4:e E3:e E4:e | G3 r | A2:e A3:e C3:e C4:e | E3 r | A2:e A3:e C3:e C4:e | E3 r | A3:h | A3:h | A3 A3 | F3:h | E3 D3 | C3 D3 | E3 E3 | A2 :|: r | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e D#3:e D#3:e | E3:e E3:e E3:e E3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e E3:e E3:e | A2 :|: r | F#3:h | G#3:h | F#3:h | E#3:h | F#3:h | G#3:h | G#3:h | C#4 :|: r | A3:h | B3 G#3 | A3:h | E3:h | A3:h | B3 G#3 | A3:e F#3:e D3:e E3:e | A2:e A3:e r | F#3:h | G#3:h | F#3:h | C#3 F#3 | B2:h | B2:h | C#3 C#3 | F#3 :|: r | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e D#3:e D#3:e | E3:e E3:e E3:e E3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e E3:e E3:e | A2 :|: r | A3:h | A3:h | A3 A3 | A3:h | E3:h | E3:h | E3 B2:e B3:e | E3 :|: r | C3:e C4:e E3:e E4:e | G3 r | C3:e C4:e E3:e E4:e | G3 r | A2:e A3:e C3:e C4:e | E3 r | A2:e A3:e C3:e C4:e | E3 r | A3:h | A3:h | A3 A3 | F3:h | E3 D3 | C3 D3 | E3 E3 | A2 :|: r | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e D#3:e D#3:e | E3:e E3:e E3:e E3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e E3:e E3:e | [1 A2 :| [2 A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e D3:e D3:e | A3:e A3:e A3:e A3:e | E3:e E3:e E3:e E3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e D3:e D3:e | A3:e A3:e A3:e A3:e | E3:e E3:e E3:e E3:e | A3:h | A3:h | A3:h | A3:h | A3:h | A3:h | E3:h | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | D3:e D3:e D3:e D3:e | A3:e A3:e A3:e A3:e | E3:e E3:e E3:e E3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | A2 A2 | A2 r
        `,
      },
    ],
  },
  {
    slug: "mozart-minuet-in-f-k2",
    title: "Minuet in F, K. 2",
    composer: "Wolfgang Amadeus Mozart",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [3, 4],
    bpm: 96,
    level: "Easy",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1770",
    notes: `
      F5:e A5:e C5 C5 | D5:e F5:e Bb4 Bb4 | A4:e C5:e F4 E4 | E4:h F4 | C4:e E4:e G4 G4 | C4:e F4:e A4 A4 | C4:e3 E4:e3 G4:e3 Bb4 A4 | A4:h G4 :|
      C5:e Eb5:e A4 A4 | Bb4:e D5:e G4 G4 | A4:e C5:e F#4 F#4 | F#4:h G4 | Bb4:e D5:e G4 G4 | A4:e C5:e F4 F4 | G4:e Bb4:e E4 E4 | E4:h F4 |
      F5:e A5:e C5 C5 | D5:e F5:e Bb4 Bb4 | A4:e C5:e F4 E4 | E4:h F4 | F5:e A5:e C5 C5 | D5:e F5:e Bb4 Bb4 | A4:e C5:e F4 E4 | E4:h F4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          F3:h A3 | Bb3:h Bb3 | C4:h C3 | F3 C3 F2 |
          C3:h. | C3:h. | C3 E3 F3 | C4 G3 C3 :|
          F#3:h. | G3:h. | C4 D4 D3 | G3 D3 G2 |
          E3:h. | F3:h. | Bb3 C4 C3 | F3 C3 F2 |
          A3:h. | Bb3:h. | C4:h C3 | D3:h. |
          A3:h. | Bb3:h. | C4:h C3 | F3 C3 F2
        `,
      },
    ],
  },
  {
    slug: "mozart-symphony-40",
    title: "Symphony No. 40 (opening theme)",
    composer: "Wolfgang Amadeus Mozart, K. 550",
    genre: "classical",
    key: "G minor",
    fifths: -2,
    time: [4, 4],
    bpm: 120,
    pickup: 1,
    level: "Intermediate",
    source: "https://commons.wikimedia.org/wiki/File:No_(3)_Simphonies_p%C3%A9riodiques_%C3%A0_plusieurs_instrumens_compos%C3%A9es_par_W.A._Mozart_-_bpt6k11778342_(04_of_38).jpg",
    notes: `
      Eb5:e D5:e | D5 Eb5:e D5:e D5 Eb5:e D5:e | D5 Bb5 r Bb5:e A5:e | G5 G5:e F5:e Eb5 Eb5:e D5:e | C5 C5 r D5:e C5:e |
      C5 D5:e C5:e C5 D5:e C5:e | C5 A5 r A5:e G5:e | F#5 F#5:e Eb5:e D5 D5:e C5:e | Bb4 Bb4 r Bb5:e A5:e | A5 C6 F#5 A5 |
      G5 D5 r Bb5:e A5:e | A5 C6 F#5 A5 | G5 Bb5 A5:e G5:e F5:e Eb5:e | D5:w | C#5:w | D5:h r D4:e D4:e | D4:h r D4:e D4:e | D4:h r D4:e D4:e |
      D4 D4:e D4:e D4 D4:e D4:e | D4:h r
    `,
  },
  {
    slug: "mozart-eine-kleine-nachtmusik-allegro",
    part: "Violin 1",
    title: "Eine kleine Nachtmusik, Allegro",
    composer: "Wolfgang Amadeus Mozart, K. 525",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 100,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2230",
    // Complete first movement, first violin.
    notes: `
      G5 r:e D5:e G5 r:e D5:e | G5:e D5:e G5:e B5:e D6 r | C6 r:e A5:e C6 r:e A5:e | C6:e A5:e F#5:e A5:e D5 r |
      G5:e r:e G5:q. B5:e A5:e G5:e | G5:e F#5:e F#5:q. A5:e C6:e F#5:e | A5:e G5:e G5:q. B5:e A5:e G5:e | G5:e F#5:e F#5:q. A5:e C6:e F#5:e |
      G5:e G5:e F#5:e E5:s F#5:s G5:e G5:e A5:e G5:s A5:s | B5:e B5:e C6:e B5:s C6:s D6 r | D5:h E5:h | C5 C5 B4 B4 |
      A4 A4 G4:e F#4:e E4:e F#4:e | G4:e r:e A4:e r:e B4:e r:e r | D5:h E5:h | D5:e C5:e C5:e C5:e C5:e B4:e B4:e B4:e |
      B4:e A4:e A4:e A4:e G4:e F#4:e E4:e F#4:e | G4:h~ G4:e G4:s F#4:t G4:t A4:e F#4:e | B4:h~ B4:e B4:s A4:t B4:t C5:e A4:e | D5:h E5 F#5 |
      G5 A5 B5 C#6 | D6:q. A5:e C#6:e. A5:s C#6:e. A5:s | D6:q. A5:e C#6:e. A5:s C#6:e. A5:s | D6:e D6 D6 D6 D6:e~ |
      D6:e D6 D6 D6 D6:e | C#6:e A5:e D6:e A5:e C#6:e A5:e D6:e A5:e | C#6:e A4:e A4:e A4:e A4 r | A5:q. G5:s3 F#5:s3 E5:s3 D5:e r:e B5:e r:e |
      G5:e r:e E5:e r:e A5:e r:e r | F#5:q. E5:s3 D5:s3 C#5:s3 B4:e r:e G5:e r:e | F#5:h E5 r | r:e A5:e A5:e A5:e A5:e A5:e A5:e A5:e |
      A5:e A5:e A5:e A5:e A5:e A5:e B5:e C#6:e | C#6:e D6:e r:e B5:e B5:e A5:e r:e C#5:e | D5 r:e A5:e D6:e C#6:e B5:e A5:e | B5:e A5:e r:e A5:e A5:e A5:e A5:e A5:e |
      B5:e A5:e r:e A5:e D6:e C#6:e B5:e A5:e | B5:e A5:e r:e A5:e A5:e A5:e A5:e A5:e | B5:e A5:e r B5:q. A5:s3 G5:s3 F#5:s3 | G5 r A5:q. G5:s3 F#5:s3 E5:s3 |
      F#5 r B5:e C#6:s D6:s C#6:e B5:e | B5:e A5:e F#5:e A5:e A5:e G5:e F#5:e E5:e | D5 r:e A5:e D6:e C#6:e B5:e A5:e | B5:e A5:e r:e A5:e A5:e A5:e A5:e A5:e |
      B5:e A5:e r:e A5:e D6:e C#6:e B5:e A5:e | B5:e A5:e r:e A5:e A5:e A5:e A5:e A5:e | B5:e A5:e r B5:q. A5:s3 G5:s3 F#5:s3 | G5 r A5:q. G5:s3 F#5:s3 E5:s3 |
      F#5 r B5:e C#6:s D6:s C#6:e B5:e | B5:e A5:e F#5:e A5:e A5:e G5:e F#5:e E5:e | D5:e A4:e B4:e C#5:e D5:e D5:e E5:e D5:s E5:s | F#5:e C#5:e D5:e E5:e F#5:e F#5:e G5:e F#5:s G5:s |
      A5:e A5:e A#5:e G#5:s A#5:s B5 r | B4:q. E5:e D5:e C#5:e B4:e A4:e | D5:e r:e F#5:e r:e D5:e r:e r :|: D5 r:e A4:e D5 r:e A4:e |
      D5:e A4:e D5:e F#5:e A5 r | A5 r:e F#5:e A5 r:e F#5:e | A5:e F#5:e D#5:e F#5:e B4 r | r r:e G5:e C6:e B5:e A5:e G5:e |
      A5:e G5:e r:e G5:e G5:e G5:e G5:e G5:e | A5:e G5:e r:e G5:e C6:e B5:e A5:e G5:e | A5:e G5:e r:e G5:e G5:e G5:e G5:e G5:e | A5:e G5:e r:e G5:e C6:e B5:e A5:e G5:e |
      A5:e G#5:e r:e G#5:e G#5:e G#5:e G#5:e G#5:e | B5:e A5:e r:e A5:e C6:e Bb5:e A5:e G5:e | G5:e F#5:e r:e F#5:e F#5:e F#5:e F#5:e F#5:e | A5:e G5:e r:e Eb5:e G5:e F5:e Eb5:e D5:e |
      D5:e C#5:e r:e C#5:e C#5:e C#5:e C#5:e C#5:e | E5:e D5:e r:e D4:e E4:e F#4:e G4:e A4:e | C5:e Bb4:e r:e F#4:e G4:e A4:e Bb4:e C#5:e | E5:e D5:e r:e D5:e E5:e F#5:e G5:e A5:e |
      Bb5 B5 C6 C#6 | D6:w~ | D6:h F#5:q. E5:s F#5:s | G5 r:e D5:e G5 r:e D5:e |
      G5:e D5:e G5:e B5:e D6 r | C6 r:e A5:e C6 r:e A5:e | C6:e A5:e F#5:e A5:e D5 r | G5:e r:e G5:q. B5:e A5:e G5:e |
      G5:e F#5:e F#5:q. A5:e C6:e F#5:e | A5:e G5:e G5:q. B5:e A5:e G5:e | G5:e F#5:e F#5:q. A5:e C6:e F#5:e | G5:e G5:e F#5:e E5:s F#5:s G5:e G5:e A5:e G5:s A5:s |
      B5:e B5:e C6:e B5:s C6:s D6 r | D5:h E5:h | C5 C5 B4 B4 | A4 A4 G4:e F#4:e E4:e F#4:e |
      G4:e r:e A4:e r:e B4:e r:e r | D5:h E5:h | D5:e C5:e C5:e C5:e C5:e B4:e B4:e B4:e | B4:e A4:e A4:e A4:e G4:e F#4:e E4:e F#4:e |
      G4:h~ G4:e G4:s F#4:t G4:t A4:e F#4:e | B4:h~ B4:e B4:s A4:t B4:t C5:e A4:e | D5:h E5 F#5 | G5 A5 B5 C#6 |
      D6:q. A5:e C#6:e. A5:s C#6:e. A5:s | D6:q. A5:e C#6:e. A5:s C#6:e. A5:s | D6:e A5:e C#6:e A5:e D6:e A5:e C#6:e A5:e | D6:e D4:e D4:e D4:e D4 r |
      D5:q. C5:s3 B4:s3 A4:s3 G4:e r:e E5:e r:e | C5:e r:e A4:e r:e D5:e r:e r | B5:q. A5:s3 G5:s3 F#5:s3 E5:e r:e C6:e r:e | B5:h A5 r |
      r:e D6:e D6:e D6:e D6:e D6:e D6:e D6:e | D6:e D6:e D6:e D6:e D6:e C6:e A5:e F#5:e | F#5:e G5:e r:e E5:e E5:e D5:e r:e F#4:e | G4 r:e D5:e G5:e F#5:e E5:e D5:e |
      E5:e D5:e r:e D5:e D5:e D5:e D5:e D5:e | E5:e D5:e r:e D5:e G5:e F#5:e E5:e D5:e | E5:e D5:e r:e D5:e D5:e D5:e D5:e D5:e | E5:e D5:e r E5:q. D5:s3 C5:s3 B4:s3 |
      C5 r D5:q. C5:s3 B4:s3 A4:s3 | B4 r E5:e F#5:s G5:s F#5:e E5:e | E5:e D5:e B4:e D5:e D5:e C5:e B4:e A4:e | G4 r:e D5:e G5:e F#5:e E5:e D5:e |
      E5:e D5:e r:e D5:e D5:e D5:e D5:e D5:e | E5:e D5:e r:e D5:e G5:e F#5:e E5:e D5:e | E5:e D5:e r:e D5:e D5:e D5:e D5:e D5:e | E5:e D5:e r E6:q. D6:s3 C6:s3 B5:s3 |
      C6 r D6:q. C6:s3 B5:s3 A5:s3 | B5 r E5:e F#5:s G5:s F#5:e E5:e | D5:e G5:e B5:e D6:e D6:e C6:e B5:e A5:e | G5:e D4:e E4:e F#4:e G4:e G4:e A4:e G4:s A4:s |
      B4:e F#4:e G4:e A4:e B4:e B4:e C5:e B4:s C5:s | D5:e D5:e D#5:e C#5:s D#5:s E5 r | E4:q. A4:e G4:e F#4:e E4:e D4:e | D5:e C#5:e C5:e B4:e D5:e C#5:e C5:e B4:e |
      E4:q. A4:e G4:e F#4:e E4:e D4:e | D5:e E5:e F#5:e G5:e D5:e E5:e F#5:e G5:e | A5 r D6 r | G5 r:e D5:e B4:e G4:e B4:e D5:e |
      G5:e D5:e G5:e B5:e D6 F#5 | G5 r:e D5:e B4:e G4:e B4:e D5:e | G5:e D5:e G5:e B5:e D6 F#5 | G5 r G5 r |
      G5 G4:e. G4:s G4 r :|
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          G5 r:e D5:e G5 r:e D5:e | G5:e D5:e G5:e B5:e D6 r | C6 r:e A5:e C6 r:e A5:e | C6:e A5:e F#5:e A5:e D5 r | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4 C5:e C5:e D5:e D5:e C5:e B4:s A4:s | G4:e G4:e F#4:e F#4:e G4 r | B4:h C5:h | A4 A4 G4 G4 | E4 E4 C4 A3 | D4:e r:e F#4:e r:e G4:e r:e r | B4:h C5:h | B4:e A4:e A4:e A4:e A4:e G4:e G4:e G4:e | E4 E4:e E4:e C4 C4:e C4:e | B3:h~ B3:e B3:s A3:t B3:t C4:e A3:e | G4:h~ G4:e G4:s F#4:t G4:t A4:e F#4:e | B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s C5:s C5:s C5:s C5:s C5:s C5:s C5:s C5:s | B4:s B4:s B4:s B4:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s G5:s G5:s G5:s G5:s | F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s | F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s | F#5:e F#5 F#5 F#5 F#5:e~ | E5:e E5 E5 E5 E5:e | E5 F#5 E5 F#5 | E5:e A4:e A4:e A4:e A4 r | A4:q. G4:s3 F#4:s3 E4:s3 D4:e r:e B4:e r:e | G4:e r:e E4:e r:e A4:e r:e r | F#4:q. E4:s3 D4:s3 C#4:s3 B3:e r:e G4:e r:e | F#4:h E4 r | A4:q. G4:s3 F#4:s3 E4:s3 D4:e r:e B4:e r:e | G4:e r:e E4:e r:e A4:e r:e G4:e r:e | G4:e F#4:e r:e G5:e G5:e F#5:e r:e G4:e | F#4:e F#4:e G4:e G4:e A4:e A4:e F#4:e F#4:e | E4:e E4:e F#4:e F#4:e G4:e G4:e E4:e E4:e | F#4:e F#4:e G4:e G4:e A4:e A4:e F#4:e F#4:e | E4:e E4:e F#4:e F#4:e G4:e G4:e E4:e E4:e | F#4 r F#5:h | E5 r E5:h | D5:e F#5:e G5:e A5:e G5:e A5:s B5:s A5:e G5:e | G5:e F#5:e D5:e F#5:e F#5:e E5:e D5:e C#5:e | D5:e F#4:e G4:e G4:e A4:e A4:e F#4:e F#4:e | E4:e E4:e F#4:e F#4:e G4:e G4:e E4:e E4:e | F#4:e F#4:e G4:e G4:e A4:e A4:e F#4:e F#4:e | E4:e E4:e F#4:e F#4:e G4:e G4:e E4:e E4:e | F#4 r F#5:h | E5 r E5:h | D5:e F#5:e G5:e A5:e G5:e A5:s B5:s A5:e G5:e | G5:e F#5:e D5:e F#5:e F#5:e E5:e D5:e C#5:e | D5:e A4:e B4:e C#5:e D5:e D5:e E5:e D5:s E5:s | F#5:e C#5:e D5:e E5:e F#5:e F#5:e G5:e F#5:s G5:s | A5:e A5:e A#5:e G#5:s A#5:s B5 r | G4:w | F#4:e r:e A4:e r:e F#4:e r:e r :|: D5 r:e A4:e D5 r:e A4:e | D5:e A4:e D5:e F#5:e A5 r | A5 r:e F#5:e A5 r:e F#5:e | A5:e F#5:e D#5:e F#5:e B4 r | E4:e E4:e F4:e F4:e G4:e G4:e E4:e E4:e | D4:e D4:e E4:e E4:e F4:e F4:e D4:e D4:e | E4:e E4:e F4:e F4:e G4:e G4:e E4:e E4:e | D4:e D4:e E4:e E4:e F4:e F4:e D4:e D4:e | E4:e E4:e F4:e F4:e G4:e G4:e E4:e E4:e | D4:e D4:e E4:e E4:e F4:e F4:e D4:e D4:e | C4:e C4:e D4:e D4:e E4:e E4:e C4:e C4:e | C4:e C4:e D4:e D4:e Eb4:e Eb4:e C4:e C4:e | Bb3:e Bb3:e A3:e A3:e Bb3:e Bb3:e A4:e A4:e | Bb4:e Bb4:e A4:e A4:e Bb4:e Bb4:e A4:e G4:e | F#4 r:e D4:e E4:e F#4:e G4:e A4:e | C5:e Bb4:e r:e F#4:e G4:e A4:e Bb4:e C#5:e | E5:e D5:e r:e D4:e E4:e F#4:e G4:e A4:e | Bb4 B4 C5 C#5 | D5:e D5:e D5:e E5:e C5:e C5:e C5:e D5:e | B4:e B4:e B4:e D5:e D5:e C5:e B4:e A4:e | G4 r:e D5:e G5 r:e D5:e | G5:e D5:e G5:e B5:e D6 r | C6 r:e A5:e C6 r:e A5:e | C6:e A5:e F#5:e A5:e D5 r | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4 C5:e C5:e D5:e D5:e C5:e B4:s A4:s | G4:e G4:e F#4:e F#4:e G4 r | B4:h C5:h | A4 A4 G4 G4 | E4 E4 C4 A3 | D4:e r:e F#4:e r:e G4:e r:e r | B4:h C5:h | B4:e A4:e A4:e A4:e A4:e G4:e G4:e G4:e | E4 E4:e E4:e C4 C4:e C4:e | B3:h~ B3:e B3:s A3:t B3:t C4:e A3:e | G4:h~ G4:e G4:s F#4:t G4:t A4:e F#4:e | B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s C5:s C5:s C5:s C5:s C5:s C5:s C5:s C5:s | B4:s B4:s B4:s B4:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s G5:s G5:s G5:s G5:s | F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s | F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s G5:s | F#5:s F#5:s F#5:s F#5:s G5:s G5:s G5:s G5:s F#5:s F#5:s F#5:s F#5:s G5:s G5:s G5:s G5:s | F#5:e D4:e D4:e D4:e D4 r | D4:q. C4:s3 B3:s3 A3:s3 G3:e r:e E4:e r:e | C4:e r:e A3:e r:e D4:e r:e r | B4:q. A4:s3 G4:s3 F#4:s3 E4:e r:e C5:e r:e | B4:h A4 r | D5:q. C5:s3 B4:s3 A4:s3 G4:e r:e E5:e r:e | C5:e r:e A4:e r:e D5 r:e C5:e | C5:e B4:e r:e C5:e C5:e B4:e r:e C4:e | B3:e B3:e C4:e C4:e D4:e D4:e B3:e B3:e | A3:e A3:e B3:e B3:e C4:e C4:e A3:e A3:e | B3:e B3:e C4:e C4:e D4:e D4:e B3:e B3:e | A3:e A3:e B3:e B3:e C4:e C4:e A3:e A3:e | B3 r B4:h | A4 r A4:h | G4:e B4:e C5:e D5:e C5:e D5:s E5:s D5:e C5:e | C5:e B4:e G4:e B4:e B4:e A4:e G4:e F#4:e | G4:e B3:e C4:e C4:e D4:e D4:e B3:e B3:e | A3:e A3:e B3:e B3:e C4:e C4:e A3:e A3:e | B3:e B4:e C5:e C5:e D5:e D5:e B4:e B4:e | A4:e A4:e B4:e B4:e C5:e C5:e A4:e A4:e | B4 r B5:h | A5 r A5:h | G5:e B4:e C5:e D5:e C5:e D5:s E5:s D5:e C5:e | B4:e D5:e G5:e B5:e B5:e A5:e G5:e F#5:e | G5:e D4:e E4:e F#4:e G4:e G4:e A4:e G4:s A4:s | B4:e F#4:e G4:e A4:e B4:e B4:e C5:e B4:s C5:s | D5:e D5:e D#5:e C#5:s D#5:s E5 r | C4:w | B3 r r:h | C4:w | B3 r B4 r | E5 r F#5 r | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4 r B4 r | G5 G4:e. G4:s G4 r :|
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G4 r:e D4:e G4 r:e D4:e | G4:e D4:e G4:e B4:e D5 r | C5 r:e A4:e C5 r:e A4:e | C5:e A4:e F#4:e A4:e D4 r | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | A4:e A4:e A4:e A4:e A4:e C5:e F#4:e A4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | A4:e A4:e A4:e A4:e A4:e C5:e F#4:e A4:e | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4 r | r:w | F#3:h G3:h | C4 C4 A3 F#3 | D3:e r:e D4:e r:e D4 r | r:w | F#4:h G4:h | C4 C4:e C4:e A3 A3:e A3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G4:e G4:e G4:e G4:e G4:e A4:e A4:e | G4:e G4:e F#4:e F#4:e G4:e G4:e E4:e E4:e | A4:h A4:h | A4:h A4:h | F#4:e G4:e A4:e G4:e F#4:e G4:e A4:e F#4:e | B4:e A4:e G4:e A4:e B4:e A4:e G#4:e B4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e A3:e A3:e A3:e A3 r | r:h r F#4:e r:e | B3:e r:e G4:e r:e E4:e r:e C#4:e r:e | r E4 D4:e r:e E4:e r:e | D4:h C#4 r | r C#4 D4:e r:e F#4:e r:e | B3:e r:e G3:e r:e E3:e r:e E4:e r:e | E4:e D4:e r r:h | D4:e D4:e E4:e E4:e F#4:e F#4:e D4:e D4:e | C#4:e C#4:e D4:e D4:e E4:e E4:e C#4:e C#4:e | D4:e D4:e E4:e E4:e F#4:e F#4:e D4:e D4:e | C#4:e C#4:e D4:e D4:e E4:e E4:e C#4:e C#4:e | D4:e D4:e F#4:e E4:e D#4:e B3:e C#4:e D#4:e | E4:e G4:e E4:e D4:e C#4:e A3:e B3:e C#4:e | D4:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e | D5:e A4:e A4:e A4:e A4:e A4:e A4:e G4:e | F#4:e D4:e E4:e E4:e F#4:e F#4:e D4:e D4:e | C#4:e C#4:e D4:e D4:e E4:e E4:e C#4:e C#4:e | D4:e D4:e E4:e E4:e F#4:e F#4:e D4:e D4:e | C#4:e C#4:e D4:e D4:e E4:e E4:e C#4:e C#4:e | D4:e D4:e F#4:e E4:e D#4:e B3:e C#4:e D#4:e | E4:e G4:e E4:e D4:e C#4:e A3:e B3:e C#4:e | D4:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e | D5:e A4:e A4:e A4:e A4:e A4:e A4:e G4:e | F#4:e A3:e B3:e C#4:e D4:e D4:e E4:e E4:e | F#4:e C#4:e D4:e E4:e F#4:e F#4:e G4:e G4:e | A4:e A4:e A#4:e A#4:e B4 r | E4:h. D4:e C#4:e | D4:e r:e D4:e r:e D4:e r:e r :|: D4 r:e A3:e D4 r:e A3:e | D4:e A3:e D4:e F#4:e A4 r | A4 r:e F#4:e A4 r:e F#4:e | A4:e F#4:e D#4:e F#4:e B3 r | C4:e C4:e D4:e D4:e E4:e E4:e C4:e C4:e | B3:e B3:e C4:e C4:e D4:e D4:e B3:e B3:e | C4:e C4:e D4:e D4:e E4:e E4:e C4:e C4:e | B3:e B3:e C4:e C4:e D4:e D4:e B3:e B3:e | C4:e C4:e D4:e D4:e E4:e E4:e C4:e C4:e | B3:e B3:e C4:e C4:e D4:e D4:e B3:e B3:e | A3:e A3:e B3:e B3:e C4:e C4:e A3:e A3:e | A3:e A3:e Bb3:e Bb3:e C4:e C4:e A3:e A3:e | G3:e G3:e F#3:e F#3:e G3:e G3:e F#4:e F#4:e | G4:e G4:e F#4:e F#4:e G4:e G3:e F#3:e G3:e | A3 r:e D3:e E3:e F#3:e G3:e A3:e | C4:e Bb3:e r:e F#3:e G3:e A3:e Bb3:e C#4:e | E4:e D4:e r r:h | r:w | B4:e B4:e B4:e C5:e A4:e A4:e A4:e B4:e | G4:e G4:e G4:e B4:e B4:e A4:e G4:e D4:e | G4 r:e D4:e G4 r:e D4:e | G4:e D4:e G4:e B4:e D5 r | C5 r:e A4:e C5 r:e A4:e | C5:e A4:e F#4:e A4:e D4 r | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | A4:e A4:e A4:e A4:e A4:e C5:e F#4:e A4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | A4:e A4:e A4:e A4:e A4:e C5:e F#4:e A4:e | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s | D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s D4 r | r:w | F#3:h G3:h | C4 C4 A3 F#3 | D3:e r:e D4:e r:e D4 r | r:w | F#4:h G4:h | C4 C4:e C4:e A3 A3:e A3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G4:e G4:e G4:e G4:e G4:e A4:e A4:e | G4:e G4:e F#4:e F#4:e G4:e G4:e E4:e E4:e | A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s | A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s | A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s | A4:e D3:e D3:e D3:e D3 r | r:h r B3:e r:e | E3:e r:e C4:e r:e A3:e r:e F#3:e r:e | r A4 G4:e r:e A4:e r:e | G4:h F#4 r | r F#4 G4:e r:e B4:e r:e | E4:e r:e C4:e r:e A3 r:e A4:e | A4:e G4:e r r:h | G3:e G3:e A3:e A3:e B3:e B3:e G3:e G3:e | F#3:e F#3:e G3:e G3:e A3:e A3:e F#3:e F#3:e | G3:e G3:e A3:e A3:e B3:e B3:e G3:e G3:e | F#3:e F#3:e G3:e G3:e A3:e A3:e F#3:e F#3:e | G3:e G4:e B4:e A4:e G#4:e E4:e F#4:e G#4:e | A4:e C5:e A4:e G4:e F#4:e D4:e E4:e F#4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e D4:e D4:e D4:e D4:e D4:e D4:e C4:e | B3:e G3:e A3:e A3:e B3:e B3:e G3:e G3:e | F#3:e F#3:e G3:e G3:e A3:e A3:e F#3:e F#3:e | G3:e G4:e A4:e A4:e B4:e B4:e G4:e G4:e | F#4:e F#4:e G4:e G4:e A4:e A4:e F#4:e F#4:e | G4:e G4:e B4:e A4:e G#4:e E4:e F#4:e G#4:e | A4:e C5:e A4:e G4:e F#4:e D4:e E4:e F#4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e B4:e D5:e D5:e D5:e D5:e D5:e C5:e | B4:e D4:e E4:e F#4:e G4:e G4:e A4:e A4:e | B4:e F#3:e G3:e A3:e B3:e B3:e C4:e C4:e | D4:e D4:e D#4:e D#4:e E4 r | A3:h. G3:e F#3:e | G3 r r:h | A3:h. G3:e F#3:e | G3 r G4 r | E4 r A4 r | G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s | G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s A3:s A3:s A3:s A3:s | G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s | G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s A3:s A3:s A3:s A3:s | G3:e B3:e D4:e G4:e B4:e G4:e D5:e B4:e | G4 G3:e. G3:s G3 r :|
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G3 r:e D3:e G3 r:e D3:e | G3:e D3:e G3:e B3:e D4 r | C4 r:e A3:e C4 r:e A3:e | C4:e A3:e F#3:e A3:e D3 r | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e A3:e A3:e B3:e B3:e F#3:e F#3:e | G3:e G3:e A3:e A3:e B3 r | r:w | D3:h E3:h | C3 C3 D3 D3 | B2:e r:e D3:e r:e G3 r | r:w | D3:h E3:h | C3 C3 D3 D3 | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e F#3:e F#3:e G3:e G3:e E3:e E3:e | D3:w | D3:w | D3:e E3:e F#3:e E3:e D3:e E3:e F#3:e D3:e | G3:e A3:e B3:e A3:e G3:e A3:e B3:e G#3:e | A3:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A3:e A2:e A2:e A2:e A2 r | r:h r D#3:e r:e | E3:e r:e D3:e r:e C#3:e r:e A2:e r:e | r A#2 B2:e r:e G2:e r:e | A2 A3:q. G#3:e G3:e E3:e | D3:e r:e E3:e r:e F#3:e r:e D#3:e r:e | E3:e r:e D3:e r:e C#3:e r:e A2:e r:e | B2:e r:e G3:e r:e A3:e r:e A2:e r:e | D3 r r:h | A2 r r:h | D3 r r:h | A2 r r:h | r:e D3:e F#3:e E3:e D#3:e B2:e C#3:e D#3:e | E3:e G3:e E3:e D3:e C#3:e A2:e B2:e C#3:e | D3:e D3:e E3:e F#3:e G3:e G3:e G3:e G3:e | A3:e A3:e A3:e A3:e A2:e A2:e A2:e A2:e | D3 r r:h | A2 r r:h | D3 r r:h | A2 r r:h | r:e D3:e F#3:e E3:e D#3:e B2:e C#3:e D#3:e | E3:e G3:e E3:e D3:e C#3:e A2:e B2:e C#3:e | D3:e D3:e E3:e F#3:e G3:e G3:e G3:e G3:e | A3:e A3:e A3:e A3:e A2:e A2:e A2:e A2:e | D3:e A2:e B2:e C#3:e D3:e D3:e E3:e E3:e | F#3:e C#3:e D3:e E3:e F#3:e F#3:e G3:e G3:e | A3:e A3:e A#3:e A#3:e B3 r | G3:h A3:h | D3:e r:e D3:e r:e D3:e r:e r :|: D3 r:e A2:e D3 r:e A2:e | D3:e A2:e D3:e F#3:e A3 r | A3 r:e F#3:e A3 r:e F#3:e | A3:e F#3:e D#3:e F#3:e B2 r | C3 r r:h | G2 r r:h | C3 r r:h | G2 r r:h | C3 r r:h | E3 r r:h | A2 r r:h | D3 r r:h | Eb3:w~ | Eb3:w | D3 r:e D3:e E3:e F#3:e G3:e A3:e | C4:e Bb3:e r:e F#3:e G3:e A3:e Bb3:e C#4:e | E4:e D4:e r r:h | r:w | r:w | D3:w | G3 r:e D3:e G3 r:e D3:e | G3:e D3:e G3:e B3:e D4 r | C4 r:e A3:e C4 r:e A3:e | C4:e A3:e F#3:e A3:e D3 r | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e A3:e A3:e B3:e B3:e F#3:e F#3:e | G3:e G3:e A3:e A3:e B3 r | r:w | D3:h E3:h | C3 C3 D3 D3 | B2:e r:e D3:e r:e G3 r | r:w | D3:h E3:h | C3 C3 D3 D3 | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e F#3:e F#3:e G3:e G3:e E3:e E3:e | D3:w | D3:w | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | D3:e D3:e D3:e D3:e D3 r | r:h r G#3:e r:e | A3:e r:e G3:e r:e F#3:e r:e D3:e r:e | r D#3 E3:e r:e C3:e r:e | D3 D4:q. C#4:e C4:e A3:e | G3:e r:e A3:e r:e B3:e r:e G#3:e r:e | A3:e r:e G3:e r:e F#3:e r:e D3:e r:e | E3:e r:e C3:e r:e D3:e r:e D3:e r:e | G2 r r:h | D3 r r:h | G2 r r:h | D3 r r:h | r:e G3:e B3:e A3:e G#3:e E3:e F#3:e G#3:e | A3:e C4:e A3:e G3:e F#3:e D3:e E3:e F#3:e | G3:e G3:e A3:e B3:e C4:e C4:e C4:e C4:e | D4:e D4:e D4:e D4:e D3:e D3:e D3:e D3:e | G3 r r:h | D3 r r:h | G3 r r:h | D3 r r:h | r:e G3:e B3:e A3:e G#3:e E3:e F#3:e G#3:e | A3:e C4:e A3:e G3:e F#3:e D3:e E3:e F#3:e | G3:e G3:e A3:e B3:e C4:e C4:e C4:e C4:e | D4:e D4:e D4:e D4:e D3:e D3:e D3:e D3:e | G3:e D3:e E3:e F#3:e G3:e G3:e A3:e A3:e | B3:e F#3:e G3:e A3:e B3:e B3:e C4:e C4:e | D4:e D4:e D#4:e D#4:e E4 r | C3:h D3:h | G2 r r:h | C3:h D3:h | G2 r r:h | C3 r D3 r | G2:e G2:e G2:e G2:e G2:e G2:e G2:e G2:e | G2:e G2:e G2:e G2:e G2:e G2:e G2:e G2:e | G2:e G2:e G2:e G2:e G2:e G2:e G2:e G2:e | G2:e G2:e G2:e G2:e G2:e G2:e G2:e G2:e | G2:e B2:e D3:e G3:e B3:e G3:e D4:e B3:e | G3 G2:e. G2:s G2 r :|
        `,
      },
    ],
  },
  {
    slug: "bach-bourree",
    title: "Bourrée I & II, from Cello Suite No. 3",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1009",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 132,
    pickup: 1,
    level: "Intermediate",
    source:
      "https://github.com/MutopiaProject/MutopiaProject/tree/master/ftp/BachJS/BWV1009/cellosuite3",
    // Up a twelfth from the cello original, as violinists usually play it.
    // Bourrée I, Bourrée II (minor), then Bourrée I again without repeats.
    notes: `
      |: B4:e C5:e | D5:q G4:e F#4:e G4:q G5:q | F#5:q E5:e F#5:e D5:q A4:e B4:e | C5:q F#4:e E4:e F#4:q D5:q |
      C5:e B4:e A4:e B4:e G4:q G5:e F#5:e | E5:e F#5:e G5:e D5:e C#5:e F#5:e G5:e B4:e |
      A4:e F#5:e G5:e G4:e F#4:e A4:e C#5:e E5:e | A5:q F#5:e D5:e A4:q C#5:q | D5:q A4:q D4:q :|: F#5:e G5:e |
      A5:q F#5:e D5:e C5:q F#5:q | B4:e D5:e G5:e A5:e B5:q G5:e D#5:e | E5:q C5:e E5:e A4:e G5:e F#5:e E5:e |
      B4:e E5:e D#5:e C#5:e B4:q F#5:e B4:e | G5:e E5:e D#5:e E5:e F#5:e B4:e G5:e B4:e |
      A5:e F#5:e E5:e F#5:e G5:e B4:e A5:e A4:e | G4:e B5:e F#5:e G5:e B4:q E5:e D#5:e | E5:q B4:q E4:q E5:e F#5:e |
      G5:q C#5:e B4:e C#5:q A4:q | D4:e A4:e G5:e E5:e F#5:q D5:e C5:e | B4:e D5:e G5:e B4:e A4:e C6:e B5:e G5:e |
      A5:e G5:e F#5:e E5:e D5:q F#5:e G5:e | A5:e F#5:e D5:e E5:e F#5:e D5:e A4:e B4:e |
      C5:e A4:e F#4:e G4:e A4:e F#4:e D4:e C5:e | B4:e G4:e D4:e D5:e B4:e G4:e D4:e G5:e |
      D5:e B4:e C5:e A4:e B4:e G4:e D4:e B4:e | A4:e B4:e C5:e G4:e F#4:e B4:e C5:e E4:e |
      D4:e B4:e C5:e C4:e B3:e D4:e F#4:e A4:e | D5:q B4:e G4:e D4:q F#4:q | G4:h. :|: G5:e A5:e |
      Bb5:q A5:e G5:e F#5:q G5:q | A5:e G5:e F#5:e E5:e D5:e C5:e Bb4:e A4:e |
      Bb4:e D5:e C5:e Bb4:e A4:e C5:e Bb4:e A4:e | G4:e F#4:e G4:e A4:e Bb4:e C5:e D5:e E5:e |
      F5:q Eb5:e D5:e C5:q Bb4:q | A4:e Bb4:e C5:e D5:e Eb5:e F5:e G5:e A5:e | Bb5:q A5:e G5:e F5:e Eb5:e D5:e C5:e |
      Bb4:h. :|: Bb4:e C5:e | D5:q D5:e C5:e D5:q E5:q | F5:e E5:e F5:e G5:e F5:e G5:e A5:e F5:e |
      D5:e F5:e E5:e F5:e G5:e F5:e E5:e D5:e | C#5:q B4:e C#5:e A4:q A5:e G5:e | A5:q Bb4:e A4:e Bb4:q D5:q |
      G5:e F#5:e G5:e A5:e Bb5:q A5:q | G5:e F5:e E5:e D5:e F5:e E5:e D5:e C#5:e | D5:q A4:q D4:q D5:e Eb5:e |
      F5:q Eb5:e D5:e C5:e B4:e C5:e D5:e | F5:e Eb5:e D5:e C5:e A5:h~ | A5:e F#5:e G5:e A5:e Bb5:e A5:e G5:e Bb5:e |
      A5:e G5:e F#5:e E5:e D5:e C5:e Bb4:e A4:e | Bb4:e A4:e C5:e Bb4:e D5:e C5:e Eb5:e D5:e |
      D4:e E4:e F#4:e G4:e A4:e Bb4:e C5:e A4:e | C5:e Bb4:e A4:e G4:e Bb4:e A4:e G4:e F#4:e | G4:h. :|
      B4:e C5:e | D5:q G4:e F#4:e G4:q G5:q | F#5:q E5:e F#5:e D5:q A4:e B4:e | C5:q F#4:e E4:e F#4:q D5:q |
      C5:e B4:e A4:e B4:e G4:q G5:e F#5:e | E5:e F#5:e G5:e D5:e C#5:e F#5:e G5:e B4:e |
      A4:e F#5:e G5:e G4:e F#4:e A4:e C#5:e E5:e | A5:q F#5:e D5:e A4:q C#5:q | D5:q A4:q D4:q F#5:e G5:e |
      A5:q F#5:e D5:e C5:q F#5:q | B4:e D5:e G5:e A5:e B5:q G5:e D#5:e | E5:q C5:e E5:e A4:e G5:e F#5:e E5:e |
      B4:e E5:e D#5:e C#5:e B4:q F#5:e B4:e | G5:e E5:e D#5:e E5:e F#5:e B4:e G5:e B4:e |
      A5:e F#5:e E5:e F#5:e G5:e B4:e A5:e A4:e | G4:e B5:e F#5:e G5:e B4:q E5:e D#5:e | E5:q B4:q E4:q E5:e F#5:e |
      G5:q C#5:e B4:e C#5:q A4:q | D4:e A4:e G5:e E5:e F#5:q D5:e C5:e | B4:e D5:e G5:e B4:e A4:e C6:e B5:e G5:e |
      A5:e G5:e F#5:e E5:e D5:q F#5:e G5:e | A5:e F#5:e D5:e E5:e F#5:e D5:e A4:e B4:e |
      C5:e A4:e F#4:e G4:e A4:e F#4:e D4:e C5:e | B4:e G4:e D4:e D5:e B4:e G4:e D4:e G5:e |
      D5:e B4:e C5:e A4:e B4:e G4:e D4:e B4:e | A4:e B4:e C5:e G4:e F#4:e B4:e C5:e E4:e |
      D4:e B4:e C5:e C4:e B3:e D4:e F#4:e A4:e | D5:q B4:e G4:e D4:q F#4:q | G4:h.
    `,
  },
  {
    slug: "bach-air",
    part: "Violin 1",
    title: "Air (“on the G string”)",
    composer: "Johann Sebastian Bach (1685–1750), Orchestral Suite No. 3",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 44,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1534",
    notes: `
      |: F#5:w~ | F#5:e B5:s G5:s E5:s D5:s C#5:s D5:s C#5:q A4:q | A5:h~ A5:s F#5:s C5:s B4:s E5:s D#5:s A5:s G5:s |
      G5:h~ G5:s E5:s B4:s A4:s D5:s C#5:s G5:s F#5:s |
      F#5:q. G#5:s A5:s D5:e D5:t E5:t F#5:s~ F#5:s E5:s E5:s D5:s |
      C#5:s B4:s B4:t C#5:t D5:s~ D5:e C#5:s B4:s A4:h :|: C#5:q~ C#5:s D5:t C#5:t B4:t C#5:t A4:s A5:q. C5:e |
      B4:e B5:e~ B5:s A5:s G5:s F#5:s G5:q~ G5:t F#5:t E5:t D5:t C#5:s B4:s |
      A#4:s B4:s C#5:e~ C#5:s D5:s E5:e~ E5:s F#5:s G5:e~ G5:e F#5:e |
      E5:s D5:s C#5:s B4:s C#5:s D5:t E5:t D5:e B4:h | D5:q~ D5:s F#5:s E5:s D5:s B5:q~ B5:e A5:s G#5:s |
      F#5:t E5:t A5:s A4:e B4:e. C#5:t D5:t C#5:e. B4:s A4:q | D5:q. F#5:s E5:s E5:q. G5:s F#5:s | F#5:q. A5:s G5:s G5:h |
      A4:q~ A4:s C#5:s E5:s G5:s G5:s E5:s F#5:e~ F#5:e~ F#5:s G5:t A5:t | D5:q~ D5:s F#5:s A5:s C6:s B5:q. D5:e |
      C#5:s E5:s G5:q B4:e A4:e E5:s F#5:t G5:t~ G5:s F#5:e E5:s | D5:t C#5:t B4:e C#5:s D5:e C#5:s D5:s D5:h :|
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          |: D5:w~ | D5:q B4:q A4:h~ | A4:e C5:s B4:s C5:e A5:s C5:s B4:e r:e r:q |
          B4:e E5:s D5:s E5:s F#5:s G5:s E5:s A4:e r:e r:q |
          A4:h~ A4:e G#4:s A4:s B4:e G#4:e |
          A4:e A4:e~ A4:e G#4:e E4:h :|: A4:h~ A4:s B4:s C5:e~ C5:s B4:s A4:s G4:s |
          F#4:q. D#5:e E5:h~ | E5:h~ E5:s D5:s C#5:s B4:s A#4:s B4:s C#5:e |
          B4:e B4:e B4:e A#4:e F#4:h | E4:q F#4:q B3:e E4:s F#4:s G#4:s A4:s B4:e~ |
          B4:e A4:q G#4:e A4:h~ | A4:e B4:s C5:s B4:s C#5:s D5:e~ D5:e C#5:s B4:s C#5:s D#5:s E5:e~ |
          E5:e D#5:s C#5:s D#5:s E5:s F#5:e~ F#5:s D#5:s E5:s B4:s E4:q~ |
          E4:s C#4:s E4:s A4:s C#5:e A4:e~ A4:e C#5:s D5:s D4:q~ | D4:e E4:e F#4:q G4:h~ |
          G4:e B4:e E5:q~ E5:s D5:s C#5:s B4:s A4:e B4:e | A4:q G4:s F#4:s G4:e F#4:h :|
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          |: A4:h B4:h | B3:q E4:q E4:h~ | E4:e D#4:e~ D#4:e E4:e F#4:e r:e r:q |
          E4:e B3:e~ B3:e E4:e E4:e r:e r:q |
          D4:q. E4:e F#4:e D4:e B3:e E4:e~ |
          E4:e F#4:e B3:e E4:e C#4:h :|: E4:h~ E4:e D#4:s E4:s F#4:q~ |
          F#4:s G4:s A4:s F#4:s D#4:e B4:e B4:q B3:q |
          C#4:s D4:s E4:s F#4:s G4:s F#4:s G4:s E4:s F#4:e E4:s D4:s C#4:e F#4:e |
          F#4:e E4:s D4:s G4:e F#4:s E4:s D4:h | B3:e B4:e A4:s G#4:s A4:e G#4:e. F#4:s E4:q~ |
          E4:e E4:e F#4:e E4:e E4:e. D4:s C#4:s D4:s E4:s C#4:s |
          A3:e D4:q B3:e~ B3:e E4:q C#4:e~ | C#4:e F#4:q D#4:e B3:q~ B3:s B4:s G4:s E4:s |
          A4:e G4:e F#4:e E4:e D4:q A4:q~ | A4:e G4:e A4:q D4:h |
          E4:s B3:s E4:s G4:s B4:s A4:s G4:s F#4:s E4:e A4:e~ A4:e G4:e | F#4:q E4:e A3:e A3:h :|
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          |: D3:e D4:e C#4:e C#3:e B2:e B3:e A3:e A2:e | G2:e G3:e G#3:e G#2:e A2:e A3:e G3:e G2:e |
          F#2:e F#3:e E3:e E2:e D#2:e D#3:e B2:e B3:e | E2:e E3:e D3:e D2:e C#2:e C#3:e A2:e A3:e |
          D3:e D4:e C#4:e C#3:e B2:e B3:e G#3:e E3:e |
          A3:e D3:e E3:e E2:e A2:s B2:s C#3:s D3:s E3:s G3:s F#3:s E3:s :|:
          A2:e A3:e G3:e G2:e F#2:e F#3:e E3:e E2:e | D#2:e D#3:e F#3:e B2:e E3:e E4:e D4:e D3:e |
          C#3:e C#4:e B3:e B2:e A#2:e B2:e C#3:e A#2:e | B2:e G3:e E3:e F#3:e B2:e B3:e A3:e A2:e |
          G#2:e G#3:e F#3:e F#2:e E2:e E3:e D3:e D2:e | C#2:e C#3:e D3:e E3:e A2:e A3:e G3:e G2:e |
          F#2:e F#3:e G3:e G2:e G#2:e G#3:e A3:e A2:e | A#2:e A#3:e B3:e B2:e E3:e E4:e D4:e D3:e |
          C#3:e C#4:e A3:e C#4:e D4:e D3:e C3:e C4:e | B3:e B2:e A2:e A3:e G3:e G2:e F#2:e F#3:e |
          E3:e E2:e D2:e D3:e C#3:e A2:e D3:e G3:e | A3:e G3:e A3:e A2:e D2:h :|
        `,
      },
    ],
  },
  {
    slug: "bach-jesu-joy-of-mans-desiring",
    title: "Jesu, Joy of Man’s Desiring",
    composer: "Johann Sebastian Bach (1685–1750), Cantata BWV 147",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [9, 8],
    bpm: 90,
    level: "Intermediate",
    source: "https://github.com/coron/partitions/tree/master/bach/jesus",
    // The instrumental line of the whole movement; the two bars of rest are
    // where the choir first enters.
    notes: `
      r:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e | D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e |
      C5:e D5:e E5:e D5:e C5:e B4:e A4:e B4:e G4:e | F#4:e G4:e A4:e D4:e F#4:e A4:e C5:e B4:e A4:e |
      B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e | D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e |
      E4:e D5:e C5:e B4:e A4:e G4:e D4:e G4:e F#4:e | G4:e B4:e D5:e G5:e D5:e B4:e G4:e B4:e D5:e |
      G5:h.~ G5:q r:e |: r:h. r:q. | r:h. r:q. | r:e D4:e E4:e F#4:e A4:e G4:e A4:e C5:e B4:e |
      C5:e A4:e F#4:e D4:e F#4:e A4:e C5:e B4:e A4:e | B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e |
      D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e | E4:e D5:e C5:e B4:e A4:e G4:e D4:e G4:e F#4:e |
      G4:e B4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e | D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e |
      C5:e D5:e E5:e D5:e C5:e B4:e A4:e B4:e G4:e | F#4:e G4:e A4:e D4:e F#4:e A4:e C5:e B4:e A4:e |
      B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e | D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e |
      E4:e D5:e C5:e B4:e A4:e G4:e D4:e G4:e F#4:e | [1 G4:h.~ G4:q r:e :|
      [2 G4:e B4:e D5:e G5:e D5:e B4:e G4:e B4:e C#5:e | D5:e D4:e E4:e F#4:e A4:e G#4:e G#4:e B4:e A4:e |
      A4:e C5:e B4:e C5:e A4:e E4:e C4:e D4:e E4:e | F4:e D5:e C5:e D5:e B4:e G#4:e E4:e F#4:e G#4:e |
      A4:e C5:e B4:e C5:e E5:e D5:e D5:e F5:e E5:e | E5:e A5:e G#5:e A5:e E5:e C5:e A4:e B4:e C5:e |
      F5:e E5:e D5:e C5:e B4:e A4:e E4:e A4:e G#4:e | A4:e C5:e E5:e A5:h. |
      r:e C5:e D5:e E5:e G5:e F5:e G5:e Bb5:e A5:e | A5:e C6:e B5:e C6:e A5:e F5:e D5:e E5:e F5:e |
      E5:e G5:e F5:e G5:e E5:e C5:e G4:e A4:e Bb4:e | A4:e C5:e B4:e C5:e A4:e F4:e D4:e E4:e F4:e |
      E4:e C4:e D4:e E4:e G4:e F#4:e G4:e B4:e A4:e | B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e |
      D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e | C5:e D5:e E5:e D5:e C5:e B4:e A4:e B4:e G4:e |
      F#4:e D4:e E4:e F#4:e A4:e G4:e A4:e C5:e B4:e | C5:e A4:e F#4:e D4:e F#4:e A4:e C5:e B4:e A4:e |
      B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e | D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e |
      E4:e D5:e C5:e B4:e A4:e G4:e D4:e G4:e F#4:e | G4:e B4:e D5:e G5:e D5:e B4:e G4:e B4:e D5:e |
      F5:e D5:e B4:e G4:e B4:e D5:e E5:e C5:e A4:e | F#4:e A4:e C5:e D5:e B4:e G4:e E4:e G4:e B4:e |
      C5:e A4:e F#4:e D4:e F#4:e A4:e C5:e B4:e A4:e | B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e |
      D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e | C5:e D5:e E5:e D5:e C5:e B4:e A4:e B4:e G4:e |
      F#4:e G4:e A4:e D4:e F#4:e A4:e C5:e B4:e A4:e | B4:e G4:e A4:e B4:e D5:e C5:e C5:e E5:e D5:e |
      D5:e G5:e F#5:e G5:e D5:e B4:e G4:e A4:e B4:e | E4:e D5:e C5:e B4:e A4:e G4:e D4:e G4:e F#4:e | G4:h.~ G4:q r:e
    `,
  },
  {
    slug: "bach-brandenburg-2-allegro",
    part: "Solo violin",
    title: "Brandenburg Concerto No. 2, 1st movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1047",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [2, 2],
    bpm: 80,
    pickup: 0.5,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1047/brandenburg_2/brandenburg_2-lys/notes.ly",
    // Solo violin (Violino concertato), complete (118 bars + pickup); upper voice of double stops; eighth rest added to fill the final bar; bars 33 and 73 follow the CCARH reading.
    notes: `
      F5:e | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e F5:e | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e F5:e
      | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s F5:s E5:s F5:s | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s Bb4:s A4:s G4:s
      | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s D5:s E5:s F5:s | G5:s A5:s Bb5:s G5:s A5:s F5:s C5:s F5:s G5:s A5:s Bb5:s G5:s A5:s F5:s C6:e | Bb5:s A5:s G5:s F5:s C5:e E5:e F5 r:e C5:e
      | D5:s E5:s D5:s E5:s E5:e. D5:t E5:t F5:e F4:s G4:s A4:s Bb4:s C5:s A4:s | D5:s Bb4:s G4:s Bb4:s E4:s G4:s C5:s Bb4:s A4:s Bb4:s C5:s A4:s F4:e F5:e | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e F5:e
      | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:s F5:s A4:s F5:s | Bb4:s F5:s Bb4:s F5:s Bb4:s G5:s Bb4:s G5:s C5:s A5:s C5:s A5:s C5:s F5:s C5:s F5:s | Bb4:s F5:s Bb4:s F5:s Bb4:s E5:s Bb4:s E5:s F5:s G5:s A5:s F5:s C5:s F5:s A5:s F5:s
      | G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e C6:e | G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e r:e | r:w
      | r:h r r:e C6:e | G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e C6:e | G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e r:e
      | r:w | r:h r r:e C5:e | D5:s C5:s D5:s E5:s F5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s C5:s B4:s C5:s
      | D5:s C5:s D5:s E5:s F5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s D4:s | C4:e E4:s D4:s C4:e G4:s F4:s E4:e C5:e G4:s F4:s E4:s D4:s | C4:e E4:s D4:s C4:e G4:s F4:s E4:e C5:e G4:s A4:s B4:s C5:s
      | D5:s E5:s F5:s D5:s E5:s C5:s G4:s C5:s D5:s E5:s F5:s D5:s E5:s C5:s G5:e | F5:s E5:s D5:s C5:s G4:e B4:e C5:s D5:s C5:s Bb4:s A4:s G4:s F4:s Eb4:s | D4:s C4:s Bb3:s A3:s G3:s C4:s Bb3:s C4:s A3:s C4:s D4:s E4:s F4:s Eb4:s D4:s C4:s
      | Bb3:s F4:s E4:s F4:s C4:s E4:s D4:s E4:s F4:s C4:s A3:s C4:s F4:s C4:s A4:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e D5:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:s F5:s A4:s F5:s
      | Bb4:s F5:s Bb4:s F5:s Bb4:s F5:s Bb4:s F5:s Bb4:s E5:s Bb4:s E5:s Bb4:s E5:s Bb4:s E5:s | A4:s E5:s A4:s E5:s A4:s E5:s A4:s E5:s A4:s D5:s A4:s D5:s A4:s D5:s A4:s D5:s | E4:s D5:s E4:s D5:s E4:s D5:s E4:s D5:s E4:s C#5:s E4:s C#5:s E4:s C#5:s E4:s C#5:s
      | D4:e F5:s E5:s D5:e A5:s G5:s F5:e D6:e A5:s G5:s F5:s E5:s | D5:e F5:s E5:s D5:e A5:s G5:s F5:e D6:e A4:s B4:s C#5:s D5:s | E5:s F5:s G5:s E5:s F5:s D5:s A4:s D5:s E5:s F5:s G5:s E5:s F5:s D5:s A5:e
      | G5:s F5:s E5:s D5:s A4:e C#5:e D5:e C5:s Bb4:s A4:s G4:s F4:s E4:s | D4:s E4:s F4:s E4:s D4:s E4:s F4:s E4:s D4:s C#4:s D4:s E4:s F4:s G4:s F4:s E4:s | D4:s E4:s F4:s E4:s D4:s E4:s F4:s E4:s D4:s C#4:s D4:s E4:s F4:s G4:s A4:s F#4:s
      | G4:s A4:s B4:s A4:s G4:s A4:s B4:s A4:s G4:s F#4:s G4:s A4:s B4:s C5:s B4:s A4:s | G4:s A4:s B4:s A4:s G4:s A4:s B4:s A4:s G4:s F#4:s G4:s A4:s B4:s C5:s D5:s B4:s | C5:s D5:s E5:s D5:s C5:s D5:s E5:s D5:s C5:s B4:s C5:s D5:s E5:s F5:s E5:s D5:s
      | C5:s D5:s E5:s D5:s C5:s D5:s E5:s D5:s C5:s B4:s C5:s D5:s E5:s F5:s G5:s E5:s | A5:s G5:s F5:s G5:s A5:s G5:s F5:s G5:s A5:s Bb5:s A5:s G5:s F5:s E5:s F5:s G5:s | A5:s G5:s F5:s G5:s A5:s G5:s F5:s G5:s A5:s Bb5:s A5:s G5:s F5:s G5:s A5:s F5:s
      | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s F5:s E5:s F5:s | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s Bb4:s A4:s G4:s
      | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | G4:s B4:s D5:s C5:s B4:s C5:s B4:s A4:s G4:s D4:s E4:s F4:s G4:s F4:s G4:s A4:s | B4:e D5:s C5:s B4:e F5:s E5:s D5:e B5:e E5:s D5:s C5:s B4:s
      | C#5:e A4:e C#5:e E5:e A5:e E5:e C#5:e A4:e | C5:e C5:e C5:e C5:e C5:e C5:e C5:e A5:e | Bb5:e F5:e F5:e D5:e D5:e Bb4:e Bb4:e Bb5:e
      | Bb5:e F5:e F5:e D5:e D5:e Bb4:e Bb4:e F5:e | C5:s D5:s Eb5:s C5:s D5:s Bb4:s F4:s Bb4:s C5:s D5:s Eb5:s C5:s D5:s Bb4:s F5:e | Eb5:s D5:s C5:s Bb4:s F4:e A4:e Bb4:e A4:s G4:s F4:s Eb4:s D4:s C4:s
      | Bb3:s Eb4:s Bb3:s Eb4:s C4:s Eb4:s C4:s Eb4:s D4:s F4:s D4:s F4:s D4:s Bb4:s D4:s Bb4:s | C4:s Bb4:s C4:s Bb4:s C4:s A4:s C4:s A4:s Bb4:e Bb3:e r:e D5:e | E5:s F#5:s E5:s F#5:s F#5:e. E5:t F#5:t G5:e G4:s A4:s Bb4:s C5:s D5:s Bb4:s
      | Eb5:s C5:s A4:s C5:s F#4:s A4:s D5:s C5:s Bb4:s C5:s D5:s Bb4:s G4:s A4:s Bb4:s G4:s | Eb4:s Ab4:s Eb4:s Ab4:s F4:s Ab4:s F4:s Ab4:s G4:s Bb4:s G4:s Bb4:s G4:s Eb5:s G4:s Eb5:s | F4:s Eb5:s F4:s Eb5:s F4:s D5:s F4:s D5:s Eb4 r:e G5:e
      | G5:e F5:e r:e F5:e F5:e Eb5:e r:e C5:e | C5:e B4:e r:e D5:e D5:e C5:e r:e G4:e | C5:s G4:s G4:s B4:s C5:s G4:s G4:s B4:s C5:s G4:s G4:s B4:s C5:s G4:s G4:s B4:s
      | C5:s G4:s G4:s B4:s C5:s G4:s G4:s B4:s C5:s G4:s A4:s B4:s C5:s D5:s Eb5:s F5:s | G5:s F5:s G5:s A5:s B5:s A5:s B5:s C6:s D6:e G5:e r:e D6:e | G5:s F5:s G5:s A5:s B5:s A5:s B5:s C6:s D6:e G5:e r:e G5:s Ab5:s
      | Bb5:s Ab5:s G5:s F5:s G5:s F5:s E5:s D5:s C5:s G4:s A4:s B4:s C5:s D5:s E5:s C5:s | F5:e C5:e C5:e C5:e C5:e C5:e C5:e C5:e | A4:e C5:s Bb4:s A4:e Eb5:s D5:s C5:e A5:e D5:s C5:s Bb4:s A4:s
      | Bb4:s C5:s D5:s C5:s Bb4:s C5:s D5:s C5:s Bb4:s C5:s Bb4:s A4:s G4:s F#4:s G4:s A4:s | Bb4:s C5:s D5:s C5:s Bb4:s C5:s D5:s C5:s Bb4:s C5:s Bb4:s A4:s G4:s A4:s G4:s F4:s | Eb4:s D4:s Eb4:s F4:s G4:s F4:s G4:s Eb4:s A4:s G4:s A4:s Bb4:s C5:s Bb4:s C5:s A4:s
      | D5:s C5:s D5:s Eb5:s F5:s Eb5:s F5:s D5:s G5:s F#5:s G5:s A5:s Bb5:s A5:s Bb5:s G5:s | C6:e. Bb5:s A5:s G5:s F#5:s E5:s D5:e. C5:s Bb4:s A4:s G4:s F#4:s | G4:e Bb4:s A4:s G4:e D5:s C5:s Bb4:e G5:e D5:s C5:s Bb4:s A4:s
      | G4:e Bb4:s A4:s G4:e D5:s C5:s Bb4:e G5:e D5:s E5:s F#5:s G5:s | A5:s Bb5:s C6:s A5:s Bb5:s G5:s D5:s G5:s A5:s Bb5:s C6:s A5:s Bb5:s G5:s D6:e | C6:s Bb5:s A5:s G5:s D5:e F#5:e G5:e F5:s Eb5:s D5:s C5:s Bb4:s A4:s
      | G4:e D4:e Bb3:e D4:e G3:e D4:e Bb3:e D4:e | G4:e D4:e Bb3:e D4:e G3 r:e E5:e | E5:s D5:s C#5:s D5:s E5:s D5:s C#5:s D5:s E5:e A5:e E5:e A5:e
      | E5:s D5:s C#5:s D5:s E5:s D5:s C#5:s D5:s E5:e A5:e E5:e A5:e | F5:s E5:s D5:s E5:s F5:s E5:s D5:s E5:s F5:s G5:s A5:s G5:s F5:s G5:s A5:s G5:s | F5:s E5:s D5:s E5:s F5:s E5:s D5:s E5:s F5:s G5:s A5:s G5:s F5:s E5:s D5:s C5:s
      | Bb4:s A4:s G4:s A4:s Bb4:s A4:s G4:s A4:s Bb4:s G5:s Bb4:s G5:s Bb4:s G5:s Bb4:s G5:s | A4:s G4:s F4:s G4:s A4:s G4:s F4:s G4:s A4:s F5:s A4:s F5:s A4:s F5:s A4:s F5:s | G#4:s A4:s B4:s A4:s G#4:s A4:s B4:s A4:s A4:s A4:s C5:s A4:s A4:s A4:s C5:s A4:s
      | B4:s A4:s D5:s A4:s B4:s A4:s D5:s A4:s C5:s A4:s B4:s A4:s A4:e E4:e | E4:e C4:s D4:s E4:e C4:s D4:s E4:e A4:e E4:e A4:e | E4:e C4:s D4:s E4:e C4:s D4:s E4:e A4:e E4:e r:e
      | r:e A4:e D5:e A4:e B4:h~ | B4:e G4:e C5:e G4:e A4:h~ | A4:e F#4:e B4:e F#4:e G#4:q. A4:s B4:s
      | C5:e A5:s G#5:s A5:e E5:e E5:e C6:s B5:s C6:e E5:e | E5:e A5:s G#5:s A5:e E5:e E5:e C6:s B5:s C6:e E5:e | B4:s C5:s D5:s B4:s C5:s A4:s E4:s A4:s B4:s C5:s D5:s B4:s C5:s A4:s E5:e
      | D5:s C5:s B4:s A4:s E4:e G#4:e A4 r:e F4:e | C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e F4:e | C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e F5:e
      | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s F5:s E5:s F5:s | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:e F5:e | Bb4:e D5:s C5:s Bb4:e F5:s Eb5:s D5:e Bb5:e F5:s Eb5:s D5:s C5:s
      | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | C5:s E5:s G5:s F5:s E5:s F5:s E5:s D5:s C5:s G4:s A4:s Bb4:s C5:s Bb4:s C5:s D5:s | E5:e G5:s F5:s E5:e Bb5:s A5:s G5:e E6:e A5:s G5:s F5:s E5:s
      | F#5:e D5:e F#5:e A5:e D6:e A5:e F#5:e D5:e | F5:s G5:s Ab5:s G5:s F5:s G5:s F5:s Eb5:s D5:s Eb5:s F5:s Eb5:s D5:s C5:s B4:s A4:s | G4 r:e Bb5:e Bb5:e G5:e G5:e C5:e
      | E5:e G5:e G5:e Bb5:e Bb5:e G5:e G5:e C5:e | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s Bb4:s A4:s G4:s | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s D5:s E5:s F5:s
      | G5:s A5:s Bb5:s G5:s A5:s F5:s C5:s F5:s G5:s A5:s Bb5:s G5:s A5:s F5:s C6:e | Bb5:s A5:s G5:s F5:s C5:e E5:e F5:q. r:e
    `,
    accompaniment: [
      {
        name: "Orchestra violin 1",
        instrument: "violin",
        notes: `
          F5:e | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e F5:e | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e F5:e | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s F5:s E5:s F5:s |
          G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s Bb4:s A4:s G4:s | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s D5:s E5:s F5:s | G5:s A5:s Bb5:s G5:s A5:s F5:s C5:s F5:s G5:s A5:s Bb5:s G5:s A5:s F5:s C6:e |
          Bb5:s A5:s G5:s F5:s C5:e E5:e F5 r | r:w | r:h r r:e F5:e | C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e F5:e |
          C5:e A4:s Bb4:s C5:e A4:s Bb4:s C5:e F5:e C5:e r:e | r:w | r:h r r:e A5:e | G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e C6:e |
          G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e r:e | r:w | r:h r r:e C6:e | G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e C6:e |
          G5:e E5:s F5:s G5:e E5:s F5:s G5:e C6:e G5:e r:e | r:w | r:h r r:e C5:e | D5:s C5:s D5:s E5:s F5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s C5:s B4:s C5:s |
          D5:s C5:s D5:s E5:s F5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s D4:s | C4:e E4:s D4:s C4:e G4:s F4:s E4:e C5:e G4:s F4:s E4:s D4:s | C4:e E4:s D4:s C4:e G4:s F4:s E4:e C5:e G4:s A4:s B4:s C5:s | D5:s E5:s F5:s D5:s E5:s C5:s G4:s C5:s D5:s E5:s F5:s D5:s E5:s C5:s G5:e |
          F5:s E5:s D5:s C5:s G4:e B4:e C5 r | r:w | r:h r r:e A4:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e D5:e |
          A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e F5:e | F5:h E5:h~ | E5:h D5:h~ | D5:h C#5:h |
          D5:e F5:s E5:s D5:e A5:s G5:s F5:e D6:e A5:s G5:s F5:s E5:s | D5:e F5:s E5:s D5:e A5:s G5:s F5:e D6:e A4:s B4:s C#5:s D5:s | E5:s F5:s G5:s E5:s F5:s D5:s A4:s D5:s E5:s F5:s G5:s E5:s F5:s D5:s A5:e | G5:s F5:s E5:s D5:s A4:e C#5:e D5 r:e D4:s C#4:s |
          D4:e D4:s C#4:s D4:e D4:s C#4:s D4:e D4:s C#4:s D4:e D4:s C#4:s | D4:e D4:s C#4:s D4:e D4:s C#4:s D4 r:e G4:s F#4:s | G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s | G4:e G4:s F#4:s G4:e G4:s F#4:s G4 r:e C5:s B4:s |
          C5:e C5:s B4:s C5:e C5:s B4:s C5:e C5:s B4:s C5:e C5:s B4:s | C5:e C5:s B4:s C5:e C5:s B4:s C5 r:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4 r:e F5:e |
          G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s F5:s E5:s F5:s | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:e C5 A4 F4 C5:e~ | C5:e A4 F#4 D4 D5:e~ |
          D5:e B4 G4 D4 D5:e~ | D5:e B4 G#4 E4 E5:e~ | E5:e C#5 A4 E4 A4:e~ | A4:e Eb5 C5 A4 C5:e |
          D5:e r:e r:e Bb3:s A3:s Bb3:e Bb3:s A3:s Bb3:e Bb3:s A3:s | Bb3:e r:e r:e Bb3:s A3:s Bb3:e Bb3:s A3:s Bb3:e F5:e | C5:s D5:s Eb5:s C5:s D5:s Bb4:s F4:s Bb4:s C5:s D5:s Eb5:s C5:s D5:s Bb4:s F5:e | Eb5:s D5:s C5:s Bb4:s F4:e A4:e Bb4 r |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:h r r:e C5:e |
          G4:e Eb4:s F4:s G4:e Eb4:s F4:s G4:e C5:e G4:e C5:e | G4:e Eb4:s F4:s G4:e Eb4:s F4:s G4:e C5:e G4:e C5:e | D5:s C5:s D5:s Eb5:s F5:s Eb5:s F5:s Eb5:s D5:s C5:s B4:s A4:s G4:s C5:s B4:s C5:s | D5:s C5:s D5:s Eb5:s F5:s Eb5:s F5:s Eb5:s D5:s C5:s B4:s A4:s G4:s F4:s Eb4:s D4:s |
          C4:e C5 G4 E4 C4:e~ | C4:e C5 A4 F4 C4:e~ | C4:e C5 A4 F#4 D5:e | D5:e Bb4:s C5:s D5:e Bb4:s C5:s D5:e G5:e D5:e G5:e |
          D5:e Bb4:s C5:s D5:e Bb4:s C5:s D5:e G5:e D5:e G5:e | G5:h A5:h~ | A5:h G5:h~ | G5:h F#5:h |
          G5:e Bb4:s A4:s G4:e D5:s C5:s Bb4:e G5:e D5:s C5:s Bb4:s A4:s | G4:e Bb4:s A4:s G4:e D5:s C5:s Bb4:e G5:e D5:s E5:s F#5:s G5:s | A5:s Bb5:s C6:s A5:s Bb5:s G5:s D5:s G5:s A5:s Bb5:s C6:s A5:s Bb5:s G5:s D6:e | C6:s Bb5:s A5:s G5:s D5:e F#5:e G5:e F5:s Eb5:s D5:s C5:s Bb4:s A4:s |
          G4:e D4:e Bb3:e D4:e G3:e D4:e Bb3:e D4:e | G4:e D4:e Bb3:e D4:e G3 r | G5:w~ | G5:w |
          F5:w~ | F5:w~ | F5:h E5:h~ | E5:h D5:h~ |
          D5:h C5:h | B4:h A4 r:e A3:s G#3:s | A3:e A3:s G#3:s A3:e A3:s G#3:s A3:e A3:s G#3:s A3:e A3:s G#3:s | A3:e A3:s G#3:s A3:e A3:s G#3:s A3 r |
          F5:w | E5:w | D5:w | C5:e E4:e E4:e C4:e C4:e A3:e A3:e A4:e |
          A4:e E4:e E4:e C4:e C4:e A3:e A3:e E5:e | B4:s C5:s D5:s B4:s C5:s A4:s E4:s A4:s B4:s C5:s D5:s B4:s C5:s A4:s E5:e | D5:s C5:s B4:s A4:s E4:e G#4:e A4 r:e F4:e | C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e F4:e |
          C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e F5:e | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s F5:s E5:s F5:s | G5:s F5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:e F5 D5 Bb4 F5:e~ |
          F5:e D5 B4 G4 G5:e~ | G5:e E5 C5 G4 G5:e~ | G5:e E5 C#5 A4 A5:e~ | A5:e F#5 D5 A4 D5:e~ |
          D5:e Ab4 F4 D4 G4:e | C4:w~ | C4:w | F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s Bb4:s A4:s G4:s |
          F4:e A4:s G4:s F4:e C5:s Bb4:s A4:e F5:e C5:s D5:s E5:s F5:s | G5:s A5:s Bb5:s G5:s A5:s F5:s C5:s F5:s G5:s A5:s Bb5:s G5:s A5:s F5:s C6:e | Bb5:s A5:s G5:s F5:s C5:e E5:e F5:q. r:e
        `,
      },
      {
        name: "Orchestra violin 2",
        instrument: "violin",
        notes: `
          C5:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e C5:e F4:e C5:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e C5:e F4:e C5:e | C5:s D5:s E5:s F5:s G5:e F5:e C5 r:e C5:e |
          C5:s D5:s E5:s F5:s G5:e F5:e C5 r:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e C5:e | E5:e G5 F5:e E5:e G5:e F5:e G5:e |
          C5:e Bb4:e A4:e G4:e A4 r | r:w | r:h r r:e C5:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e C5:e F4:e C5:e |
          A4:e F4:s G4:s A4:e F4:s G4:s A4:e C5:e A4:e r:e | r:w | r:h r r:e C5:e | C5:e G4:e C5:e G4:e C5:e G5:e E5:e G5:e |
          C5:e G4:e C5:e G4:e C5:e G5:e E5:e r:e | r:w | r:h r r:e E5:e | C5:e G4:e C5:e G4:e C5:e G5:e E5:e G5:e |
          C5:e G4:e C5:e G4:e C5:e G5:e E5:e r:e | r:w | r:h r r:e G4:e | G4:s A4:s B4:s C5:s D5:e C5:e G4 r:e G4:e |
          G4:s A4:s B4:s C5:s D5:e C5:e G4 r:e C4:s B3:s | C4 r:e C4:s B3:s C4:e C4:s B3:s C4:e C4:s B3:s | C4 r:e C4:s B3:s C4:e C4:s B3:s C4:e G4:e | B4:e D5 C5:e B4:e D5:e C5:e C5:e |
          C5:e A4:e G4:e F4:e E4 r | r:w | r:h r r:e A4:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e D5:e |
          A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e r:e | Bb4:w | A4:w | G4:h. E4 |
          F4 r:e D5:s C#5:s D5:e D5:s C#5:s D5:e D5:s C#5:s | D5 r:e D5:s C#5:s D5:e D5:s C#5:s D5:e A4:e | C#5:e E5 D5:e C#5:e E5:e D5:e D5:e | D5:e A4:e A4:e G4:e F4 r:e D4:s C#4:s |
          D4:e D4:s C#4:s D4:e D4:s C#4:s D4:e D4:s C#4:s D4:e D4:s C#4:s | D4:e D4:s C#4:s D4:e D4:s C#4:s D4 r:e G4:s F#4:s | G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s | G4:e G4:s F#4:s G4:e G4:s F#4:s G4 r:e C5:s B4:s |
          C5:e C5:s B4:s C5:e C5:s B4:s C5:e C5:s B4:s C5:e C5:s B4:s | C5:e C5:s B4:s C5:e C5:s B4:s C5 r:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4 r:e C5:e |
          C5:s D5:s E5:s F5:s G5:e F5:e C5 r:e C5:e | C5:s D5:s E5:s F5:s G5:e F5:e C5 r | C4:e r:e F4:e r:e A4:e r:e C5:e r:e | D4:e r:e F#4:e r:e A4:e r:e C5:e r:e |
          D4:e r:e G4:e r:e B4:e r:e D5:e r:e | E4:e r:e G#4:e r:e B4:e r:e D5:e r:e | E4:e r:e A4:e r:e C#5:e r:e E5:e r:e | F4:e r:e A4:e r:e B4:e r:e Eb5:e r:e |
          F4:e r:e r:e Bb3:s A3:s Bb3:e Bb3:s A3:s Bb3:e Bb3:s A3:s | Bb3:e r:e r:e Bb3:s A3:s Bb3:e Bb3:s A3:s Bb3:e Bb4:e | A4:e C5 Bb4:e A4:e C5:e Bb4:e Bb4:e | Bb4:e G4:e F4:e F4:e F4 r |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:h r r:e C5:e |
          G4:e Eb4:s F4:s G4:e Eb4:s F4:s G4:e C5:e G4:e C5:e | G4:e Eb4:s F4:s G4:e Eb4:s F4:s G4:e C5:e G4:e r:e | r:e G4:e G4:e G3:e r:e G4:e G4:e G3:e | r:e G4:e G4:e G3:e r:e G4:e G4:e G3:e |
          C4:e r:e E4:e r:e G4:e r:e Bb4:e r:e | C4:e r:e F4:e r:e A4:e r:e C5:e r:e | D4:e r:e F#4:e r:e A4:e r:e C5:e r:e | Bb4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s |
          G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e r:e | Eb5:w | D5:w | C5:h. A4 |
          Bb4 r:e G5:s F#5:s G5:e G5:s F#5:s G5:e G5:s F#5:s | G5 r:e G5:s F#5:s G5:e G5:s F#5:s G5:e D5:e | F#5:e A5 G5:e F#5:e A5:e G5:e A5:e | D5:e C5:e Bb4:e A4:e Bb4 r |
          r:e D4:e Bb3:e D4:e G3:e D4:e Bb3:e D4:e | G4:e D4:e Bb3:e D4:e G3 r | C#5:w~ | C#5:w |
          D5:w~ | D5:w~ | D5:h C5:h~ | C5:h B4:h~ |
          B4:h A4:h | G#4:h A4 r:e A3:s G#3:s | A3:e A3:s G#3:s A3:e A3:s G#3:s A3:e A3:s G#3:s A3:e A3:s G#3:s | A3:e A3:s G#3:s A3:e A3:s G#3:s A3 C5~ |
          C5:h B4:h~ | B4:h A4:h~ | A4:h G#4:h | A4:e E4:e E4:e C4:e C4:e A3:e A3:e A4:e |
          A4:e E4:e E4:e C4:e C4:e A3:e A3:e A4:e | G#4:e B4 A4:e G#4:e B4:e A4:e A4:e | A4:e F4:e E4:e E4:e E4 r:e F4:e | C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e F4:e |
          C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e C5:e | C5:s D5:s E5:s F5:s G5:e F5:e C5 r:e C5:e | C5:s D5:s E5:s F5:s G5:e F5:e C5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:e r:e Bb4:e r:e D5:e r:e F5:e r:e |
          G4:e r:e B4:e r:e D5:e r:e F5:e r:e | G4:e r:e C5:e r:e E5:e r:e G5:e r:e | A4:e r:e C#5:e r:e E5:e r:e G5:e r:e | A4:e r:e D5:e r:e F#5:e r:e A5:e r:e |
          F5:e r:e D5:e r:e B4:e r:e G4:e r:e | G3:w~ | G3:w | C4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s |
          F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e C5:e | E5:e G5 F5:e E5:e G5:e F5:e G5:e | C5:e Bb4:e A4:e G4:e A4:q. r:e
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          A4:e | F4:e C4:e F4:e C4:e F4:e A4:e C5:e C4:e | F4:e C4:e F4:e C4:e F4:e A4:e C5:e A4:e | G4:e Bb4:e E4:e C5:e G4 r:e A4:e |
          G4:e Bb4:e E4:e C5:e G4 r:e C4:s Bb3:s | C4:e C4:s Bb3:s A3:e A3:s G3:s F3:e A3:s G3:s F3:e C4:s Bb3:s | C4:e C4:s Bb3:s A3:e A3:s G3:s F3:e A3:s G3:s F3:e A4:e | G4:e C4 A4:e G4:e C4 Bb3:e |
          F4:e D4:e C4:e C4:e C4 r | r:w | r:h r r:e A4:e | F4:e C4:e F4:e C4:e F4:e A4:e C5:e C4:e |
          F4:e C4:e F4:e C4:e F4:e A4:e C5:e r:e | r:w | r:h r r:e F4:e | G4:e C5:e G4:e C5:e G4:e E4:e C4:e E4:e |
          G4:e C5:e G4:e C5:e G4:e E4:e C4:e r:e | r:w | r:h r r:e G4:e | G4:e C5:e G4:e C5:e G4:e E4:e C4:e E4:e |
          G4:e C5:e G4:e C5:e G4:e E4:e C4:e r:e | r:w | r:h r r:e G4:e | D4:e F4:e B3:e G4:e D4 r:e G4:e |
          D4:e F4:e B3:e G4:e D4 r:e G3:e | G3:e G3:s F3:s E3:e E3:s D3:s C3 r:e G3:s F3:s | G3:e G3:s F3:s E3:e E3:s D3:s C3 r:e E4:e | D4:e G3 E4:e D4:e G3 G3:e |
          C4:e F4:e E4:e D4:e C4 r | r:w | r:h r r:e A4:e | A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e D5:e |
          A4:e F4:s G4:s A4:e F4:s G4:s A4:e D5:e A4:e D4:e | G3:s F3:s G3:s A3:s Bb3:s A3:s Bb3:s G3:s C4:e C5:e r:e C4:e | F3:s E3:s F3:s G3:s A3:s G3:s A3:s F3:s Bb3:e Bb4:e r:e Bb3:e | E3:s D3:s E3:s F3:s G3:s F3:s G3:s E3:s A3:e A4:e r:e A4:s G4:s |
          A4:e A4:s G4:s F4:e F4:s E4:s D4 r:e A4:s G4:s | A4:e A4:s G4:s F4:e F4:s E4:s D4 r:e F4:e | E4:e A3 F4:e E4:e A3 A3:e | D4:e F4:e F4:e E4:e D4 r:e D4:s C#4:s |
          D4:e D4:s C#4:s D4:e D4:s C#4:s D4:e D4:s C#4:s D4:e D4:s C#4:s | D4:e D4:s C#4:s D4:e D4:s C#4:s D4 r:e G4:s F#4:s | G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s | G4:e G4:s F#4:s G4:e G4:s F#4:s G4 r:e C5:s B4:s |
          C5:e C5:s B4:s C5:e C5:s B4:s C5:e C5:s B4:s C5:e C5:s B4:s | C5:e C5:s B4:s C5:e C5:s B4:s C5 r:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s F4:e F4:s E4:s | F4:e F4:s E4:s F4:e F4:s E4:s F4 r:e A4:e |
          G4:e Bb4:e E4:e C5:e G4 r:e A4:e | G4:e Bb4:e E4:e C5:e G4 r | A3:e r:e C4:e r:e F4:e r:e A4:e r:e | F#4:e r:e D4:e r:e F#4:e r:e A4:e r:e |
          B3:e r:e D4:e r:e G4:e r:e B4:e r:e | G#4:e r:e E4:e r:e G#4:e r:e B4:e r:e | C#4:e r:e E4:e r:e A4:e r:e C#5:e r:e | A4:e r:e F4:e r:e A4:e r:e C5:e r:e |
          Bb4:e r:e r:e Bb3:s A3:s Bb3:e Bb3:s A3:s Bb3:e Bb3:s A3:s | Bb3:e r:e r:e Bb3:s A3:s Bb3:e Bb3:s A3:s Bb3:e D4:e | C4:e F4 D4:e C4:e F4 F4:e | Bb3:e Eb4:e A3:e C4:e D4 r |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:h r r:e C5:e |
          G4:e Eb4:s F4:s G4:e Eb4:s F4:s G4:e C5:e G4:e C5:e | G4:e Eb4:s F4:s G4:e Eb4:s F4:s G4:e C5:e G4:e r:e | r:e G4:e G4:e G3:e r:e G4:e G4:e G3:e | r:e G4:e G4:e G3:e r:e G4:e G4:e G3:e |
          G3:e r:e C4:e r:e E4:e r:e G4:e r:e | A3:e r:e C4:e r:e F4:e r:e A4:e r:e | A3:e r:e D4:e r:e F#4:e r:e A4:e r:e | G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s |
          G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G4:s F#4:s G4:e G3:e | C4:s Bb3:s C4:s D4:s Eb4:s D4:s Eb4:s C4:s F4:e F3:e r:e F3:e | Bb3:s A3:s Bb3:s C4:s D4:s C4:s D4:s Bb3:s Eb4:e Eb3:e r:e Eb3:e | A3:s G3:s A3:s Bb3:s C4:s Bb3:s C4:s A3:s D4:e D3:e r:e D5:s C5:s |
          D5:e D5:s C5:s Bb4:e Bb4:s A4:s G4 r:e D5:s C5:s | D5:e D5:s C5:s Bb4:e Bb4:s A4:s G4 r:e Bb4:e | A4:e D4 Bb4:e A4:e D4 D4:e | G4:e Eb4:e D4:e D4:e D4 r |
          r:e D4:e Bb3:e D4:e G3:e D4:e Bb3:e D4:e | G4:e D4:e Bb3:e D4:e G3 r | E4:w~ | E4:w |
          A4:w~ | A4:w | Bb4:w | A4:w |
          G#4:h E4:h~ | E4:h E4 r:e A3:s G#3:s | A3:e A3:s G#3:s A3:e A3:s G#3:s A3:e A3:s G#3:s A3:e A3:s G#3:s | A3:e A3:s G#3:s A3:e A3:s G#3:s A3 r:e A3:e |
          D4:s C4:s D4:s E4:s F4:s E4:s F4:s D4:s G4:e G3:e r:e G3:e | C4:s B3:s C4:s D4:s E4:s D4:s E4:s C4:s F4:e F3:e r:e F3:e | B3:s A3:s B3:s C4:s D4:s C4:s D4:s B3:s E4:e E3:e r:e E4:e | E4:e E4:e E4:e C4:e C4:e A3:e A3:e A4:e |
          A4:e E4:e E4:e C4:e C4:e A3:e A3:e E4:e | E4:e E3 E4:e E4:e E3 E4:e | A3:e D4:e C4:e B3:e C4 r:e F4:e | C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e F4:e |
          C4:e A3:s Bb3:s C4:e A3:s Bb3:s C4:e F4:e C4:e A4:e | G4:e Bb4:e E4:e C5:e G4 r:e A4:e | G4:e Bb4:e E4:e C5:e G4:s F4:s E4:s D4:s C4:s Bb3:s A3:s G3:s | D4:e r:e F4:e r:e Bb4:e r:e D5:e r:e |
          B4:e r:e G4:e r:e B4:e r:e D5:e r:e | E4:e r:e G4:e r:e C5:e r:e E5:e r:e | C#5:e r:e A3:e r:e C#4:e r:e E4:e r:e | F#4:e r:e A4:e r:e D4:e r:e F#4:e r:e |
          D4:e r:e F4:e r:e Ab4:e r:e D4:e r:e | E3:w~ | E3:w | A3:e C4:s Bb3:s A3:e A3:s G3:s F3:e A3:s G3:s F3:e C4:s Bb3:s |
          C4:e C4:s Bb3:s A3:e A3:s G3:s F3:e A3:s G3:s F3:e A4:e | G4:e C4 A4:e G4:e C4 C4:e | F4:e D4:e C4:e C4:e C4:q. r:e
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          F2:e | F3:s G3:s A3:s G3:s F3:s G3:s A3:s G3:s F3:s E3:s F3:s G3:s A3:s Bb3:s A3:s G3:s | F3:s G3:s A3:s G3:s F3:s G3:s A3:s G3:s F3:s E3:s F3:s G3:s A3:e F3:e | E3:e G3:e C3:e F3:e E3:e G3:e C3:e A3:e |
          E3:e G3:e C3:e F3:e E3:e G3:e C3:e Bb2:e | A2:e F2:e A2:e C3:e F3:e C3:e A2:e C3:e | A2:e F2:e A2:e C3:e F3:e C3:e A2:e F2:e | C3:e E2:e F2:e A2:e C3:e E2:e F2:e E3:e |
          F3:e Bb2:e C3:e C2:e F2:e G2:e A2:e F2:e | Bb2:e A2:e G2:e C3:e A2:e G2:e F2:e F3:e | Bb2:e r:e C3:e r:e F2:e F3:s G3:s A3:s Bb3:s A3:s G3:s | F3:s G3:s A3:s G3:s F3:s G3:s A3:s G3:s F3:s E3:s F3:s G3:s A3:s Bb3:s A3:s G3:s |
          F3:s G3:s A3:s G3:s F3:s G3:s A3:s G3:s F3:s E3:s F3:s G3:s A3:e F3:e | Bb3:e G3:e A3:e C4:e A3:e G3:e F3:e A3:e | G3:e r:e C4:e r:e F3:e G3:e A3:e F3:e | E3:e G3:e E3:e C3:e E3:e G3:e C4:e G3:e |
          E3:e G3:e E3:e C3:e E3:e G3:e C4:e C3:e | F3:e E3:e D3:e G3:e E3:e D3:e C3:e E3:e | F3:e r:e G3:e r:e C3:e D3:e E3:e C3:e | E3:e G3:e E3:e C3:e E3:e G3:e C4:e G3:e |
          E3:e G3:e E3:e C3:e E3:e G3:e C4:e C3:e | F3:e E3:e D3:e G3:e E3:e D3:e E3:e C3:e | F3:e r:e G3:e G2:e C3:e D3:e E3:e C3:e | B2:e D3:e G2:e C3:e B2:e D3:e G2:e E3:e |
          B2:e D3:e G2:e C3:e B2:e D3:e G2:e G3:s F3:s | E3:e C3:e E3:e G3:e C4:e G3:e E3:e G3:e | E3:e C3:e E3:e G3:e C4:e G3:e E3:e C3:e | G3:e B2:e C3:e E3:e G3:e B2:e C3:e E3:e |
          A3:e F3:e G3:e G2:e C3:e D3:s E3:s F3:s G3:s A3:s F3:s | Bb3:e A3:e G3:e C4:e A3:e G3:e F3:e A3:e | Bb3:e r:e C4:e r:e r:e F3:s G3:s A3:s G3:s F3:s E3:s | D3:s E3:s F3:s E3:s D3:s E3:s F3:s E3:s D3:s C#3:s D3:s E3:s F3:s G3:s F3:s E3:s |
          D3:s E3:s F3:s E3:s D3:s E3:s F3:s E3:s D3:s C#3:s D3:s E3:s F3:s E3:s F3:s D3:s | G3:s F3:s G3:s A3:s Bb3:s A3:s Bb3:s G3:s C3:s Bb2:s C3:s D3:s E3:s D3:s E3:s C3:s | F3:s E3:s F3:s G3:s A3:s G3:s A3:s F3:s Bb2:s A2:s Bb2:s C3:s D3:s C3:s D3:s Bb2:s | E3:s D3:s E3:s F3:s G3:s F3:s G3:s E3:s A2:s G2:s A2:s Bb2:s A2:s G2:s F2:s E2:s |
          D2:e D3:e F3:e A3:e D4:e A3:e F3:e A3:e | F3:e D3:e F3:e A3:e D4:e A3:e F3:e D3:e | A3:e C#3:e D3:e F3:e A3:e C#3:e D3:e F3:e | Bb3:e F3:s G3:s A3:e A2:e D3:e D2:e r:e A3:e |
          D4:e A3:e F3:e A3:e D3:e A3:e G3:e A3:e | D4:e A3:e F3:e A3:e D3:e D2:e r:e D3:e | G3:e D3:e B2:e D3:e G2:e D3:e B2:e D3:e | G3:e D3:e B2:e D3:e G2:e G3:e r:e G3:e |
          C4:e G3:e E3:e G3:e C3:e G3:e E3:e G3:e | C4:e G3:e E3:e G3:e C3:e G3:e C4:s Bb3:s A3:s G3:s | F3:s G3:s A3:s G3:s F3:s G3:s A3:s G3:s F3:s E3:s F3:s G3:s A3:s Bb3:s A3:s G3:s | F3:s G3:s A3:s G3:s F3:s G3:s A3:s G3:s F3:s E3:s F3:s G3:s A3:e F3:e |
          E3:e G3:e C3:e F3:e E3:e G3:e C3:e A3:e | E3:e G3:e C3:e F3:e E3:e G3:e C3:e D3:e | Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e |
          F3:e F3:e F3:e F3:e F3:e F3:e F3:e F3:e | E3:e E3:e E3:e E3:e E3:e E3:e E3:e E3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | F3:e F3:e F3:e F3:e F3:e F3:e F3:e F3:e |
          Bb2:e D3:s C3:s Bb2:e F3:s Eb3:s D3:e Bb3:e F3:s Eb3:s D3:s C3:s | Bb2:e D3:s C3:s Bb2:e F3:s Eb3:s D3:e Bb3:e F3:s Eb3:s D3:s Eb3:s | F3:e A2:e Bb2:e D3:e F3:e A2:e Bb2:e D3:e | G3:e Eb3:e F3:e F2:e Bb2:e C3:e D3:e Bb2:e |
          Eb3:e D3:e C3:e F3:e D3:e C3:e Bb2:e D3:e | Eb3:e r:e F3:e r:e Bb2:e C3:e D3:e Bb2:e | C3:e Bb2:e A2:e D3:e Bb2:e A2:e G2:e Bb2:e | C3:e r:e D3:e r:e G2:e A2:e Bb2:e G2:e |
          Ab2:e G2:e F2:e Bb2:e G2:e F2:e Eb2:e G2:e | Ab2:e r:e Bb2:e r:e Eb2:e F2:e G2:e Eb2:e | F2:e Eb2:e D2:e G2:e Eb2:e D2:e C2:e C3:e | F3:e D3:e G3:e G2:e C3:e D3:e Eb3:s F3:s Eb3:s D3:s |
          C3:s D3:s Eb3:s D3:s C3:s D3:s Eb3:s D3:s C3:s B2:s C3:s D3:s Eb3:s F3:s Eb3:s D3:s | C3:s D3:s Eb3:s D3:s C3:s D3:s Eb3:s D3:s C3:s B2:s C3:s D3:s Eb3:e C3:e | G3:e G2:e r:e G3:e G3:e G2:e r:e G3:e | G3:e G2:e r:e G3:e G3:e G2:e G3:e F3:e |
          E3:e E3:e E3:e E3:e E3:e E3:e E3:e E3:e | Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | G3:s A3:s Bb3:s A3:s G3:s A3:s Bb3:s A3:s G3:s F#3:s G3:s A3:s Bb3:s C4:s Bb3:s A3:s |
          G3:s A3:s Bb3:s A3:s G3:s A3:s Bb3:s A3:s G3:s F#3:s G3:s A3:s Bb3:s A3:s Bb3:s G3:s | C3:s Bb2:s C3:s D3:s Eb3:s D3:s Eb3:s C3:s F3:s Eb3:s F3:s G3:s A3:s G3:s A3:s F3:s | Bb2:s A2:s Bb2:s C3:s D3:s C3:s D3:s Bb2:s Eb3:s D3:s Eb3:s F3:s G3:s F3:s G3:s Eb3:s | A2:s G2:s A2:s Bb2:s C3:s Bb2:s C3:s A2:s D3:s C3:s D3:s Eb3:s D3:s C3:s Bb2:s A2:s |
          G2:e D3:e D3:e Bb2:e Bb2:e G2:e G2:e G3:e | G3:e D3:e D3:e Bb2:e Bb2:e G2:e G2:e G3:e | D3:e F#2:e G2:e Bb2:e D3:e F#2:e G2:e F#3:e | G3:e C3:e D3:e D2:e G2 r |
          r:w | r:h r:e G3:s A3:s Bb3:s A3:s Bb3:s G3:s | A3:e E3:e C#3:e E3:e A2:e E3:e C#3:e E3:e | A3:e E3:e C#3:e E3:e A2 r:e A3:e |
          A3:e F3:s G3:s A3:e F3:s G3:s A3:e D4:e A3:e D4:e | A3:e F3:s G3:s A3:e F3:s G3:s A3:e D4:e D3:e F3:e | G3:e Bb3:e G3:e Bb3:e E3:e C4:e C3:e E3:e | F3:e A3:e F3:e A3:e D3:e B3:e B2:e D3:e |
          E3:e E2:e r:e E3:e E3:e E2:e r:e E3:e | E3:e E2:e r:e E3:e A2 r:e E3:e | A3:s B3:s C4:s B3:s A3:s B3:s C4:s B3:s A3:s B3:s C4:s B3:s A3:s B3:s C4:s B3:s | A3:s B3:s C4:s B3:s A3:s B3:s C4:s B3:s A3:s B3:s C4:s B3:s A3:s B3:s C4:s A3:s |
          D3:s C3:s D3:s E3:s F3:s E3:s F3:s D3:s G3:s F#3:s G3:s A3:s B3:s A3:s B3:s G3:s | C3:s B2:s C3:s D3:s E3:s D3:s E3:s C3:s F3:s E3:s F3:s G3:s A3:s G3:s A3:s F3:s | B2:s A2:s B2:s C3:s D3:s C3:s D3:s B2:s E3:s D3:s E3:s F3:s E3:s D3:s C3:s B2:s | A2:e C3:s B2:s A2:e E3:s D3:s C3:e A3:e E3:s D3:s C3:s B2:s |
          A2:e C3:s B2:s A2:e E3:s D3:s C3:e A3:e E3:s D3:s C3:s D3:s | E3:e G#2:e A2:e C3:e E3:e G#2:e A2:e C3:e | F3:e D3:e E3:e E2:e A2 r:e F3:e | C3:e A2:s Bb2:s C3:e A2:s Bb2:s C3:e F3:e C3:e F3:e |
          C3:e A2:s Bb2:s C3:e A2:s Bb2:s C3:e F3:e C3:e A3:e | E3:e G3:e C3:e F3:e E3:e G3:e C3:e A3:e | E3:e G3:e C3:e F3:e E3:s F3:s E3:s D3:s C3:s Bb2:s A2:s G2:s | Ab2:e Ab2:e Ab2:e Ab2:e Ab2:e Ab2:e Ab2:e Ab2:e |
          G2:e G2:e G2:e G2:e G2:e G2:e G2:e G2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | A2:e A2:e A2:e A2:e A2:e A2:e A2:e A2:e | C3:e C3:e C3:e C3:e C3:e C3:e C3:e C3:e |
          B2:e B2:e B2:e B2:e B2:e B2:e B2:e B2:e | C3:e E3:s D3:s C3:e G3:s F3:s E3:e Bb3:e G3:s F3:s E3:s D3:s | C3:e E3:s D3:s C3:e G3:s F3:s E3:e Bb3:e G3:s A3:s Bb3:s G3:s | A3:e F2:e A2:e C3:e F3:e C3:e A2:e C3:e |
          A2:e F2:e A2:e C3:e F3:e C3:e A2:e F2:e | C3:e E2:e F2:e A2:e C3:e E2:e F2:e E3:e | F3:e Bb2:e C3:e C2:e F2:q. r:e
        `,
      },
    ],
  },
  {
    slug: "bach-brandenburg-5-allegro",
    part: "Solo violin",
    title: "Brandenburg Concerto No. 5, 1st movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1050",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 84,
    level: "Advanced",
    source: "https://www.gutenberg.org/ebooks/5190",
    // Solo violin, complete; the harpsichord cadenza (violin silent, bars 155-218) is cut to two bars of rest.
    notes: `
      D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r:e E5:e | F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s |
      F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s A4:s | D5:s D5:s C#5:s C#5:s E5:s E5:s D5:s D5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s | G5:s F#5:s E5:s D5:s E5:e A4:s B4:s C5:s A4:s B4:s D5:s C#5:s E5:s A4:s G4:s | F#4:s D4:s E4:s G4:s F#4:s A4:s D4:s C#4:s B3:s G4:s F#4:s E4:s E4:e. D4:s |
      D4 r r:e F#5:e E5:e D5:e | C#5 r:e C#5:e D5:e A4:e D5:s E5:s F#5:s G5:s | A5:e C#5:e D5:e E5:e F#5:e D5:e C#5:e B4:e | A4:h~ A4:e B5:e A5:e G5:e |
      F#5:s G5:s A5 G5:s F#5:s E5:e C#5:s3 B4:s3 C#5:s3 D5:s3 C#5:s3 D5:s3 E5:s3 D5:s3 E5:s3 | F#5:h~ F#5:e B4:s3 A4:s3 B4:s3 C#5:s3 B4:s3 C#5:s3 D5:s3 C#5:s3 D5:s3 | E5:h~ E5:e A4:s3 G#4:s3 A4:s3 B4:s3 A4:s3 B4:s3 C#5:s3 B4:s3 C#5:s3 | D5:h~ D5:e G#4:s3 F#4:s3 G#4:s3 A4:s3 G#4:s3 A4:s3 B4:s3 A4:s3 B4:s3 |
      E4 r:e A4:e F#5:e E5:e D5:s C#5:s D5:e~ | D5:s C#5:s D5:s B4:s C#5:e D5:e E5:e. F#5:s B4:e. A4:s | A4 r r:h | r:h r:e B4:e E5~ |
      E5 r r:e A4:e D5~ | D5 r D5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G#4:s | A4:e G#4:e B4:e A#4:e D5 r:e D#5:e | E#5:e D#5:e F#5:e E#5:e G#5:e E#4:e A4~ |
      A4 r r:e D4:e G4~ | G4 r r:s B4:s A4:s G4:s F#4:s E4:s D4:s C#4:s | D4:h. r | D4:e C#4:e B3:e A3:e G#3 r:e B4:e |
      C#5:s C#5:s B4:s B4:s D5:s D5:s C#5:s C#5:s F#5:s F#5:s E5:s E5:s G#4:s G#4:s A4:s A4:s | D4:s D4:s C#4:s C#4:s F#4:s F#4:s E4:s E4:s G#3:s G#3:s A3:s A3:s D4:s D4:s B4:s B4:s | C#4:s C#4:s A4:s A4:s B3:s B3:s G#4:s G#4:s A4 E5~ | E5 D5 r D5~ |
      D5 C#5 r C#5~ | C#5 B4 r G5~ | G5 F#5:e E5:e D5:h~ | D5 C#5:e B4:e A#4:h |
      B4:e F#5:e B5:e A5:e G5:h | r:e G5:e F#5:e E5:e D5:e E5:e F#5:e G5:e | D5:e. E5:s C#5:e. B4:s B4:e D4:s E4:s F#4:s G#4:s A#4:s F#4:s | B4:s B4:s A#4:s A#4:s D5:s D5:s C#5:s C#5:s E5:s E5:s D#5:s D#5:s G5:s G5:s F#5:s F#5:s |
      A#5:s A#5:s B5:s B5:s E#5:s E#5:s F#5:s F#5:s E5:s D5:s C#5:s B4:s D5:s C#5:s B4:s A#4:s | B4 r r:e B4:e A#4:e G#4:e | F#4:h r:e G5:e F#5:e E5:e | D5:s E5:s F#5:e~ F#5:s D5:s E5:s F#5:s G5 r:s F#5:s E5:s F#5:s |
      G5:h r:e F#5:e E5:e D5:e | C#5 r:e C#5:e D5:s E5:s F#5:e~ F#5:s D5:s E5:s F#5:s | G5 r:e G5:e G5:s E5:s F#5:e r:e F#5:e | F#5:s D5:s E5:e r:e E5:e E5:s C#5:s D5:s E5:s D5:s F#5:s E5:s D5:s |
      C#5:e A4:e r:e E4:e F#4:s E4:s F#4:s G4:s F#4:s A4:s G4:s F#4:s | E4 r:e E4:e F#4:e E4:e G4:e F#4:e | B4 r:e B4:e C#5:e B4:e D5:e C#5:e | E5:e A4:e F#5:h.~ |
      F#5:e B4:e E5:h.~ | E5:s G5:s F#5:s E5:s D5:s C5:s B4:s A4:s B4:e A4:e C5:e B4:e | E5 r:e E5:e F#5:e E5:e G5:e F#5:e | A5 r:e A4:e B4:e A4:e C5:e B4:e |
      E5:e D5:e F#4:e G4:e C#4:e D4:e E4:e F#4:e | G4:s F#4:s E4:s F#4:s G4:s B4:s A4:s G4:s F#4:s F#4:s A4:s A4:s D5:s D5:s F#5:s F#5:s | B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s | C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s |
      D4:e r:e r r:e E4:e F#4:e E4:e | G4:e F#4:e B4:e A4:e D5:h~ | D5:e C#5:e E5:e D5:e G5:e F#5:e E5:e D5:s C#5:s | D5:s E5:s C#5:s D5:s B4:e E4:s F#4:s G4:s E4:s F#4:s A4:s G#4:s E4:s F#4:s G#4:s |
      A4:s F#4:s G#4:s B4:s A4:s F#4:s G#4:s A4:s B4:s G#4:s A4:s C#5:s B4:s G#4:s A4:s B4:s | C#5:e B4:e D5:e C#5:e F#5:e E5:e E5~ | E5:h~ E5:s D#5:s E5:s F#5:s D#5:s F#5:s E5:s F#5:s | G#5:h~ G#5:s F#5:s G#5:s A5:s F#5:s A5:s G#5:s A5:s |
      B5:h~ B5:s D6:s C#6:s B5:s A5:s G#5:s F#5:s A5:s | D5:h~ D5:s C#5:s B4:s D5:s C#5:s B4:s A4:s G#4:s | A4:e r:e F#5:e r:e F#5:e r:e F#5:e r:e | A4:e. B4:s A4:s D5:s C#5:s D5:s A4:e. B4:s A4:s D5:s C#5:s D5:s |
      E#4:e r:e E#4:e r:e E#4:e r:e E#4:e r:e | A4:e. B4:s A4:s F#5:s E#5:s F#5:s A4:e. B4:s A4:s F#5:s E#5:s F#5:s | D5:e r:e D5:e r:e D5:e r:e D5:e r:e | D5:e. E5:s D5:s B5:s A5:s B5:s D5:e. E5:s D5:s B5:s A5:s B5:s |
      C#5:e r:e A5:e r:e A5:e r:e A5:e r:e | D5:e. E5:s D5:s F#5:s E5:s F#5:s D5:e. E5:s D5:s F#5:s E5:s F#5:s | B4:e r:e B4:e r:e B4:e r:e B4:e r:e | E5:e. F#5:s E5:s A5:s G#5:s A5:s E5:e. F#5:s E5:s A5:s G#5:s A5:s |
      C#5:e A4:e r:e A5:e F#5:e D#5:e r:e F#5:e | D#5:e B4:e r:e D#5:e B4:e G#4:e r:e B4:e | G#4:e E4:e r:e G#5:e E5:e C#5:e r:e E5:e | C#5:e A4:e r:e C#5:e A4:e F#4:e r:e A4:e |
      F#4:e D4:e r:e F#5:e D5:e B4:e r:e D5:e | B4:e G#4:e r:e B4:e G#4:e E4:e r:e G#4:e | E4:e C#4:e r:e E5:e C#5:e A4:e r:e C#5:e | A4:e F#4:e r:e A4:e F#4:e D4:e r:e F#4:e |
      D4:e B3:e r:e D5:e B4:e G#4:e r:e B4:e | G#4:e E4:e r:e G#4:e E4:e C#4:e r:e E4:e | C#4:e A3:e r:e C#5:e A4:e F#4:e r:e A4:e | F#4:e D4:e r:e F#4:e D4:e B3:e r:e D4:e |
      D4 r r:h | C#4 r r:h | D5:w | D#5:w |
      D5:w | C5:w | B4:w~ | B4:w |
      A4:s A4:s C#5:s C#5:s E5:s E5:s A5:s A5:s G#5:s A5:s G#5:s F#5:s E5:s D5:s C#5:s B4:s | A4:s A4:s C#5:s C#5:s E5:s E5:s A5:s A5:s B5:e E5:e r:s E5:s F#5:s G#5:s | A5:s A4:s B4:s C#5:s D5:s E5:s F#5:s D5:s G#5:s G#4:s A4:s B4:s C#5~ | C#5 B4:h r:s A4:s B4:s C#5:s |
      D5:s B4:s C#5:s E5:s D5:s F#5:s E5:s D5:s C#5:s E5:s F#5:s G5:s A5~ | A5 G5:h F#5~ | F#5 E5:h D5~ | D5 C#5:e. B4:t C#5:t D5:s B4:s C#5:s E5:s D5:s F#5:s E5:s D5:s |
      E5:s C#5:s D5:s F#5:s E5:s G5:s F#5:s E5:s D5:s B4:s C#5:s E5:s D5:s F#5:s E5:s D5:s | C#5:e A4:e r r:e D5:e C#5:e B4:e | A4:h r:e B5:e A5:e G5:e | F#5:s G5:s A5 G5:s F#5:s E5:e A4:e r |
      r:h r:e F#5:e E5:e D5:e | C#5 r:e C#5:e D5:e A4:e D5:s E5:s F#5:s G5:s | A5:e C#5:s3 B4:s3 C#5:s3 D5:s3 C#5:s3 D5:s3 E5:s3 D5:s3 E5:s3 F#5:h~ | F#5:e B4:s3 A4:s3 B4:s3 C#5:s3 B4:s3 C#5:s3 D5:s3 C#5:s3 D5:s3 E5:h~ |
      E5:e A4:s3 G4:s3 A4:s3 B4:s3 A4:s3 B4:s3 C#5:s3 B4:s3 C#5:s3 D5:h~ | D5:e G4:s3 F#4:s3 G4:s3 A4:s3 G4:s3 A4:s3 B4:s3 A4:s3 B4:s3 C#4:e B4:e A4:e G4:e | F#4:e E4:s D4:s A4 r:s G4:s F#4:s G4:s E5:e D5:e | C#5:e B4:s A4:s D5~ D5:e. E5:s C#5:e. D5:s |
      D5:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r:e E5:e | F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s |
      F#4:s E4:s F#4:s D4:s E4:e E4:e F#4:s D4:s E4:s G4:s F#4:s D4:s E4:s F#4:s | G4:s E4:s F#4:s A4:s G4:s E4:s F#4:s G4:s A4:s F#4:s G4:s B4:s A4:s F#4:s G4:s A4:s | B4:e A4:e C5:e B4:e E5:e D5:e D5~ | D5:h~ D5:s C#5:s D5:s E5:s C#5:e. D5:s |
      D5 r r:e E4:e F#4:e E4:e | G4:e F#4:e B4:e A4:e D5:h~ | D5:e C#5:e E5:e D5:e G5:e F#5:e E5:e D5:s C#5:s | D5:s E5:s C#5:s D5:s B4:s E5:s F#5:s G5:s A5:s A4:s B4:s C#5:s D5:s F#5:s G5:s A5:s |
      B5:s B4:s C#5:s D5:s E5:s F#5:s G5:s E5:s A5:s A4:s B4:s C#5:s D5~ | D5 C#5 D5:e A4:e D5:s F#5:s E5:s D5:s | E5:s A4:s B4:s D5:s C#5:s E5:s D5:s C#5:s D5:s B4:s C#5:s E5:s D5:s C#5:s B4:s A4:s | B4:s G#4:s A4:s C#5:s B4:s D5:s C#5:s B4:s C#5:s B4:s C#5:s D5:s E5:s F#5:s G5:s E5:s |
      F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s | F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4:e D5:s E5:s D5 | r:e D5:s E5:s D5:e B4:e E5 r:e E5:s F#5:s |
      E5 r r:e F#5:s G5:s F#5 | r:e F#5:s G5:s F#5:e D5:e A5 r:e A5:s B5:s | A5 r:e A5:e A5:s F#5:s G5:e r:e G5:e | G5:s E5:s F#5:e r:e F#5:e F#5:s D5:s E5:e r:e E5:e |
      E5:s C#5:s D5:s E5:s D5:s F#5:s E5:s D5:s C#5:e E5:e r:e E4:e | F#4:s E4:s F#4:s G4:s F#4:s A4:s G4:s F#4:s E4:e E5:e C#5:e A4:e | F#5:e D5:e r F#5:e A5:e r | E5:e C#5:e r E5:e A5:e r |
      D5:e B4:e r D5:e B5:e r | D5:e B4:e r D5:e B5:e r | E4:e G4:e A4:e D5:e E4:e G4:e A4:e D5:e | r:h E4:h |
      F#4:h G#4:h | A4 r r:h | r:w | r:w |
      D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r:e E5:e | F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s |
      F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s A4:s | D5:s D5:s C#5:s C#5:s E5:s E5:s D5:s D5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s | G5:s F#5:s E5:s D5:s E5:e A4:s B4:s C5:s A4:s B4:s D5:s C#5:s E5:s A4:s G4:s | F#4:s D4:s E4:s G4:s F#4:s A4:s D4:s C#4:s B3:s G4:s F#4:s E4:s E4:e. D4:s |
      D4 r r:h |
    `,
    accompaniment: [
      {
        name: "Orchestra violin",
        instrument: "violin",
        notes: `
          D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r:e E5:e | F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s |
          F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s A4:s | D5:s D5:s C#5:s C#5:s E5:s E5:s D5:s D5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s | G5:s F#5:s E5:s D5:s E5:e A4:s B4:s C5:s A4:s B4:s D5:s C#5:s E5:s A4:s G4:s | F#4:s D4:s E4:s G4:s F#4:s A4:s D4:s C#4:s B3:s G4:s F#4:s E4:s E4:e. D4:s |
          D4 r r:h | r:h D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s | C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s D4 r | r:w |
          D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r | r:w | r:w | r:w |
          r:w | r:w | A3:s A3:s C#4:s C#4:s E4:s E4:s A4:s A4:s G#4:s A4:s G#4:s F#4:s E4:s D4:s C#4:s B3:s | A3:s A3:s C#4:s C#4:s E4:s E4:s A4:s A4:s B4:e E4:e r:e E5:e |
          C#5:e r:e r:e A5:e F#5 r:e F#5:e | D5 r r:e B4:e C#5:e B4:e | A4 r:e F#5:e D5 r:e F#5:e | B4 r r:e G#4:e A4:e G4:e |
          F#4 r:e D5:e B4 r:e D5:e | C#5 r r:e E5:e F#5:e G5:e | F#5 r r:h | r r r r:e B4:e |
          C#5:s C#5:s B4:s B4:s D5:s D5:s C#5:s C#5:s F#5:s F#5:s E5:s E5:s G#4:s G#4:s A4:s A4:s | D4:s D4:s C#4:s C#4:s F#4:s F#4:s E4:s E4:s G#3:s G#3:s A3:s A3:s D4:s D4:s B4:s B4:s | C#4:s C#4:s A4:s A4:s B3:s B3:s G#4:s G#4:s A4 r | r r:e A4:e B4:e B#4:e D5 |
          r r:e E5:e A#4:e C#5:s B4:s C#5 | r r:e F#4:e G4:e B4:e E4 | E4:s E4:s A#4:s A#4:s C#5:s C#5:s F#5:s F#5:s D5:e B4:e r | E4:s E4:s G4:s G4:s B4:s B4:s E5:s E5:s C#5:e E4:e r |
          B3:s B3:s D4:s D4:s F#4:s F#4:s B4:s B4:s E4:s E4:s G4:s G4:s B4:s B4:s E5:s E5:s | C#4 r r:h | r:h B3:s C#4:s D4:s E4:s F#4:s G#4:s A#4:s F#4:s | B4:s B4:s A#4:s A#4:s D5:s D5:s C#5:s C#5:s E5:s E5:s D#5:s D#5:s G5:s G5:s F#5:s F#5:s |
          A#5:s A#5:s B5:s B5:s E#5:s E#5:s F#5:s F#5:s E5:s D5:s C#5:s B4:s D5:s C#5:s B4:s A#4:s | B4 r r:h | r:w | r:h E4:s E4:s G4:s G4:s B4:s B4:s E5:s E5:s |
          C#5:e A4:e r r:h | r:w | r:e B4:e C#4:e E4:e F#4:e A4:e B3:e D4:e | E4:e G4:e A3:e C#4:e D4:e A4:e F#4:e D4:e |
          A3:s A3:s C#4:s C#4:s E4:s E4:s A4:s A4:s D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s | E5:e A4:e r:e A4:e F#4:e r:e D5:e r:e | B4 r:e B4:e G4 r | r:e C#5:e D5:e E5:e D5 r:e B5:e |
          G5 r:e B5:e E5 r | r:e C#5:e D5:e B#4:e B4 r:e G5:e | E5:e r:e r:e G5:e F#5:e r r:e | r:e A4:e B4:e C5:e B4 r |
          r:w | r r:e E5:e F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s | B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s | C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s |
          D4:e r:e r r:h | r:w | r:w | r:e E5:e E5:e E5:e E5:e r:e r |
          r:w | r:w | r:h r:e B4:e B4:e B4:e | B4 r r:h |
          r:w | r:w | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e |
          C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          C#5 r r:h | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | B4 r r:h | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          A4 r r:h | G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e | G#4 r r:h | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e |
          F#4 r r:h | E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e | E4 r r:h | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e |
          B3 r r:h | E4 r r:h | r:e B4:e B4:e B4:e r:e B4:e B4:e B4:e | r:e C5:e C5:e C5:e r:e C5:e C5:e C5:e |
          r:e B4:e B4:e B4:e r:e B4:e B4:e B4:e | r:e A4:e A4:e A4:e r:e A4:e A4:e A4:e | r:e F4:e F4:e F4:e r:e F4:e F4:e F4:e | r:e E4:e E4:e E4:e r:e E4:e E4:e E4:e |
          E4:s A4:s C#5:s C#5:s E5:s E5:s A5:s A5:s G#5:s A5:s G#5:s F#5:s E5:s D5:s C#5:s B4:s | A4:s A4:s C#5:s C#5:s E5:s E5:s A5:s A5:s B5:e E5:e r | r:w | r:w |
          r r:e B4:e C#5:e A4:e r | r:w | r:w | r r:e C#5:e D5:e A4:e D5:e A4:e |
          r:e A4:e E5:e A4:e r:e A4:e F#5:e A4:e | A4:s A4:s C#5:s C#5:s E5:s E5:s A5:s A5:s F#5:e D5:e r | r:w | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s |
          D4 r r:h | r:h D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s | E5:e E4:e r r:h | r:w |
          r:w | r:w | r:w | r:w |
          D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r:e E5:e | F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s |
          F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4 r | r:w | r:w | r:h r:e A4:e A4:e A4:e |
          A4 r r:h | r:w | r:w | r:e E5:e E5:e E5:e E5 r:e D5:e |
          D5 r:e B4:e C#5 D5 | E5 r:e E5:e F#5:e A4:e D5:e A4:e | r:e A4:e E5:e A4:e r:e A4:e F#5:e A4:e | r:e A4:e G#5:e A4:e A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s E5:s |
          F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s | F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e |
          C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | D4:e D4:e D4:e D4:e E4:e E4:e E4:e E4:e | F#4:e F#4:e F#4:e F#4:e G4:e B4:e C#4:e E4:e | F#4:e A4:e B3:e D4:e E4:e G4:e A3:e C#4:e |
          D4:e A4:e F#4:e D4:e A3:s A3:s C#4:s C#4:s E4:s E4:s A4:s A4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r | r A3 r A3 | r A3 r A3 |
          r A3 r A3 | r A3 r A3 | C#4:e E4:e F#4:e A4:e C#4:e E4:e F#4:e A4:e | B3:h C#4:h |
          D4:w | E4 r r:h | r:w | r:w |
          D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s C#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r:e E5:e | F#5:s F#5:s E5:s E5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s C#5:s C#5:s D5:s D5:s | G4:s G4:s F#4:s F#4:s B4:s B4:s A4:s A4:s C#4:s C#4:s D4:s D4:s A3:s A3:s G4:s G4:s |
          F#4:s E4:s F#4:s D4:s E4:s E4:s A3:s A3:s D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s A4:s | D5:s D5:s C#5:s C#5:s E5:s E5:s D5:s D5:s G5:s G5:s F#5:s F#5:s B5:s B5:s A5:s A5:s | G5:s F#5:s E5:s D5:s E5:e A4:s B4:s C#5:s A4:s B4:s D5:s C#5:s E5:s A4:s G4:s | F#4:s D4:s E4:s G4:s F#4:s A4:s D4:s C#4:s B3:s G4:s F#4:s E4:s E4:e. D4:s |
          D4 r r:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          F#4 r:e F#4:e E4:e D4:e E4:e C#4:e | D4:e A3:e D4:e F#4:e C#4:e D4:e E4:e C#4:e | D4:e A4:e D5:e C#5:e D5:e D4:e G4:e F#4:e | E4:e D4:e D4:e D4:e G4:e F#4:e E4:e A3:e |
          A3:e D4:e B3:e C#4:e D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s A4:s | D5:e F#4:e B4:e A4:e E4:e F#4:e G4:e E4:e | D4:e A4:e B4:e C#5:e A4:e G4:s F#4:s E4:e E4:e | A3:e A3:e A3:e A3:e D3:e C#4:e C#4:e G4:e |
          F#4 r r:h | r:h A4:s G4:s F#4:s E4:s D4:e A3:e | A3:e C#4:e D4:e E4:e A3 r | r:w |
          A4:s G4:s F#4:s E4:s D4:e A3:e A4:e C#4:e r | r:w | r:w | r:w |
          r:w | r:w | C#4 r:e C#4:e B3:e A3:e B3:e G#3:e | E3:e E4:e A3:e C#4:e G#3 r:e G#4:e |
          A4:e r:e r:e C#5:e A4 r:e A4:e | B4 r r:e E4:e E4:e C#4:e | C#4 r:e A#4:e F#4 r:e B4:e | D5 r r:e C#4:e C#4:e A3:e |
          A3 r:e F#4:e D4 r:e B4:e | G4 r r:e C#4:e D4:e E4:e | A3 r r:h | r:h r r:e G#4:e |
          A4:e E4:e A4:e G#4:e A4:e A3:e D4:e C#4:e | B3:e A3:e A3:e A3:e D4:e C#4:e B3:e E4:e | E4:e F#4:e F#4:e E4:e E4 r:e E4:e | F#4:e G4:e A4 r r:e B4:e |
          E4:e G4:s F#4:s G4 r r:e C#4:e | D4:e E4:e F#4:e D4:e B3 r:e G4:e | C#4:s C#4:s E4:s E4:s F#4:s F#4:s A#4:s A#4:s F#4:e E4:e r | B3:s B3:s E4:s E4:s G4:s G4:s B4:s B4:s F#4:e3. C#4:e3. r |
          B3:s B3:s D4:s D4:s F#4:s F#4:s B4:s B4:s E4:s E4:s G4:s G4:s B4:s B4:s E5:s E5:s | E4 r r:h | r:w | F#4:e E4:e F#4:e F#4:e B4:e A4:e B4:e B3:e |
          E4:e D4:e C#4:e C#5:e B4:e D4:e F#4:e B3:e | D4 r r:h | r:w | r:h G3:s G3:s B3:s B3:s E4:s E4:s G4:s G4:s |
          E4:e A3:e r r:h | r:w | r:e B4:e C#4:e D4:e F#4:e A4:e B3:e D4:e | E4:e G4:e A3:e C#4:e D4:e A3:e F#3:e D3:e |
          A3:s A3:s C#4:s C#4:s E4:s E4:s A4:s A4:s D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s | E5:e A4:e r:e C#4:e A3:e r:e r:e F#4:e | D4 r:e D4:e E4 r | r:e A4:e A4:e F#4:e F#4 D#5 |
          B4 r:e E4:e G4 r | r:e F#4:e F#4:e D4:e D4 r:e B4:e | G4:e r:e r:e E4:e A4:e r:e r | r:e F#4:e G4:e A4:e D4 r |
          r:w | r r:e A4:e A4:e A4:e D5:e C#5:e | D5:e D4:e G4:e F#4:e E4:e D4:e D4:e D4:e | G4:e F#4:e E4:e C#4:e D4:e D4:e B3:e C#4:e |
          A3:e r:e r r:h | r:w | r:w | r:e A4:e B4:e B4:e A4:e r:e r |
          r:w | r:w | r:h r:e E4:e F#4:e F#4:e | E4 r r:h |
          r:w | r:w | C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e |
          C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e | E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e |
          E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e | E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e |
          A4 r r:h | G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e | G#4 r r:h | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e |
          F#4 r r:h | C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | C#4 r r:h | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e |
          D4 r r:h | C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | C#4 r r:h | B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e |
          E3 r r:h | F#3 r r:h | r:e G#4:e G#4:e G#4:e r:e G#4:e G#4:e G#4:e | r:e A4:e A4:e A4:e r:e A4:e A4:e A4:e |
          r:e E#4:e E#4:e E#4:e r:e E#4:e E#4:e E#4:e | r:e E4:e E4:e E4:e r:e E4:e E4:e E4:e | r:e D4:e D4:e D4:e r:e D4:e D4:e D4:e | r:e D4:e D4:e D4:e r:e D4:e D4:e D4:e |
          C#4 r:e C#5:e B4:e A4:e B4:e G#4:e | E4:e E4:e A4:e C#5:e G#4 r | r:w | r:w |
          r r:e G#4:e E4:e C#4:e r | r:w | r:w | r r:e E4:e F#4 r:e F#4:e |
          E4:e A4:e r:e C#4:e A4:e C#4:e A4:e A3:e | C#4:s C#4:s E4:s E4:s A4:s A4:s C#5:s C#5:s A4 r | r:w | A4:s G4:s F#4:s E4:s D4:e A3:e A3:e C#4:e E4:e A4:e |
          A4 r r:h | r:h A4:s G4:s F#4:s E4:s D4:e A3:e | A4 r r:h | r:w |
          r:w | r:w | r:w | r:w |
          F#4 r:e F#4:e E4:e D4:e E4:e C#4:e | A3:e A4:e D4:e F#4:e C#4:e D4:e E4:e C#4:e | D4:e A4:e D5:e C#5:e D5:e D4:e G4:e F#4:e | E4:e D4:e D4:e D4:e G4:e F#4:e E4:e E4:e |
          A3:e D4:e G4:e G4:e F#4 r | r:w | r:w | r:h r:e D4:e E4:e E4:e |
          D4 r r:h | r:w | r:w | r:e A4:e B4:e B4:e A4 r:e A4:e |
          G4 r:e G4:e A4 r:e B4:e | B4 r:e C#5:e A4 r:e F#4:e | E4:e A4:e r:e A4:e D4:e A4:e r:e A4:e | D4:e E4:e r:e E4:e E4:s F#4:s G4:s F#4:s E4:s D4:s C#4:s E4:s |
          D4:e A4:e D5:e C#5:e D5:e D4:e G4:e F#4:e | E4:e D4:e D4:e D4:e G4:e F#4:e E4:e E4:e | A3:e D4:e D4:e C#4:e A3:e F#3:e F#3:e F#3:e | G3:e G3:e G3:e G3:e G#3:e G#3:e G#3:e G#3:e |
          A3:e A3:e A3:e A3:e A#3:e A#3:e A#3:e A#3:e | B3:e B3:e B3:e B3:e C#4:e C#4:e C#4:e C#4:e | D4:e D4:e D4:e D4:e G4:e D5:e C#4:e E4:e | F#4:e A4:e B3:e D4:e E4:e G4:e A3:e C#4:e |
          D4:e A3:e F#3:e D3:e A3:s A3:s C#4:s C#4:s E4:s E4:s A4:s A4:s | D4:s D4:s F#4:s F#4:s A4:s A4:s D5:s D5:s E5:e A4:e r | A3 r A3 r | A3 r A3 r |
          A3 r A3 r | A3 r A3 r | A3:w~ | A3:w~ |
          A3:w~ | A3 r r:h | r:w | r:w |
          F#4 r:e F#4:e E4:e D4:e E4:e C#4:e | D4:e A3:e D4:e F#4:e C#4:e D4:e E4:e C#4:e | D4:e A4:e D5:e C#5:e D5:e D4:e G4:e F#4:e | E4:e D4:e D4:e D4:e G4:e F#4:e E4:e A3:e |
          A3:e D4:e B3:e C#4:e D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s A4:s | D5:e F#4:e B4:e A4:e E4:e F#4:e G4:e E4:e | D4:e A4:e B4:e C#5:e A4:e G4:s F#4:s E4:e E4:e | A3:e A3:e A3:e A3:e D3:e C#4:e C#4:e G4:e |
          F#4 r r:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          D3 r:e D3:e A3:e B3:e C#4:e A3:e | F#3:e E3:e F#3:e D3:e A3:e B3:e C#4:e A3:e | D4:e C#4:e B3:e A3:e G3:e F#3:e E3:e D3:e | C#3:e D3:e G2:e F#2:e E2:e D2:e C#2:e C#3:e |
          D3:e B2:e G2:e A2:e B2:s C#3:s D3:s E3:s F#3:s G3:s A3:s F#3:s | B3:e A3:e G3:e F#3:e E3:e D3:e C#3:e A2:e | D3:e F#3:e G3:e A3:s G3:s F#3:e G3:e r:e C#3:s C#3:s | D3:s D3:s C#3:s C#3:s D3:s D3:s F#2:s F#2:s G2:e G3:e A3:e A2:e |
          D3 r r:h | r:h D3 D3 | A3:e A2:e B2:e C#3:e D3 r | r:w |
          D3 r:e D2:e A2 r | r:w | r:w | r:w |
          r:w | r:w | A3 r:e A2:e E3:e F#3:e G#3:e E3:e | C#3:e B2:e C#3:e A2:e E3 r:e E3:e |
          A3:e r:e r:e A2:e D3 r:e D3:e | B2 r r:e E3:e A3:e C#3:e | F#3 r:e F#2:e B2 r:e B2:e | G#2 r r:e C#3:e F#3:e A2:e |
          D3 r:e D3:e G3 r:e G3:e | E3 r r:e E3:e A3:e A2:e | D3 r r:h | r:h r r:e E3:e |
          A3:e G#3:e F#3:e E3:e D3:e C#3:e B2:e A2:e | G#2:e A2:e D3:e C#3:e B2:e A2:e G#2:e G#3:e | A3:e F#3:e D3:e E3:e A3:e E3:e A2:e C#3:e | D3:e A3:e D4:e F#3:e G3:e D3:e G2:e B2:e |
          C#3:e B2:e C#3:e E3:e F#3:e C#3:e F#2:e A#2:e | B2:e F#3:e B3:e D3:e E3:e F#3:e G3:e E3:e | F#3:e C#4:e A#3:e F#3:e B2:s B2:s D3:s D3:s F#3:s F#3:s B3:s B3:s | E4:e B3:e G3:e E3:e F#2:s F#2:s A#2:s A#2:s C#3:s C#3:s F#3:s F#3:s |
          B2:s B2:s D3:s D3:s F#3:s F#3:s B3:s B3:s E3:s E3:s G3:s G3:s B3:s B3:s E4:s E4:s | F#3 r r:h | r:w | D4:e C#4:e B3:e A3:e G3:e F#3:e E3:e D3:e |
          C#3:e B2:e B2:e A#2:e B2:e G2:e E2:e F#2:e | B2 r r:h | r:w | r:h E2 r |
          A2 r r:h | r:h D2 r | G2 r r:h | r:w |
          r:w | A2 r:e A2:e D3 r:e D2:e | G2 r:e G2:e E2 r | r:e A2:e D3:e F#2:e B2 r:e B2:e |
          E3 r:e E3:e C#3 r | r:e F#3:e B3:e D3:e G3 r:e G2:e | B#2:e r:e r:e B#2:e A2 r | r:e A2:e D3:e D2:e G2 r |
          r:w | r r:e A3:e D4:e C#4:e B3:e A3:e | G3:e F#3:e E3:e D3:e C#3:e D3:e G3:e F#3:e | E3:e D3:e C#3:e A2:e D3:e B2:e G2:e A2:e |
          F#2:e r:e r r:h | r:w | r:w | r:e A2:e E3:e D3:e C#3:e r:e r |
          r:w | r:w | r:h r:e E3:e B3:e B2:e | E3 r r:h |
          r:w | r:w | F#3:e G#3:e A3:e B3:e A3:e B3:e A3:e G#3:e | F#3:e E#3:e F#3:e G#3:e A3:e G#3:e A3:e F#3:e |
          G#3:e A3:e B3:e A3:e G#3:e F#3:e G#3:e C#3:e | F#3:e G#3:e A3:e B3:e A3:e B3:e A3:e G#3:e | F#3:e G#3:e A3:e G#3:e F#3:e E3:e D3:e C#3:e | B2:e A2:e G#2:e F#2:e E2:e D3:e C#3:e B2:e |
          A2:e B2:e C#3:e D3:e C#3:e D3:e C#3:e B2:e | A2:e A3:e F#3:e D3:e A2:e A3:e F#3:e D3:e | A2:e D4:e B3:e G#3:e E3:e B3:e G#3:e E3:e | A2 r r:h |
          A3:e C#4:e F#4:e C#4:e A3:e F#3:e D#3:e F#3:e | G#2 r r:h | G#3:e B3:e E4:e B3:e G#3:e E3:e C#3:e E3:e | F#2 r r:h |
          F#3:e A3:e D4:e A3:e F#3:e D3:e B2:e D3:e | E2 r r:h | E3:e G#3:e C#4:e G#3:e E3:e C#3:e A2:e C#3:e | D2 r r:h |
          D3:e F#3:e B3:e F#3:e D3:e B2:e G#2:e B2:e | C#2 r r:h | C#3:e E3:e A3:e E3:e C#3:e A2:e F#2:e A2:e | B2 r r:h |
          E2:e B3:e G#3:e E3:e B2:e E3:e B2:e G#2:e | E2:e A3:e E3:e C#3:e A2:e E3:e C#3:e A2:e | E2:e G#3:e E3:e B2:e G#2:e E3:e B2:e G#2:e | E2:e A3:e F#3:e D#3:e B#2:e D#3:e B#2:e A2:e |
          E2:e B3:e G#3:e F3:e D3:e F3:e D3:e B2:e | E2:e C4:e A3:e E3:e C3:e E3:e C3:e A2:e | E2:e D4:e B3:e F3:e D3:e F3:e D3:e B2:e | E2:e E4:e B3:e G#3:e E3:e B2:e G#2:e E2:e |
          A2 r:e A2:e E3:e F#3:e G#3:e E3:e | C#3:e B2:e C#3:e A2:e E3:e D3:e C#3:e D3:s E3:s | F#3:e G#3:s A3:s B3:e B2:e E3:e F#3:s G#3:s A3:e A2:e | D3:e E3:s F#3:s G#2:e G#3:e C#3:e D3:s E3:s F#2:e F#3:e |
          B2:e A2:e B2:e E2:e A2:e A3:e r:s F#2:s G2:s A2:s | B2:e A2:e B2:e E3:e A2:e G2:e A2:e D3:e | G2:e F#2:e G2:e G3:e F#3:e E3:e F#3:e B3:e | E3:e D3:e E3:e A3:e D3:e D4:e r:e D4:e |
          C#4:e A3:e r:e A3:e D4:s D4:s A3:s A3:s F#3:s F#3:s D3:s D3:s | A3:s A3:s E3:s E3:s C#3:s C#3:s A2:s A2:s D3 r | r:w | D3 r:e D3:e A3:e A2:e B2:e C#3:e |
          D3 r r:h | r:h D3 r:e D2:e | A2 r r:h | r:w |
          r:w | r:w | r:w | r:w |
          D3 r:e D3:e A3:e B3:e C#4:e A3:e | F#3:e E3:e F#3:e D3:e A3:e B3:e C#4:e A3:e | D4:e C#4:e B3:e A3:e G3:e F#3:e E3:e D3:e | C#3:e D3:e G2:e F#2:e E2:e D2:e C#2:e C#3:e |
          D3:e B2:e G2:e A2:e C2 r | r:w | r:w | r:h r:e D3:e A3:e G3:e |
          F#3 r r:h | r:w | r:w | r:e A2:e E3:e D3:e C#3 r:e D3:e |
          G2 r:e G3:e F#3 r:e B2:e | E3 r:e A2:e D3 r:e D4:e | C#4:e A3:e r:e A3:e F#3:e D3:e r:e D3:e | B2:e E3:e D3:e E3:e A2:e A3:s B3:s C#4:s D4:s E4:s C#4:s |
          D4:e C#4:e B3:e A3:e G3:e F#3:e E3:e D3:e | C#3:e D3:e G2:e F#2:e E2:e D2:e C#2:e C#3:e | D3:e B2:e G2:e A2:e F#2 r:e D3:e | G2:e r:e r:e G2:e E2:e r:e r:e E3:e |
          A2 r:e A2:e F#2 r:e F#3:e | B2 r:e B2:e A2 r:e A3:e | D3 r r:h | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          D3 r:e D3:e A3:e B3:e C#4:e A3:e | F#3:e E3:e F#3:e D3:e A3:e B3:e C#4:e A3:e | D4:e C#4:e B3:e A3:e G3:e F#3:e E3:e D3:e | C#3:e D3:e G2:e F#2:e E2:e D2:e C#2:e C#3:e |
          D3:e B2:e G2:e A2:e B2:s C#3:s D3:s E3:s F#3:s G3:s A3:s F#3:s | B3:e A3:e G3:e F#3:e E3:e D3:e C#3:e A2:e | D3:e F#3:e G3:e A3:s G3:s F#3:e G3:e r:e C#3:s C#3:s | D3:s D3:s C#3:s C#3:s D3:s D3:s F#2:s F#2:s G2:e G3:e A3:e A2:e |
          D3 r r:h
        `,
      },
    ],
  },
  {
    slug: "bach-brandenburg-5-affettuoso",
    part: "Solo violin",
    title: "Brandenburg Concerto No. 5, 2nd movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1050",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [4, 4],
    bpm: 40,
    level: "Intermediate",
    source: "https://www.gutenberg.org/ebooks/5190",
    // Violino principale, complete (Affettuoso); ornaments omitted, no other changes.
    notes: `
      r:e F#4:e B4:e C#5:s. D5:t A#4:e B4:s. C#5:t D5:e E5:s. F#5:t | C#5:e F#4:e F#5~ F#5:e E5:s. D5:t C#5:s B4:s C#5:e | D5:q. C#5:s. B4:t A#4 r:e A#4:e | B4:e F#4:e E4:e D4:s. C#4:t E5:e D5:s. C#5:t B4:e A#4:e |
      B4 r r:h | r:e F#4:e B4:e C#5:s. D5:t A#4 r | r:w | r:e E4:e A4:e B4:s. C#5:t F#4 r |
      r:w | r:h r:e A4:e D5:e E5:s. F#5:t | C#5:e D5:s. E5:t F#5:e G5:s. A5:t E5:e A4:e D5~ | D5:s C#5:s B4:s. A4:t G4:s F#4:s G4:e~ G4:e E4:e A4:e F#4:e |
      D4:e G4:e E4:e D4:s. C#4:t D4:e. E4:s C#4:e. D4:s | D4:e B4 A#4:e B4 r | r:e C#5:e A4:e G#4:s. F#4:t D5 r | r:w |
      r:w | r:h r:e C#5:e F#5:e G#5:s. A5:t | E#5 r r:h | r:h r:e C#4:e F#4:e G#4:s. A4:t |
      E#4:e F#4:s. G#4:t A4:e B4:s. C#5:t D5:e E5:s. F#5:t E5:e D5:t C#5:t D5:s | C#5:e F#4:e B4~ B4:e C#5:s. D5:t C#5:e B4:t A4:t B4:s | A4:s G#4:s B4:s A4:s A4:s G#4:s F#4:s E#4:s D5:e C#5:s. B4:t A4:e G#4:s. F#4:t | F#4 r r:h |
      r:h r:e E5:s C#5:s G4:s F#4:s G4:s E4:s | F#4 r r:h | r:w | r:e F#5:s D#5:s A4:s G4:s A4:s F#4:s G4:e G5:s E5:s B4:s A4:s B4:s G4:s |
      A4:e C5:s A4:s F#4:s E4:s F#4:s D#4:s E4:e r:e r | r r:e B4:s G4:s E4:s D#4:s E4:s A4:s C5:e C5:s A4:s | F#4:s E4:s F#4:s B4:s D5:e D5:s B4:s G4:s F#4:s G4:s A4:s B4:e. C5:s | A4:e r:e r r:e G4:e C5:e D5:s. E5:t |
      A4:e. B4:s C5~ C5:e B4:s. C5:t A4:e. G4:s | G4 r r:h | r:w | r:e E5:e C#5:e B4:s. A4:t F#5 r |
      r:w | r:e F#4:e B4:e C#5:s. D5:t A#4:e B4:s. C#5:t D5:e E5:s. F#5:t | C#5 r r:h | r:e D5:s B4:s G#4:s F#4:s G#4:s E#4:s F#4 r |
      r:e F#5:s D5:s B4:s A#4:s B4:s G#4:s A#4 r | r:w | r:e E5:s C#5:s G4:s F#4:s G4:s E4:s F#4:e F#5:s D5:s A4:s G4:s A4:s F#4:s | G4:e C#5:s A#4:s E4:s D4:s E4:s C#4:s D4:e r:e r |
      r:e F#4:e B4:e C#5:s. D5:t A#4:e B4:s. C#5:t D5:e E5:s. F#5:t | C#5:e F#4:e F#5~ F#5:e E5:s. D5:t C#5:s B4:s C#5:e | D5:q. C#5:s. B4:t A#4 r:e A#4:e | B4:e F#4:e E4:e D4:s. C#4:t E5:e D5:s. C#5:t B4:e A#4:e |
      B4 r r:h |
    `,
    accompaniment: [
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          B3:e A3:e G3:e E3:e F#3:e E3:e D3:e C#3:s. B2:t | F#3:e G#3:s. A#3:t B3:e C#4:s. D4:t E3:e F#3:s. G3:t A3:e A2:e | D3:e G3:e C#3:e D3:s. E3:t F#3:e E3:e D3:e C#3:e | B2:e B2:e E3:e F#3:s. G3:t A#2:e B2:e F#3:e F#2:e |
          B2:e A2:e G2 F#2:h~ | F#2:h F#2:e F#3:e G#3:e A#3:e | B3:e B2:s. C#3:t D3:e C#3:s. B2:t E3:e E3:e F#3:e G#3:e | A3:e A2:s. B2:t C#3:e B2:s. A2:t D3:e D3:e E3:e F#3:e |
          G3:s F#3:s G3:s E3:s C#3:e A2:e D3:e G3:e A3:e A2:e | D3:e C#3:e B2:e G2:e A2:e G2:e F#2:e D2:e | A2:e A3:e D4:e E4:s. F#4:t C#4:e C4:e B3:e A3:s. G3:t | A3:e F#3:e B3:e C#4:s. D4:t E3:e G3:e F#3:e E3:s. D3:t |
          G3:q. F#3:s. E3:t B3:e G3:e A3:e A2:e | D3:e D4:e C#4:e F#3:e B3:e G#3:e E#3:e D#3:s. C#3:t | F#3:e C#3:e F#3:e G#3:s. A3:t B3:e F#3:e D3:e B2:e | E3:e B2:e E3:e F#3:s. G#3:t A3:e E3:e C#3:e A2:e |
          D3 r:e D4:s B3:s G#3:s F#3:s G#3:s B3:s A3:s G#3:s A3:s F#3:s | C#4:e B3:e A3:e G#3:s. F#3:t G#3:e C#3:e r:e F#3:e | B3:e C#4:s. D4:t E#3:e C#3:e F#3:e A2:s. B2:t C#3:e C#2:e | F#3:e E3:e D3:e B2:e C#3:e B2:e A2:e G#2:s. F#2:t |
          C#3:e D#3:s. E#3:t F#3:e G#3:s. A3:t B2:e C#3:s. D3:t E3:e E2:e | A2:e D3:e G#2:e A2:s. B2:t C#3:e B2:e A2:e G#2:e | F#2:e F#3:e B3:e C#4:s. D4:t E#3:e F#3:e C#4:e C#3:e | F#2:e F#3:s. G#3:t A3:e G3:s. F#3:t B3:e B2:s. C#3:t D#3:e C#3:s. B2:t |
          E3:e E3:s. F#3:t G3:e F#3:s. E3:t A3:e A2:s. B2:t C#3:e B2:s. A2:t | D3:e D3:s E3:s F#3:e E3:s. D3:t G3:e E3:s F#3:s G#3:e F#3:s. E3:t | A3 r:e D#3:e E3:e G3:e C3:e B2:s. A2:t | B2 r B2 r |
          B2:e A3:s F#3:s D#3:e C#3:s. B2:t E3:e G3:s. E3:t B3:e B2:e | E3 r:e G3:e A3 r:e A2:e | B2 r:e B2:e C3:e A2:e E3:e D3:s. C3:t | D3:e D4:s. C4:t B3:e A3:s. G3:t C4:e E4:s. D4:t C4:e B3:s. A3:t |
          D4:e A3:s. G3:t F#3:e E3:s. D3:t G3:e C3:e D3:e D2:e | G2:e G3:e A3:e B3:e E3:e C#3:e A#2:e G#2:s. F#2:t | B2:e F#2:e B2:e C#3:s. D3:t E3:e B2:e G2:e E2:e | A2:e E2:e A2:e B2:s. C#3:t D3:e A2:e F#2:e D2:e |
          G2 r:e G3:s E3:s C#3:s B2:s C#3:s E3:s D3:s C#3:s D3:s B2:s | F#3:e E3:e D3:e C#3:s. B2:t C#3:e F#2:e r:e B2:e | E3:e F#3:s. G3:t A#2:e F#2:e B2:s C#3:s D3:s E3:s F#3:e F#2:e | B2:e B2:s. C#3:t D3:e C#3:s. B2:t F#3:e F#2:e r |
          r:e B2:s. C#3:t D3:e C#3:s. B2:t F#3:e F#2:e r:e F#3:e | B3:e B2:s. C#3:t D3:e C#3:s. B2:t G3:e. F#3:s E3:s D3:s E3:s C#3:s | F#3:h F#3:h | F#3:e E3:s C#3:s A#2:e G#2:s. F#2:t B2:e D3:s. E3:t F#3:e F#2:e |
          B2:e B3:s A3:s G3:e E3:e F#3:e E3:e D3:e C#3:s. B2:t | F#3:e G#3:s. A#3:t B3:e C#4:s. D4:t E3:e F#3:s. G3:t A3:e A2:e | D3:e G3:e C#3:e D3:s. E3:t F#3:e E3:e D3:e C#3:e | B2:e B2:e E3:e F#3:s. G3:t A#2:e B2:e F#3:e F#2:e |
          B2 r r:h
        `,
      },
    ],
  },
  {
    slug: "bach-brandenburg-5-finale",
    part: "Solo violin",
    title: "Brandenburg Concerto No. 5, 3rd movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1050",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 72,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1050/brand5-3/brand5-3-lys/violinP.ly",
    // Violino principale, complete with the da capo written out; bars 164-176 (violin tacet) filled with the harpsichord right hand; 32nd-note triplet slides in bars 137-141 reduced to one sixteenth.
    notes: `
      r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e C#4:e r:e | D4:e r:e E4:e r:e |
      F#4:e3 A4:e3 D5:e3 D5:e3 C#5:e3 D5:e3 | B4:e3 E5:e3 D5:e3 C#5:e3 F#5:e3 E5:e3 | D5:e r:e A4:e r:e | B4:e r:e C#5:e r:e |
      D5:e3 F#5:e3 E5:e3 D5:e3 F#5:e3 E5:e3 | D5~ D5:e. C#5:s | D5:e3 E5:e3 F#5:e3 E5:e3 F#5:e3 G5:e3 | F#5:e3 G5:e3 F#5:e3 E5:e3 F#5:e3 D5:e3 |
      C#5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | B4:e r:e C#5:e r:e | D5:h~ | D5:h~ |
      D5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | A4:e. F#5:s E5:e. D5:s | C#5:e3 E5:e3 D5:e3 C#5:e3 E5:e3 D5:e3 | C#5:h~ |
      C#5:e3 E4:e3 D4:e3 C#4:e3 E4:e3 D4:e3 | C#4:h | B3:h | F#5:h~ |
      F#5 E5:e3 F#5:e3 G#5:e3 | A5~ A5:e3 B5:e3 A5:e3 | G#5:e3 F#5:e3 E5:e3 A5~ | A5 G#5 |
      A5~ A5:e3 G5:e3 F#5:e3 | E5~ E5:e3 D5:e3 C#5:e3 | D5:e3 C#5:e3 B4:e3 A4:e3 E5:e3 G5:e3 | F#5:e r:e G#5:e r:e |
      A5:e. A5:s D6:e. A5:s | B5:e3 A5:e3 G5:e3 F#5:e3 G5:e3 A5:e3 | D5:e r:e C#5:e r:e | B4:e r:e E5:e r:e |
      D5:e3 F#5:e3 A5:e3 A5:e3 G5:e3 A5:e3 | F#5:e3 B5:e3 A5:e3 G#5:e3 C#6:e3 B5:e3 | A5~ A5:e3 B5:e3 C#6:e3 | D6:e3 C#6:e3 B5:e3 A5:e3 B5:e3 G5:e3 |
      F#5:e r:e G5:e r:e | A5:e r:e C5:e r:e | B4:e r:e C#5:e r:e | D5:e r:e E4:e3 A4:e3 C#5:e3 |
      F#4:e3 A4:e3 D5:e3 E4:e3 A4:e3 C#5:e3 | D5:e r:e G5:e r:e | F#5:e r:e D5:e r:e | A4:e r:e A4:e. G4:s |
      F#4:e. G4:s A4~ | A4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e. B4:s A4:e. G4:s | F#4:e3 A4:e3 G4:e3 F#4:e3 A4:e3 G4:e3 |
      F#4:h~ | F#4:e3 F#5:e3 E5:e3 D5:e3 F#5:e3 E5:e3 | D5:h~ | D5:h~ |
      D5:h | C#5:e3 B4:e3 A4:e3 A5~ | A5:e3 B5:e3 A5:e3 G5~ | G5:e3 A5:e3 G5:e3 F#5~ |
      F#5:e3 B4:e3 D5:e3 E5:e3 F#5:e3 G5:e3 | C#5:e3 E5:e3 C#5:e3 A4:e3 B4:e3 C#5:e3 | F#4:e. G4:s E4:e. D4:s | D4:h~ |
      D4:h~ | D4:h~ | D4~ D4:e3 E4:e3 F#4:e3 | E4:h~ |
      E4:h~ | E4:h~ | E4 E5~ | E5 F#5~ |
      F#5 G5~ | G5 A5~ | A5:e. A5:s D6:e. A5:s | B5:e3 A5:e3 G5:e3 F#5:e3 G5:e3 A5:e3 |
      D5:e. E5:s C#5:e. D5:s | D5:h | B4:e3 D5:e3 F#5:e3 F#5:e3 E5:e3 F#5:e3 | B4:e3 D5:e3 F#5:e3 F#5:e3 E5:e3 F#5:e3 |
      B4:e3 D#5:e3 E5:e3 E5:e3 D#5:e3 E5:e3 | A#4:e3 C#5:e3 E5:e3 E5:e3 D5:e3 E5:e3 | B4:e3 D5:e3 F#5:e3 F#5:e3 E5:e3 F#5:e3 | C#5:e3 E5:e3 G5:e3 G5:e3 F#5:e3 G5:e3 |
      A#4:e3 F#4:e3 E5:e3 D5:e3 E5:e3 C#5:e3 | B4:e r:e F#4:e r:e | B4:e r:e C#5:e3 D5:e3 E5:e3 | F#5:e3 E5:e3 D5:e3 C#5:e3 B4:e3 A#4:e3 |
      B4:e. F#5:s B5:e. F#5:s | G5:h~ | G5:e. G5:s A5:e3 F#5:e3 G5:e3 | F#5:h~ |
      F#5:e. F#5:s B5:e. G5:s | E5:h~ | E5:e3 F#5:e3 G5:e3 F#5:e3 G5:e3 E5:e3 | D5:e3 B4:e3 C#5:e3 D5:e3 F#5:e3 E#5:e3 |
      F#5:e3 G#5:e3 A5:e3 G#5:e3 A5:e3 F#5:e3 | E#5:e3 G#5:e3 C#6:e3 B5:e3 A5:e3 G#5:e3 | F#5:e. C#5:s C#5:e3 B4:e3 C#5:e3 | F#4:e3 A4:e3 C#5:e3 C#5:e3 B4:e3 C#5:e3 |
      F#4:e3 A#4:e3 B4:e3 B4:e3 A#4:e3 B4:e3 | E#4:e3 G#4:e3 B4:e3 B4:e3 A4:e3 B4:e3 | F#4:e3 A4:e3 C#5:e3 C#5:e3 B4:e3 C#5:e3 | G#4:e3 B4:e3 D5:e3 D5:e3 C#5:e3 D5:e3 |
      E#4:e3 C#4:e3 B4:e3 A4:e3 B4:e3 G#4:e3 | F#4:e r:e r | r:e3 F#4:e3 G#4:e3 A4:e3 C#5:e3 B4:e3 | C#5 r |
      r:e3 E4:e3 F#4:e3 G#4:e3 B4:e3 A4:e3 | B4:h | A4:h | G#4:h~ |
      G#4:e3 E#4:e3 F#4:e3 G#4:e3 E#4:e3 F#4:e3 | G#4 G#5~ | G#5 F#5~ | F#5 B5~ |
      B5 A5~ | A5 D6~ | D6 C#6:e. B5:s | A5:h~ |
      A5 G#5:e. F#5:s | E#5 E5~ | E5:e. C#5:s F#5:e. C#5:s | D5:e3 C#5:e3 B4:e3 A4:e3 B4:e3 C#5:e3 |
      F#4 B4~ | B4:e3 A4:e3 G#4:e3 A4:e3 B4:e3 C#5:e3 | D5:e3 B4:e3 A4:e3 G#4:e. F#4:s | F#4:h~ |
      F#4:h | r:e r:s F#5:s B5:e. F#5:s | G5:e3 F#5:e3 E5:e3 D#5:e3 E5:e3 F#5:e3 | B4:e3 E5:e3 G5:e3 B5:e3 A5:e3 B5:e3 |
      E5:e3 D5:e3 C#5:e3 D5~ | D5:e3 C#5:e3 E5:e3 A5:e. E5:s | F#5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | A4:e. G#4:s F#4:e3 A4:e3 D5:e3 |
      D5:e. C#5:s G#4:e3 B4:e3 E5:e3 | E5:e. D5:s A4:e3 C#5:e3 F#5:e3 | F#5:e. E5:s B4:e3 D5:e3 G#5:e3 | G#5:e. F#5:s C#5:e3 E5:e3 A5:e3 |
      A5:e. G5:s D5:e3 F#5:e3 B5:e3 | E5:e3 F#5:e3 G#5:e3 A5~ | A5:h~ | A5:h~ |
      A5:e3 G#5:e3 F#5:e3 B5:e3 C#6:e3 A5:e3 | G#5:e3 F#5:e3 E5:e3 A5:e. D5:s | C#5:e r:e B4:e r:e | A4:e. C#5:s C#5:e3 B4:e3 C#5:e3 |
      E4:e3 A4:e3 C#5:e3 C#5:e3 B4:e3 C#5:e3 | F#4:e3 G4:e3 A4:e3 B4:e3 C#5:e3 A4:e3 | D4:e3 G#4:e3 B4:e3 B4:e3 A4:e3 B4:e3 | E4:e3 A4:e3 C#5:e3 C#5:e3 B4:e3 C#5:e3 |
      D4:e3 F#4:e3 B4:e3 B4:e3 G#4:e3 A4:e3 | B4:e3 G#4:e3 A4:e3 E4:e3 A4:e3 G#4:e3 | A4:e r:e r | r:h |
      r:e r:s B4:s E5:e. B4:s | C5:e3 B4:e3 A4:e3 G4:e3 A4:e3 B4:e3 | E4 r | r:h |
      r:e r:s F#4:s B4:e. F#4:s | G4:e3 F#4:e3 E4:e3 D4:e3 E4:e3 F#4:e3 | B3 r | G5:e3 F#5:e3 E5:e3 D5:e3 E5:e3 F#5:e3 |
      B4:e. F#4:s B4:e3 D5:e3 C#5:e3 | D5:e3 B4:e3 C#5:e3 D5:e3 F#5:e3 E5:e3 | F#5:e. B4:s F#5:e. C#5:s | D5:e3 C#5:e3 B4:e3 A#4:e3 B4:e3 C#5:e3 |
      F#4 E5~ | E5:e3 D5:e3 C#5:e3 B4:e3 C#5:e3 A#4:e3 | G5:e3 F#5:e3 E5:e3 D5:e3 E5:e3 C#5:e3 | B4:e. F#4:s B4:e. F#4:s |
      G4:e3 F#4:e3 E4:e3 D4:e3 E4:e3 F#4:e3 | B4:e. F#4:s B4:e3 D5:e3 C#5:e3 | D5:e3 B4:e3 C#5:e3 D5:e3 F#5:e3 E5:e3 | F#5:e3 D5:e3 E5:e3 F#5:e3 A5:e3 G#5:e3 |
      r:e r:s A4:s C#5:e. A4:s | F#4 r | r:e r:s G4:s B4:e. G4:s | E4 r |
      r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4 r | r:h |
      r:e r:s E4:s A4:e. E4:s | F#4:e3 E4:e3 D4:e3 C#4:e3 D4:e3 E4:e3 | A3 r | r:h |
      C#5:e3 A4:e3 B4:e3 C#5:e3 A4:e3 B4:e3 | C#5:h~ | C#5:e3 E5:e3 D5:e3 C#5:e3 E5:e3 D5:e3 | C#5 r |
      r r:e r:s B4:s | E5~ E5:e. A4:s | D5~ D5:e. E5:s | C#5~ C#5:e. C#5:s |
      D5:e3 C#5:e3 B4:e3 A4:e3 G#4:e3 F#4:e3 | E4:e. C#5:s G#5~ | G#5:e3 F#5:e3 E#5:e3 F#5:e3 G#5:e3 A5:e3 | B5:h~ |
      B5:e3 A5:e3 G#5:e3 A5:e3 B5:e3 C#6:e3 | D6:h~ | D6:e3 C#6:e3 B5:e3 C#6:e3 D6:e3 E6:e3 | A#5 B5~ |
      B5:e3 A5:e3 G#5:e3 A5:e3 B5:e3 C6:e3 | D#5 E5~ | E5:e3 F#5:e3 E5:e3 D#5:e3 C#5:e3 B4:e3 | G5:h~ |
      G5:e3 F#4:e3 G4:e3 A4:e3 B4:e3 C5:e3 | D5:h~ | D5:e3 C5:e3 B4:e3 C5~ | C5:e3 B4:e3 A4:e3 B4:e3 C5:e3 A4:e3 |
      A4 A5~ | A5:e3 G5:e3 F#5:e3 G5:e3 A5:e3 G5:e3 | F#5:h~ | F#5:e3 E5:e3 D5:e3 E5~ |
      E5:e3 F#5:e3 E5:e3 D5:e3 C#5:e3 B4:e3 | A#4:e3 G#4:e3 A#4:e3 B4:e3 C#5:e3 D5:e3 | E5:e3 F#5:e3 E5:e3 D5:e3 C#5:e3 B4:e3 | A#4~ A#4:e3 B4:e3 C#5:e3 |
      B4:e3 C#5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | A#4:e. B4:s C#5:e3 D5:e3 E5:e3 | F#5:e3 A#4:e3 B4:e3 F#5:e. C#5:s | D5:e3 C#5:e3 B4:e3 A#4:e3 B4:e3 C#5:e3 |
      F#4:h | G#4:h | A#4:h | B4:h |
      C#5:h | D5:e. E5:s F#5:e. G5:s | D5:e r:e D5:e r:e | B4 r |
      r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e C#4:e r:e | D4:e r:e E4:e r:e |
      F#4:e3 A4:e3 D5:e3 D5:e3 C#5:e3 D5:e3 | B4:e3 E5:e3 D5:e3 C#5:e3 F#5:e3 E5:e3 | D5:e r:e A4:e r:e | B4:e r:e C#5:e r:e |
      D5:e3 F#5:e3 E5:e3 D5:e3 F#5:e3 E5:e3 | D5~ D5:e. C#5:s | D5:e3 E5:e3 F#5:e3 E5:e3 F#5:e3 G5:e3 | F#5:e3 G5:e3 F#5:e3 E5:e3 F#5:e3 D5:e3 |
      C#5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | B4:e r:e C#5:e r:e | D5:h~ | D5:h~ |
      D5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | A4:e. F#5:s E5:e. D5:s | C#5:e3 E5:e3 D5:e3 C#5:e3 E5:e3 D5:e3 | C#5:h~ |
      C#5:e3 E4:e3 D4:e3 C#4:e3 E4:e3 D4:e3 | C#4:h | B3:h | F#5:h~ |
      F#5 E5:e3 F#5:e3 G#5:e3 | A5~ A5:e3 B5:e3 A5:e3 | G#5:e3 F#5:e3 E5:e3 A5~ | A5 G#5 |
      A5~ A5:e3 G5:e3 F#5:e3 | E5~ E5:e3 D5:e3 C#5:e3 | D5:e3 C#5:e3 B4:e3 A4:e3 E5:e3 G5:e3 | F#5:e r:e G#5:e r:e |
      A5:e. A5:s D6:e. A5:s | B5:e3 A5:e3 G5:e3 F#5:e3 G5:e3 A5:e3 | D5:e r:e C#5:e r:e | B4:e r:e E5:e r:e |
      D5:e3 F#5:e3 A5:e3 A5:e3 G5:e3 A5:e3 | F#5:e3 B5:e3 A5:e3 G#5:e3 C#6:e3 B5:e3 | A5~ A5:e3 B5:e3 C#6:e3 | D6:e3 C#6:e3 B5:e3 A5:e3 B5:e3 G5:e3 |
      F#5:e r:e G5:e r:e | A5:e r:e C5:e r:e | B4:e r:e C#5:e r:e | D5:e r:e E4:e3 A4:e3 C#5:e3 |
      F#4:e3 A4:e3 D5:e3 E4:e3 A4:e3 C#5:e3 | D5:e r:e G5:e r:e | F#5:e r:e D5:e r:e | A4:e r:e A4:e. G4:s |
      F#4:e. G4:s A4~ | A4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e. B4:s A4:e. G4:s | F#4:e3 A4:e3 G4:e3 F#4:e3 A4:e3 G4:e3 |
      F#4:h~ | F#4:e3 F#5:e3 E5:e3 D5:e3 F#5:e3 E5:e3 | D5:h~ | D5:h~ |
      D5:h | C#5:e3 B4:e3 A4:e3 A5~ | A5:e3 B5:e3 A5:e3 G5~ | G5:e3 A5:e3 G5:e3 F#5~ |
      F#5:e3 B4:e3 D5:e3 E5:e3 F#5:e3 G5:e3 | C#5:e3 E5:e3 C#5:e3 A4:e3 B4:e3 C#5:e3 | F#4:e. G4:s E4:e. D4:s | D4:h~ |
      D4:h~ | D4:h~ | D4~ D4:e3 E4:e3 F#4:e3 | E4:h~ |
      E4:h~ | E4:h~ | E4 E5~ | E5 F#5~ |
      F#5 G5~ | G5 A5~ | A5:e. A5:s D6:e. A5:s | B5:e3 A5:e3 G5:e3 F#5:e3 G5:e3 A5:e3 |
      D5:e. E5:s C#5:e. D5:s | D5:h |
    `,
    accompaniment: [
      {
        name: "Orchestra violin",
        instrument: "violin",
        notes: `
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:e r:s D5:s A5:e. E5:s | F#5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 |
          A4:e3 B4:e3 C#5:e3 D5:e3 E5:e3 F#5:e3 | B4:e r:e C#5:e r:e | B4:e3 D5:e3 F#5:e3 F#5:e3 E5:e3 F#5:e3 | D5:e3 G5:e3 F#5:e3 E5:e3 A5:e3 G5:e3 |
          F#5:e r:e E5:e r:e | E5:e r:e D5:e r:e | C#5:e3 D5:e3 E5:e3 F#5:e3 G5:e3 A5:e3 | D5~ D5:e. C#5:s |
          D5:e r:e C#5:e r:e | D5:e r:e A4:e r:e | G4:e r:e F#4:e r:e | B4:e r:e C#4:e3 E4:e3 A4:e3 |
          D4:e3 F#4:e3 A4:e3 A3:e3 C#4:e3 E4:e3 | D4:e r:e D5:e r:e | C#5:e r:e B4:e r:e | E5:e r:e D5:e. C#5:s |
          B4:e. D4:s F#4:e. E4:s | D4:e r:e A4:e r:e | G4:e r:e C#4:e r:e | F#4:e3 D4:e3 E4:e3 F#4:e3 D4:e3 E4:e3 |
          F#4:h~ | F#4:e3 D4:e3 E4:e3 F#4:e3 D4:e3 E4:e3 | F#4:e. A4:s D5:e3 C#5:e3 D5:e3 | B4:h~ |
          B4:h | C#5:e r:e C#5:e r:e | B4:e r:e B4:e r:e | A4:e r:e A4:e r:e |
          B4 r | r:e r:s C#5:s D5:e. C#5:s | B4:e. B4:s A4:e. A4:s | A4:e r:e r |
          r:e r:s G4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e A4:e r:e | E4:h~ |
          E4:e3 G#4:e3 A4:e3 B4:e3 G#4:e3 A4:e3 | B4:h~ | B4:e3 G#4:e3 A4:e3 B4:e. B4:s | C#5:e r:e r:e r:s F#5:s |
          D5:e r:e r:e r:s G5:s | E5:e r:e r:e r:s A5:s | F#5:e r:e A5:e r:e | D5:e r:e C#5:e r:e |
          B4:e. B4:s A4:e. A4:s | A4:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:e r:s B4:s F#5:e. C#5:s | D5:e3 C#5:e3 B4:e3 A#4:e3 B4:e3 C#5:e3 |
          F#4:e3 B4:e3 D5:e3 D5:e3 C#5:e3 D5:e3 | F#4:e3 B4:e3 D5:e3 D5:e3 C#5:e3 D5:e3 | G4:e3 A#4:e3 B4:e3 C#5:e3 A#4:e3 B4:e3 | E4:e3 A#4:e3 C#5:e3 C#5:e3 B4:e3 C#5:e3 |
          F#4:e3 B4:e3 D5:e3 D5:e3 C#5:e3 D5:e3 | E4:e3 G4:e3 C#5:e3 C#5:e3 A#4:e3 B4:e3 | C#5:e3 A#4:e3 B4:e3 F#4:e3 B4:e3 A#4:e3 | B4:e r:e r |
          r:e r:s F#4:s C#5:e. G#4:s | A4:e3 G#4:e3 F#4:e3 E#4:e3 F#4:e3 G#4:e3 | C#4:e3 F#4:e3 A4:e3 A4:e3 G#4:e3 A4:e3 | C#4:e3 F#4:e3 A4:e3 A4:e3 G#4:e3 A4:e3 |
          D4:e3 E#4:e3 F#4:e3 G#4:e3 E#4:e3 F#4:e3 | B3:e3 E#4:e3 G#4:e3 G#4:e3 F#4:e3 G#4:e3 | C#4:e3 F#4:e3 A4:e3 A4:e3 G#4:e3 A4:e3 | B3:e3 D4:e3 G#4:e3 G#4:e3 E#4:e3 F#4:e3 |
          G#4:e3 E#4:e3 F#4:e3 C#4:e3 F#4:e3 E#4:e3 | F#4:e r:e r | r A4:e r:e | G#4:e r:e r |
          r G#4:e r:e | F#4:e r:e r | r:h | r:h |
          r:h | r C#5:e r:e | r D5:e r:e | r E5:e r:e |
          r F#5:e r:e | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:e r:s C#5:s F#5:e. C#5:s |
          D5:e3 C#5:e3 B4:e3 A#4:e3 B4:e3 C#5:e3 | F#4:e3 B4:e3 D5:e3 F#5:e3 E5:e3 F#5:e3 | B4:e3 A4:e3 G4:e3 A4~ | A4:e3 G4:e3 B4:e3 E5:e. B4:s |
          C#5:e3 B4:e3 A4:e3 G#4:e3 A4:e3 B4:e3 | E4:e3 A4:e3 C#5:e3 E5:e3 D5:e3 E5:e3 | A4:e3 G#4:e3 F#4:e3 G#4~ | G#4:e3 F#4:e3 A4:e3 D5:e. A4:s |
          B4:e3 G#4:e3 B4:e3 E5:e. B4:s | C#5:e3 A4:e3 C#5:e3 F#5:e. C#5:s | D5:e3 B4:e3 D5:e3 G#5:e. D5:s | E5:e3 C#5:e3 E5:e3 A5:e. E5:s |
          F#5:e3 D5:e3 F#5:e3 B5:e. F#5:s | G#5:e3 F#5:e3 E5:e3 A5:e. E5:s | F#5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 | A4:e r:e C#5:e r:e |
          B4:e r:e r:e D#5:e | E5:e. B4:s E5:e3 C#5:e3 A4:e3 | A4:e r:e G#4:e r:e | A4:e. E4:s A4:e. E4:s |
          F#4:h~ | F#4:e. F#4:s G4:e3 E4:e3 F#4:e3 | E4:h~ | E4:e. E4:s A4:e. F#4:s |
          D4:h~ | D4:e3 E4:e3 F#4:e3 E4:e3 F#4:e3 D4:e3 | C#4:e r:e r | r:h |
          r:e r:s B4:s E5:e. B4:s | C5:e3 B4:e3 A4:e3 G4:e3 A4:e3 B4:e3 | E4:e r:e r | r:h |
          r:e r:s F#4:s B4:e. F#4:s | G4:e3 F#4:e3 E4:e3 D4:e3 E4:e3 F#4:e3 | B3:e r:e r | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:e r:s F#4:s A4:e. F#4:s | B3 r | r:e r:s E4:s G4:e. E4:s | A3 r |
          r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4 r | r:h |
          r:e r:s E4:s A4:e. E4:s | F#4:e3 E4:e3 D4:e3 C#4:e3 D4:e3 E4:e3 | A3 r | r:h |
          r:e r:s E4:s A4:e. E4:s | C#4:h~ | C#4:e3 C#4:e3 D4:e3 E4:e3 C#4:e3 D4:e3 | A3:e r:e r |
          r:h | r:h | r:h | r:h |
          r:h | B4:e r:e r | A4:e r:e r | E#5:e r:e r |
          F#5:e r:e r | F#5:e r:e r | G#5:e r:e r | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:e r:s C#5:s F#5:e. C#5:s |
          D5:e3 C#5:e3 B4:e3 A#4:e3 B4:e3 C#5:e3 | F#4~ F#4:e. E4:s | D4:e. D5:s C#5:e3 D5:e3 B4:e3 | A#4:e. B4:s C#5:e3 D5:e3 E5:e3 |
          F#5:e r:e r | r:h | r:h | r:h |
          r:h | r:e r:s B4:s B4:e. B4:s | B4:e r:e A#4:e r:e | F#4 r |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:e r:s D5:s A5:e. E5:s | F#5:e3 E5:e3 D5:e3 C#5:e3 D5:e3 E5:e3 |
          A4:e3 B4:e3 C#5:e3 D5:e3 E5:e3 F#5:e3 | B4:e r:e C#5:e r:e | B4:e3 D5:e3 F#5:e3 F#5:e3 E5:e3 F#5:e3 | D5:e3 G5:e3 F#5:e3 E5:e3 A5:e3 G5:e3 |
          F#5:e r:e E5:e r:e | E5:e r:e D5:e r:e | C#5:e3 D5:e3 E5:e3 F#5:e3 G5:e3 A5:e3 | D5~ D5:e. C#5:s |
          D5:e r:e C#5:e r:e | D5:e r:e A4:e r:e | G4:e r:e F#4:e r:e | B4:e r:e C#4:e3 E4:e3 A4:e3 |
          D4:e3 F#4:e3 A4:e3 A3:e3 C#4:e3 E4:e3 | D4:e r:e D5:e r:e | C#5:e r:e B4:e r:e | E5:e r:e D5:e. C#5:s |
          B4:e. D4:s F#4:e. E4:s | D4:e r:e A4:e r:e | G4:e r:e C#4:e r:e | F#4:e3 D4:e3 E4:e3 F#4:e3 D4:e3 E4:e3 |
          F#4:h~ | F#4:e3 D4:e3 E4:e3 F#4:e3 D4:e3 E4:e3 | F#4:e. A4:s D5:e3 C#5:e3 D5:e3 | B4:h~ |
          B4:h | C#5:e r:e C#5:e r:e | B4:e r:e B4:e r:e | A4:e r:e A4:e r:e |
          B4 r | r:e r:s C#5:s D5:e. C#5:s | B4:e. B4:s A4:e. A4:s | A4:e r:e r |
          r:e r:s G4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e A4:e r:e | E4:h~ |
          E4:e3 G#4:e3 A4:e3 B4:e3 G#4:e3 A4:e3 | B4:h~ | B4:e3 G#4:e3 A4:e3 B4:e. B4:s | C#5:e r:e r:e r:s F#5:s |
          D5:e r:e r:e r:s G5:s | E5:e r:e r:e r:s A5:s | F#5:e r:e A5:e r:e | D5:e r:e C#5:e r:e |
          B4:e. B4:s A4:e. A4:s | A4:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e E4:e r:e | A3:e r:e E4:e r:e |
          C#4:e3 D4:e3 E4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e A4:e r:e | F#4:e r:e A4:e3 G4:e3 A4:e3 | F#4:e3 E4:e3 D4:e3 A4:e r:e |
          A4:e r:e C#4:e r:e | D4:e r:e E4:e r:e | F#4:e. C#5:s A4:e. G4:s | F#4:e. G4:s A4:e. A4:s |
          A4:e r:e G4:e r:e | F#4:e r:e D4:e r:e | D4:e r:e A4:e r:e | F#4:e r:e E4:e3 C#4:e3 A3:e3 |
          F#4:e3 D4:e3 A3:e3 G4:e3 E4:e3 C#4:e3 | F#4:e r:e D4:e r:e | F#4:e r:e F#4:e r:e | E4:e r:e F#4:e. E4:s |
          D4:e. G4:s E4:e. A3:s | A3:e r:e D4:e r:e | D4:e r:e F#4:e r:e | B3:h~ |
          B3:h | A3:h~ | A3:h | E4:h~ |
          E4:h | E4:e r:e F#4:e r:e | F#4:e r:e E4:e r:e | E4:e r:e D4:e r:e |
          D4 r | r:e r:s A4:s F#4:e. E4:s | D4:e3 C#4:e3 B3:e3 E4:e3 F#4:e3 G4:e3 | F#4:e. A4:s D5:e. A4:s |
          B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e D4:e r:e | D4:e3 C4:e3 B3:e3 A3:e3 B3:e3 C#4:e3 | B3:e3 D4:e3 C#4:e3 B3:e3 D4:e3 C#4:e3 |
          B3:h~ | B3:e3 G#3:e3 A3:e3 B3:e3 G#3:e3 A3:e3 | B3~ B3:e. G#4:s | A4:e. E4:s A4:e r:e |
          r:e r:s F#4:s B4:e r:e | r:e r:s A4:s C#5:e r:e | r D4:e r:e | D4:e r:e A4:e r:e |
          F#4:e. G4:s E4:e. F#4:s | F#4:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:e r:s B4:s F#4:e. C#5:s | D5:e3 C#5:e3 B4:e3 A#4:e3 B4:e3 C#5:e3 |
          A4:e r:e r | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:e r:s F#4:s C#5:e. G#4:s | A4:e3 G#4:e3 F#4:e3 E#4:e3 F#4:e3 G#4:e3 | C#4:e r:e F#3:e r:e | r F#3:e r:e |
          r F#3:e r:e | r F#3:e r:e | r F#3:e r:e | r F#3:e r:e |
          r F#3:e r:e | r:h | r F#4:e r:e | C#4:e r:e r |
          r E4:e r:e | B3:e r:e r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r r:e r:s F#4:s |
          F#4:e3 E4:e3 D4:e3 E4~ | E4:e3 D4:e3 C#4:e3 B3:e r:e | B3:e r:e F#4~ | F#4:e3 B3:e3 E4:e3 E4:e r:e |
          E4:e r:e B4~ | B4:e3 E4:e3 A4:e3 A4:e r:e | A4:e r:e E4~ | E4:e3 A3:e3 D4:e3 A4:e r:e |
          E4:e r:e B4:e r:e | A4:e r:e C#5:e r:e | F#4:e r:e D5:e r:e | C#5:e r:e E5:e r:e |
          A4:e r:e F#4:e r:e | B4:e r:e A4:e r:e | D5:e r:e G#4:e r:e | A4:e3 G#4:e3 F#4:e3 E4:e3 F#4:e3 G#4:e3 |
          F#4 r:e B4:e | B4:e. G#4:s A4:e. A3:s | E4:e r:e E4:e r:e | E4:e. E4:s A4:e. E4:s |
          F#4:h~ | F#4:e. F#4:s G4:e3 E4:e3 F#4:e3 | E4:h~ | E4:e. E4:s A4:e. F#4:s |
          D4:h~ | D4:e3 E4:e3 F#4:e3 E4:e3 F#4:e3 D4:e3 | C#4:e r:e r | r:h |
          r:e r:s B4:s E5:e. B4:s | C5:e3 B4:e3 A4:e3 G4:e3 A4:e3 B4:e3 | E4:e r:e r | r:h |
          r:e r:s F#4:s B4:e. F#4:s | G4:e3 F#4:e3 E4:e3 D4:e3 E4:e3 F#4:e3 | B3:e r:e r | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r F#3 | B3 r | r E3 | A3 r |
          r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4 r | r:h |
          r:e r:s E4:s A4:e. E4:s | F#4:e3 E4:e3 D4:e3 C#4:e3 D4:e3 E4:e3 | A3 r | r:h |
          r:e r:s E4:s A4:e. E4:s | C#4:h~ | C#4:e3 C#4:e3 D4:e3 E4:e3 C#4:e3 D4:e3 | A3:e r:e r |
          r:h | r:h | r:h | r:h |
          r:h | E#4:e r:e r | C#4:e r:e r | B4:e r:e r |
          A4:e r:e r | F#4:e r:e r | C#4:e r:e r | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:e r:s B3:s F#4:e. C#4:s | D4:e3 C#4:e3 B3:e3 A#3:e3 B3:e3 C#4:e3 | A3:e. F#4:s F#4:e3 D4:e3 E4:e3 | F#4:e3 E4:e3 D4:e3 E4:e3 D4:e3 C#4:e3 |
          B3:e r:e r | r:h | r:h | r:h |
          r:h | r:e r:s G4:s F#4:e. E4:s | D4:e r:e F#4:e r:e | D4 r |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:e r:s A4:s D5:e. A4:s | B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e E4:e r:e | A3:e r:e E4:e r:e |
          C#4:e3 D4:e3 E4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e A4:e r:e | F#4:e r:e A4:e3 G4:e3 A4:e3 | F#4:e3 E4:e3 D4:e3 A4:e r:e |
          A4:e r:e C#4:e r:e | D4:e r:e E4:e r:e | F#4:e. C#5:s A4:e. G4:s | F#4:e. G4:s A4:e. A4:s |
          A4:e r:e G4:e r:e | F#4:e r:e D4:e r:e | D4:e r:e A4:e r:e | F#4:e r:e E4:e3 C#4:e3 A3:e3 |
          F#4:e3 D4:e3 A3:e3 G4:e3 E4:e3 C#4:e3 | F#4:e r:e D4:e r:e | F#4:e r:e F#4:e r:e | E4:e r:e F#4:e. E4:s |
          D4:e. G4:s E4:e. A3:s | A3:e r:e D4:e r:e | D4:e r:e F#4:e r:e | B3:h~ |
          B3:h | A3:h~ | A3:h | E4:h~ |
          E4:h | E4:e r:e F#4:e r:e | F#4:e r:e E4:e r:e | E4:e r:e D4:e r:e |
          D4 r | r:e r:s A4:s F#4:e. E4:s | D4:e3 C#4:e3 B3:e3 E4:e3 F#4:e3 G4:e3 | F#4:e. A4:s D5:e. A4:s |
          B4:e3 A4:e3 G4:e3 F#4:e3 G4:e3 A4:e3 | D4:e r:e D4:e r:e | D4:e3 C4:e3 B3:e3 A3:e3 B3:e3 C#4:e3 | B3:e3 D4:e3 C#4:e3 B3:e3 D4:e3 C#4:e3 |
          B3:h~ | B3:e3 G#3:e3 A3:e3 B3:e3 G#3:e3 A3:e3 | B3~ B3:e. G#4:s | A4:e. E4:s A4:e r:e |
          r:e r:s F#4:s B4:e r:e | r:e r:s A4:s C#5:e r:e | r D4:e r:e | D4:e r:e A4:e r:e |
          F#4:e. G4:s E4:e. F#4:s | F#4:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r F#2:e r:e | G2:e r:e A2:e r:e | B2:e r:e C#3:e r:e | D3:e r:e E3:e r:e |
          F#3:e r:e F#3:e r:e | G3:e r:e A3:e r:e | B3:e r:e A3:e r:e | B3:e r:e C#4:e r:e |
          D4:e r:e r | r:h | r:e r:s A3:s D4:e. A3:s | B3:e3 A3:e3 G3:e3 F#3:e3 G3:e3 A3:e3 |
          D3:e r:e E3:e r:e | F#3:e r:e F#2:e r:e | G2:e r:e A2:e r:e | B2:e r:e C#3:e r:e |
          D3:e r:e E3:e r:e | F#3:e r:e G3:e r:e | A3:e r:e B3:e r:e | C#4:e. A3:s D4:e. A3:s |
          B3:e3 A3:e3 G3:e3 F#3:e3 G3:e3 A3:e3 | D3:e3 F#3:e3 E3:e3 D3:e3 E3:e3 F#3:e3 | G3:e r:e A3:e r:e | B3:e r:e B2:e r:e |
          r B3:e r:e | F#3:e r:e F#2:e r:e | r F#3:e r:e | G#3:e r:e G#2:e r:e |
          r G#3:e r:e | A3:e r:e F#3:e r:e | B2:e r:e E3:e r:e | A2:e r:e D3:e r:e |
          G2 r | r:e r:s A2:s D3:e. A2:s | B2:e3 A2:e3 G2:e3 A2:e. A2:s | D2:e r:e F#2:e r:e |
          G2:e r:e C3:e r:e | B2:e. G3:s D4:e. A3:s | B3:e3 A3:e3 G3:e3 F#3:e3 G#3:e3 A3:e3 | G#3:e r:e G#2:e r:e |
          r G#3:e r:e | G#3:e r:e G#2:e r:e | r G#3:e r:e | A3:e r:e r:e r:s F#3:s |
          B3:e r:e r:e r:s G3:s | C#4:e r:e r:e r:s A3:s | D4:e r:e F#3:e r:e | G3:e r:e A3:e r:e |
          B3:e3 A3:e3 G3:e3 A3:e. A2:s | D3:e3 F#3:e3 E3:e3 D3:e3 E3:e3 F#3:e3 | B2:e r:e r | B2:e r:e r |
          B2:e r:e r | B2:e r:e r | B2:e r:e r | B2:e r:e r |
          B2:e r:e r | r:e r:s F#3:s B3:e3 D4:e3 C#4:e3 | D4:e3 C#4:e3 B3:e3 A#3:e3 G3:e3 C#4:e3 | F#3~ F#3:e3 G3:e3 E3:e3 |
          D3:e3 C#3:e3 B2:e3 r | B2:e r:e r | B2:e r:e r | B2:e r:e r |
          B2:e r:e r | B2:e r:e r | B2:e r:e r | r:e r:s F#3:s B3:e3 A3:e3 G#3:e3 |
          A3:e3 G#3:e3 F#3:e3 E#3:e3 F#3:e3 G#3:e3 | C#3~ C#3:e3 D3:e3 B2:e3 | A2:e3 G#2:e3 F#2:e3 r | F#2:e r:e r |
          F#2:e r:e r | F#2:e r:e r | F#2:e r:e r | F#2:e r:e r |
          F#2:e r:e r | F#2:e r:e r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r A2:e r:e |
          B2:e r:e C#3:e r:e | D3:e r:e D#3:e r:e | E3:e r:e F#3:e r:e | G3:e r:e G#3:e r:e |
          A3:e r:e B3:e r:e | C#4:e r:e C#3:e r:e | D3:e r:e E3:e r:e | F#3:e r:e F#2:e r:e |
          G#2:e r:e G#3:e r:e | A3:e r:e A2:e r:e | B2:e r:e B3:e r:e | C#4:e r:e C#3:e r:e |
          D3:e r:e D4:e r:e | D4:e r:e C#4:e r:e | D4:e r:e E4:e r:e | F#4:e3 E4:e3 D4:e3 C#4:e3 D#4:e3 E4:e3 |
          D#4 r:e B3:e | E4:e. D4:s C#4:e. F#3:s | E3:e. D3:s E3:e. E2:s | A2:e r:e A3:e r:e |
          A2:e r:e A3:e r:e | A2:e r:e A3:e r:e | A2:e r:e A3:e r:e | A2:e r:e A3:e r:e |
          A2:e r:e A3:e r:e | A2:e r:e A3:e r:e | A2:e r:e r | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r B2 | E2 r | r A2 |
          D2 r | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r r:e A2:e |
          D3:e r:e r | C#3:e r:e r | B2:e r:e r | A2:e r:e r |
          G#2:e r:e F#2:e r:e | C#3:e r:e r | C#3:e r:e r | C#3:e r:e r |
          C#3:e r:e r | C#3:e r:e r | C#4:e r:e C#3:e r:e | F#3:e r:e r |
          F#3:e r:e F#2:e r:e | G2:e r:e r | A2:e r:e B2:e r:e | E2:e r:e r |
          A2:e r:e D3:e r:e | B2:e r:e G2:e r:e | E2:e r:e A2:e r:e | D2:e r:e G2:e r:e |
          D3:e r:e C3:e r:e | B2:h~ | B2:e. F#3:s B3:e. F#3:s | G3:e. F#3:s G3:e. E3:s |
          F#3:h~ | F#3:h~ | F#3:h~ | F#3:h~ |
          F#3:h~ | F#3:e. B2:s F#3:e. A2:s | B2:e3 A2:e3 G2:e3 A#2:e3 B2:e3 C#3:e3 | F#2~ F#2:e3 F#3:e3 E3:e3 |
          D3:e r:e r | r:h | r:h | r:h |
          r:h | r:e r:s G3:s D3:e. E3:s | F#3:e. E3:s F#3:e. F#2:s | B2 r |
          D3 r | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r F#2:e r:e | G2:e r:e A2:e r:e | B2:e r:e C#3:e r:e | D3:e r:e E3:e r:e |
          F#3:e r:e F#3:e r:e | G3:e r:e A3:e r:e | B3:e r:e A3:e r:e | B3:e r:e C#4:e r:e |
          D4:e r:e r | r:h | r:e r:s A3:s D4:e. A3:s | B3:e3 A3:e3 G3:e3 F#3:e3 G3:e3 A3:e3 |
          D3:e r:e E3:e r:e | F#3:e r:e F#2:e r:e | G2:e r:e A2:e r:e | B2:e r:e C#3:e r:e |
          D3:e r:e E3:e r:e | F#3:e r:e G3:e r:e | A3:e r:e B3:e r:e | C#4:e. A3:s D4:e. A3:s |
          B3:e3 A3:e3 G3:e3 F#3:e3 G3:e3 A3:e3 | D3:e3 F#3:e3 E3:e3 D3:e3 E3:e3 F#3:e3 | G3:e r:e A3:e r:e | B3:e r:e B2:e r:e |
          r B3:e r:e | F#3:e r:e F#2:e r:e | r F#3:e r:e | G#3:e r:e G#2:e r:e |
          r G#3:e r:e | A3:e r:e F#3:e r:e | B2:e r:e E3:e r:e | A2:e r:e D3:e r:e |
          G2 r | r:e r:s A2:s D3:e. A2:s | B2:e3 A2:e3 G2:e3 A2:e. A2:s | D2:e r:e F#2:e r:e |
          G2:e r:e C3:e r:e | B2:e. G3:s D4:e. A3:s | B3:e3 A3:e3 G3:e3 F#3:e3 G#3:e3 A3:e3 | G#3:e r:e G#2:e r:e |
          r G#3:e r:e | G#3:e r:e G#2:e r:e | r G#3:e r:e | A3:e r:e r:e r:s F#3:s |
          B3:e r:e r:e r:s G3:s | C#4:e r:e r:e r:s A3:s | D4:e r:e F#3:e r:e | G3:e r:e A3:e r:e |
          B3:e3 A3:e3 G3:e3 A3:e. A2:s | D3:h
        `,
      },
    ],
  },
  {
    slug: "bach-brandenburg-4-allegro",
    title: "Brandenburg Concerto No. 4, 1st movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1049",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [3, 8],
    bpm: 80,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    // Solo violin, complete; long rests filled from the recorder line.
    notes: `
      G5:e r:e r:e | A5:e r:e r:e | B5:e r:e r:e | r:e B5:s C6:s D6:e | C6:e B5:e A5:e | r:e A5:s B5:s C6:e |
      G5:e r:e r:e | A5:e r:e r:e | B5:e r:e r:e | r:e G5:s A5:s B5:e | A5:e G5:e F#5:e | r:e F#5:s G5:s A5:e |
      r:s B4:s C5:s D5:s E5:s F#5:s | G5:s B5:s B5:s G5:s G5:s E5:s | E5:s C#5:s D5:s E5:s F#5:s G5:s | A5:s C#6:s C#6:s A5:s A5:s F#5:s | F#5:s D5:s E5:s F#5:s G5:s A5:s | B5:s D6:s D6:s B5:s B5:s G5:s |
      G5:s B5:s B5:s G5:s G5:s E5:s | E5:s G5:s G5:s E5:s E5:s C#5:s | C#5:s E5:s E5:s C#5:s C#5:s A4:s | A4:s C#5:s C#5:s A4:s A4:s F#4:s | F#4:s A4:s D5:s A4:s F#4:s D4:s | C#4:s E4:s A4:s E4:s C#4:s A3:s |
      A5:q.~ | A5:q.~ | A5:q.~ | A5:q.~ | A5:s A5:s D6:s A5:s F#5:s D5:s | C#5:s E5:s A5:s E5:s C#5:s A4:s |
      A3:q.~ | A3:q.~ | A3:q.~ | A3:q.~ | A3:e r:e r:e | r:q. |
      r:s C5:s C5:s A4:s A4:s F#4:s | F#4:s D4:s D4:s D5:s D5:s D5:s | B4:s G4:s G4:s D4:s D4:s B3:s | B3:s D4:s D4:s B3:s B3:s G3:s | G3:q r:e | r:s G4:s A4:s B4:s C5:s D5:s |
      E5:s F5:s E5:s D5:s C5:s B4:s | A4:s D5:s D5:s B4:s B4:s G4:s | G4:s C5:s C5:s A4:s A4:s F#4:s | F#4:s B4:s B4:s G4:s G4:s E4:s | E4:s G4:s F#4:s G4:s A4:s B4:s | C5:s E5:s E5:s C5:s C5:s A4:s |
      A4:s F#4:s G4:s A4:s B4:s C5:s | D5:s F#5:s F#5:s D5:s D5:s B4:s | B4:s G4:s A4:s B4:s C5:s D5:s | E5:s G5:s G5:s E5:s E5:s C5:s | C5:s E5:s E5:s C5:s C5:s A4:s | A4:s C6:s C6:s A5:s A5:s F#5:s |
      F#5:s A5:s A5:s F#5:s F#5:s D5:s | D5:s F#5:s F#5:s D5:s D5:s C5:s | B4:s D5:s G5:s D5:s B4:s G4:s | F#4:s A4:s D5:s A4:s F#4:s D4:s | D6:q.~ | D6:q.~ |
      D6:q.~ | D6:q.~ | D6:s D6:s G6:s D6:s B5:s G5:s | F#5:s A5:s D6:s A5:s F#5:s D5:s | D4:q.~ | D4:q.~ |
      D4:q.~ | D4:q.~ | D4:s D5:s D5:s B4:s B4:s G4:s | G4:s E5:s E5:s C#5:s C#5:s A4:s | A4:s F#5:s F#5:s D#5:s D#5:s B4:s | B4:s G5:s G5:s E5:s E5:s G5:s |
      G5:s C5:s C5:s F#5:s F#5:s A4:s | B4:s E5:s D5:s C5:s B4:s A4:s | G4:e B4:e G4:e | E4:q.~ | E4:s E5:s E5:s C5:s C5:s A4:s | A4:s D5:s D5:s A4:s A4:s F#4:s |
      D4:s D5:s G5:e r:s E5:s | F#5:e r:s B4:s E5:e | r:s E5:s D5:s C5:s B4:s A4:s | B4:s C5:s A4:e. G4:s | G4:s G5:s D5:s B4:s G4:s D4:s | F4:s B4:s D5:s A4:s G4:s F4:s |
      E4:s G5:s E5:s C5:s G4:s E4:s | G4:s C5:s E5:s B4:s A4:s G4:s | F#4:s A5:s F#5:s D5:s A4:s F#4:s | A4:s C5:s F#5:s A5:s D5:s C5:s | B4:s D5:s G5:s D5:s B4:s G4:s | F#4:s A4:s D5:s A4:s F#4:s D4:s |
      B3:s G3:s B3:s D4:s G4:s B4:s | D5:s B4:s G4:s F4:s E4:s D4:s | E4:s C4:s E4:s G4:s C5:s E5:s | G5:s E5:s C5:s B4:s A4:s G4:s | F#4:s A4:s D5:s F#5:s A5:s B5:s | C6:s A5:s F#5:s E5:s D5:s C5:s |
      B4:s G4:s B4:s D5:s G5:s B5:s | E4:s C5:s G5:s B5:s A5:s G5:s | A5:s F#4:s A4:s D5:s F#5:s A5:s | D4:s F#4:s B4:s A5:s G5:s F#5:s | G5:s E4:s G4:s B4:s E5:s G5:s | C#4:s E4:s A4:s G5:s F#5:s E5:s |
      F#5:s A5:s D6:s A5:s F#5:s D5:s | C#5:s E5:s A5:s E5:s C#5:s A4:s | F#4:s D5:s A4:s F#4:s D4:s A3:s | C4:s F#4:s A4:s E4:s D4:s C4:s | B3:s D5:s B4:s G4:s D4:s B3:s | D4:s G4:s B4:s F#4:s E4:s D4:s |
      C#4:s E5:s C#5:s A4:s E4:s C#4:s | E4:s G4:s C#5:s E5:s A4:s G4:s | F#4:s A4:s D5:s A4:s F#4:s D4:s | C#4:s E4:s A4:s E4:s C#4:s A3:s | F#4:s D4:s F#4:s A4:s D5:s F#5:s | A5:s G5:s F#5:s E5:s D5:s C5:s |
      B4:s D4:s G4:s B4:s D5:s G5:s | B5:s A5:s G5:s F#5:s E5:s D5:s | C#5:s A4:s C#5:s E5:s G5:s F#5:s | E5:s D5:s C#5:s B4:s A4:s G4:s | F#4:s D4:s F#4:s A4:s D5:s F#5:s | B3:s G4:s D5:s F#5:s E5:s D5:s |
      E5:s C#4:s E4:s A4:s C#5:s E5:s | A3:s F#4:s C#5:s E5:s D5:s C#5:s | D5:s B3:s D4:s F#4:s B4:s D5:s | G#3:s E4:s B4:s D5:s C#5:s B4:s | C#5:s A5:s A5:s E5:s E5:s C#5:s | C#5:s E5:s E5:s C#5:s C#5:s A4:s |
      A4:s G5:s G5:s E5:s E5:s C#5:s | C#5:s A4:s C#5:s E5:s A5:s E5:s | C#5:s F#5:s F#5:s C#5:s C#5:s A#4:s | A#4:s C#5:s C#5:s A#4:s A#4:s F#4:s | F#4:s E5:s E5:s C#5:s C#5:s A#4:s | A#4:s F#4:s A#4:s C#5:s F#5:s C#5:s |
      D#5:s B5:s B5:s F#5:s F#5:s D#5:s | D#5:s F#5:s F#5:s D#5:s D#5:s B4:s | B4:s A5:s A5:s F#5:s F#5:s D#5:s | D#5:s B4:s D#5:s F#5:s B5:s D#5:s | E5:e r:e r:e | F#5:e r:e r:e |
      B5:q.~ | B5:q.~ | B5:q.~ | B5:q.~ | B5:s B4:s B4:s G#4:s G#4:s E4:s | E4:s C#5:s C#5:s A#4:s A#4:s F#4:s |
      F#4:s D#5:s D#5:s B4:s B4:s G4:s | G4:s E5:s E5:s C5:s C5:s E5:s | E5:s A4:s A4:s D#5:s D#5:s F#4:s | G4:s C5:s B4:s A4:s G4:s F#4:s | E4:e G4:e E4:e | C4:q.~ |
      C4:s C5:s C5:s A4:s A4:s F#4:s | F#4:s B5:s B5:s F#5:s F#5:s D#5:s | E5:e r:s E5:s A5:e | r:s F#5:s G5:e r:s C5:s | F5:e r:s D#5:s E5:e | r:s F#5:s D#5:e. E5:s |
      E5:q r:e | r:e E5:e F#5:e | G5:e r:e r:e | r:e F#5:e A5:e | D#5:e r:e r:e | r:e E5:e G#5:e |
      A5:e r:e r:e | r:e A5:e F#5:e | G5:e r:e r:e | A#5:s C#6:s B5:s C#6:s D6:s B5:s | G#5:s B5:s A#5:s B5:s C#6:s A#5:s | F#5:q.~ |
      F#5:e E5:q~ | E5:s C#5:s D5:s E5:s F#5:s D5:s | G5:q.~ | G5:s E5:s F#5:s G5:s A5:s F#5:s | B5:q.~ | B5:s G5:s A5:s B5:s C6:s A5:s |
      D6:q.~ | D6:s B5:s C6:s D6:s E6:s C6:s | F6:s E6:s D6:s C6:s B5:s D6:s | E6:s D6:s C6:s B5:s A5:s C6:s | D6:q.~ | D6:e C6:s B5:s C6:e~ |
      C6:s C6:s B5:s A5:s G#5:s B5:s | E5:e E6:q~ | E6:s E6:s D6:s C6:s B5:s D6:s | G#5:e A5:e B5:e | E5:q.~ | E5:q.~ |
      E5:t A5:t G#5:t F#5:t E5:t A5:t G#5:t F#5:t E5:t D5:t C5:t B4:t | A4:t B4:t C5:t D5:t E5:t F#5:t G#5:t E5:t A5:t G5:t F5:t E5:t | F5:t E5:t D5:t C5:t E5:t D5:t C5:t B4:t D5:t C5:t B4:t A4:t | G#4:t A4:t B4:t C5:t D5:t C5:t B4:t A4:t G#4:t F#4:t E4:t D4:t | C4:t A3:t B3:t C4:t D4:t E4:t F#4:t G#4:t A4:t B4:t C5:t A4:t | G#4:t E4:t F#4:t G#4:t A4:t B4:t C5:t D5:t E5:t D5:t C5:t B4:t |
      C5:t A4:t B4:t C5:t D5:t E5:t F#5:t G#5:t A5:t E5:t F#5:t G#5:t | A5:t B5:t C6:t D6:t E6:t D6:t C6:t B5:t A5:t G5:t F5:t E5:t | F5:t E5:t D5:t E5:t F5:t G5:t A5:t G5:t F5:t E5:t D5:t C5:t | B4:t C5:t D5:t C5:t B4:t A4:t G#4:t F#4:t E4:t D4:t C4:t B3:t | A3:t C4:t B3:t A3:t E4:t D4:t C4:t B3:t A3:t B3:t C4:t D4:t | E4:t F#4:t G#4:t E4:t A4:t B4:t C5:t B4:t A4:t G4:t F4:t E4:t |
      D4:t F4:t E4:t D4:t A4:t G4:t F4:t E4:t D4:t E4:t F4:t G4:t | A4:t B4:t C#5:t A4:t D5:t E5:t F5:t E5:t D5:t C5:t B4:t A4:t | G3:t B3:t A3:t G3:t D4:t C4:t B3:t A3:t G3:t A3:t B3:t C4:t | D4:t E4:t F4:t D4:t G4:t A4:t B4:t A4:t G4:t F4:t E4:t D4:t | C4:t E4:t D4:t C4:t G4:t F4:t E4:t D4:t C4:t D4:t E4:t F4:t | G4:t A4:t B4:t G4:t C5:t D5:t E5:t D5:t C5:t B4:t A4:t G4:t |
      F4:t A4:t B4:t C5:t D5:t E5:t F5:t E5:t D5:t C5:t B4:t A4:t | G4:t B4:t C5:t D5:t E5:t F5:t G5:t F5:t E5:t D5:t C5:t B4:t | A4:t C5:t D5:t E5:t F5:t G5:t A5:t G5:t F5:t E5:t D5:t C5:t | B4:t D5:t E5:t F5:t G5:t A5:t B5:t A5:t G5:t F5:t E5:t D5:t | C5:e r:e r:e | D5:e r:e r:e |
      E5:e r:e r:e | r:e E5:s F5:s G5:e | F5:e E5:e D5:e | r:e D5:s E5:s F5:e | C5:e r:e r:e | D5:e r:e r:e |
      E5:e D5:e C5:e~ | C5:e C5:s D5:s E5:e | D5:e C5:e B4:e~ | B4:e B4:s C5:s D5:e | C5:e E4:e G4:e~ | G4:e F4:e A4:e~ |
      A4:e G4:e B4:e~ | B4:e A4:e C5:e~ | C5:e B4:e D5:e~ | D5:e C5:e E5:e~ | E5:e E5:e C5:e | A4:q.~ |
      A4:s A4:s A4:s F4:s F4:s D4:s | D4:s G4:s G4:s D4:s D4:s B3:s | G3:s G4:s C5:e r:s A4:s | B4:e r:s E4:s A4:e | r:s A4:s G4:s F4:s E4:s D4:s | E4:s F4:s D4:e. C4:s |
      C4:s D4:s E4:s F4:s G4:s C4:s | Bb3:s A3:s Bb3:s D4:s C4:s Bb3:s | A3:s G4:s F4:s E4:s D4:s C5:s | B4:s A4:s G4:s F4:s G4:s A4:s | B3:s A3:s G3:s A3:s B3:s C4:s | D4:s E4:s F4:s A4:s G4:s F4:s |
      E4:s G4:s C5:s G4:s E4:s C4:s | B3:s D4:s G4:s D4:s B3:s G3:s | E4:s G4:s C5:s D5:s E5:s G4:s | A3:s F#4:s C5:s E5:s D5:s C5:s | D5:s F#4:s B4:s C5:s D5:s F#4:s | G3:s E4:s B4:s D5:s C5:s B4:s |
      C5:s E5:s A5:s B5:s C6:s G5:s | F#5:s G5:s A5:s E5:s D5:s C5:s | B4:s D5:s G5:s D5:s B4:s G4:s | F#4:s A4:s D5:s A4:s F#4:s A4:s | G4:s A4:s B4:s C5:s D5:s G4:s | F4:s E4:s F4:s A4:s G4:s F4:s |
      E4:s D5:s C5:s B4:s A4:s G5:s | F#5:s E5:s D5:s C5:s D5:s E5:s | F#4:s E4:s D4:s E4:s F#4:s G4:s | A4:s B4:s C5:s E5:s D5:s C5:s | B4:s D5:s G5:s A5:s B5:s D5:s | E4:s C#5:s G5:s B5:s A5:s G5:s |
      A5:s C#5:s F#5:s G5:s A5:s C#5:s | D4:s B4:s F#5:s A5:s G5:s F#5:s | G5:s B4:s E5:s F#5:s G5:s D5:s | C#5:s D5:s E5:s B4:s A4:s G4:s | F#4:s D5:s D5:s A4:s A4:s F#4:s | F#4:s A4:s A4:s F#4:s F#4:s D4:s |
      D4:s C5:s C5:s A4:s A4:s F#4:s | F#4:s D4:s F#4:s A4:s D5:s C5:s | B4:s G4:s G4:s D4:s D4:s B3:s | B3:s D4:s D4:s B3:s B3:s G3:s | G3:s F4:s F4:s D4:s D4:s B3:s | B3:s G3:s B3:s D4:s G4:s F4:s |
      E4:s E5:s E5:s C5:s C5:s A4:s | A4:s D5:s D5:s B4:s B4:s G4:s | G4:s C5:s C5:s A4:s A4:s F#4:s | F#4:s B4:s B4:s G4:s G4:s E4:s | E4:s G4:s F#4:s G4:s A4:s B4:s | C5:s E5:s E5:s C5:s C5:s A4:s |
      A4:s F#4:s G4:s A4:s B4:s C5:s | D5:s F#5:s F#5:s D5:s D5:s B4:s | B4:s G4:s A4:s B4:s C5:s D5:s | E5:s G5:s G5:s E5:s E5:s C5:s | C5:s E5:s E5:s C5:s C5:s A4:s | A4:s C6:s C6:s A5:s A5:s F#5:s |
      F#5:s A5:s A5:s F#5:s F#5:s D5:s | D5:s F#5:s F#5:s D5:s D5:s F#5:s | G5:e r:e r:e | r:e G5:e A5:e | B5:e r:e r:e | r:e E5:e F#5:e |
      G5:e r:e r:e | r:e A5:e B5:e | C6:e r:e C#6:e | D6:e r:e F#5:e | G5:e r:e E5:e | C#5:e r:e D5:e |
      B4:e r:e C#5:e~ | C#5:e B4:s A#4:s B4:e~ | B4:s A4:s G4:s F#4:s G4:s E4:s | C#4:e B3:e D5:e~ | D5:e C#5:s B4:s A4:e~ | A4:e G4:e G5:e~ |
      G5:e F#5:s E5:s D5:e~ | D5:e G5:e F#5:e | E5:e D5:e C#5:e | B4:e F#4:e B4:e~ | B4:e E4:e A4:e~ | A4:e D4:e B4:e~ |
      B4:e F#5:e G5:e | C#5:e F#5:s E5:s D5:s C#5:s | B4:e G5:s F#5:s E5:s D5:s | C#5:s A#4:s B4:q~ | B4:s E5:s E5:s B4:s B4:s G#4:s | G#4:s B4:s B4:s G#4:s G#4:s E4:s |
      E4:s D5:s D5:s B4:s B4:s G#4:s | G#4:s E4:s G#4:s B4:s E5:s B4:s | G#4:s C#5:s C#5:s G#4:s G#4:s E#4:s | E#4:s G#4:s G#4:s E#4:s E#4:s C#4:s | C#4:s B4:s B4:s G#4:s G#4:s E#4:s | E#4:s C#4:s E#4:s G#4:s B4:s G#4:s |
      C#5:s F#5:s F#5:s C#5:s C#5:s A#4:s | A#4:s C#5:s C#5:s A#4:s A#4:s F#4:s | F#4:s E5:s E5:s C#5:s C#5:s A#4:s | A#4:s F#4:s A#4:s C#5:s F#5:s E5:s | D5:s F#5:s B5:s F#5:s D5:s B4:s | A#4:s C#5:s F#5:s C#5:s A#4:s F#4:s |
      B3:e r:e r:e | B4:e r:e r:e | A#4:e r:e r:e | C#5:e r:e r:e | D5:s F#5:s F#5:s D#5:s D#5:s B4:s | B4:s G#5:s G#5:s E#5:s E#5:s C#5:s |
      C#5:s A#5:s A#5:s F#5:s F#5:s D5:s | D5:s B5:s B5:s G5:s G5:s B5:s | B5:s E5:s E5:s A#5:s A#5:s B5:s | B5:s G5:s F#5:s E5:s D5:s C#5:s | B4:e D5:e B4:e | G4:q.~ |
      G4:s G5:s G5:s E5:s E5:s C#5:s | C#5:s F#5:s F#5:s C#5:s C#5:s A#4:s | B4:e r:s B4:s E5:e | r:s C#5:s D5:e r:s G4:s | C5:e r:s A#4:s B4:e | r:s C#5:s A#4:e. B4:s |
      B4:s F#4:s F#4:s D4:s D4:s B3:s | B3:q r:e | G5:e r:e r:e | A5:e r:e r:e | B5:e r:e r:e | r:e B5:s C6:s D6:e |
      C6:e B5:e A5:e | r:e A5:s B5:s C6:e | G5:e r:e r:e | A5:e r:e r:e | B5:e r:e r:e | r:e G5:s A5:s B5:e |
      A5:e G5:e F#5:e | r:e F#5:s G5:s A5:e | r:s B4:s C5:s D5:s E5:s F#5:s | G5:s B5:s B5:s G5:s G5:s E5:s | E5:s C#5:s D5:s E5:s F#5:s G5:s | A5:s C#6:s C#6:s A5:s A5:s F#5:s |
      F#5:s D5:s E5:s F#5:s G5:s A5:s | B5:s D6:s D6:s B5:s B5:s G5:s | G5:s B5:s B5:s G5:s G5:s E5:s | E5:s G5:s G5:s E5:s E5:s C#5:s | C#5:s E5:s E5:s C#5:s C#5:s A4:s | A4:s C#5:s C#5:s A4:s A4:s F#4:s |
      F#4:s A4:s D5:s A4:s F#4:s D4:s | C#4:s E4:s A4:s E4:s C#4:s A3:s | A5:q.~ | A5:q.~ | A5:q.~ | A5:q.~ |
      A5:s A5:s D6:s A5:s F#5:s D5:s | C#5:s E5:s A5:s E5:s C#5:s A4:s | A3:q.~ | A3:q.~ | A3:q.~ | A3:q.~ |
      A3:e r:e r:e | r:q. | r:s C5:s C5:s A4:s A4:s F#4:s | F#4:s D4:s D4:s D5:s D5:s D5:s | B4:s G4:s G4:s D4:s D4:s B3:s | B3:s D4:s D4:s B3:s B3:s G3:s |
      G3:q r:e | r:s G4:s A4:s B4:s C5:s D5:s | E5:s F5:s E5:s D5:s C5:s B4:s | A4:s D5:s D5:s B4:s B4:s G4:s | G4:s C5:s C5:s A4:s A4:s F#4:s | F#4:s B4:s B4:s G4:s G4:s E4:s |
      E4:s G4:s F#4:s G4:s A4:s B4:s | C5:s E5:s E5:s C5:s C5:s A4:s | A4:s F#4:s G4:s A4:s B4:s C5:s | D5:s F#5:s F#5:s D5:s D5:s B4:s | B4:s G4:s A4:s B4:s C5:s D5:s | E5:s G5:s G5:s E5:s E5:s C5:s |
      C5:s E5:s E5:s C5:s C5:s A4:s | A4:s C6:s C6:s A5:s A5:s F#5:s | F#5:s A5:s A5:s F#5:s F#5:s D5:s | D5:s F#5:s F#5:s D5:s D5:s C5:s | B4:s D5:s G5:s D5:s B4:s G4:s | F#4:s A4:s D5:s A4:s F#4:s D4:s |
      D6:q.~ | D6:q.~ | D6:q.~ | D6:q.~ | D6:s D6:s G6:s D6:s B5:s G5:s | F#5:s A5:s D6:s A5:s F#5:s D5:s |
      D4:q.~ | D4:q.~ | D4:q.~ | D4:q.~ | D4:s D5:s D5:s B4:s B4:s G4:s | G4:s E5:s E5:s C#5:s C#5:s A4:s |
      A4:s F#5:s F#5:s D#5:s D#5:s B4:s | B4:s G5:s G5:s E5:s E5:s G5:s | G5:s C5:s C5:s F#5:s F#5:s A4:s | B4:s E5:s D5:s C5:s B4:s A4:s | G4:e B4:e G4:e | E4:q.~ |
      E4:s E5:s E5:s C5:s C5:s A4:s | A4:s D5:s D5:s A4:s A4:s F#4:s | D4:s D5:s G5:e r:s E5:s | F#5:e r:s B4:s E5:e | r:s E5:s D5:s C5:s B4:s A4:s | B4:s C5:s A4:e. G4:s |
      G4:q r:e
    `,
  },
  {
    slug: "bach-brandenburg-1-menuet",
    title: "Brandenburg Concerto No. 1, Menuet",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1046",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [3, 4],
    bpm: 100,
    level: "Intermediate",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    // Violin I, with both repeats (Bach-Gesellschaft vol. 19, 1871, pp. 27-28).
    notes: `
      |: C5 Eb5 D5 | C5 Bb4:e A4:e Bb4 | C5 Eb5 D5 | C5:h F5 |
      Bb4 G4 A4 | Bb4 D5:h | Bb4 A4:e G4:e C5 | A4:h G4 |
      B4:e C5:e C5:q. B4:s C5:s | D5 C5:e B4:e C5 | F5:e G5:e D5:q. C5:e | C5:h. :|:
      G5 Bb5 A5 | G5 F5:e E5:e F5 | G5 Bb5 A5 | G5:h C6 |
      F5 D5 E5 | F5 A5:h | F5 E5:e D5:e G5 | E5:q. F5:e F5:e. E5:t F5:t |
      G5:e A5:e A5:q. G5:s A5:s | Bb5 A5:e G5:e C6 | F5:e G5:e E5:q. F5:e | F5:h. :|
    `,
  },
  {
    slug: "bach-brandenburg-4-presto",
    title: "Brandenburg Concerto No. 4, 3rd movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1049",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 160,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    // Solo violin; rests in bars 1-10 and 160-174 filled from viola, violin II, recorder I.
    notes: `
      D4:h G4:h~ | G4 F#4:e G4:e A4 G4:e F#4:e | G4 D4 E4 B3 | C4 A3 D4 A3 |
      A4:h D5:h~ | D5 C#5:e D5:e E5 D5:e C#5:e | D5 A4 B4 F#4 | G4 E4 A4 E4 |
      F#4 D4:e E4:e F#4 E4:e D4:e | E4 F#4:e G4:e A4 B4:e C5:e | D5:h G5:h~ | G5 F#5:e G5:e A5 G5:e F#5:e |
      G5 D5 E5 B4 | C5 A4 D5 A4 | B4 G4:e A4:e B4 C#5:e D5:e | E5 F#5 G5 A5 |
      F#5 A5 D5:h~ | D5:h C#5:h | D5 A4 D5:h~ | D5 C5:e B4:e C5 D5 |
      E5 B4 E5:h~ | E5 D5:e C5:e D5 E5:e F#5:e | G5:h F#5:h | E5:w |
      D5:h r:e D5:e C#5:e D5:e | E5:e D5:e E5:e F#5:e E5:e F#5:e G5:e A5:e |
      F#5 A5 D6:h~ | D6:h C6:h~ | C6:h B5:h | A5:w |
      G5:e A5:e F5:e G5:e E5:e F#5:e G5:e A5:e | D5:e C5:e D5:e E5:e D5:e E5:e F#5:e G5:e |
      C5:e B4:e C5:e D5:e C5:e E5:e D5:e C5:e | B4:e A4:e B4:e C5:e B4:e C5:e D5:e E5:e |
      A4:w~ | A4 G4:e F#4:e G4 A4:e B4:e | C5 A4:e B4:e C5 B4:e A4:e | B4:h r D5 |
      E5 F#5:e G5:e A5:h~ | A5 G5:h F#5 |
      G5:e D5:e B4:e G5:e D5:e B4:e G4:e D5:e | B4:e G4:e D4:e B4:e G4:e D4:e B3:e D4:e |
      G3:e B3:e C4:e D4:e E4:e F#4:e G4:e B3:e | A3:e C4:e D4:e E4:e F#4:e G4:e A4:e C4:e |
      B3:e D4:e E4:e F#4:e G4:e A4:e B4:e F4:e | E4:e G4:e A4:e B4:e C5:e E5:e D5:e C5:e |
      B4:e D5:e E5:e F#5:e G5:e A5:e B5:e D5:e | C#5:e B5:e G5:e E5:e C#5:e G5:e E5:e C#5:e |
      F#4:e C#5:e D5:e E5:e F#5:e G5:e A5:e C#5:e | B4:e A5:e F#5:e D5:e B4:e F#5:e D5:e B4:e |
      E4:e B4:e C#5:e D5:e E5:e F#5:e G5:e B4:e | A4:e G5:e E5:e C#5:e A4:e E5:e C#5:e A4:e |
      D4:e F#4:e G4:e A4:e B4:e C#5:e D5:e F#4:e | E4:e G4:e A4:e B4:e C#5:e D5:e E5:e G4:e |
      F#4:e A4:e B4:e C#5:e D5:e E5:e F#5:e C5:e | B4:e D5:e E5:e F#5:e G5:e B5:e A5:e G5:e |
      F#5:e A4:e B4:e C#5:e D5:e E5:e F#5:e A4:e | G#4:e F#5:e D5:e B4:e G#4:e D5:e B4:e G#4:e |
      C#4:e G#4:e A4:e B4:e C#5:e D5:e E5:e G#4:e | F#4:e E5:e C#5:e A4:e F#4:e C#5:e A4:e F#4:e |
      B3:e F#4:e G#4:e A4:e B4:e C#5:e D5:e F#4:e | E4:e D5:e B4:e G#4:e E4:e B4:e G#4:e E4:e |
      A3 E5 F#5 C#5 | D5 B4 E5 B4 | C#5 A4 D5:h~ | D5:h C#5:h |
      F#5:w | E5:w~ | E5:h D5:h~ | D5:h C5:h~ |
      C5:h B4:h | A4:w | G4:w | F#4:w |
      E4:h A4:h~ | A4:h G4:h~ | G4:h F#4:h | E4:w |
      D5:h G5:h~ | G5 F#5:e G5:e A5 G5:e F#5:e | G5 D5 E5 B4 | C5 A4 D5 A4 |
      B4 B5 C6 G5 | A5 F#5 B5 F#5 | G5 E5 A5:h~ | A5 G5:e A5:e F#5:q. E5:e |
      E5:e B4:e E5:e G5:e B5:e G5:e F#5:e E5:e | D#5:e F#5:e D#5:e B4:e F#4:e A4:e G4:e F#4:e |
      G4:e B4:e E5:e G5:e B5:e G5:e F#5:e E5:e | D#5:e F#5:e D#5:e B4:e F#4:e A4:e G4:e F#4:e |
      G4:e E4:e G4:e B4:e E5:e G5:e B5:e D5:e | C#5:e E5:e C#5:e A4:e E4:e G4:e F#4:e E4:e |
      F#4:e D4:e F#4:e A4:e D5:e F#5:e A5:e D5:e | C#5:e E5:e C#5:e A4:e E4:e G4:e F#4:e E4:e |
      F#4:e A4:e F#4:e D4:e A4:s G4:s F#4:s E4:s D4:e A4:e |
      C4:e A4:e F#4:e C4:e A4:s G4:s F#4:s E4:s D4:s C4:s B3:s A3:s |
      B3:e D5:e B4:e G4:e D5:s C5:s B4:s A4:s G4:e D5:e | F4:e D5:e B4:e F4:e D5:s C5:s B4:s A4:s G4:s F4:s E4:s D4:s |
      E4:e B4:e G#4:e E4:e B4:s A4:s G#4:s F#4:s E4:e B4:e |
      D4:e B4:e G#4:e D4:e B4:s A4:s G#4:s F#4:s E4:s D4:s C4:s B3:s |
      C4:s E4:s F#4:s G#4:s A4:s B4:s C5:s D5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s |
      F#4:s E4:s D#4:s E4:s F#4:s G4:s A4:s B4:s C#5:s D#5:s E5:s F#5:s E5:s D#5:s C#5:s B4:s |
      G5:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s F#5:s E5:s D5:s C5:s B4:s |
      A4:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:s G5:s F#5:s E5:s D5:s C5:s |
      B4:s D5:s E5:s F#5:s G5:s A5:s B5:s C6:s D6:s C6:s B5:s A5:s G5:s F#5:s E5:s D5:s |
      E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s D6:s E5:s D6:s E5:s D6:s E5:s D6:s |
      E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s C6:s E5:s C6:s E5:s C6:s E5:s C6:s |
      D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s C6:s D5:s C6:s D5:s C6:s D5:s C6:s |
      D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s B5:s D5:s B5:s D5:s B5:s D5:s B5:s |
      C5:s E5:s C5:s E5:s C5:s E5:s C5:s E5:s C5:s B5:s C5:s B5:s C5:s B5:s C5:s B5:s |
      C5:s E5:s C5:s E5:s C5:s E5:s C5:s E5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
      B4:s E5:s B4:s E5:s B4:s E5:s B4:s E5:s B4:s A5:s B4:s A5:s B4:s A5:s B4:s A5:s |
      B4:s E5:s B4:s E5:s B4:s E5:s B4:s E5:s B4:s G5:s B4:s G5:s B4:s G5:s B4:s G5:s |
      A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s G5:s A4:s G5:s A4:s G5:s A4:s G5:s |
      A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s F#5:s A4:s F#5:s A4:s F#5:s A4:s F#5:s |
      G4:s A4:s G4:s A4:s G4:s A4:s G4:s A4:s G4:s F#5:s G4:s F#5:s G4:s F#5:s G4:s F#5:s |
      G4:s A4:s G4:s A4:s G4:s A4:s G4:s A4:s G4:s E5:s G4:s E5:s G4:s E5:s G4:s E5:s |
      F#4:s A4:s F#4:s A4:s F#4:s A4:s F#4:s A4:s F#4:s E5:s F#4:s E5:s F#4:s E5:s F#4:s E5:s |
      F#4:s A4:s F#4:s A4:s F#4:s A4:s F#4:s A4:s F#4:s D#5:s F#4:s D#5:s F#4:s D#5:s F#4:s D#5:s |
      E4:e B5:e G#5:e E5:e F5:e D5:e B4:e D5:e | C5:e A5:e E5:e C5:e E5:e C5:e G4:e Bb4:e |
      A4:e F5:e C5:e A4:e C5:e A4:e E4:e G4:e | F4:e A3:e C4:e F4:e A4:e C5:e A4:e F4:e |
      D#4:e F#4:e A4:e C5:e F#5:e B4:e C5:e A4:e | G4:e E4:e G4:e B4:e D#5:e E5:e G5:e A#5:e |
      B5 E5 B4 D#5 | E5 B4 E5:h~ | E5 D#5:e E5:e F#5 E5:e D#5:e | E5 B4 C5 G4 |
      A4 F#4 B4 F#4 | G4:e A4:e B4:e C#5:e D5:e C#5:e D5:e B4:e |
      C#5:e B4:e C#5:e D5:e E5:e D5:e E5:e C#5:e | D5:e E5:e D5:e C#5:e B4 B5~ |
      B5 C#6:e B5:e A#5:e B5:e G#5:e A#5:e | B5:e C6:e B5:e A5:e G5:e F#5:e E5:e D5:e |
      C5:e B4:e A4:e G4:e F#4:e G4:e A4:e B4:e | G4:e A4:e B4:e G4:e E4:h |
      F#5:w | G#5:h A5:h~ | A5:h G5:h~ | G5:h F#5:h |
      E5:w | E#5:h F#5:h~ | F#5:h E5:h~ | E5:h D5:h |
      C#5:w~ | C#5:h B4 D5 | G#4 D5 C#5 B4 | A#4 B4 C#5:h~ |
      C#5:h B4:h~ | B4:h A#4:h |
      B4:e B5:e F#5:e D5:e B4:e F#5:e D5:e B4:e | E4 B5 E5 G#5 |
      A4:e A5:e E5:e C5:e A4:e E5:e C5:e A4:e | D4 A5 D5 F#5 |
      G4:e G5:e D5:e B4:e G4:e D5:e B4:e G4:e | E4:e E5:e B4:e G4:e E4:e B4:e G4:e E4:e |
      C#4:e A4:e E4:e C#4:e A3 A5 | F#5 D5 r:h | G5:e E5:e F#5:e G5:e A5 G5:e F#5:e | G5 D5 E5 B4 |
      C5:e A4:e B4:e C5:e D5:e C5:e B4:e A4:e | B4:e G5:e A5:e B5:e C6:h~ |
      C6:e A5:e B5:e C6:e D6 C6:e B5:e | C6 G5 A5 E5 |
      F5:e D5:e E5:e F5:e G5:e A5:e G5:e F5:e | E5:e G5:e F5:e E5:e D5:e F5:e E5:e D5:e |
      C5:e B4:e A4:e B4:e C5:e B4:e C5:e A4:e | B4:h~ B4:e C5:e D5:e E5:e |
      A4:h~ A4:e B4:e C5:e D5:e | G4:h G5:h~ |
      G5:e F5:e E5:e G5:e F5:e E5:e D5:e C5:e | B4 G5 C5:e D5:e E5:e C5:e |
      A4:e B4:e C5:e D5:e B4:q. C5:e | C5:h C6:h~ | C6 B5:e C6:e D6 C6:e B5:e | C6 G5 A5 E5 |
      F5 D5 G5 D5 | E5:e E4:e F4:e G4:e A4:e B4:e C5:e E4:e |
      D4:e F4:e G4:e A4:e B4:e C5:e D5:e F4:e | E4:e G4:e A4:e B4:e C5:e D5:e E5:e Bb4:e |
      A4:e C5:e D5:e E5:e F5:e A5:e G5:e F5:e | E5:e G4:e A4:e B4:e C5:e D5:e E5:e G4:e |
      F#4:e E5:e C5:e A4:e F#4:e C5:e A4:e F#4:e | B3:e F#4:e G4:e A4:e B4:e C5:e D5:e F#4:e |
      E4:e D5:e B4:e G4:e E4:e B4:e G4:e E4:e | A3:e E4:e F#4:e G4:e A4:e B4:e C5:e E4:e |
      D4:e C5:e A4:e F#4:e D4:e A4:e F#4:e D4:e | D5:h G5:h~ |
      G5 F#5:e G5:e A5 G5:e F#5:e | G5 D5 E5 B4 | C5 A4 D5 A4 |
      B4:e B3:e C4:e D4:e E4:e F#4:e G4:e B3:e | A3:e C4:e D4:e E4:e F#4:e G4:e A4:e C4:e |
      B3:e D4:e E4:e F#4:e G4:e A4:e B4:e F4:e | E4:e G4:e A4:e B4:e C5:e E5:e D5:e C5:e |
      B4:e D5:e E5:e F#5:e G5:e A5:e B5:e D5:e | C#5:e B5:e G5:e E5:e C#5:e G5:e E5:e C#5:e |
      F#4:e C#5:e D5:e E5:e F#5:e G5:e A5:e C#5:e | B4:e A5:e F#5:e D5:e B4:e F#5:e D5:e B4:e |
      E4:e B4:e C#5:e D5:e E5:e F#5:e G5:e B4:e | A4:e G5:e E5:e C#5:e A4:e E5:e C#5:e A4:e |
      D4 A5 B5 F#5 | G5 E5 A5 E5 | F#5 D5 G5:h~ | G5:h F#5:h |
      B5:w | A5:w~ | A5:h G5:h~ | G5:h F#5:h~ |
      F#5:h E5:h | D5:w | C5:w | B4:w |
      A4:h D5:h~ | D5:h C5:h~ | C5:h B4:h | A4:w |
      G4:e G5:e D5:e B4:e G4:e D5:e B4:e G4:e | D4:e G4:e D4:e B3:e G3:h |
      r:e C6:e G5:e E5:e C5:e G5:e E5:e C5:e | G4:e C5:e G4:e E4:e C4:h |
      r:e C6:e A5:e F#5:e D5:e A5:e F#5:e D5:e | A4:e D5:e A4:e F#4:e D4:h |
      D5:h G5:h~ | G5 F#5:e G5:e A5 G5:e F#5:e | G5 D5 E5 B4 | C5 A4 D5 A4 |
      B4:h C#5:h | r C#5:e D5:e E5 D5:e C#5:e | D5:h B4:h | r B4:e C5:e D5 C5:e B4:e |
      C5:h G#5:h | r G#5:e A5:e B5 A5:e G#5:e | A5 F#5:e G5:e A5 G5:e F#5:e |
      G5:e F5:e E5:e D5:e C5:e D5:e E5:e C5:e | A4 D5~ D5:e C5:e D5:e B4:e |
      C5:e B4:e A4:e B4:e C5:e B4:e C5:e A4:e | B4:h r G5 |
      A5:e B5:e A5:e B5:e C6:e D6:e B5:e C6:e | D6 F#5 G5:h~ |
      G5:e A5:e F#5:e G5:e A5:e G5:e A5:e F#5:e | G5:q. A5:e F#5:q. G5:e |
      G5:w |
    `,
  },
  {
    slug: "bach-brandenburg-3-allegro",
    title: "Brandenburg Concerto No. 3, 1st movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1048",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 104,
    pickup: 0.5,
    level: "Advanced",
    source: "https://www.digitale-sammlungen.de/en/view/bsb11131972",
    // Violin I, complete; eighth rest added to fill the final bar.
    notes: `
      G4:s F#4:s | G4:e D4:s C4:s D4:e G4:s F#4:s G4:e B3:s A3:s B3:e G4:s F#4:s | G4:e G3:s A3:s B3:e C#4:e D4:s C#4:s D4:s E4:s D4:s F#4:s D4:s G4:s | D4:s C#4:s D4:s E4:s D4:s A4:s D4:s B4:s D4:s C#4:s D4:s E4:s D4:s C5:s D4:s D5:s | B4:e A4:s G4:s A4:e G4:s F#4:s G4:e F#4:s E4:s D4:s G4:s D4:s G4:s |
      E4:e D4:s C4:s B3:s G4:s B3:s G4:s C4:e B3:s A3:s G3:s G4:s A3:s G4:s | B3:s G4:s C#4:s G4:s D4:s F#4:s D4:s G4:s D4:s A4:s D4:s B4:s D4:s C5:s D4:s D5:s | B4:e A4:s G4:s D4:e F#4:e G4:e F#4:s E4:s D4:s C4:s B3:s A3:s | B3:e A3:s G3:s D4:e D4:e G3:q r:e G5:s F#5:s |
      G5:e D5:s C5:s D5:e r:e r:h | r:e D5:e G5:s B5:s A5:s G5:s F#5:s A5:s D5:s E5:s F#5:s G5:s A5:s G5:s | F#5:e D6:e r:e C#6:e D6:e A5:e D5:e E5:e | F#5:e E5:s D5:s E5:e D5:s C#5:s D5:e C#5:s B4:s A4:s D5:s A4:s D5:s |
      B4:e A4:s G4:s F#4:s D5:s F#4:s D5:s G4:e F#4:s E4:s D4:s D5:s E4:s D5:s | F#4:s D5:s G#4:s D5:s A4:s C#5:s A4:s D5:s A4:s E5:s A4:s F#5:s A4:s G5:s A4:s A5:s | F#5:e E5:s D5:s A4:e C#5:e D5:q r:e G5:s F#5:s | G5:e D5:s C5:s D5:e r:e r:h |
      r:e B4:s C5:s D5:e E5:e A4:e D6:s C#6:s D6:e r:e | r:e D6:s C#6:s D6:e r:e r:e D6:s C#6:s D6:e r:e | r:e D5:e F#5:e A5:e F#5:e D5:e F#5:e A5:e | F#5:e A4:e D5:s F#5:s E5:s D5:s C#5:q r:e C#5:e |
      B4:q r:e E5:e D5:s F#5:s B4:s C#5:s D5:s E5:s F#5:s G5:s | A5:e A5:e A5:e G5:s F#5:s G5:e G5:e G5:e F#5:s E5:s | F#5:e E5:s D5:s A4:e C#5:e D5:s C#5:s D5:s E5:s D5:s F#5:s D5:s G5:s | D5:s C#5:s D5:s E5:s D5:s A5:s D5:s B5:s F#5:s E5:s F#5:s G5:s F#5:s A4:s G5:s B4:s |
      F#5:s E5:s F#5:s G5:s F#5:s C5:s G5:s B4:s A4:s G4:s A4:s B4:s A4:s G5:s A4:s F#5:s | G5:q r:e G4:s F#4:s G4:e r:e r:e G4:s F#4:s | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e D4:e C4:s G4:s A4:s B4:s C5:e r:e |
      r:e C6:s B5:s C6:e C6:e C6:e B5:s A5:s B5:e B5:e | Bb5:e A5:s G5:s A5:s G5:s F5:s E5:s D5:s B4:s G4:s A4:s B4:s C5:s D5:s E5:s | F5:s G5:t F5:t E5:t F5:t G5:s D5:e. C5:s C5:s B4:s C5:s D5:s C5:s E5:s D5:s F5:s | E5:s D5:s E5:s F5:s E5:s G5:s F5:s A5:s G5:s F5:s G5:s A5:s G5:s A5:s G5:s F5:s |
      E5:s F5:s E5:s D5:s C5:s E5:s D5:s C5:s B4:e G4:e r:e G3:e | B3:e D4:e B3:e G3:e B3:e D4:e B3:e G3:e | D4:e D4:s D4:s D4:e r:e r:e D5:s C#5:s D5:e r:e | r:e D5:s C#5:s D5:e r:e r:e C5:s B4:s C5:e B4:s A4:s |
      D5:e C5:s B4:s C5:e B4:s A4:s B4:e G4:e r:e D4:e | B3:e G3:e r:q r:e D5:s C5:s B4:e G5:s F#5:s | G5:e D5:s C5:s D5:e r:e r:q r:e G5:s F#5:s | G5:e G4:s A4:s B4:e C#5:e D5:s C#5:s D5:s E5:s D5:s F#5:s D5:s G5:s |
      D5:s C#5:s D5:s E5:s D5:s A5:s D5:s B5:s D5:s C#5:s D5:s E5:s D5:s C6:s D5:s D6:s | B5:e A5:s G5:s A5:e G5:s F#5:s G5:e F#5:s E5:s D5:s G5:s D5:s G5:s | E5:e D5:s C5:s B4:s G5:s B4:s G5:s C5:e B4:s A4:s G4:s G5:s A4:s G5:s | B4:s G5:s C#5:s G5:s D5:s F#5:s D5:s G5:s D5:s A5:s D5:s B5:s D5:s C6:s D5:s D6:s |
      B5:e A5:s G5:s D5:e F#5:e G5:e F#5:s E5:s D5:s C5:s B4:s A4:s | B4:e A4:s G4:s D5:e D4:e G4:q r:s G4:s D4:s E4:s | F4:s E4:s F4:s D5:s B4:s F4:s D4:s G3:s F4:s E4:s F4:s D5:s B4:s F4:s D4:s G3:s | E4:s D4:s E4:s C5:s G4:s E4:s C4:s G3:s E4:s D4:s E4:s C5:s G4:s E4:s C4:s G3:s |
      F#4:s E4:s F#4:s C5:s A4:s F#4:s C4:s A3:s F#4:s E4:s F#4:s C5:s A4:s F#4:s C4:s A3:s | B3:s D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:e D4:e r:q | F#5:s E5:s F#5:e r:q A5:s G5:s A5:e r:q | D#5:s C#5:s D#5:e r:q D#5:s C#5:s D#5:e r:q |
      F#5:s E5:s F#5:e r:q F#5:s E5:s F#5:e r:e E5:s D#5:s | E5:e B4:s A4:s B4:e r:e r:h | r:e E4:s F#4:s G4:e A4:e B4:e D#5:s C#5:s D#5:e F#5:s E5:s | F#5:e r:e r:q r:e D#4:s C#4:s D#4:e B5:e |
      G5:e F#5:s E5:s F#5:e E5:s D#5:s C6:e. B5:s A5:s G5:s F#5:s E5:s | B5:e A5:s G5:s F#5:e E5:s D#5:s E5:e E5:s D#5:s E5:e r:e | r:e E5:s D#5:s E5:e r:e r:e E5:s D#5:s E5:e r:e | r:e E5:s F#5:s G5:s F#5:s E5:s D5:s C#5:s E5:s A4:s B4:s C#5:s D5:s E5:s D5:s |
      C#5:e A5:e r:e G#5:e A5:e E5:e A4:e B4:e | C#5:s D5:s E5:s D5:s C#5:s E5:s A5:s G5:s F#5:e D6:s C#6:s D6:e r:e | r:e D6:s C#6:s D6:e r:e r:e D6:s C#6:s D6:e r:e | r:q r:e D5:e B4:s D5:s G4:s A4:s B4:s C5:s D5:s C5:s |
      B4:e G5:s F#5:s G5:e r:e r:q r:e G5:s F#5:s | G5:e D5:s C5:s D5:e r:e r:h | C#6:s B5:s C#6:e r:q C#6:s B5:s C#6:e r:q | A#5:s G#5:s A#5:e r:q A#5:s G#5:s A#5:e r:q |
      C#6:s B5:s C#6:e r:q A#5:s G#5:s A#5:e r:e B5:s A#5:s | B5:e F#5:s E5:s F#5:e B5:s A#5:s B5:e D5:s C#5:s D5:e B5:s A#5:s | B5:e B4:s C#5:s D5:e E5:e F#5:s E5:s F#5:s G5:s F#5:s E5:s D5:s C#5:s | D5:s E5:s D5:s E5:s E5:e. D5:t E5:t F#5:e B5:s A#5:s B5:e F#5:s E5:s |
      D5:e C#5:s B4:s C#5:e B4:s A#4:s G5:e. F#5:s E5:s D5:s C#5:s B4:s | F#5:e. G5:s C#5:e. B4:s B4:q r:q | r:h r:e D5:s C#5:s D5:e F#5:s E5:s | F#5:e F#5:e F#5:e E5:s D5:s E5:e E5:e E5:e D5:s C#5:s |
      D5:e. C#5:s C#5:e. B4:s B4:q r:q | G4:q B4:q D5:q r:e D5:e | B4:e D5:e G5:s B5:s A5:s G5:s F#5:s G5:s A5:s G5:s F#5:s E5:s D5:s C#5:s | D5:e A4:s G4:s A4:e D5:s C#5:s D5:e F#4:s E4:s F#4:e D5:s C#5:s |
      D5:e D4:s E4:s F#4:e G#4:e A4:q r:e C#5:e | D5:s C#5:s D5:s E5:s D5:s F#5:s C#5:s E5:s D5:s E5:s F#5:s E5:s D5:s C5:s B4:s A4:s | B4:s A4:s B4:s C5:s B4:s D5:s A4:s C5:s B4:s C5:s D5:s C5:s B4:s A4:s G4:s F#4:s | G4:s F#4:s G4:s A4:s G4:s B4:s F#4:s A4:s G4:s A4:s B4:s A4:s G4:s F#4:s E4:s D4:s |
      E4:s G4:s F#4:s A4:s G4:s B4:s A4:s G4:s F#4:s G4:s A4:s B4:s C5:s D5:s C5:s D5:s | B4:s G5:s F#5:s E5:s D5:s C5:s B4:s A4:s G4:s E4:s D4:s C4:s B3:s A3:s G3:s A3:s | B3:s C4:s B3:s A3:s G3:e G5:e F#5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s D5:s | F5:s D5:s F5:s D5:s F5:s D5:s F5:s D5:s E5:s C5:s E5:s C5:s E5:s C5:s E5:s C5:s |
      E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s D#5:s B4:s D#5:s B4:s D#5:s B4:s D#5:s B4:s | D5:s B4:s D5:s B4:s D5:s B4:s D5:s B4:s C5:s A4:s C5:s A4:s C5:s A4:s C5:s A4:s | Bb4:s A4:s Bb4:s F5:s D5:s Bb4:s F4:s D4:s Bb4:s A4:s Bb4:s F5:s D5:s Bb4:s F4:s D4:s | C5:s B4:s C5:s F#5:s C5:s A4:s F#4:s D#4:s C5:s B4:s C5:s F#5:s C5:s A4:s F#4:s D#4:s |
      D5:s C5:s D5:s G#5:s D5:s B4:s G#4:s E4:s D5:s C5:s D5:s G#5:s D5:s B4:s G#4:s E4:s | C5:s B4:s C5:s A5:s F#5:s C5:s A4:s D#4:s C5:s B4:s C5:s A5:s F#5:s C5:s A4:s D#4:s | B4:s A4:s B4:s A5:s F5:s D5:s B4:s E4:s B4:s A4:s B4:s A5:s F5:s D5:s B4:s E4:s | B4:s A4:s B4:s G#5:s D5:s B4:s G#4:s E4:s B4:s A4:s B4:s G#5:s D5:s B4:s E4:s G#5:s |
      A5:e F5:s E5:s F5:e r:e r:q r:e C6:e | B5:e E5:s D5:s E5:e r:e r:q r:e B5:e | A5:e D5:s C#5:s D5:e r:e r:q r:e A5:e | G#5:e D5:s C5:s D5:e B4:s A4:s B4:e G#4:s F#4:s G#4:e E5:e |
      A4:e. B4:s B4:e. A4:s A4:q r:e A3:e | C4:e E4:e C4:e A3:e C4:e E4:e C4:e A3:e | E4:e E4:s E4:s E4:e r:e E5:s D#5:s E5:s F#5:s E5:s G5:s F#5:s A5:s | G5:s F#5:s G5:s A5:s G5:s B5:s A5:s C6:s B5:s A5:s B5:s C6:s B5:s C6:s B5:s A5:s |
      G5:s A5:s G5:s F#5:s E5:s G5:s F#5:s E5:s D#5:e B4:e r:e G5:s F#5:s | G5:e D5:s C5:s D5:e G5:s F#5:s G5:e B4:s A4:s B4:e G5:s F#5:s | G5:e G4:s A4:s B4:e C#5:e D5:e D4:e r:q | F#5:s E5:s F#5:e r:q F#5:s E5:s F#5:e r:q |
      F5:s E5:s F5:s D6:s B5:s F5:s D5:s G4:s F5:s E5:s F5:s D6:s B5:s F5:s D5:s G4:s | E5:s F5:s E5:e r:q E5:s F5:s E5:e r:q | E5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e | A5:e A5:e A5:e A5:e A5:e A5:e A5:e A5:e |
      Ab5:e Ab5:e Ab5:e Ab5:e Ab5:e Ab5:e Ab5:e Ab5:e | G5:s F#5:s G5:e r:q G5:s F#5:s G5:e r:q | G5:s F#5:s G5:e r:q G5:s F#5:s G5:e r:q | G5:s F#5:s G5:e r:q G5:s F#5:s G5:e r:q |
      G5:s F#5:s G5:e r:q G5:s F#5:s G5:e r:q | F#5:s G5:s F#5:e r:q F#5:s G5:s F#5:e r:q | G5:e Eb5:s D5:s Eb5:e r:e r:q r:e Bb5:e | A5:e D5:s C#5:s D5:e r:e r:q r:e A5:e |
      G5:e C5:s B4:s C5:e r:e r:q r:e G5:e | F#5:e A5:s G5:s A5:e r:e r:e C6:s Bb5:s C6:e r:e | r:e Eb6:s D6:s Eb6:e r:e r:e D6:s C6:s D6:e r:e | r:e C6:s Bb5:s C6:e r:e r:e A5:s G5:s F#5:e D5:e |
      Eb5:e. D5:s C5:s Bb4:s A4:s G4:s D5:e C5:s Bb4:s A4:e G4:s F#4:s | G4:e D4:s C4:s D4:e G4:s F#4:s G4:e B3:s A3:s B3:e G4:s F#4:s | G4:e G3:s A3:s B3:e C#4:e D4:s C#4:s D4:s E4:s D4:s F#4:s D4:s G4:s | D4:s C#4:s D4:s E4:s D4:s A4:s D4:s B4:s D4:s C#4:s D4:s E4:s D4:s C5:s D4:s D5:s |
      B4:e A4:s G4:s A4:e G4:s F#4:s G4:e F#4:s E4:s D4:s G4:s D4:s G4:s | E4:e D4:s C4:s B3:s G4:s B3:s G4:s C4:e B3:s A3:s G3:s G4:s A3:s G4:s | B3:s G4:s C#4:s G4:s D4:s F#4:s D4:s G4:s D4:s A4:s D4:s B4:s D4:s C5:s D4:s D5:s | B4:e A4:s G4:s D4:e F#4:e G4:e r:e r:q |
      r:h r:e B4:s A4:s B4:e D5:s C5:s | D5:e G5:s F#5:s G5:e B5:s A5:s B5:e A5:s G5:s F#5:s E5:s D5:s C5:s | B4:s D5:s C5:s B4:s A4:s G4:s F#4:s E4:s D4:s G4:s F#4:s E4:s D4:s C4:s B3:s A3:s | B3:e A3:s G3:s D4:e D4:e G3:q. r:e
    `,
  },
  {
    slug: "bach-brandenburg-3-finale",
    title: "Brandenburg Concerto No. 3, 3rd movement",
    composer: "Johann Sebastian Bach (1685–1750), BWV 1048",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [12, 8],
    bpm: 108,
    level: "Advanced",
    source: "https://www.digitale-sammlungen.de/en/view/bsb11131972",
    // Violin I, complete.
    notes: `
      G4:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s D5:s C5:s B4:s A4:s B4:e D5:e G5:e F#5:s G5:s F#5:s E5:s D5:s C5:s | B4:e G4:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e | B5:s C6:s B5:s A5:s G5:s F#5:s E5:s D5:s E5:s F#5:s G5:s E5:s A5:s B5:s A5:s G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s F#5:s D5:s | G5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s C#5:s D5:s E5:s C#5:s D5:e F#5:e A5:e C#5:e E5:e A5:e |
      D5:e F#5:e A5:e A4:e E5:e A5:e D5:s C#5:s D5:s E5:s F#5:s G5:s A5:s B5:s A5:s G5:s F#5:s E5:s | D5:e F#5:e A4:e E5:e G5:e A4:e F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e | E5:e E5:e E5:e E5:e E5:e E5:e D5:e D5:e D5:e D5:e D5:e D5:e | C#5:s E5:s A4:s E5:s C#5:s E5:s D5:s F#5:s A4:s F#5:s D5:s F#5:s E5:s G5:s A4:s G5:s E5:s G5:s F#5:s A5:s A4:s A5:s F#5:s A5:s |
      G5:s C#5:s G5:s C#5:s G5:s C#5:s F#5:s D5:s F#5:s D5:s F#5:s D5:s E5:s A4:s E5:s A4:s E5:s A4:s D5:s A4:s D5:s A4:s D5:s A4:s | C#5:e A4:e A4:e A4:e A4:e A4:e A5:s C6:s D5:s C6:s A5:s C6:s A5:s C6:s D5:s C6:s A5:s C6:s | B5:s C6:s D6:s C6:s B5:s A5:s G5:s A5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s D5:s C#5:s B4:s | A4:s B4:s A4:s G4:s F#4:s G4:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s B4:s A4:s G4:s F#4:s E4:s D4:q. :|:
      D4:e F#4:e A4:e C#4:e E4:e A4:e D4:e F#4:e A4:e A3:e E4:e A4:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | E5:s F#5:s G5:s E5:s D#5:s E5:s C5:s E5:s G5:s E5:s D#5:s E5:s B4:s E5:t F#5:t G5:s E5:s D#5:s E5:s A4:s E5:s G5:s E5:s D#5:s E5:s | B4:s E5:t F#5:t G5:s E5:s D#5:s E5:s C5:s E5:s G5:s E5:s D#5:s E5:s B4:s E5:t F#5:t G5:s E5:s B4:s D#5:s E5:s C5:s B4:s A4:s G4:s F#4:s |
      E4:s D#4:s E4:s F#4:s G4:s A4:s B4:s C5:s B4:s A4:s G4:s F#4:s G4:e B4:e E5:e D#5:s E5:s D#5:s C#5:s B4:s A4:s | G4:e E4:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e | G5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s C#5:s D5:s E5:s C#5:s F#5:s G5:s F#5:s E5:s D5:s C#5:s B4:s A#4:s B4:s C#5:s D5:s B4:s | E5:s F#5:s E5:s D5:s C#5:s B4:s A#4:s G#4:s A#4:s B4:s C#5:s A#4:s B4:e D5:e F#5:e A#4:e C#5:e F#5:e |
      B4:e D5:e F#5:e F#4:e C#5:e F#5:e B4:s A#4:s B4:s C#5:s D5:s E5:s F#5:s G5:s F#5:s E5:s D5:s C#5:s | B4:e D5:e F#4:e C#5:e E5:e F#4:e D5:e D5:e D5:e D5:e D5:e D5:e | C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e B4:e B4:e B4:e B4:e B4:e B4:e | A#4:s C#5:s F#4:s C#5:s A#4:s C#5:s B4:s D5:s F#4:s D5:s B4:s D5:s C#5:s E5:s F#4:s E5:s C#5:s E5:s D5:s F#5:s F#4:s F#5:s D5:s F#5:s |
      E5:s A#4:s E5:s A#4:s E5:s A#4:s D5:s B4:s D5:s B4:s D5:s B4:s C#5:s F#4:s C#5:s F#4:s C#5:s F#4:s B4:s F#4:s B4:s F#4:s B4:s F#4:s | A#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#5:s A5:s B4:s A5:s F#5:s A5:s F#5:s A5:s B4:s A5:s F#5:s A5:s | G5:s A5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s D5:s C#5:s B4:s A#4:s B4:s C#5:s B4:s A#4:s G#4:s | F#4:s G4:s F#4:s E4:s D4:s E4:s C#4:s D4:s E4:s F#4:s G#4:s A#4:s B4:s G4:s F#4:s E4:s D4:s C#4:s B3:s C#4:s D4:s E4:s F#4:s G4:s |
      A4:e A4:e A4:e A4:e A4:e A4:e A4:s C5:s B4:s A4:s G4:s F#4:s G4:s F#4:s E4:s F#4:s G4:s A4:s | B4:s C5:s D5:s C5:s B4:s A4:s G#4:s A4:s B4:s A4:s G#4:s F#4:s E4:s G#4:s A4:s B4:s C5:s D5:s E5:s D5:s C5:s B4:s C5:s A4:s | F5:e F5:e F5:e F5:s G4:s B4:s D5:s B4:s G4:s E5:e E5:e E5:e E5:s F4:s A4:s C5:s A4:s F4:s | G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e |
      G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e | C5:s Eb5:s A4:s Eb5:s C5:s B4:s C5:s Eb5:s A4:s Eb5:s C5:s Eb5:s G4:e B4:e D5:e B4:e D5:e G5:e | C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e | C4:e C4:e C4:e C4:e C4:e C4:e E4:e G4:e D4:e E4:e C4:e G3:e |
      C4:e E4:e G4:e B3:e D4:e G4:e C4:e E4:e G4:e G3:e D4:e G4:e | C4:s B3:s C4:s D4:s E4:s F4:s G4:s A4:s G4:s F4:s E4:s D4:s C4:e E4:e G4:e D5:e F5:e G4:e | E5:e E5:e E5:e E5:e E5:e E5:e D5:e D5:e D5:e D5:e D5:e D5:e | C5:e C5:e C5:e C5:e C5:e C5:e B4:s A4:s G4:s A4:s B4:s C5:s D5:s E5:s D5:s C5:s B4:s A4:s |
      B4:e D5:e G5:e F#5:s G5:s F#5:s E5:s D5:s C5:s B4:e G4:e D5:e D5:e D5:e D5:e | D5:e D5:e D5:e D5:e D5:e D5:e B5:s C6:s B5:s A5:s G5:s F#5:s E5:s D5:s E5:s F#5:s G5:s E5:s | A5:s B5:s A5:s G5:s F#5:s E5:s D5:s C5:s D5:s E5:s F#5:s D5:s G5:s A5:s G5:s F#5:s E5:s D5:s C5:s B4:s C5:s D5:s E5:s B4:s | C5:e A4:e F#4:e D5:e B4:e G4:e C5:e A4:e F#4:e B4:e G4:e D4:e |
      A4:e F#4:e D4:e B4:e G4:e D4:e F#5:s A5:s D5:s A5:s F#5:s A5:s G5:s B5:s D5:s B5:s G5:s B5:s | F#5:e D4:e D4:e D4:e D4:e D4:e D5:s F5:s G4:s F5:s D5:s F5:s D5:s F5:s G4:s F5:s D5:s F5:s | E5:s F5:s G5:s F5:s E5:s D5:s C5:s D5:s E5:s D5:s C5:s B4:s A4:s B4:s C5:s B4:s A4:s G4:s F#4:s G4:s A4:s G4:s F#4:s E4:s | D4:s E4:s D4:s C4:s B3:s C4:s A3:s B3:s C4:s D4:s E4:s F#4:s G4:s B4:s D5:s G4:s B4:s D5:s G5:s D5:s B4:s G4:s G3:e :|
    `,
  },
  {
    slug: "greensleeves",
    title: "Greensleeves",
    composer: "Traditional (English)",
    genre: "folk",
    key: "A minor",
    fifths: 0,
    time: [6, 8],
    bpm: 120,
    pickup: 0.5,
    level: "Easy",
    notes: `
      A4:e | C5 D5:e E5:e. F#5:s E5:e | D5 B4:e G4:e. A4:s B4:e | C5 A4:e A4:e. G#4:s A4:e | B4 G#4:e E4 A4:e |
      C5 D5:e E5:e. F#5:s E5:e | D5 B4:e G4:e. A4:s B4:e | C5:e. B4:s A4:e G#4:e. F#4:s G#4:e | A4:h. |
      G5:q. G5:e. F#5:s E5:e | D5 B4:e G4:e. A4:s B4:e | C5 A4:e A4:e. G#4:s A4:e | B4 G#4:e E4:q. |
      G5:q. G5:e. F#5:s E5:e | D5 B4:e G4:e. A4:s B4:e | C5:e. B4:s A4:e G#4:e. F#4:s G#4:e | A4:q.~ A4
    `,
  },
  {
    slug: "scarborough-fair",
    title: "Scarborough Fair",
    composer: "Traditional (English)",
    genre: "folk",
    key: "E Dorian",
    fifths: 2,
    time: [3, 4],
    bpm: 108,
    level: "Beginner",
    notes: `
      E4:h E4 | B4:h B4 | F#4:q. G4:e F#4 | E4:h. | r B4 D5 | E5:h D5 | B4 C#5 A4 | B4:h.~ | B4:h E5 |
      E5:h E5 | D5:h B4 | B4 A4 G4 | F#4 D4:h~ | D4:h. |
      E4:h. | B4:h. | A4:h G4 | F#4 E4 D4 | E4:h.~ | E4:h.
    `,
  },
  {
    slug: "auld-lang-syne",
    title: "Auld Lang Syne",
    composer: "Traditional (Scottish)",
    genre: "folk",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 88,
    pickup: 1,
    level: "Beginner",
    notes: `
      D4 | G4:q. G4:e G4 B4 | A4:q. G4:e A4 B4 | G4:q. G4:e B4 D5 | E5:h. E5 |
      D5:q. B4:e B4 G4 | A4:q. G4:e A4 B4 | G4:q. E4:e E4 D4 | G4:h. E5 |
      D5:q. B4:e B4 G4 | A4:q. G4:e A4 E5 | D5:q. B4:e B4 D5 | E5:h. G5 |
      D5:q. B4:e B4 G4 | A4:q. G4:e A4 B4 | G4:q. E4:e E4 D4 | G4:h.
    `,
  },
  {
    slug: "long-long-ago",
    title: "Long, Long Ago",
    composer: "Thomas Haynes Bayly",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 100,
    level: "Beginner",
    notes: `
      D4 D4:e E4:e F#4 F#4:e G4:e | A4 B4:e A4:e F#4:h | A4 G4:e F#4:e E4:h | G4 F#4:e E4:e D4:h |
      D4 D4:e E4:e F#4 F#4:e G4:e | A4 B4:e A4:e F#4:h | A4 G4:e F#4:e E4 F#4:e E4:e | D4:h. r |
      A4 G4:e F#4:e E4 A4 | G4 F#4:e E4:e D4:h | A4 G4:e F#4:e E4 A4 | G4 F#4:e E4:e D4:h |
      D4 D4:e E4:e F#4 F#4:e G4:e | A4 B4:e A4:e F#4:h | A4 G4:e F#4:e E4 F#4:e E4:e | D4:w
    `,
  },
  {
    slug: "can-can",
    title: "Can-Can",
    composer: "Jacques Offenbach",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 112,
    level: "Beginner",
    notes: `
      D4 D4 | E4:e G4:e F#4:e E4:e | A4 A4 | A4:e B4:e F#4:e G4:e | E4 E4 | E4:e G4:e F#4:e E4:e | D4:e D5:e C#5:e B4:e | A4:e G4:e F#4:e E4:e |
      D4 D4 | E4:e G4:e F#4:e E4:e | A4 A4 | A4:e B4:e F#4:e G4:e | E4 E4 | E4:e G4:e F#4:e E4:e | D4:e A4:e E4:e F#4:e | D4:h
    `,
  },
  {
    slug: "shenandoah",
    title: "Shenandoah",
    composer: "Traditional (American)",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 76,
    pickup: 1,
    level: "Easy",
    notes: `
      A3 | D4:e D4:e D4:h E4:e F#4:e | G4:e B4:e A4:h D5:e C#5:e | B4:q. A4:e B4:e A4:e F#4:e A4:e~ | A4:h r A4 |
      B4:e B4:e B4:h F#4:e A4:e | F#4:e E4:e D4:h D4:e E4:e | F#4:h D4 F#4 | B4 A4:h D4:e E4:e | F#4:q. D4:e E4:h | D4:h.
    `,
  },
  {
    slug: "swallowtail-jig",
    title: "Swallowtail Jig",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "E Dorian",
    fifths: 2,
    time: [6, 8],
    bpm: 150,
    level: "Easy",
    notes: `
      |: G4:e E4:e E4:e B4:e E4:e E4:e | G4:e E4:e E4:e B4:e A4:e G4:e | F#4:e D4:e D4:e A4:e D4:e D4:e | D5:e C#5:e D5:e A4:e G4:e F#4:e |
      G4:e E4:e E4:e B4:e E4:e E4:e | G4:e E4:e G4:e B4 C#5:e | D5:e C#5:e D5:e A4:e G4:e F#4:e | G4:e E4:e E4:e E4:q. :|:
      B4:e C#5:e D5:e E5 F#5:e | E5 F#5:e E5:e D5:e B4:e | B4:e C#5:e D5:e E5 F#5:e | E5:e D5:e B4:e D5:q. |
      B4:e C#5:e D5:e E5 F#5:e | E5 F#5:e E5:e D5:e B4:e | D5:e C#5:e D5:e A4:e G4:e F#4:e | G4:e E4:e E4:e E4:q. :|
    `,
  },
  {
    slug: "irish-washerwoman",
    title: "The Irish Washerwoman",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 1,
    level: "Intermediate",
    notes: `
      D5:e C5:e |: B4:e G4:e G4:e D4:e G4:e G4:e | B4:e G4:e B4:e D5:e C5:e B4:e | C5:e A4:e A4:e E4:e A4:e A4:e | C5:e A4:e C5:e E5:e D5:e C5:e |
      B4:e G4:e G4:e D4:e G4:e G4:e | B4:e G4:e B4:e D5:e C5:e B4:e | C5:e B4:e C5:e A4:e D5:e C5:e | [1 B4:e G4:e G4:e G4:e D5:e C5:e :| [2 B4:e G4:e G4:e G4:q. |:
      G5:e D5:e G5:e G5:e D5:e G5:e | G5:e D5:e G5:e B5:e A5:e G5:e | F#5:e D5:e F#5:e F#5:e D5:e F#5:e | F#5:e D5:e F#5:e A5:e G5:e F#5:e |
      E5:e G5:e G5:e D5:e G5:e G5:e | C5:e G5:e G5:e B4:e G5:e G5:e | C5:e B4:e C5:e A4:e D5:e C5:e | [1 B4:e G4:e G4:e G4:q. :| [2 B4:e G4:e G4:e G4:e
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:q |: G2:q. D3:q. | G2:q. G3:q. | D2:q. F#2:q. | A2:q. C3:q. | G2:q. D3:q. | G2:q. G3:q. | D2:q. F#2:q. | [1 G2:q. G3:q. :| [2 G2:q. G3:q. |: G2:q. G3:q. | G2:q. G3:q. | D2:q. F#3:q. | D2:q. F#2:q. | C3:q. B2:q. | A2:q. G2:q. | D2:q. F#2:q. | [1 G2:q. G3:q. :| [2 G2:q. G3:e
        `,
      },
    ],
  },
  {
    slug: "kesh-jig",
    title: "The Kesh Jig",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    level: "Intermediate",
    notes: `
      |: G4 G4:e G4:e A4:e B4:e | A4 A4:e A4:e B4:e D5:e | E5:e D5:e D5:e G5:e D5:e D5:e | E5:e D5:e B4:e D5:e B4:e A4:e |
      G4 G4:e G4:e A4:e B4:e | A4 A4:e A4:e B4:e D5:e | E5:e D5:e D5:e G5:e D5:e B4:e | A4:e G4:e F#4:e G4:q. :|:
      B4 B4:e D5:e B4:e D5:e | E5:e G5:e E5:e D5:e B4:e G4:e | B4 B4:e D5:e B4:e G4:e | A4:e B4:e A4:e A4:e G4:e A4:e |
      B4 B4:e D5:e B4:e D5:e | E5:e G5:e E5:e D5:e B4:e D5:e | G5:e F#5:e G5:e A5:e G5:e A5:e | B5:e G5:e F#5:e G5:q. :|
    `,
  },
  {
    slug: "drowsy-maggie",
    title: "Drowsy Maggie",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "E Dorian",
    fifths: 2,
    time: [4, 4],
    bpm: 132,
    level: "Intermediate",
    notes: `
      |: E4 B4:e E4:e D5:e E4:e B4:e E4:e | E4 B4:e E4:e A4:e F#4:e D4:e F#4:e | E4 B4:e E4:e D5:e E4:e B4:e E4:e | B4:e A4:e B4:e C#5:e D5:e A4:e F#4:e D4:e :|:
      D5 F#5:e D5:e C#5:e D5:e E5:e C#5:e | D5:e E5:e F#5:e G5:e A5:e F#5:e G5:e E5:e | D5 F#5:e D5:e C#5:e D5:e E5:e C#5:e | B4:e A4:e B4:e C#5:e D5:e A4:e F#4:e D4:e :|
    `,
  },
  {
    slug: "soldiers-joy",
    title: "Soldier's Joy",
    composer: "Traditional (fiddle tune)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 132,
    pickup: 1,
    level: "Intermediate",
    notes: `
      D5:e B4:e |: A4:e F#4:e D4:e F#4:e A4:e F#4:e D4:e F#4:e | A4 D5 D5 D5:e B4:e | A4:e F#4:e D4:e F#4:e A4:e F#4:e D4:e F#4:e | G4 E4 E4 D5:e B4:e |
      A4:e F#4:e D4:e F#4:e A4:e F#4:e D4:e F#4:e | A4 D5 D5 D5:e E5:e | F#5:e A5:e F#5:e D5:e E5:e G5:e E5:e C#5:e | [1 D5 D5 D5 D5:e B4:e :| [2 D5 D5 D5 D5:e E5:e |:
      F#5:e E5:e F#5:e G5:e A5 F#5:e D5:e | E5:e D5:e E5:e F#5:e G5 E5:e C#5:e | F#5:e E5:e F#5:e G5:e A5 F#5:e D5:e | E5:e D5:e C#5:e B4:e A4 D5:e E5:e |
      F#5:e E5:e F#5:e G5:e A5 F#5:e D5:e | E5:e D5:e E5:e F#5:e G5 E5:e C#5:e | F#5:e A5:e F#5:e D5:e E5:e G5:e E5:e C#5:e | [1 D5 D5 D5 D5:e E5:e :| [2 D5 D5 D5
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: D2 D3 D3 r | D2 D3 D3 r | D2 D3 D3 r | A2 C#3 C#3 r | D2 D3 D3 r | D2 D3 D3 r | D3 F#3 A2 C#3 | [1 D3 A2:e F#2:e D2 r :| [2 D3 A2:e F#2:e D2 r |:
          D3 F#3 F#3 r | A2 C#3 C#3 r | D3 F#3 F#3 r | A2 C#3 C#3 r | D3 F#3 F#3 r | A2 C#3 C#3 r | D3 F#3 A2 C#3 | [1 D3 A2:e F#2:e D2 r :| [2 D3:e A3:e F#3:e A3:e D3
        `,
      },
    ],
  },
  {
    slug: "schubert-ave-maria",
    title: "Ave Maria (Ellens dritter Gesang), Op. 52 No. 6",
    composer: "Franz Schubert, D 839",
    genre: "classical",
    key: "B-flat major",
    fifths: -2,
    time: [4, 4],
    bpm: 36,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/ftp/SchubertF/D839/SchubertF-D839_AveMaria/SchubertF-D839_AveMaria.ly",
    notes: `
      r:w | r:w |
      Bb4:q. A4:s Bb4:s D5:q.~ D5:s C5:s | Bb4 r C5 Bb4:s A4:s G4:s A4:s |
      Bb4 r:e D5:e D5:e. C5:t Bb4:t A4:s G4:s D5:s E5:s | D5 C#5:e. A4:s C5:e. Bb4:s A4:s3 C5:s3 D5:s3 Eb5:s3 C5:s3 A4:s3 |
      Bb4:q. D5:s C5:s C5:e. A4:s G4:s3 B4:s3 D5:s3 F5:s3 D5:s3 B4:s3 | C5~ C5:s3 G4:s3 A4:s3 Bb4:s3 A4:s3 G4:s3 F4 r:e F4:e |
      C5:e. C5:s C5:s. B4:t C5:s. D5:t C5:s. D5:t Bb4:e r:e Bb4:e | C5:e. C5:s C5:s3 B4:s3 C5:s3 Eb5:s3 D5:s3 C5:s3 Bb4 r:e Bb4:e |
      C5:e. C5:s D5:s. D5:t D5:s3 C5:s3 D5:s3 Eb5:e Eb5:e r:e. G4:s | C5:e. C5:s Bb4:s3 A4:s3 Bb4:s3 Db5:s3 C5:s3 Bb4:s3 C5:q. r:e |
      Bb4:q. A4:s Bb4:s D5:q.~ D5:s C5:s | Bb4 r r:h |
      r:w | Bb4:q. A4:s Bb4:s D5:q.~ D5:s C5:s |
      Bb4 r C5 Bb4:s A4:s G4:s A4:s | Bb4 r:e D5:e D5:e. C5:t Bb4:t A4:s G4:s D5:s E5:s |
      D5 C#5:e. A4:s C5:e. Bb4:s A4:s3 C5:s3 D5:s3 Eb5:s3 C5:s3 A4:s3 | Bb4:q. D5:s C5:s C5:e. A4:s G4:s3 B4:s3 D5:s3 F5:s3 D5:s3 B4:s3 |
      C5~ C5:s3 G4:s3 A4:s3 Bb4:s3 A4:s3 G4:s3 F4 r:e F4:e | C5:e. C5:s C5:s. B4:t C5:s. D5:t C5:s. D5:t Bb4:e r:e Bb4:e |
      C5:e. C5:s C5:s3 B4:s3 C5:s3 Eb5:s3 D5:s3 C5:s3 Bb4 r:e Bb4:e | C5:e. C5:s D5:s. D5:t D5:s3 C5:s3 D5:s3 Eb5:e Eb5:e r:e. G4:s |
      C5:e. C5:s Bb4:s3 A4:s3 Bb4:s3 Db5:s3 C5:s3 Bb4:s3 C5:q. r:e | Bb4:q. A4:s Bb4:s D5:q.~ D5:s C5:s |
      Bb4 r r:h | r:w |
      Bb4:q. A4:s Bb4:s D5:q.~ D5:s C5:s | Bb4 r C5 Bb4:s A4:s G4:s A4:s |
      Bb4 r:e D5:e D5:e. C5:t Bb4:t A4:s G4:s D5:s E5:s | D5 C#5:e. A4:s C5:e. Bb4:s A4:s3 C5:s3 D5:s3 Eb5:s3 C5:s3 A4:s3 |
      Bb4:q. D5:s C5:s C5:e. A4:s G4:s3 B4:s3 D5:s3 F5:s3 D5:s3 B4:s3 | C5~ C5:s3 G4:s3 A4:s3 Bb4:s3 A4:s3 G4:s3 F4 r:e F4:e |
      C5:e. C5:s C5:s. B4:t C5:s. D5:t C5:s. D5:t Bb4:e r:e Bb4:e | C5:e. C5:s C5:s3 B4:s3 C5:s3 Eb5:s3 D5:s3 C5:s3 Bb4 r:e Bb4:e |
      C5:e. C5:s D5:s. D5:t D5:s3 C5:s3 D5:s3 Eb5:e Eb5:e r:e. G4:s | C5:e. C5:s Bb4:s3 A4:s3 Bb4:s3 Db5:s3 C5:s3 Bb4:s3 C5:q. r:e |
      Bb4:q. A4:s Bb4:s D5:q.~ D5:s C5:s | Bb4 r r:h |
      r:w | r:w
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          Bb2 Bb2 Bb2 Bb2 | Bb2 Bb2 Bb2 Bb2 | Bb2 G2 F2 F2 | G2 G2 Eb2 F2 | Bb2 Bb2 Bb2 Bb2 | A2 A2 F#2 F#2 | G2 G2 A2 D3 | C3 C3 F3 F3 | F3 F3 F3 F3 | F3 F3 G3 G3 | F3 D3 C3 C3 | Eb3 G3 F3 F3 | Bb2 G2 F2 F2 | Bb2 Bb2 Bb2 Bb2 | Bb2 Bb2 Bb2 Bb2 | Bb2 G2 F2 F2 | G2 G2 Eb2 F2 | Bb2 Bb2 Bb2 Bb2 | A2 A2 F#2 F#2 | G2 G2 A2 D3 | C3 C3 F3 F3 | F3 F3 F3 F3 | F3 F3 G3 G3 | F3 D3 C3 C3 | Eb3 G3 F3 F3 | Bb2 G2 F2 F2 | Bb2 Bb2 Bb2 Bb2 | Bb2 Bb2 Bb2 Bb2 | Bb2 G2 F2 F2 | G2 G2 Eb2 F2 | Bb2 Bb2 Bb2 Bb2 | A2 A2 F#2 F#2 | G2 G2 A2 D3 | C3 C3 F3 F3 | F3 F3 F3 F3 | F3 F3 G3 G3 | F3 D3 C3 C3 | Eb3 G3 F3 F3 | Bb2 G2 F2 F2 | Bb2 Bb2 Bb2 Bb2 | Bb2 Bb2 Bb2 Bb2 | Bb2 Bb2 Bb2 Bb2
        `,
      },
    ],
  },
  {
    slug: "dvorak-songs-my-mother-taught-me",
    title: "Songs My Mother Taught Me (Als die alte Mutter), Op. 55 No. 4",
    composer: "Antonín Dvořák",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 56,
    level: "Easy",
    source: "https://www.mutopiaproject.org/ftp/DvorakA/O55/dvorak-als-die-alte-mutter/dvorak-als-die-alte-mutter.ly",
    notes: `
      r:h | r:h | D5 C#5:e B4:e | D5 C#5:e B4:e |
      D5:e G5 G4:e | G4 r | C#5 B4:e A4:e | C#5 B4:e A4:e |
      C#5:e F#5 F#4:e | F#4 r | B4 B4 | C#5:e D5:e E5:e F#5:e |
      G5:q. C#5:e | C#5:q. r:e | D5:q. D5:e | C#5 B4 |
      A4:h | A4 r | r:h | r:h |
      r:h | r:h | D5 C#5:e B4:e | D5 C#5:e B4:e |
      D5:s3 E5:s3 F#5:s3 G5 G4:e | G4 r | C#5 B4:e A4:e | C#5 B4:e A4:e |
      C#5:s3 D5:s3 E5:s3 F#5 F#4:e | F#4 r | B4 B4 | C#5:e D5:e E5:e F#5:e |
      G5:h | F#5 E5 | D#5:q. D#5:e | F#5 E5:e D5:e |
      C#5 C#5 | E5:e C#5:e B4:e G4:e | A4:h | A4 r |
      r:h | r:h
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          B2:h~ | B2:h | D2:h | B2:h | E2:h | E2:h | C#2:h | A2:h | D2:h | D2:h | G2:h | G#2:h | C#2:h | A#2:h | B2:h | G2:h | D2:h | D2:h | B2:h | G2:h | B2:h~ | B2:h | D2:h | D2:h | E2:h | E2:h | A2:h | A2:h | D2:h | D2:h | G2:h | G#2:h | A2:h | A#2:h | B2:h | E2:h | A2:h | A2:h | D2:h | D2:h | B2:h | G2:h
        `,
      },
    ],
  },
  {
    slug: "mozart-eine-kleine-nachtmusik-romanze",
    part: "Violin 1",
    title: "Eine kleine Nachtmusik, Romanze",
    composer: "Wolfgang Amadeus Mozart, K. 525",
    genre: "classical",
    key: "C major",
    fifths: 0,
    time: [4, 4],
    bpm: 76,
    pickup: 2,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2230",
    // Violin I, complete (73 bars + pickup) with repeats; the strains begin mid-bar, so the repeat signs fall mid-bar. Turns and grace notes omitted.
    notes: `
      |: E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e | G5:e. E5:s G5:e r:e C6:e C6 B5:e |
      A5:e A5 G5:e G5:e F5:s r:s F5:e E5:s r:s | G5:e. E5:s D5:e r:e E5:e r:e E5:e r:e |
      E5:q. G5:e F5:e D5:e F5:e A5:e | G5:e. E5:s G5:e r:e C6:e G5:s r:s G5:e E5:s r:s |
      D5:e A5:e F5:e E5:s D5:s C5 E5:s D5:s C5:s D5:s | C5 r :|:
      C#5:s D5:s F5:s E5:s D#5:s E5:s G5:s F5:s | F5 A5:e. G5:s G5 F5:s E5:s D5:s C5:s |
      E5 D5:e r:e C#5:s D5:s F5:s E5:s D#5:s E5:s G5:s F5:s | F5 B5:e. C6:s C6 B5:s A5:s G5:s F#5:s |
      G5:s A5:s G5:s F#5:s G5:s G#5:s A5:s F5:s E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e |
      G5:e. E5:s G5:e r:e G5:e C6:s r:s B5:e F5:s r:s |
      E5:e G5:s r:s F5:e A5:s r:s C5 E5:s D5:s C5:s D5:s | C5 r :|: E5:e E5:e E5:e E5:e |
      E5:e G5:s F5:s E5:s D5:s C5:s B4:s C5:e C5:e C5:e C5:e | C#5 D5:e r:e E5:e E5:e F#5:e F#5:e |
      G5:s B5:s A5:s G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s D5:s C5:s B4:s A4:s G4:s F#4:s |
      A4 G4:e r:e :| G5:e G5:e G5:e G5:e |
      G5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C#5:s F5:e F5:e F5:e F5:e |
      F5:s A5:s G5:s F5:s E5:s D5:s C5:s B4:s E5:e E5:e E5:e E5:e |
      E5:s F5:s E5:s D#5:s E5:s D5:s C5:s B4:s A4:s B4:s A4:s G#4:s A4:s C5:s B4:s A4:s |
      G#4:e B4:e E5:q. E5:e E5:e E5:e |
      E5:s F5:s E5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s B5:s A5:s G#5:s A5:s C6:s B5:s A5:s |
      G#5:e B5:e E5:e r:e r r:e A5:e | G#5:e B5:e E5:e r:e r:h | r r:e A5:e G#5:e B5:e E5:e F#5:e |
      G5:h F#5:e A5:e D5:e E5:e | F5:h E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e |
      G5:e. E5:s G5:e r:e C6:e C6 B5:e | A5:e A5 G5:e G5:e F5:s r:s F5:e E5:s r:s |
      G5:e. E5:s D5:e r:e E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e |
      G5:e. E5:s G5:e r:e C6:e G5:s r:s G5:e E5:s r:s |
      D5:e A5:e F5:e E5:s D5:s C5 E5:s D5:s C5:s D5:s | C5 r |: r G5:e B4:e | C5:e r:e r r G5:e B4:e |
      C5:e r:e r r G5:e C5:e | Ab5:q. G5:e F5:e F5:e D5:e D5:e | Eb5:e r:e r :| r Bb5:e D5:e |
      Eb5:e r:e r r C6:e E5:e | F5:e r:e r r D6:e F#5:e | G5:e Ab5:e G5:e F5:e Eb5:e B4:e C5:e Eb5:e |
      D5:e r:e r r:h | r C6:e F#5:e G5:e r:e C6:e F#5:e | G5:e r:e C6:e F#5:e G5:e r:e C6:e F#5:e |
      G5:e r:e r F#5:e r:e r | F5:e r:e r E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e |
      G5:e. E5:s G5:e r:e C6:e C6 B5:e | A5:e A5 G5:e G5:e F5:s r:s F5:e E5:s r:s |
      G5:e. E5:s D5:e r:e E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e |
      G5:e. E5:s G5:e r:e C6:e G5:s r:s G5:e E5:s r:s |
      D5:e A5:e F5:e E5:s D5:s C5 E5:s D5:s C5:s D5:s |
      C5 r C#5:s D5:s F5:s E5:s D#5:s E5:s G5:s F5:s | F5 A5:e. G5:s G5 F5:s E5:s D5:s C5:s |
      E5 D5:e r:e C#5:s D5:s F5:s E5:s D#5:s E5:s G5:s F5:s | F5 B5:e. C6:s C6 B5:s A5:s G5:s F#5:s |
      G5:s A5:s G5:s F#5:s G5:s G#5:s A5:s F5:s E5:e r:e E5:e r:e | E5:q. G5:e F5:e D5:e F5:e A5:e |
      G5:e. E5:s G5:e r:e G5:e C6:s r:s B5:e F5:s r:s |
      E5:e G5:s r:s F5:e A5:s r:s C5 E5:s D5:s C5:s D5:s | C5 r Bb5 r | A5 r C6 r |
      C5:q. D5:t C5:t B4:t C5:t E5 D5:e. C5:s | C5 r C5:e r:e C5:e r:e |
      E5:q. G5:e F5:e D5:e F5:e B5:e | B5 C6:e r:e E5:e r:e E5:e r:e |
      E5:q. G5:e F5:e D5:e G5:e B4:e | D5:h C5:e r:e r
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          |: C4:e r:e C4:e r:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | E4:e. C4:s E4:e r:e A4:e A4 G4:e | F4:e F4 E4:e E4:e D4:s r:s D4:e C4:s r:s | E4:e. C4:s B3:e r:e C4:e G3:e C4:e G3:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | E4:e. C4:s E4:e r:e G4:e C5:s r:s C4:e G4:s r:s | A4:e C5:e A4:e G4:s F4:s E4 G4:s F4:s E4:s F4:s | E4 r :|: r:h | D4:e D4:e D4:e D4:e E4:e E4:e G4:e G4:e | C5 B4:e r:e r:h | D4:e D4:e F4:e F4:e E4:e E4:e C4:e C4:e | B3 r C4:e G3:e C4:e G3:e | C#4:e G3:e C#4:e E4:e D4:e A3:e D4:e F4:e | E4:e. C4:s E4:e r:e C5:e E4:s r:s F4:e B4:s r:s | C5:e E4:s r:s C5:e D4:s r:s E4 G4:s F4:s E4:s F4:s | E4 r :|: C4:e C4:e C4:e C4:e | C#4 D4:e r:e E4:e E4:e E4:e E4:e | E4:e G4:s F4:s E4:s D4:s C4:s B3:s C4:e C5:e C5:e C5:e | B4 r:e Bb3:e B3 r:e C4:e | C4 B3:e r:e :| E4:e E4:e E4:e D4:e | C#4 r D4:e D4:e D4:e C4:e | B3 r G4:e G4:e C5:e C5:e | B4 r:e G#4:e A4 r:e D#4:e | E4 r:e D5:e C#5:e C#5:e C5:e C5:e | B4 r:e D5:e C5 r:e D#5:e | E5 r:e A4:e G#4:e B4:e E4:e A4:e | G#4:e B4:e E4:e A4:e G#4:e B4:e E4:e r:e | r:h r r:e D5:e | C#5:e E5:e A4:e B4:e C5:q. B4:s A4:s | G4:e B3 D4:e C4:e r:e C4:e r:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | E4:e. C4:s E4:e r:e A4:e A4 G4:e | F4:e F4 E4:e E4:e D4:s r:s D4:e C4:s r:s | E4:e. C4:s B3:e r:e C4:e G3:e C4:e G3:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | E4:e. C4:s E4:e r:e G4:e C5:s r:s C4:e G4:s r:s | A4:e C5:e A4:e G4:s F4:s E4 G4:s F4:s E4:s F4:s | E4 r |: Eb4:s Eb4:s D4:s D4:s Eb4:s Eb4:s F4:s F4:s | G4:s G4:s Ab4:s Ab4:s G4:s G4:s F4:s F4:s Eb4:s Eb4:s D4:s D4:s Eb4:s Eb4:s F4:s F4:s | G4:s G4:s Ab4:s Ab4:s G4:s G4:s F4:s F4:s Eb4:s Eb4:s D4:s D4:s Eb4:s Eb4:s G4:s G4:s | F4:s F4:s F4:s F4:s F4:s F4:s Eb4:s Eb4:s Ab4:s Ab4:s Ab4:s Ab4:s Ab4:s Ab4:s Ab4:s Ab4:s | G4:s G4:s Ab4:s Ab4:s G4:s G4:s F4:s F4:s :| G4:s G4:s F4:s F4:s G4:s G4:s Ab4:s Ab4:s | Bb4:s Bb4:s Db5:s Db5:s C5:s C5:s Bb4:s Bb4:s Ab4:s Ab4:s G4:s G4:s Ab4:s Ab4:s Bb4:s Bb4:s | C5:s C5:s Eb5:s Eb5:s D5:s D5:s C5:s C5:s B4:s B4:s A4:s A4:s B4:s B4:s C5:s C5:s | D5:s D5:s Eb5:s Eb5:s D5:s D5:s Ab4:s Ab4:s G4:s G4:s F4:s F4:s G4:s G4:s C5:s C5:s | B4:s B4:s F#4:s F#4:s G4:s G4:s Ab4:s Ab4:s G4:s G4:s D4:s D4:s Eb4:s Eb4:s C4:s C4:s | B3:s B3:s B3:s B3:s C4:s C4:s C4:s C4:s B3:s B3:s F4:s F4:s E4:s E4:s Eb4:s Eb4:s | D4:s D4:s F4:s F4:s E4:s E4:s Eb4:s Eb4:s D4:s D4:s Ab3:s Ab3:s G3:s G3:s C4:s C4:s | B3:s B3:s A#3:s A#3:s B3:s B3:s D4:s D4:s C4:s C4:s B3:s B3:s C4:s C4:s Eb4:s Eb4:s | D4:s D4:s C#4:s C#4:s D4:s D4:s F4:s F4:s E4:e G3:e C4:e G3:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | E4:e. C4:s E4:e r:e A4:e A4 G4:e | F4:e F4 E4:e E4:e D4:s r:s D4:e C4:s r:s | E4:e. C4:s B3:e r:e C4:e G3:e C4:e G3:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | E4:e. C4:s E4:e r:e G4:e C5:s r:s C4:e G4:s r:s | A4:e C5:e A4:e G4:s F4:s E4 G4:s F4:s E4:s F4:s | E4 r r:h | D4:e D4:e D4:e D4:e E4:e E4:e G4:e G4:e | C5 B4:e r:e r:h | D4:e D4:e F4:e F4:e E4:e E4:e C4:e C4:e | B3 r C4:e G3:e C4:e G3:e | C#4:e G3:e C#4:e E4:e D4:e A3:e D4:e F4:e | E4:e. C4:s E4:e r:e C5:e E4:s r:s F4:e B4:s r:s | C5:e E4:s r:s C5:e D4:s r:s E4 G4:s F4:s E4:s F4:s | E4 r G5 r | F5 r A5 r | E4:q. F4:t E4:t D4:t E4:t G4 F4:e. E4:s | E4:e G3:e C4:e G3:e C4:e G3:e C4:e G3:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | F4:e D4:e E4:e B3:e C4:e G3:e C4:e G3:e | C4:e G3:e C4:e E4:e D4:e B3:e D4:e F4:e | B4:h C5:e r:e r
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          |: r:h | r:w | r:w | r:w | r:w | G4:h B4:q. A4:s B4:s | C5 r E4 E4 | F4:q. A4:e G4 B3 | C4 r :|: r:h | B3:e B3:e B3:e B3:e C4:e C4:e E4:e E4:e | G4 r r:h | B3:e B3:e D4:e D4:e C4:e C4:e A3:e A3:e | D3 r r:h | r:w | r:h G4:h~ | G4 A4 G4 B3 | C4 r :|: G4:e G4:e G4:e G4:e | G4 r G4:e G4:e G4:e G4:e | G4 r G4:e G4:e D4:e D4:e | D4 r:e G3:e G3 r:e A3:e | F#3 G3:e r:e :| B4:e B4:e Bb4:e Bb4:e | A4 r A4:e A4:e Ab4:e Ab4:e | G4 r C4:e C4:e E4:e E4:e | E4 r:e D4:e C4 r:e A3:e | B3 r:e B4:e A4:e A4:e A4:e A4:e | E4 r:e B4:e A4 r:e A4:e | B4 r:e D#4:e E4 r | r r:e A3:e G#3:e B3:e E3:e A3:e | G#3:e B3:e E3:e r:e r:h | r:w | r:e G3:e G4:e G4:e G4 r | r:w | r:w | r:w | r:w | G4:h B4:q. A4:s B4:s | C5 r E4 E4 | F4:q. A4:e G4 B3 | C4 r |: C4:s C4:s B3:s B3:s C4:s C4:s D4:s D4:s | Eb4:s Eb4:s F4:s F4:s Eb4:s Eb4:s D4:s D4:s C4:s C4:s B3:s B3:s C4:s C4:s D4:s D4:s | Eb4:s Eb4:s F4:s F4:s Eb4:s Eb4:s D4:s D4:s C4:s C4:s B3:s B3:s C4:s C4:s Eb4:s Eb4:s | D4:s D4:s D4:s D4:s D4:s D4:s Eb4:s Eb4:s C4:s C4:s C4:s C4:s F4:s F4:s F4:s F4:s | Eb4:s Eb4:s F4:s F4:s Eb4:s Eb4:s D4:s D4:s :| Eb4:s Eb4:s D4:s D4:s Eb4:s Eb4:s F4:s F4:s | G4:s G4:s Bb4:s Bb4:s Ab4:s Ab4:s G4:s G4:s F4:s F4:s E4:s E4:s F4:s F4:s G4:s G4:s | Ab4:s Ab4:s C5:s C5:s Bb4:s Bb4:s A4:s A4:s G4:s G4:s F#4:s F#4:s G4:s G4:s A4:s A4:s | B4:s B4:s C5:s C5:s B4:s B4:s B3:s B3:s C4:s C4:s D4:s D4:s Eb4:s Eb4:s A4:s A4:s | D4:s D4:s C4:s C4:s B3:s B3:s B3:s B3:s C4:s C4:s Ab3:s Ab3:s G3:s G3:s F#3:s F#3:s | G3:s G3:s F3:s F3:s E3:s E3:s Eb3:s Eb3:s D3:s D3:s D4:s D4:s C4:s C4:s C4:s C4:s | B3:s B3:s D4:s D4:s C4:s C4:s C4:s C4:s B3:s B3:s F3:s F3:s Eb3:s Eb3:s Ab3:s Ab3:s | G3:s G3:s F#3:s F#3:s G3:s G3:s B3:s B3:s A3:s A3:s G#3:s G#3:s A3:s A3:s C4:s C4:s | B3:s B3:s A#3:s A#3:s B3:s B3:s D4:s D4:s C4:e r:e r | r:w | r:w | r:w | r:w | G4:h B4:q. A4:s B4:s | C5 r E4 E4 | F4:q. A4:e G4 B3 | C4 r r:h | B3:e B3:e B3:e B3:e C4:e C4:e E4:e E4:e | G4 r r:h | B3:e B3:e D4:e D4:e C4:e C4:e A3:e A3:e | D3 r r:h | r:w | r:h G4:h~ | G4 A4 G4 B3 | C4 r E4 r | F4 r F#4 r | G4:h B3:h | C4 r r:h | G4:w~ | G4:w~ | G4:h. B3:e D4:e | F4:h E4:e r:e r
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          |: r:h | C3 C3 C3 C3 | C3 C3 r C3 | r C3 B2 C3 | G3 G2 r:h | C3 C3 C3 C3 | C3 C3 E3 E3 | F3 F3 G3 G2 | C3 r :|: r:h | G2 G2 G2 G2 | G2 r r:h | G2 G3 G3 G3 | G2 r r:h | A2:h D3 B2 | C3 r E3 D3 | C3 F3 G3 G2 | C3 r :|: C4:e C4:e C4:e C4:e | G3 r C3:e C3:e C3:e C3:e | G2 r C4:e C4:e A3:e A3:e | G3 r:e E3:e D3 r:e D3:e | G2:q. r:e :| E3:e E3:e G3:e G3:e | A3 r D3:e D3:e F3:e F3:e | G3 r C4:e C4:e A3:e A3:e | G#3 r:e E3:e F3 r:e F3:e | E3 r:e G#3:e A3:e A3:e A3:e A3:e | G#3 r:e E3:e F3 r:e F3:e | E3 r:e F3:e E3 r | r:h r r:e A2:e | G#2:e B2:e E2:e r:e r:h | r:h r r:e C3:e | B2:e D3:e G2:e B2:e C3 r | C3 C3 C3 C3 | C3 C3 r C3 | r C3 B2 C3 | G3 G2 r:h | C3 C3 C3 C3 | C3 C3 E3 E3 | F3 F3 G3 G2 | C3 r |: r:h | r G3:e B2:e C3:e r:e r | r G3:e B2:e C3:e r:e r | Bb2:q. C3:e Ab2:e Ab2:e Bb2:e Bb2:e | Eb2:e r:e r :| r:h | r C4:e E3:e F3:e r:e r | r D4:e F#3:e G3:e r:e r | r:h r C4:e F#3:e | G3:e Ab3:e G3:e F3:e Eb3:e B2:e C3:e Ab2:e | G2:e r:e r G3:e B2:e C3:e r:e | G3:e B2:e C3:e r:e G3:e B2:e C3:e r:e | r:w | G2:q. A2:s B2:s C3:e r:e r | C3 C3 C3 C3 | C3 C3 r C3 | r C3 B2 C3 | G3 G2 r:h | C3 C3 C3 C3 | C3 C3 E3 E3 | F3 F3 G3 G2 | C3 r r:h | G2 G2 G2 G2 | G2 r r:h | G2 G3 G3 G3 | G2 r r:h | A2:h D3 B2 | C3 r E3 D3 | C3 F3 G3 G2 | C3 r E2 r | F2 r F#2 r | G2:w | C3 r r:h | G2:w | C3 r r:h | G2:w | C3:e r:e G2:e r:e C2:e r:e r
        `,
      },
    ],
  },
  {
    slug: "mozart-eine-kleine-nachtmusik-rondo",
    part: "Violin 1",
    title: "Eine kleine Nachtmusik, Rondo",
    composer: "Wolfgang Amadeus Mozart, K. 525",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 152,
    pickup: 2,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2230",
    // Violin I, complete (164 bars + pickup) with both repeats; top note of chords; turns omitted.
    notes: `
      r:e D5:e G5:e B5:e |: D6 D6 D6 D6 | F#5 F#5 G5 G5 | C6 C6 B5 B5 | A5 r r:e D5:e G5:e B5:e |
      D6 D6 D6 D6 | F#5 F#5 G5 G5 | A5 A5 D5 E5:e F#5:e | [1 G5 r r:e D5:e G5:e B5:e :|
      [2 G5:h~ G5:e A5:e F#5:e D5:e | B5:h~ B5:e C6:e A5:e F#5:e | D6:e D6 D6 D6 D6:e~ |
      D6:e D6 D6 D6 D6:e~ | D6:e B5:e B5:e B5:e B5:e G5:e G5:e G5:e |
      G5:e D5:e D5:e D5:e D5:e B4:e B4:e G4:e | D5 F#5 G5 B5 | D6 D4 D4 r | A5:h C#5:e r:e D5:e r:e |
      E5:e r:e F#5:e r:e G5:e r:e r | F#5:e G5:e G#5:e A5:e A#5:e B5:e G5:e E5:e | D5:h C#5 r |
      A5:h C#5:e r:e D5:e r:e | E5:e r:e F#5:e r:e G5:e r:e r | F#5 D6:h G#5 | B5:h A5 r |
      B5:e A5:e G5:e F#5:e E5 E5 | G5:e F#5:e E5:e D5:e C#5 r |
      B5:e A5:e G5:e F#5:e E5:e E5:e E5:e E5:e | G5:e F#5:e E5:e D5:e C#5:e E5:e C#5:e E5:e |
      G5:e F5:e E5:e D5:e C#5:e E5:e C#5:e E5:e | G5:e F5:e E5:e D5:e C#5:e E5:e C#5:e E5:e |
      G5:e E5:e G5:e E5:e G5:e E5:e G5:e E5:e | G5 r r:e A4:e D5:e F#5:e | A5 A5 A5 A5 |
      C#5 C#5 D5 D5 | G5 G5 F#5 F#5 | E5 r r:e A4:e D5:e F#5:e | A5 A5 A5 A5 | C#5 C#5 D5 D5 |
      E5 E5 F#5 F#5 | A5:h~ A5:e B4:e D5:e G5:e | B5 B5 B5 B5 | C#5 C#5 D5 D5 | G5 G5 E5 E5 |
      A5:h~ A5:e B5:e G5:e A5:e | F#5:h~ F#5:e G5:e E5:e F#5:e | D5:h~ D5:e E5:e C#5:e A4:e |
      A5:e B5:e C#6:e D6:e C#6:e B5:e A5:e G5:e | F#5:e G5:e A5:e B5:e A5:e G5:e F#5:e E5:e |
      E5:e D5:e D5:e D5:e D5:e F#5:e E5:e C#5:e | D5 r r:e A4:e D5:e F#5:e | A5 A5 A5 A5 |
      B4 r r:e B4:e D5:e G5:e | B5 B5 B5 B5 | C5 r r:e C5:e F#5:e A5:e | C6 C6 C6 C6 |
      D5 r r:e D4:e F#4:e A4:e |: C5 C5 C5 C5 | Eb4 r r:e Bb4:e Eb5:e G5:e | Bb5 Bb5 Bb5 Bb5 |
      D5 D5 Eb5 Eb5 | Ab5 Ab5 G5 G5 | F5 r r:e Bb4:e Eb5:e G5:e | Bb5 Bb5 Bb5 Bb5 | D5 D5 Eb5 Eb5 |
      F5 F5 Bb4 C5:e D5:e | Eb5:h~ Eb5:e F5:e D5:e Bb4:e | G5:h~ G5:e Ab5:e F5:e D5:e |
      Bb5:e Bb5 Bb5 Bb5 Bb5:e~ | Bb5:e Bb5 Bb5 Bb5 Bb5:e~ |
      Bb5:e G5:e G5:e G5:e G5:e Eb5:e Eb5:e Eb5:e | Eb5:e Bb4:e Bb4:e Bb4:e Bb4:e G4:e G4:e Eb4:e |
      B5:e F5:e F5:e F5:e F5:e D5:e D5:e D5:e | D5:e B4:e B4:e B4:e B4:e F4:e F4:e D4:e |
      C6:e G5:e G5:e G5:e G5:e Eb5:e Eb5:e Eb5:e | Eb5:e C5:e C5:e C5:e C5:e G4:e G4:e Eb4:e |
      D6:e A5:e A5:e A5:e A5:e F#5:e F#5:e F#5:e | F#5:e D5:e D5:e D5:e D5:e A4:e A4:e F#4:e |
      Bb5:e G5:e G5:e G5:e G5:e D5:e D5:e D5:e | D5:e Bb4:e Bb4:e Bb4:e Bb4:e G4:e G4:e D4:e |
      G5:e Eb5:e Eb5:e Eb5:e Eb5:e Bb4:e Bb4:e Bb4:e | Bb4:e G4:e G4:e G4:e G4:e Eb4:e Eb4:e C#4:e |
      D4 F#5 G5 Bb5 | D6 D4 D4 r | D5:h F#4:e r:e G4:e r:e | A4:e r:e B4:e r:e C5:e r:e r |
      B4:e C5:e C#5:e D5:e D#5:e E5:e C5:e A4:e | G4:h F#4 r | D5:h F#4:e r:e G4:e r:e |
      A4:e r:e B4:e r:e C5:e r:e r | B4 G5:h C#5 | E5:h D5 r | E5:e D5:e C5:e B4:e A4 A4 |
      C5:e B4:e A4:e G4:e F#4 r | E5:e D5:e C5:e B4:e A4:e A4:e A4:e A4:e |
      C5:e B4:e A4:e G4:e F#4:e A4:e F#4:e A4:e | C5:e Bb4:e A4:e G4:e F#4:e A4:e F#4:e A4:e |
      C5:e Bb4:e A4:e G4:e F#4:e A5:e F#5:e A5:e | C6:e A5:e C6:e A5:e C6:e A5:e C6:e A5:e |
      C6 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 | F#5 F#5 G5 G5 | C6 C6 B5 B5 | A5 r r:e D4:e G4:e B4:e |
      D5 D5 D5 D5 | F#4 F#4 G4 G4 | A4 A4 B4 B4 | D5:h C5:e E4:e G4:e C5:e | E5 E5 E5 E5 |
      F#4 F#4 G4 G4 | C5 C5 A4 A4 | D5:h~ D5:e E5:e C5:e D5:e | B4:h~ B4:e C5:e A4:e B4:e |
      G4:h~ G4:e A4:e F#4:e D4:e | D5:e E5:e F#5:e G5:e F#5:e E5:e D5:e C5:e |
      B4:e D5:e G5:e B5:e D6:e C6:e B5:e A5:e | A5:e G5:e G5:e G5:e G5:e B5:e A5:e F#5:e |
      G5 r r:e D4:e G4:e B4:e | D5 D5 D5 D5 | E4 r r:e E4:e G4:e C5:e | E5 E5 E5 E5 |
      F4 r r:e F4:e B4:e D5:e | F5 F5 F5 F5 | G4 r r:e G3:e B3:e D4:e | F4 F4 F4 F4 |
      G#3 r r:e E4:e G#4:e B4:e | E5 E5 E5 A5:e r:e | D5 D5 D5 G5:e r:e | C5 C5 C5 C5 |
      C5 r r:e D4:e F#4:e A4:e :| C5 C5 C5 C5 | D4 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 |
      F#5 F#5 G5 G5 | C6 C6 B5 B5 | A5 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 | F#5 F#5 G5 G5 |
      A5 A5 D5 E5:e F#5:e | G5:e F#5:e G5:e B5:e A5:e G5:e F#5:e E5:e |
      D5:e E5:e F#5:e G5:e A5:e B5:e C6:e F#5:e | G5:e F#5:e G5:e B5:e A5:e G5:e F#5:e E5:e |
      D5:e E5:e F#5:e G5:e A5:e B5:e C6:e F#5:e | G5:e F#5:e G5:e B5:e A5:e G5:e F#5:e E5:e |
      D5:e E5:e F#5:e G5:e A5:e B5:e C6:e F#5:e | A5:e G5:e F#5:e G5:e F#5:e E5:e D5:e C5:e |
      B4:e C5:e C#5:e D5:e D5:e C5:e B4:e A4:e | G4 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 |
      D5 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 | D5 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 |
      D6:e B5:e B5:e B5:e B5:e G5:e G5:e G5:e | G5:e E5:e E5:e E5:e D5:e B4:e C5:e A4:e |
      G4 r r:e G4:e B4:e D5:e | G5 G5 G5 G5 | G4 r r:e B4:e D5:e G5:e | B5 B5 B5 B5 |
      G4 r r:e D5:e G5:e B5:e | D6 D6 D6 D6 | D6:h B5 G5 | D5:e D5:e G5:e G5:e B4:e B4:e D5:e D5:e |
      G4 r B5 r | G3:h r:h
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:h |: B3:e B3:e D4:e D4:e G4:e G4:e B4:e B4:e | C5:e C5:e C5:e C5:e B4:e B4:e B4:e B4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | F#4:e B4:e A4:e G4:e F#4:e E4:e D4:e C4:e | B3:e B3:e D4:e D4:e G4:e G4:e B4:e B4:e | C5:e C5:e C5:e C5:e B4:e B4:e B4:e B4:e | E5:e E5:e E5:e E5:e C5:e C5:e C5:e C5:e | [1 B4:e B4:e A4:e G4:e F#4:e E4:e D4:e C4:e :| [2 B4 r r:h | G5:h G5:e A5:e F#5:e D5:e | B5:h B5:e C6:e A5:e F#5:e | G5:h G5:e A5:e F#5:e D5:e | B5 B5:e B5:e B5:e G5:e G5:e G5:e | G5:e D5:e D5:e D5:e D5:e B4:e B4:e G4:e | D5 F#5 G5 G5 | F#5 D4 D4 r | r F#4 G4:e r:e A4:e r:e | B4:e r:e C#5:e r:e D5:e r:e E5:e r:e | D5:e E5:e E#5:e F#5:e C#5:e D5:e B4:e G4:e | F#4:h E4 r | A4:h C#4:e r:e D4:e r:e | E4:e r:e F#4:e r:e G4:e r:e r | F#4 F#5:h B4 | D5:h C#5 r | r:w | B4:e A4:e G4:e F#4:e E4 E4 | G4:e F#4:e E4:e D4:e C#4 r | B4:e A4:e G4:e F#4:e E4 r | C#4:e D4:e E4:e F4:e G4 r | C#4:e D4:e E4:e F4:e G4 r | E5:e C#5:e E5:e C#5:e E5:e C#5:e E5:e C#5:e | E5 r r:h | F#4:e F#4:e A3:e A3:e D4:e D4:e F#4:e F#4:e | G4:e G4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e D5:e C#5:e B4:e A4:e G4:e F#4:e E4:e | F#4:e F#4:e A3:e A3:e D4:e D4:e F#4:e F#4:e | G4:e G4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e | B4:e B4:e B4:e B4:e C5:e C5:e C5:e C5:e | F#4:e F#4:e F#4:e F#4:e G4 r | G4:e G4:e F#4:e F#4:e G4:e G4:e F#4:e F#4:e | G4:e G4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e | E4:e E4:e E4:e E4:e C#4:e C#4:e C#4:e C#4:e | D4:e F#4:e A4:e D5:e C#5:h | D5:e D4:e F#4:e A4:e B4:h | A4:e A3:e D4:e F#4:e G4:h | A4:e B4:e C#5:e D5:e C#5:e B4:e A4:e G4:e | F#4:e G4:e A4:e B4:e A4:e G4:e F#4:e E4:e | E4:e D4:e D4:e D4:e D4:e F#4:e E4:e C#4:e | D4:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A3:e A3:e D4:e D4:e C#4:e C#4:e C4:e C4:e | B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e | B3:e B3:e B4:e B4:e A4:e A4:e G4:e G4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e | F#4:e F#4:e G4:e G4:e A4:e A4:e B4:e B4:e | C5 r r:e D4:e F#4:e A4:e |: C5 C5 C5 C5 | Eb4 r r:h | G3:e G3:e Bb3:e Bb3:e Eb4:e Eb4:e G4:e G4:e | Ab4:e Ab4:e Ab4:e Ab4:e G4:e G4:e G4:e G4:e | F4:e F4:e F4:e F4:e Eb4:e Eb4:e Eb4:e Eb4:e | D4:e G4:e F4:e Eb4:e D4:e C4:e Bb3:e Ab3:e | G3:e G3:e Bb3:e Bb3:e Eb4:e Eb4:e G4:e G4:e | Ab4:e Ab4:e Ab4:e Ab4:e G4:e G4:e G4:e G4:e | C5:e C5:e C5:e C5:e Ab4:e Ab4:e Ab4:e Ab4:e | G4 r r:h | Eb5:h Eb5:e F5:e D5:e Bb4:e | G5:h G5:e Ab5:e F5:e D5:e | Eb5:h Eb5:e F5:e D5:e Bb4:e | G5 G4 r G4 | r G4 G4 G4 | r G4 r G4 | r G4 G4 G4 | r Eb4 r Eb4 | r Eb4 Eb4 Eb4 | r A4 r A4 | r A4 A4 A4 | r Bb4 r Bb4 | r Bb4 Bb4 Bb4 | G5:e Eb5:e Eb5:e Eb5:e Eb5:e Bb4:e Bb4:e Bb4:e | Bb4:e G4:e G4:e G4:e G4:e Eb4:e Eb4:e C#4:e | D4 F#5 G5 G5 | F#5 D4 D4 r | r B3 C4:e r:e D4:e r:e | E4:e r:e F#4:e r:e G4:e r:e A4:e r:e | G4:e A4:e A#4:e B4:e F#4:e G4:e E4:e C4:e | B3:h A3 r | D4:h D4:e r:e G3:e r:e | A3:e r:e B3:e r:e C4:e r:e r | B3 B4:h E4 | G4:h F#4 r | r:w | E4:e D4:e C4:e B3:e A3 A3 | C5:e B4:e A4:e G4:e F#4 r | A4:e G4:e F#4:e E4:e D4 r | r C4 C4 r | r C4 C4:e F#5:e D5:e F#5:e | A5:e F#5:e A5:e F#5:e A5:e F#5:e A5:e F#5:e | A5 r r:h | B3:e B3:e D4:e D4:e G4:e G4:e B4:e B4:e | C5:e C5:e C5:e C5:e B4:e B4:e B4:e B4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | F#4:e G4:e F#4:e E4:e D4:e C4:e B3:e A3:e | B3:e B3:e G3:e G3:e B3:e B3:e D4:e D4:e | C4:e C4:e C4:e C4:e B3:e B3:e B3:e B3:e | E4:e E4:e E4:e E4:e F4:e F4:e F4:e F4:e | B3:e B3:e B3:e B3:e C4 r | C4:e C4:e B3:e B3:e C4:e C4:e B3:e B3:e | C4:e C4:e C4:e C4:e B3:e B3:e B3:e B3:e | E4:e E4:e E4:e E4:e F#4:e F#4:e F#4:e F#4:e | G4:e B3:e D4:e G4:e F#4:h | G4:e G3:e B3:e D4:e E4:h | D4:e D5:e B4:e G4:e D4:h | D4:e E4:e F#4:e G4:e F#4:e E4:e D4:e C4:e | B3:e D4:e G4:e B4:e D5:e C5:e B4:e A4:e | A4:e G4:e G4:e G4:e G4:e B4:e A4:e F#4:e | G4:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e | B3:e B3:e B3:e B3:e A3:e A3:e B3:e B3:e | C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e | C4:e C4:e G4:e G4:e F4:e F4:e E4:e E4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | B3:e B3:e C4:e C4:e D4:e D4:e E4:e E4:e | F4 r r:e G3:e B3:e D4:e | F4 F4 F4 F4 | G#3 r r:h | D5 D5 C#5 r | C5 C5 B4 r | G4 G4 G4 G4 | F#4 r r:e D4:e F#4:e A4:e :| C5 C5 C5 C5 | D4 r r:h | B3:e B3:e D4:e D4:e G4:e G4:e B4:e B4:e | C5:e C5:e C5:e C5:e B4:e B4:e B4:e B4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | F#4:e B4:e A4:e G4:e F#4:e E4:e D4:e C4:e | B3:e B3:e D4:e D4:e G4:e G4:e B4:e B4:e | C5:e C5:e C5:e C5:e B4:e B4:e B4:e B4:e | E5:e E5:e E5:e E5:e C5:e C5:e C5:e C5:e | B4 G4 A4 B4 | r A4 G4 F#4 | r G4 A4 B4 | r A4 G4 F#4 | r G4 A4 B4 | r A4 F#4 C5 | B4:h D5:e C5:e B4:e A4:e | G4:e A4:e A#4:e B4:e B4:e A4:e G4:e F#4:e | G4 r r G5 | F#5 G5 A5:q. B5:s C6:s | A#5 B5 r G5 | F#5 G5 A5:q. B5:s C6:s | A#5 B5 r G5 | F#5 G5 A5:q. B5:s C6:s | B5:e G5:e G5:e G5:e G5:e B4:e B4:e B4:e | E5:e C5:e C5:e C5:e B4:e G4:e A4:e F#4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e | G4 r G5 r | G3:h r:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:h |: G3:e G3:e B3:e B3:e D4:e D4:e G4:e G4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e G4:e F#4:e E4:e D4:e C4:e B3:e A3:e | G3:e G3:e B3:e B3:e D4:e D4:e G4:e G4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e F#4:e F#4:e G4:e A4:e | [1 G4:e G4:e F#4:e E4:e D4:e C4:e B3:e A3:e :| [2 G4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4 G4:q. A4:e F#4:e D4:e | B4:h B4:e C5:e A4:e F#4:e | G4 B4:e B4:e B4:e G4:e G4:e G4:e | G4:e D4:e D4:e D4:e D4:e B3:e B3:e G3:e | D4:e D5:e C5:e D5:e B4:e D5:e B4:e G4:e | D4 D4 D4 r | r D4 E4:e r:e F#4:e r:e | G4:e r:e A4:e r:e B4:e r:e C#5:e r:e | D5 r G3 r | A3:e G#3:e A3:e G#3:e A3:e B3:e G3:e E3:e | D3:e r:e F#3 G3:e r:e A3:e r:e | B3:e r:e C#4:e r:e D4:e r:e E4:e r:e | A3:h B3 D4 | G#4:h A4 r | r:w | r:w | C#3:e D3:e E3:e F#3:e G3 r | C#4:e D4:e E4:e F#4:e G4 r | r C#4:e D4:e E4 r | r C#4:e D4:e E4 r | A4 Bb4 A4 Bb4 | A4 r r:h | D4:e D4:e F#3:e F#3:e A3:e A3:e D4:e D4:e | E4:e E4:e E4:e E4:e D4:e D4:e D4:e D4:e | E4:e E4:e E4:e E4:e D4:e D4:e D4:e D4:e | C#4:e B4:e A4:e G4:e F#4:e E4:e D4:e C#4:e | D4:e D4:e F#3:e F#3:e A3:e A3:e D4:e D4:e | E4:e E4:e E4:e E4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4 r | E4:e E4:e D#4:e D#4:e E4:e E4:e D#4:e D#4:e | E4:e E4:e E4:e E4:e D4:e D4:e D4:e D4:e | B3:e B3:e B3:e B3:e A3:e A3:e A3:e A3:e | A3:h A3:e C#4:e E4:e A3:e | A4:h A4:e B4:e G4:e A4:e | F#4:h F#4:e G4:e E4:e C#4:e | D4:e A4:e A4:e A4:e A4:e C#4:e C#4:e C#4:e | D4:e E4:e F#4:e G4:e F#4:e E4:e A4:e G4:e | G4:e F#4:e F#4:e F#4:e F#4:e A4:e G4:e E4:e | D4:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e | F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e D4:e D4:e C4:e C4:e B3:e B3:e | A3:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | D4:e D4:e E4:e E4:e F#4:e F#4:e G4:e G4:e | A4 r r:e D4:e F#4:e A4:e |: C5 C5 C5 C5 | Eb4 r r:h | Eb3:e Eb3:e G3:e G3:e Bb3:e Bb3:e Eb4:e Eb4:e | F4:e F4:e F4:e F4:e Eb4:e Eb4:e Eb4:e Eb4:e | Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e | Bb3:e Eb4:e D4:e C4:e Bb3:e Ab3:e G3:e F3:e | Eb3:e Eb3:e G3:e G3:e Bb3:e Bb3:e Eb4:e Eb4:e | F4:e F4:e F4:e F4:e Eb4:e Eb4:e Eb4:e Eb4:e | Eb4:e Eb4:e Eb4:e Eb4:e D4:e D4:e Eb4:e F4:e | Eb4:e Bb3:e G3:e Bb3:e Ab3:e Bb3:e Ab3:e Bb3:e | G3:e Bb3:e G3:e Bb3:e Ab3:e Bb3:e Ab3:e Bb3:e | G3 Eb4:q. F4:e D4:e Bb3:e | G4:h G4:e Ab4:e F4:e D4:e | Eb4 Eb4 r Eb4 | r Eb4 Eb4 Eb4 | r F4 r F4 | r F4 F4 F4 | r G4 r G4 | r G4 G4 G4 | r D4 r D4 | r D4 D4 D4 | r G4 r G4 | r G4 G4 G4 | G4:e Eb4:e Eb4:e Eb4:e Eb4:e Bb3:e Bb3:e Bb3:e | Bb3:e G3:e G3:e G3:e G3:e Eb3:e Eb3:e C#3:e | D3:e D4:e C4:e D4:e Bb3:e D4:e Bb3:e G3:e | D4 D3 D3 r | r G3 A3:e r:e B3:e r:e | C4:e r:e D4:e r:e E4:e r:e F#4:e r:e | G4 r C3 r | D3:e C#3:e D3:e C#3:e D3:e D#3:e E3:e F#3:e | G3:e r:e B3 C4:e r:e D3:e r:e | E3:e r:e F#3:e r:e G3:e r:e A3:e r:e | B3 E4:h G4 | C#5:h D5 r | r:w | r:w | F#3:e G3:e A3:e B3:e C4 r | F#3:e G3:e A3:e B3:e C4 r | F#3:e G3:e A3:e A3:e A3 r | F#3:e G3:e A3:e A3:e A3 r | D5 Eb5 D5 Eb5 | D5 r r:h | G3:e G3:e B3:e B3:e D4:e D4:e G4:e G4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e E4:e D4:e C4:e B3:e A3:e G3:e F#3:e | G3:e G3:e D3:e D3:e G3:e G3:e B3:e B3:e | A3:e A3:e A3:e A3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e G3 r | A3:e A3:e G#3:e G#3:e A3:e A3:e G#3:e G#3:e | A3:e A3:e A3:e A3:e G3:e G3:e G3:e G3:e | A3:e A3:e A3:e A3:e D4:e D4:e D4:e D4:e | D3:h D3:e F#3:e A3:e D3:e | D4:h D4:e E4:e C4:e D4:e | B3:h B3:e C4:e A3:e F#3:e | G3:e D4:e D4:e D4:e D4:e F#4:e F#4:e F#4:e | G4:e B4:e B3:e D4:e E4:e E5:e D5:e C5:e | C5:e B4:e B4:e B4:e B4:e D5:e C5:e A4:e | G4:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:e G3:e G3:e G3:e F#3:e F#3:e F3:e F3:e | E3:e E3:e E3:e E3:e E3:e E3:e E3:e E3:e | E3:e E3:e E4:e E4:e D4:e D4:e C4:e C4:e | B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e | G3:e G3:e A3:e A3:e B3:e B3:e C4:e C4:e | D4 r r:e G3:e B3:e D4:e | F4 F4 F4 F4 | G#3 r r:h | B4 B4 A4 r | A4 A4 G4 r | E4 E4 Eb4 Eb4 | D4 r r:e D4:e F#4:e A4:e :| C5 C5 C5 C5 | D4 r r:h | G3:e G3:e B3:e B3:e D4:e D4:e G4:e G4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e G4:e F#4:e E4:e D4:e C4:e B3:e A3:e | G3:e G3:e B3:e B3:e D4:e D4:e G4:e G4:e | A4:e A4:e A4:e A4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e F#4:e F#4:e G4:e A4:e | G4 B3 C4 D4 | r C4 B3 A3 | r B3 C4 D4 | r C4 B3 A3 | r B3 C4 D4 | r C4 A3 A4 | G4:h. E4 | D4:h. C4 | D4 r r:h | r:h r:e D4:e F#4:e A4:e | D5 D5 D5 D5 | D3 r r:e D4:e F#4:e A4:e | D5 D5 D5 D5 | D3 r r:e D4:e F#4:e A4:e | G4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | C4:e G4:e G4:e G4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4 r G4 r | G3:h r:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r:h |: G3:h r:h | D3 r G3 r | F#3 r G3 r | D3 r r:h | G3:h r:h | D3 r E3 r | C3 r D3 r | [1 G3 G3 B2 D3 :| [2 G2:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G2:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | G3:h G3:e A3:e F#3:e D3:e | B3:h B3:e C4:e A3:e F#3:e | G3 B3:e B3:e B3:e G3:e G3:e G3:e | G3:e D3:e D3:e D3:e D3:e B2:e B2:e G2:e | D3:e D4:e C4:e D4:e B3:e D4:e B3:e G3:e | D3 D3 D3 r | r:w | r:w | r:w | r:w | r D3 E3:e r:e F#3:e r:e | G3:e r:e A3:e r:e B3:e r:e C#4:e r:e | D4 D3 B2 E3 | A2:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A2:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A2:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A2:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A2:e A3:e A3:e A3:e A3 r | Bb3:h A3 r | Bb3:h A3 r | r:w | r:w | D3:h r:h | A3 r D4 r | C#4 r D4 r | A3 r r:h | D3:h r:h | A3 r B3 r | G3 r A3 r | C4:h B3 r | G3:h r:h | A3 r B3 r | G3 r A3 r | F#3:h E3:h | D3:h G3:h | A3:h A2:h | F#3:e F#3:e F#3:e F#3:e E3:e E3:e E3:e E3:e | D3:e D3:e D3:e D3:e G3:e G3:e G3:e G3:e | A3:e A3:e A3:e A3:e A2:e A2:e A2:e A2:e | D3 D3 F#3 A3 | D4 D3 r:h | r D3 G3 B3 | D4 D3 r:h | r D3 F#3 A3 | D4 D3 r:h | r:h r:e D3:e F#3:e A3:e |: C4 C4 C4 C4 | Eb3 r r:h | Eb3:h r:h | Bb2 r Eb3 r | D3 r Eb3 r | Bb2 r r:h | Eb3:h r:h | Bb2 r C3 r | Ab2 r Bb2 r | Eb2:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e | Eb2:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e Eb3:e | Eb3:h Eb3:e F3:e D3:e Bb2:e | G3:h G3:e Ab3:e F3:e D3:e | Eb3 Eb3 r Eb3 | r Eb3 Eb3 Eb3 | r D3 r D3 | r D3 D3 D3 | r C3 r C3 | r C3 C3 C3 | r F#3 r F#3 | r F#3 F#3 F#3 | r G3 r G3 | r G3 G3 G3 | G3:e Eb4:e Eb4:e Eb4:e Eb4:e Bb3:e Bb3:e Bb3:e | Bb3:e G3:e G3:e G3:e G3:e Eb3:e Eb3:e C#3:e | D3:e D4:e C4:e D4:e Bb3:e D4:e Bb3:e G3:e | D4 D3 D3 r | r:w | r:w | r:w | r:w | r G2 A2:e r:e B2:e r:e | C3:e r:e D3:e r:e E3:e r:e F#3:e r:e | G3 E3 G3 A3 | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | D3:e D3:e D3:e D3:e D3 r | Eb3:h D3 r | Eb3:h D3 r | r:w | r:w | G3:h r:h | D3 r G3 r | F#3 r G3 r | D3 r r:h | G2:h r:h | D3 r E3 r | C3 r D3 r | F3:h E3 r | C3:h r:h | D3 r E3 r | C3 r D3 r | B2:h A2:h | G2:h C3:h | D3:h D2:h | B2:e B3:e B3:e B3:e A3:e A3:e A3:e A3:e | G3:e G3:e G3:e G3:e C3:e C3:e C3:e C3:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | G3 G2 B2 D3 | G3 G2 r:h | r G2 C3 E3 | G3 G2 r:h | r G2 B2 D3 | G3 G2 r:h | r:h r:e G2:e B2:e D3:e | F3 F3 F3 F3 | G#2 r r:h | r:w | r:w | r:w | r:h r:e D3:e F#3:e A3:e :| C4 C4 C4 C4 | D3 r r:h | G3:h r:h | D3 r G3 r | F#3 r G3 r | D3 r r:h | G3:h r:h | D3 r E3 r | C3 r D3 r | G2 r r:e D3:e G3:e B3:e | D4 D4 D4 D4 | B3 r r:e D3:e G3:e B3:e | D4 D4 D4 D4 | B3 r r:e D3:e G3:e B3:e | D4 D4 D#4 D#4 | E4:h C4:h | D4:h D3:h | G3:e D4:e D4:e D4:e C4:e D4:e B3:e D4:e | A3:e D4:e G3:e D4:e F#3:e D4:e D3:e D4:e | G3:e D4:e D4:e D4:e C4:e D4:e B3:e D4:e | A3:e D4:e G3:e D4:e F#3:e D4:e D3:e D4:e | G3:e D4:e D4:e D4:e C4:e D4:e B3:e D4:e | A3:e D4:e G3:e D4:e F#3:e D4:e D3:e D4:e | G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e | C3:e C3:e C3:e C3:e D3:e D3:e D3:e D3:e | G2 r r:h | r:h r:e G2:e B2:e D3:e | G3 G3 G3 G3 | G2 r r:e G2:e B2:e D3:e | G3 G3 G3 G3 | G2 r r:e G2:e B2:e D3:e | G3 D4 B3 G3 | D3 G3 B2 D3 | G2 r G3 r | G2:h r:h
        `,
      },
    ],
  },
  {
    slug: "haydn-emperor-quartet-poco-adagio",
    part: "Violin 1",
    title: "Emperor Quartet, Poco adagio cantabile (theme and variations)",
    composer: "Joseph Haydn, Op. 76 No. 3",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 66,
    pickup: 2,
    level: "Advanced",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=385",
    // Violin I, complete movement (104 bars + pickup): the theme, then variations I-IV. The first violin has the tune in the theme and variation IV, a running figure in variation I and counter-melodies in II and III. Grace notes and turns omitted.
    notes: `
      G4:q. A4:e | B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h G4:q. A4:e |
      B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h A4 B4 | A4:e F#4:e D4 C5 B4 |
      A4:e F#4:e D4 D5 C5 | B4:q. B4:e C#5 C#5:e D5:e | D5:h G5:q. F#5:e | E5 D5 E5:q. D5:e |
      C5 B4 A4:q. B4:s C5:s | D5:e E5:e C5:e A4:e G4 A4:e G4:e | G4:h G5:q. F#5:e | E5 D5 E5:q. D5:e |
      C5 B4 A4:q. B4:s C5:s | D5:e E5:e C5:e A4:e G4 A4:e G4:e |
      G4:h B3:s D4:s G4:s B4:s D5:s G5:s F#5:s E5:s |
      D5:s G5:s B5:s G5:s F#5:s D4:s F#5:s G5:s G#5:s A5:s C6:s F#5:s A5:s G5:s B5:s D5:s |
      D5:s C5:s E5:s C5:s A#4:s B4:s F#4:s G4:s r:s G5:s D6:s C6:s F#5:s C6:s A#5:s B5:s |
      r:s E5:s B5:s A5:s D5:s A5:s F#5:s G5:s r:s C5:s G5:s F#5:s A5:s G5:s B5:s G5:s |
      F#5:s A5:s C#6:s D6:s D4:s E4:s C4:s D4:s B3:s D4:s G4:s B4:s D5:s G5:s F#5:s E5:s |
      D5:s G5:s B5:s G5:s F#5:s D4:s F#5:s G5:s G#5:s A5:s C6:s F#5:s A5:s G5:s B5:s D5:s |
      D5:s C5:s E5:s C5:s A#4:s B4:s F#4:s G4:s r:s G5:s D6:s C6:s F#5:s C6:s A#5:s B5:s |
      r:s E5:s B5:s A5:s D5:s A5:s F#5:s G5:s r:s C5:s G5:s F#5:s A5:s G5:s B5:s G5:s |
      F#5:s A5:s C#6:s D6:s D5 D4:s F#4:s D5:s F#4:s D4:s G4:s D5:s G4:s |
      D4:s F#4:s A4:s C#5:s D5:s F#5:s A5:s D6:s A5:s F#5:s D5:s F#5:s G5:s D5:s B4:s G4:s |
      D4:s F#4:s A4:s C#5:s D5:s F#5:s A5:s D6:s B4:s D5:s G5:s B5:s D4:s A5:s F#5:s D4:s |
      E4:s G4:s B4:s E5:s G5:s B5:s G5:s E5:s A3:s C#4:s E4:s G4:s C#5:s E5:s G5:s G4:s |
      F#4:s D5:s A4:s F#4:s D4:s E4:s C4:s D4:s B3:s D4:s G4:s B4:s D5:s G5:s B3:s G4:s |
      C4:s G4:s E5:s G4:s B3:s G4:s D5:s G4:s C4:s E4:s G4:s C5:s E5:s G5:s B3:s G4:s |
      A3:s C4:s D4:s F#4:s G4:s B4:s D5:s G5:s C4:s D4:s F#4:s A4:s C5:s F#5:s G5:s A5:s |
      B4:s G5:s C5:s G5:s E4:s G5:s C#4:s E5:s D4:s G4:s B4:s D5:s D4:s C5:s F#5:s C5:s |
      B4:s G5:s D5:s B4:s G4:s D4:s B3:s D4:s G3:s3 B3:s3 D4:s3 G4:s3 B4:s3 D5:s3 G5:s B4:s B3:s G4:s |
      C4:s G4:s E5:s G4:s B3:s G4:s D5:s G4:s C4:s E4:s G4:s C5:s E5:s G5:s B3:s G4:s |
      A3:s C4:s D4:s F#4:s G4:s B4:s D5:s G5:s C4:s D4:s F#4:s A4:s C5:s F#5:s G5:s A5:s |
      B4:s G5:s C5:s G5:s E4:s G5:s C#4:s E5:s D4:s G4:s B4:s D5:s D4:s C5:s F#5:s C5:s |
      B4:s G5:s D5:s B4:s G4:e r:e r:e D5:e B4:e F#4:e | G4:e G5 F#5:e r:e E5 D5:e~ |
      D5:e C5 B4:e r:e C#5 D5:e | E5:e F#5 G5:e D6:e C6 B5:e~ |
      B5:e A5:e G5:s F#5:s E5:s D5:s r:e D5:e B4:e F#4:e | G4:e G5 F#5:e r:e E5 D5:e~ |
      D5:e C5 B4:e r:e C#5 D5:e | E5:e F#5 G5:e D6:e C6 B5:e~ |
      B5:e A5:e G5:s F#5:s E5:s D5:s r:e D5 C#5:e | D5:e F#5:e A5:e F#5:e D5:e E5 D5:e~ |
      D5:e C5:e B4:e A4:e G#4:s A4:s B4:s A4:s C5:s B4:s E5:s D5:s |
      C#5:s D5:s E5:s D5:s G5:s F#5:s A5:s G5:s B5 A5:s G5:s F#5:s G5:s |
      G5 F#5 E5:s D#5:s E5:s G5:s C#5:e D5:e~ | D5:e C5 B4:e C5:s B4:s C5:s E5:s A#4:e B4:e~ |
      B4:e A4 G4:e E5:s D#5:s E5:s D#5:s E5:e D5:s C5:s | B4:e A4:e C5:e E5:e G4 F#4 |
      G4 r E5:s D#5:s E5:s G5:s C#5:e D5:e~ | D5:e C5 B4:e C5:s B4:s C5:s E5:s A#4:e B4:e~ |
      B4:e A4 G4:e E5:s D#5:s E5:s D#5:s E5:e D5:s C5:s | B4:e A4:e C5:e E5:e G4 F#4 |
      G4 r r:e E4:e B3:e C#4:e | D4:e G4 F#4:e E4:e A4 G4:e | C4 B3 G#4:e A4:e F#4:e G4:e |
      E4:e F#4:e D#4:e E4:e C4:e C#4 A3:e | D4:h r:h | r:e G5 F#5:e r:e A5 G5:e |
      F#5:e E6 D6 C6 B5:e~ | B5:e A5 G5:e~ G5:s F#5:s G5:s F#5:s G5:e C#5:e | D5:h r:h | r:w | r:w |
      r:w | r:h B4:e C5:e C#5:e D5:e~ | D5:e C5 B4:e C5:e B4:e Bb4:e A4:e |
      G4:e G4:e F#4:e F4:e E4:e G4:e F#4:e A4:e | G4:e B4:e C5:e E5:e G4 F#4 |
      G4 r B4:e C5:e C#5:e D5:e~ | D5:e C5 B4:e C5:e B4:e Bb4:e A4:e |
      G4:e G4:e F#4:e F4:e E4:e G4:e F#4:e A4:e | G4:e B4:e C5:e E5:e G4 F#4 | G4 r G4:q. A4:e |
      B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h G5:q. A5:e | B5 A5 C6 B5 |
      A5:e F#5:e G5 E6 D6 | C6 B5 A5 B5:e G5:e | D6:h A5 B5 | A5:e F#5:e D5 C6 B5 |
      A5:e F#5:e D5 D6 C6 | B5:q. B5:e C#6 C#6:e D6:e | D6:h G6:q. F#6:e | E6 D6 E6:q. D6:e |
      C6 B5 A5:q. B5:s C6:s | D6:e E6:e C6:e A5:e G5 A5:e G5:e |
      G5:e A5:s B5:s C6:s D6:s E6:s F#6:s G6:q. F#6:e | E6 D6 E6:q. D6:e | C6 B5 A5:q. B5:s C6:s |
      D6:e E6:e C6:e A5:e G5 A5:e. G5:s | G5:h~ G5:q. F5:e | E5:h D5:h~ | D5:e C5 B4 A4:e A4:e A4:e |
      A4:w | B4:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          B3:q. D4:e | G4 F#4 A4 G4 | C4 B3 C5 B4 | F#4 G4 E4:h | D4:h B3:q. D4:e | G4 F#4 A4 G4 | C4 B3 C5 B4 | F#4 G4 E4:h | D4:h F#4 G4 | F#4 r F#4 G4 | F#4 r B4 A4 | G4:h. G4:e F#4:e | F#4:h G4:q. G4:e | G4:e. A4:s B4 C5:q. B4:e | F#4 G4 F#4:q. G4:s A4:s | G4 E4:e A4:e G4 F#4 | G4:h G4:q. G4:e | G4:e. A4:s B4 C5:q. B4:e | F#4 G4 F#4:q. G4:s A4:s | G4 E4:e A4:e G4 F#4 | G4:h G4:q. A4:e | B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h G4:q. A4:e | B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h A4 B4 | A4:e F#4:e D4 C5 B4 | A4:e F#4:e D4 D5 C5 | B4:q. B4:e C#5 C#5:e D5:e | D5:h G5:q. F#5:e | E5 D5 E5:q. D5:e | C5 B4 A4:q. B4:s C5:s | D5:e E5:e C5:e A4:e G4 A4:e G4:e | G4 r G5:q. F#5:e | E5 D5 E5:q. D5:e | C5 B4 A4:q. B4:s C5:s | D5:e E5:e C5:e A4:e G4 A4:e. G4:s | G4 r B3:q. C4:e | D4 C4 F#4 G4 | F#4:e A4 G4:e G4 F#4 | E4 D4 F#4 G4 | F#4 r B3:q. C4:e | D4 C4 F#4 G4 | F#4:e A4 G4:e G4 F#4 | E4 D4 F#4 G4 | F#4 r F#4 G4 | F#4:h F#4 G4 | F#4:h F#4 D4 | D4:h G4:q. B4:e | B4 A4 B4 A4 | G4 F#4 G4:q. F#4:e | E4 D4 C5:s B4:s C5:s B4:s C5:e B4:s A4:s | G4 E4:e C4:e B3 C4 | B3 r B4 A4 | G4 F#4 G4:q. F#4:e | E4 D4 C5:s B4:s C5:s B4:s C5:e B4:s A4:s | G4 E4:e C4:e B3 C4 | B3 r r:h | r:h r:h | F#4:e E5 D5 C5 B4:e~ | B4:e A4 G4 G4 G4:e | F#4:h r:e E4:e B3:e C#4:e | D4:w~ | D4:e C5 B4:s A4:s G#4:e A4:e F#4:e G4:e | E4:e F#4:e D#4:e E4:e C4:e C#4 A3:e | D4:h F#4 G4 | F#4 r A4 G4 | F#4 r D4 F#4 | G4:h~ G4:e Bb4:e A4:e G4:e | F#4:h E4:q. D4:e | G#4:e A4:e F#4:e G4:e r:h | r:h r:e E4:e D4:e F#4:e | r:e E4 C4:e B3 C4 | B3 r E4:q. D4:e | G#4:e A4:e F#4:e G4:e r:h | r:h r:e E4:e D4:e F#4:e | r:e E4 C4:e B3 C4 | B3 r B3 C#4 | D4:h A4 G4 | D#4 E4 G4:e. A4:s B4 | E4:e. F#4:s G4:h G4 | F#4:h B4 C#5 | D5:h A5 G5 | D#5 E5 G5:e. A5:s B5 | E5:e. F#5:s G5:h G5 | F#5:h F#5 G5 | F#5 r E5:e F#5:e G5:e G5:e | F#5 r r:e B5 A5:e~ | A5:e D5:e G5:e F#5:e E5:e G5:e F#5:e E5:e | F#5:h G5:e A5:e B5:e D6:e~ | D6:e C6 B5:e E5:e F#5:e G5:e G#5:e | A5 G5:h F#5:e G5:s A5:s | G5 E5:e A5:e G5 F#5 | G5 r B5:e C6:e A#5:e B5:e | G#5:e A5:e F#5:e G5:e G5:q. F5:e | E5:e F#5:e G5:e F#5:e E5 D5~ | D5:e B4:e C5:e E5:e B4 C5 | B4:q. C5:e D5:e C#5:e D5:e D5:e | D5 C5:h B4:e A4:e | G4:h F#4:e F#4:e F#4:e F#4:e | F#4:w | G4:w
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G3 r | r:h D4 D4 | F#3:e A3:e G3 r:h | A3 B3 E4 G3 | F#3:h G3 r | r:h D4 D4 | F#3:e A3:e G3 r:h | A3 B3 E4 G3 | F#3:h D4 D4 | D4 r A3 G3:e B3:e | D4 r D4 E4:e F#4:e | G4 G3 E4 E4:e D4:e | D4:h D4:h | E4:e. F#4:s G4 G4:q. G4:e | A4 B4 D4:h | G3 E4:e C4:e B3 C4 | B3:h D4:h | E4:e. F#4:s G4 G4:q. G4:e | A4 B4 D4:h | G3 E4:e C4:e B3 C4 | B3:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h D3:h~ | D3 G3 r:h | r:h D3:h~ | D3 r r:h | r:h D3:h~ | D3 G3 r:h | r:h D3:h~ | D3 r D3:h~ | D3:w~ | D3:h A3 F#3 | G3:h E3:h | D3:h r:h | r:h r:h | r:h F#3:q. G3:s A3:s | B3:e C4:e C4 D3:h | G3 r r:h | r:h r:h | r:h F#3:q. G3:s A3:s | B3:e C4:e C4 D3:h | G3 r G4:q. A4:e | B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h G4:q. A4:e | B4 A4 C5 B4 | A4:e F#4:e G4 E5 D5 | C5 B4 A4 B4:e G4:e | D5:h A4 B4 | A4:e F#4:e D4 C5 B4 | A4:e F#4:e D4 D5 C5 | B4:q. B4:e C#5 C#5:e D5:e | D5:h G5:q. F#5:e | E5 D5 E5:q. D5:e | C5 B4 A4:q. B4:s C5:s | D5:e E5:e C5:e A4:e G4 A4:e. G4:s | G4:e A4:s B4:s C5:s D5:s E5:s F#5:s G5:q. F#5:e | E5 D5 E5:q. D5:e | C5 B4 A4:q. B4:s C5:s | D5:e E5:e C5:e A4:e G4 A4:e. G4:s | G4 r G3:h | G3 F#3:h G3 | F#3 E3 C4 B3 | C4 D4 E4:h | D4 r G4:h~ | G4 F#4:h G4 | F#4 E4 C5 B4 | C5 D5 E5:h | F#4 r D5 C#5 | D5 C5:e B4:e A4 G4:e C#5:e | D5:q. C5:e B4:e G#4:e A4:e F#4:e | G4:e A4:e B4:e A4:e G4:e B4:e A4:e G4:e | A4 r D5:e C5:e B4:e B4:e | C5:e E5:e F#5:e G5 G4:s A4:s B4:e E4:e | E4:e F#4:e G4:e F#4:e E4 D4~ | D4:e G4 E5:e B4 C5 | B4 r E5:q. D5:e~ | D5:e C5 B4:e A#4:e B4:e C5:e G#4:e | A4:e D#4:e E4:e F#4:e G4:e G4:e F#4:e A4:e | G4:e B4:e E4:e C5:e D4:e G4:e F#4:e F#4:e | G4:e B3:e D4:e E4:e F4:e E4:e F4:e B3:e | C4:e D4:e E4:e F#4:e G4:e F#4:e G4:e F4:e | E4 D4 C4:e Eb4:e Eb4:e Eb4:e | Eb4:w | D4:w
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G3 r | r:h F#3 G3 | D3 G2 r:h | D3 G3 C3 C#3 | D3:h G3 r | r:h F#3 G3 | D3 G2 r:h | D3 G3 C3 C#3 | D3:h D3 D3 | D3 r D3 D3 | D3 r B2 C3:e D3:e | E3:h A2 A2 | D3:h B3:q. B3:e | C4 G3 C3:q. G3:e | D3 G3 C3:h | B2 C3 D3 D3 | G2:h B3:q. B3:e | C4 G3 C3:q. G3:e | D3 G3 C3:h | B2 C3 D3 D3 | G2:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h G3:q. A3:e | B3 A3 C4 B3 | A3:e F#3:e G3 E4 D4 | C4 B3 A3 B3:e G3:e | D4:h G3:q. A3:e | B3 A3 C4 B3 | A3:e F#3:e G3 E4 D4 | C4 B3 A3 B3:e G3:e | D4:h A3 B3 | A3:e F#3:e D3 C4 B3 | A3:e F#3:e D3 D4 C4 | B3:q. B3:e C#4 C#4:e D4:e | D4:h G4:q. F#4:e | E4 D4 E4:q. D4:e | C4 B3 A3:q. B3:s C4:s | D4:e E4:e C4:e A3:e G3 A3:e. G3:s | G3:e A3:s B3:s C4:s D4:s E4:s F#4:s G4:q. F#4:e | E4 D4 E4:q. D4:e | C4 B3 A3:q. B3:s C4:s | D4:e E4:e C4:e A3:e G3 A3:e. G3:s | G3 G2 r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:h | r:h r:e D4:e B3:e A3:s G3:s | D3 r:s D3:s F#3:s A3:s D4:e D#4:e E4:e C#4:e | D4:q. C4 B3 A3:e~ | A3:e D3:e G3:e F#3:e E3:e Eb3:e Eb2:e Eb3:e | D3 D2 r:h | r:h A3:e G#3:e G3:e F#3:e | E3:e E4:e D#4:e D4:e C#4 C4 | B3:e G#3:e A3:e C3:e D3:h | G3 r r:h | r:h A3:e G#3:e G3:e F#3:e | E3:e E4:e D#4:e D4:e C#4 C4 | B3:e G#3:e A3:e C3:e D3:h | G3 G2 E3:h | D3:h D#3 E3 | B2 E3 C3 G3 | A3 G3 C4 C#4 | D4 D3 E4:h | D4:h D#4 E4 | B3 E4 C4 G4 | A4 G4 C4 C#4 | D4:w~ | D4:w~ | D4:w~ | D4:w~ | D4 E4:s F#4:s G4:s A4:s B4:e A4:e G4:e G4:e | G4:h C4 B3 | A3 E4:e D4:e C#4 C4 | B3 C4 D4 D3 | G3 r r:h | r:h A#3:e B3:e C4:e G#3:e | A3:e D#3:e E3:e D3:e C#3:e A2:e C3:e D2:e | B2:e G#2:e A2:e C3:e D3:h | G3:w~ | G3:w~ | G3:h~ G3:e G2:e G2:e G2:e | G2:w | G2:w
        `,
      },
    ],
  },
  {
    slug: "beethoven-romance-in-f",
    part: "Solo violin",
    title: "Romance No. 2 in F",
    composer: "Ludwig van Beethoven, Op. 50",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [4, 4],
    bpm: 52,
    level: "Advanced",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=911",
    // Solo violin, complete (103 bars). In the two long tutti passages (bars 9-19 and 48-57) the line follows the orchestra's first violins, which repeat the theme an octave lower. Grace notes and turns omitted; trills written as plain notes.
    notes: `
      F5:h A5:e. G5:s Bb5:e. G5:s | F5~ F5:s E5:s G5:s E5:s C5 r:e C5:e |
      F5 G5:s F#5:s G5:s G#5:s A5 Bb5:s A5:s Bb5:s D6:s | A5~ A5:s Bb5:s B5:s C6:s G5 r:e C5:e |
      Bb5:q. G5:e E5:e F5:e E5:e F5:e | Bb5:q. G5:e E5:e C6:e B5:e C6:e |
      D6~ D6:s D6:s E6:s F6:s F5:q. A5:s G5:s | G5:q. C6:s E5:s F5:e r:e r |
      F4:h A4:e. G4:s Bb4:e. G4:s | F4~ F4:s E4:s G4:s E4:s C4 r:e C4:e |
      F4 G4:s F#4:s G4:s G#4:s A4 Bb4:s A4:s Bb4:s D5:s | A4~ A4:s Bb4:s B4:s C5:s G4 r:e C4:e |
      Bb4:q. G4:s F#4:t G4:t E4:e r:e r | Bb4:q. G4:s F#4:t G4:t E4:e C5:e B4:e C5:e |
      D5~ D5:s D5:s E5:s F5:s F4 A4:e. G4:s | F4 A4:e.~ A4:t A4:t D4 r | r Bb5:e.~ Bb5:t Bb5:t E5 F5 |
      G4~ G4:s A4:s Bb4:s D5:s D5:s C5:s Bb4:s A4:s A4:s G4:s Bb4:s E4:s | F4 C4:e.~ C4:t C4:t A3 r |
      A5:h C6:q. E5:e | F5:q. A5:s G5:s G5:q. Bb5:s A5:s |
      A5:q. Bb5:s C6:s D6:s E6:s F6:s E6:s F6:s D6:s C6:s Bb5:s | A5~ A5:s C6:s B5:s C6:s G5 r |
      A4:h G6:h~ |
      G6:s F6:s E6:s D6:s C#6:s D6:s F6:s D6:s C6:s Bb5:s D6:s Bb5:s A5:s G5:s F5:s E5:s |
      A5:e.~ A5:t Bb5:t D5:h F5:e E5:e | D5 r r:h | G3:h F6~ F6:t D6:t B5:t G5:t F5:t D5:t B4:t F4:t |
      E4:t F#4:t G4:t F#4:t G4:t B4:t C5:t B4:t C5:t D#5:t E5:t D#5:t E5:t F#5:t G5:t F#5:t G5:t B5:t C6:t B5:t C6:t D#6:t E6:t D#6:t E6:t D6:t C6:t B5:t A5:t G5:t F5:t E5:t |
      D5:t A4:t B4:t C#5:t D5:t E5:t F5:t E5:t D5:t A4:t B4:t C#5:t D5:t E5:t F5:t E5:t D5:t A4:t B4:t C#5:t D5:t E5:t F5:t G5:t A5:t G5:t F5:t E5:t D5:t C5:t B4:t A4:t |
      G4:s A4:t B4:t C5:t D5:t E5:t F5:t G5:s A5:t B5:t C6:t D6:t E6:t F6:t G6:e A6:e B6:e C7:e |
      D5:h G5:h | C5 r r:h |
      r:e C5:s D5:s E5:s F5:s G5:s G#5:s A5:s G#5:s A5:s F5:s C6:s B5:s C6:s A5:s | G5 r r:h |
      r:e C5:s D5:s E5:s F5:s F#5:s G5:s Ab5:s. F5:t C6:s. Ab5:t F6:e.~ F6:t Ab5:t |
      G5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 Ab5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 G5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 Ab5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 |
      B5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 B5:s3 C6:s3 D6:s3 C6:s3 Bb5:s3 A5:s3 G5:s3 A5:s3 Bb5:s3 A5:s3 G5:s3 F5:s3 |
      E5:s3 F5:s3 G5:s3 F5:s3 E5:s3 D5:s3 C5:s3 C#5:s3 D5:s3 Eb5:s3 E5:s3 F5:s3 F#5:s3 G5:s3 G#5:s3 A5:s3 Bb5:s3 B5:s3 C6:s3 B5:s3 D6:s3 C6:s3 Bb5:s3 G5:s3 |
      F5:h A5:e. G5:s Bb5:e. G5:s | F5~ F5:s E5:s G5:s E5:s C5 r:e C5:e |
      F5 G5:s F#5:s G5:s G#5:s A5 Bb5:s A5:s Bb5:s D6:s | A5~ A5:s Bb5:s B5:s C6:s G5 r:e C5:e |
      Bb5:q. G5:e E5:e F5:e E5:e F5:e | Bb5:q. G5:e E5:e C6:e B5:e C6:e |
      D6~ D6:s D6:s E6:s F6:s F5:q. A5:s G5:s | G5:q. C6:s E5:s F5:e r:e r |
      F4:h A4:e. G4:s Bb4:e. G4:s | F4~ F4:s E4:s G4:s E4:s C4 r:e C4:e |
      F4 G4:s F#4:s G4:s G#4:s A4 Bb4:s A4:s Bb4:s D5:s | A4~ A4:s Bb4:s B4:s C5:s G4 r:e C4:e |
      Bb4:q. G4:s F#4:t G4:t E4:e r:e r | Bb4:q. G4:s F#4:t G4:t E4:e C5:e B4:e C5:e |
      D5~ D5:s D5:s E5:s F5:s F4 A4:e. G4:s | F4 A4:e.~ A4:t A4:t D4 r | r Bb5:e.~ Bb5:t Bb5:t E5 F5 |
      G4~ G4:s Ab4:s Bb4:s Db5:s Db5:s C5:s Bb4:s Ab4:s Ab4:s G4:s Bb4:s E4:s |
      F6:h C6:q. Ab5:s F5:s | E5:e. F5:s G5:e. Ab5:s Bb5:e. C6:s Db6:e. E5:s |
      F5 F4 Ab5~ Ab5:s G5:t Ab5:t Bb5:s Ab5:s |
      Gb5:s3 F5:s3 Gb5:s3 Bb5:s3 Ab5:s3 Gb5:s3 F5:s3 Eb5:s3 Db5:s3 C5:s3 Bb4:s3 Ab4:s3 G4:s3 Ab4:s3 Bb4:s3 C5:s3 Db5:s3 Eb5:s3 F5:s3 Gb5:s3 Eb5:s3 C5:s3 Ab4:s3 Gb4:s3 |
      F4:s3 Db4:s3 Eb4:s3 F4:s3 Gb4:s3 Ab4:s3 Bb4:s3 C5:s3 Db5:s3 Eb5:s3 F5:s3 Gb5:s3 Ab5:s3 Bb5:s3 C6:s3 Db6:s3 Eb6:s3 E6:s3 F6:e A3:e |
      Bb3:e Bb5:s3 A5:s3 Bb5:s3 Eb5:s3 D5:s3 Eb5:s3 Gb5:s3 F5:s3 Gb5:s3 C5:s3 B4:s3 C5:s3 Eb5:s3 D5:s3 Eb5:s3 Gb4:s3 Bb4:s3 Ab4:s3 Gb4:s3 F4:s3 Eb4:s3 |
      Db4:h F4:e.~ F4:t Eb4:t Gb4:e.~ Gb4:t Eb4:t | Db4~ Db4:s C4:s Eb4:s C4:s Ab3:e r:e r | r:w |
      r:w | r:w | r:h C5:s G4:s C5:s E5:s G5:s E5:s G5:s E5:s |
      C5:e r:e r G5:s C5:s E5:s G5:s C6:s G5:s C6:s G5:s | E5:e r:e r r:h |
      C6:s E5:s G5:s C6:s E6:s C6:s E6:s C6:s E6:s G5:s C6:s E6:s G6:s E6:s G6:s E6:s |
      C6:e r:e r r:h |
      G5:s E5:s G5:s E5:s G5:s E5:s G5:s E5:s Ab5:s F5:s Ab5:s F5:s A5:s F#5:s A5:s F#5:s |
      Bb5:s G5:s Bb5:s G5:s Bb5:s G5:s Bb5:s G5:s C6:s A5:s C6:s A5:s C#6:s A5:s C#6:s A5:s |
      D6:s C#6:s D6:s Bb5:s C6:s B5:s C6:s A5:s Bb5:s A5:s Bb5:s G5:s A5:s G#5:s A5:s F#5:s |
      G5:t A5:t Bb5:t A5:t C6:t Bb5:t D6:t C6:t Bb5:t C6:t A5:t Bb5:t G5:t A5:t F#5:t A5:t G5:t A5:t Bb5:t A5:t C6:t Bb5:t D6:t C6:t Bb5:t C6:t A5:t Bb5:t G5:t A5:t F#5:t A5:t |
      G5:t A5:t Bb5:t A5:t C6:t Bb5:t A5:t Bb5:t G5:t A5:t F#5:t G5:t E5:t F#5:t D5:t E5:t C5:t E5:t D5:t F#5:t E5:t G5:t F#5:t A5:t G5:t Bb5:t A5:t C6:t Bb5:t A5:t Bb5:t G5:t |
      F5:h A5:e. G5:s Bb5:e. G5:s | F5~ F5:s E5:s G5:s E5:s C5 r:e C5:e |
      F5:s E5:s F5:s F#5:s G5:s F#5:s G5:s G#5:s A5:s G#5:s A5:s C6:s Bb5:s C6:s D6:s Bb5:s |
      A5~ A5:t C6:t F6:t E6:t D6:t C6:t Bb5:t A5:t G5 r:e C5:e |
      Bb5:q. G5:s F#5:t G5:t E5:e F5:e E5:e F5:e | Bb5:q. G5:s F#5:t G5:t E5:e C6:e B5:e C6:e |
      D6~ D6:s D6:s E6:s F6:s F5:q. A5:s G5:s | F5 r r:h | r:w | r:w |
      r:s A4:s G#4:s A4:s Bb4:s B4:s C5:s C#5:s D5:s Eb5:s E5:s F5:s F#5:s G5:s G#5:s A5:s |
      Bb5:s C6:s C#6:s D6:s D5:s E5:s F5:s F#5:s G5:s A5:s Bb5:s A5:s Bb5:s A5:s Bb5:s A5:s |
      Bb5:t A5:t D6:t C6:t Bb5:t A5:t D6:t C6:t Bb5:t A5:t D6:t C6:t Bb5:t A5:t D6:t C6:t Bb5:t A5:t D6:t C6:t Bb5:t A5:t D6:t C6:t Bb5:t A5:t G5:t F5:t E5:t D5:t C5:t Bb4:t |
      A4:s Bb4:s C5:s D5:s E5:s F5:s G5:s A5:s Bb5:s B5:s C6:s C#6:s D6:s E6:s F6:s A5:s |
      r:s F#5:s A5:s G5:s r:s A5:s C6:s Bb5:s r:s C#6:s E6:s D6:s r:s E6:s F6:s D6:s |
      C6:s3 F6:s3 E6:s3 D6:s3 C6:s3 B5:s3 C6:s3 F6:s3 E6:s3 D6:s3 C6:s3 B5:s3 C6:s3 F6:s3 E6:s3 D6:s3 C6:s3 B5:s3 D6:s3 C6:s3 B5:s3 D6:t C6:t Bb5:t A5:t |
      G5:h C6:h | F5 r r:h | D6:q. C6:s Bb5:s Bb5:s A5:s A5:s G5:s G5:s F5:s F5:s E5:s | F5 r r:h |
      D6~ D6:s C#6:t D6:t E6:t D6:t C6:t Bb5:t C6:t Bb5:t A5:t G5:t A5:t G5:t F5:t E5:t F5:t E5:t D5:t C5:t B4:t C5:t D5:t E5:t |
      F5:e G5:s A5:s Bb5:s C6:s D6:s E6:s F6:s A5:s Bb5:s C6:s D6:s E6:s F6:s G6:s |
      A6:s C6:s D6:s E6:s F6:s G6:s A6:s Bb6:s C7:q. A6:e | F6 r r:h | r:w
    `,
    accompaniment: [
      {
        name: "Violin 1",
        instrument: "violin",
        notes: `
          F4 F4 r G4 | r E4 E4 E4 |
          F4 G4 A4 Bb4 | A4:h G4:e r:e r |
          E4:h~ E4:e C5:e C5:e C5:e | E4:h~ E4:e C5:e B4:e C5:e |
          D5 F4 F4 E4 | E4:h F4:s C5:s B4:s C5:s D5:s C5:s Bb4:s G4:s |
          F4:h A4:e. G4:s Bb4:e. G4:s | F4~ F4:s E4:s G4:s E4:s C4 r:e C4:e |
          F4 G4:s F#4:s G4:s G#4:s A4 Bb4:s A4:s Bb4:s D5:s | A4~ A4:s Bb4:s B4:s C5:s G4 r:e C4:e |
          Bb4:q. G4:s F#4:t G4:t E4:e r:e r | Bb4:q. G4:s F#4:t G4:t E4:e C5:e B4:e C5:e |
          D5~ D5:s D5:s E5:s F5:s F4 A4:e. G4:s | F4 A4:e.~ A4:t A4:t D4 r |
          r Bb5:e.~ Bb5:t Bb5:t E5 F5 | G4~ G4:s A4:s Bb4:s D5:s D5:s C5:s Bb4:s A4:s A4:s G4:s Bb4:s E4:s |
          F4 C4:e.~ C4:t C4:t A3 r | r:e C4:e F4:e A4:e G4:e C5:e E4:e G4:e |
          r:e C4:e F4:e A4:e C5:e Bb4:e G4:e C5:e | r:e F4:e A4:e C5:e D5:e E5:e F5:e Bb4:e |
          r:e A4:e C5:e A4:e G4:e G4:e E4:e D4:e | C#4:e E4:e E4:e E4:e r:e C#5:e C#5:e C#5:e |
          r:e D5:e D5:e D5:e r:e D5:e D5:e D5:e | r:e D5:e r:e D4:e r:e D4:e r:e C#4:e |
          D4:e F4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e F4:e F4:e F4:e r:e B4:e B4:e B4:e |
          r:e C5:e C5:e C5:e r:e C5:e C5:e C5:e | r:e C5:e r:e C5:e r:e C5:e r:e C5:e |
          r:e C5:e C5:e C5:e C5:e r:e r | r:e F4:e F4:e F4:e F5:e~ F5:t E5:t D5:t C5:t B4:t A4:t G4:t F4:t E4:t D4:t C4:t B3:t |
          C4:q. r:s. G4:t A4:e.~ A4:t F4:t C5:e.~ C5:t A4:t | G4:e r:e r:e r:s. C5:t C5:e.~ C5:t C5:t C5:e.~ C5:t C5:t |
          C5 r:e r:s. G4:t Ab4:e.~ Ab4:t F4:t C5:e.~ C5:t Ab4:t | G4:e r:e r:e r:s. C5:t C5:e.~ C5:t C5:t C5:e.~ C5:t C5:t |
          C5:e G4:e r:e Ab4:e G4:e G4:e r:e Ab4:e | G4:e G4:e r:e A4:e r:e Bb4:e r:e G4:e |
          r:e E4:e r:e E4:e r:h | r:e F4:e r:e F4:e r:e G4:e r:e G4:e |
          r:e F4:e r:e E4:e r:e E4:e r:e E4:e | r:e F4:e r:e G4:e r:e A4:e r:e Bb4:e |
          r:e A4:e r:e A4:e r:e G4:e r:e G4:e | Bb4:h~ Bb4:e C5:e C5:e C5:e |
          Bb4:h~ Bb4:e C5:e B4:e C5:e | D5:e F4:e r:e F4:e r:e F4:e r:e E4:e |
          E4:h F4:s C5:s B4:s C5:s D5:s C5:s Bb4:s G4:s | F4:h A4:e. G4:s Bb4:e. G4:s |
          F4~ F4:s E4:s G4:s E4:s C4 r:e C4:e | F4 G4:s F#4:s G4:s G#4:s A4 Bb4:s A4:s Bb4:s D5:s |
          A4~ A4:s Bb4:s B4:s C5:s G4 r:e C4:e | Bb4:q. G4:s F#4:t G4:t E4:e r:e r |
          Bb4:q. G4:s F#4:t G4:t E4:e C5:e B4:e C5:e | D5~ D5:s D5:s E5:s F5:s F4 A4:e. G4:s |
          F4 A4:e.~ A4:t A4:t D4 r | r Bb5:e.~ Bb5:t Bb5:t E5 F5 |
          G4~ G4:s Ab4:s Bb4:s Db5:s Db5:s C5:s Bb4:s Ab4:s Ab4:s G4:s Bb4:s E4:s | F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s |
          E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s | F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s |
          Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s Gb4:s | F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s F4:s |
          Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s | Db4:e Db4:e r:e Db4:e r:e Eb4:e r:e Eb4:e |
          r:e Db4:e r:e C4:e r:e C4:e r:e Eb4:e | r:e Eb4:e r:e D4:e Eb5:s D5:s F5:s D5:s Bb4:e F4:e |
          r:e F4:e r:e E4:e F5:s E5:s G5:s E5:s C5:e C5:e | C6~ C6:s Ab5:s C6:s Ab5:s G5:s F5:s Ab5:s F5:s Eb5:s Db5:s C5:s B4:s |
          C5:s G3:s C4:s E4:s G4:s E4:s G4:s E4:s C4:e r:e r | G4:s C4:s E4:s G4:s C5:s G4:s C5:s G4:s E4:e r:e r |
          C5:s E4:s G4:s C5:s E5:s C5:s E5:s C5:s E5:s G4:s C5:s E5:s G5:s E5:s G5:s E5:s | C5:e r:e r r:h |
          G5:s E5:s G5:s E5:s C5 r:h | r:e G4:e G4:e G4:e r:e Ab4:e r:e A4:e |
          r:e Bb4:e Bb4:e Bb4:e r:e C5:e r:e C#5:e | r:e D5:e r:e C5:e r:e Bb4:e r:e A4:e |
          r:e Bb4:e r:e G4:e r:e Bb4:e r:e G4:e | r:e Bb4:e r:e G4:e r:e E4:e r |
          r:s F4:s F4:s F4:s r:s F4:s F4:s F4:s r:s G4:s G4:s G4:s r:s G4:s G4:s G4:s | r:s F4:s F4:s F4:s r:s E4:s E4:s E4:s r:s E4:s E4:s E4:s r:s E4:s E4:s E4:s |
          r:s F4:s F4:s F4:s r:s G4:s G4:s G4:s r:s A4:s A4:s A4:s r:s Bb4:s Bb4:s Bb4:s | r:s A4:s A4:s A4:s r:s A4:s A4:s A4:s r:s G4:s G4:s G4:s r:s G4:s G4:s G4:s |
          E4:h~ E4:e r:e r | E4:h~ E4:e r:e r |
          r:s G4:s G4:s G4:s r:s G4:s G4:s G4:s r:s A4:s A4:s A4:s r:s E4:s E4:s E4:s | F4 A4:e.~ A4:t A4:t D4 r |
          r Bb5:e.~ Bb5:t Bb5:t E5 F5 | G4~ G4:s A4:s Bb4:s D5:s D5:s C5:s Bb4:s A4:s A4:s G4:s Bb4:s E4:s |
          F4 r r D5:e.~ D5:t D5:t | G4 r r G4:e.~ G4:t G4:t |
          C4:e E4:e r:e F4:e r:e G4:e r:e E4:e | r:e F4:e F4:e F4:e r:e A4:e A4:e A4:e |
          r:e G4:e G4:e G4:e r:e G4:e G4:e G4:e | r:e A4:e r r:h |
          r:e Bb4:e Bb4:e Bb4:e Bb5:e~ Bb5:t A5:t G5:t F5:t E5:t D5:t C5:t Bb4:t A4:t G4:t F4:t E4:t | F4:h A4:q. Bb4:s C5:s |
          Bb4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s | F4:q. F4:e A4:e C5:e Eb5:e A4:e |
          Bb4:s D4:s D4:s D4:s D4:s D4:s D4:s D4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s | F4:e r:e r A4:e r:e r |
          C5:e r:e r r:h | r:h C5:q. A4:e |
          F4:e r:e C4:e r:e A3:e r:e r
        `,
      },
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          A3 A3 r Bb3 | r G3 G3 G3 |
          A3 C4~ C4 D4 | C4 F4 E4:e r:e r |
          E4:h~ E4:e C5:e Bb4:e A4:e | E4:h~ E4:e A4:e G#4:e A4:e |
          Bb4 D4 C4 Bb3 | Bb3:h A3:e r:e r |
          A3:s C4:s C4:s C4:s A3:s C4:s C4:s C4:s Bb3:s D4:s D4:s D4:s Bb3:s D4:s D4:s D4:s | G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s |
          A3:s C4:s C4:s C4:s Bb3:s C4:s C4:s C4:s A3:s C4:s C4:s C4:s Bb3:s D4:s D4:s D4:s | A3:s C4:s C4:s C4:s A3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s |
          Bb3:h~ Bb3:e r:e r | Bb3:h~ Bb3:e r:e r |
          F4:q. F4:e C4 E4 | F4 A4:e.~ A4:t A4:t D4 r |
          r Bb4:e.~ Bb4:t Bb4:t Bb4 A4 | F4:q. F4:e F4:e F4:e E4:e Bb3:e |
          A3 C4:e.~ C4:t C4:t A3 r | C4:w~ |
          C4:w~ | C4:q. A3:e D4:e E4:e F4:e Bb3:e |
          r:e A3:e C4:e A3:e G3:e G4:e E4:e D4:e | C#4:e C#4:e C#4:e C#4:e r:e G4:e G4:e G4:e |
          r:e F4:e F4:e F4:e r:e E4:e E4:e E4:e | r:e F4:e r:e A4:e r:e A4:e r:e A4:e |
          D4:e F4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e D4:e D4:e D4:e r:e F4:e F4:e F4:e |
          r:e E4:e E4:e E4:e r:e E4:e E4:e E4:e | r:e D4:e r:e D4:e r:e D4:e r:e D4:e |
          r:e E4:e E4:e E4:e E4:e r:e r | r:e C4:e C4:e C4:e F4:e~ F4:t E4:t D4:t C4:t B3:e F4:e |
          E4:q. r:s. E4:t F4:e.~ F4:t A3:t F4:e.~ F4:t F4:t | E4:e r:e r:e r:s. G4:t A4:e.~ A4:t A4:t A4:e.~ A4:t A4:t |
          G4 r:e r:s. E4:t F4:e.~ F4:t F4:t F4:e.~ F4:t F4:t | E4:e r:e r:e r:s. G4:t Ab4:e.~ Ab4:t Ab4:t Ab4:e.~ Ab4:t Ab4:t |
          G4:e E4:e r:e F4:e E4:e E4:e r:e F4:e | E4:e E4:e r:e F#4:e r:e G4:e r:e E4:e |
          r:e Bb3:e r:e Bb3:e r:h | r:e C4:e r:e C4:e r:e D4:e r:e D4:e |
          r:e C4:e r:e C4:e r:e C4:e r:e C4:e | r:e C4:e r:e C4:e r:e C4:e r:e G4:e |
          r:e F4:e r:e F4:e r:e E4:e r:e E4:e | E4:h~ E4:e C5:e Bb4:e A4:e |
          E4:h~ E4:e A4:e G#4:e A4:e | Bb4:e D4:e r:e D4:e r:e C4:e r:e Bb3:e |
          Bb3:h A3:e r:e r | A3:s C4:s C4:s C4:s A3:s C4:s C4:s C4:s Bb3:s D4:s D4:s D4:s Bb3:s D4:s D4:s D4:s |
          G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s | A3:s C4:s C4:s C4:s Bb3:s C4:s C4:s C4:s A3:s C4:s C4:s C4:s Bb3:s D4:s D4:s D4:s |
          A3:s C4:s C4:s C4:s A3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s G3:s C4:s C4:s C4:s | Bb3:h~ Bb3:e r:e r |
          Bb3:h~ Bb3:e r:e r | F4:q. F4:e C4 E4 |
          F4 A4:e.~ A4:t A4:t D4 r | r Bb4:e.~ Bb4:t Bb4:t E4 F4 |
          F4:q. F4:e F4 E4:e Bb3:e | Ab3:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s |
          Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s | C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s |
          C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s | Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s A3:s A3:s |
          Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s Db4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s C4:s | Ab3:e Ab3:e r:e Ab3:e r:e Bb3:e r:e Bb3:e |
          r:e Ab3:e r:e Ab3:e r:e Ab3:e r:e A3:e | r:e A3:e r:e Bb3:e Eb4:s D4:s F4:s D4:s Bb3:e B3:e |
          r:e B3:e r:e C4:e F4:s E4:s G4:s E4:s C4:e C4:e | C5~ C5:s Ab4:s C5:s Ab4:s G4:s F4:s Ab4:s F4:s Eb4:s Db4:s C4:s B3:s |
          C4:s G3:s C4:s E4:s G4:s E4:s G4:s E4:s C4:e r:e r | G4:s C4:s E4:s G4:s C5:s G4:s C5:s G4:s E4:e r:e r |
          C5:s E4:s G4:s C5:s E5:s C5:s E5:s C5:s E5:s G4:s C5:s E5:s G5:s E5:s G5:s E5:s | C5:e r:e r r:h |
          r G4:s E4:s G4:s E4:s C4 r | r:e E4:e E4:e E4:e r:e F4:e r:e F#4:e |
          r:e G4:e G4:e G4:e r:e A4:e r:e A4:e | r:e Bb4:e r:e A4:e r:e G4:e r:e F#4:e |
          r:e G4:e r:e E4:e r:e G4:e r:e E4:e | r:e G4:e r:e E4:e r:e Bb3:e r |
          r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s D4:s D4:s D4:s r:s D4:s D4:s D4:s | r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s |
          r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s G4:s G4:s G4:s | r:s F4:s F4:s F4:s r:s F4:s F4:s F4:s r:s E4:s E4:s E4:s r:s E4:s E4:s E4:s |
          Bb3:h~ Bb3:e r:e r | Bb3:h~ Bb3:e r:e r |
          r:s F4:s F4:s F4:s r:s F4:s F4:s F4:s r:s F4:s F4:s F4:s r:s Bb3:s Bb3:s Bb3:s | A3 A4:e.~ A4:t A4:t D4 r |
          r Bb4:e.~ Bb4:t Bb4:t E4 F4 | F4:q. F4:e F4:e F4:e F4:e Bb3:e |
          A3 r r:h | r:w |
          C4:e Bb3:e r:e Bb3:e r:e Bb3:e r:e Bb3:e | r:e A3:e A3:e A3:e r:e F4:e F4:e F4:e |
          r:e F4:e F4:e F4:e r:e F4:e F4:e F4:e | r:e F4:e r r:h |
          r:e G4:e G4:e G4:e E4:e E4:e E4:e E4:e | A3:s A3:s A3:s A3:s A3:s A3:s A3:s A3:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s |
          D4:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s | A3:s A3:s A3:s A3:s A3:s A3:s A3:s A3:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s Eb4:s |
          D4:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s | A3:e r:e r F4:e r:e r |
          A4:e r:e r r:h | r:h C5:q. A4:e |
          F4:e r:e C4:e r:e A3:e r:e r
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          C4 C4 r D4 | r C4 C4 C4 |
          C4 C4 F4 G4 | F4 C4~ C4:e r:e r |
          Bb3:h~ Bb3:e A4:e G4:e F4:e | Bb3:h~ Bb3:e A3:e G#3:e A3:e |
          Bb3 Bb3 A3 C4 | C4:h~ C4:s C4:s B3:s C4:s D4:s C4:s Bb3:s G3:s |
          F3:s A3:s A3:s A3:s F3:s A3:s A3:s A3:s D3:s Bb3:s Bb3:s Bb3:s D3:s Bb3:s Bb3:s Bb3:s | C3:s G3:s G3:s G3:s C3:s G3:s G3:s G3:s E3:s G3:s G3:s G3:s E3:s G3:s G3:s G3:s |
          C3:s A3:s A3:s A3:s C3:s Bb3:s Bb3:s Bb3:s F3:s A3:s A3:s A3:s G3:s Bb3:s Bb3:s Bb3:s | F3:s A3:s A3:s A3:s F3:s A3:s A3:s A3:s E3:s G3:s G3:s G3:s E3:s G3:s G3:s G3:s |
          r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r | r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r |
          D4:q. D4:e A3 Bb3 | A3 A3:e.~ A3:t A3:t D3 r |
          r Bb3:e.~ Bb3:t Bb3:t C#4 D4 | D4:q. D4:e C4:e C4:e Bb3:e G3:e |
          F3 A3:e.~ A3:t A3:t F3 r | r:e C3:e F3:e A3:e G3:e C4:e E3:e G3:e |
          r:e C3:e F3:e A3:e C4:e Bb3:e G3:e C4:e | r:e F3:e A3:e C4:e Bb3:e C4:e D4:e G3:e |
          r:e F3:e A3:e F3:e E3:e G3:e E3:e D3:e | C#3:e A3:e A3:e A3:e r:e E4:e E4:e E4:e |
          r:e D4:e D4:e D4:e r:e D4:e D4:e D4:e | r:e D4:e r:e F4:e r:e F4:e r:e E4:e |
          D4:e F4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e G3:e G3:e G3:e r:e D4:e D4:e D4:e |
          r:e C4:e C4:e C4:e r:e C4:e C4:e C4:e | r:e C4:e r:e C4:e r:e C4:e r:e C4:e |
          r:e C4:e C4:e C4:e C4:e r:e r | r:e D4:e D4:e D4:e B3:e~ B3:t C4:t D4:t E4:t F4:e D4:e |
          C4:q. r:s. C4:t C4:e.~ C4:t C4:t C4:e.~ C4:t C4:t | C4:e r:e r:e r:s. C4:t F3:e.~ F3:t F3:t A3:e.~ A3:t A3:t |
          C4 r:e r:s. C3:t F3:e.~ F3:t F3:t Ab3:e.~ Ab3:t Ab3:t | C4:e r:e r:e r:s. C4:t F3:e.~ F3:t F3:t Ab3:e.~ Ab3:t Ab3:t |
          C4:e C4:e r:e C4:e~ C4:e C4:e r:e C4:e~ | C4:e C4:e r:e C4:e r:e C4:e r:e Bb3:e |
          r:e G3:e r:e G3:e r:h | r:e A3:e r:e A3:e r:e Bb3:e r:e Bb3:e |
          r:e A3:e r:e G3:e r:e G3:e r:e G3:e | r:e A3:e r:e C4:e r:e F4:e r:e D4:e |
          r:e C4:e r:e C4:e r:e C4:e r:e C4:e | Bb3:h~ Bb3:e A4:e G4:e F4:e |
          Bb3:h~ Bb3:e A3:e G#3:e A3:e | Bb3:e Bb3:e r:e Bb3:e r:e A3:e r:e C4:e |
          C4:h~ C4:s C4:s B3:s C4:s D4:s C4:s Bb3:s G3:s | F3:s A3:s A3:s A3:s F3:s A3:s A3:s A3:s D3:s Bb3:s Bb3:s Bb3:s D3:s Bb3:s Bb3:s Bb3:s |
          C3:s G3:s G3:s G3:s C3:s G3:s G3:s G3:s E3:s G3:s G3:s G3:s E3:s G3:s G3:s G3:s | C3:s A3:s A3:s A3:s C3:s Bb3:s Bb3:s Bb3:s F3:s A3:s A3:s A3:s G3:s Bb3:s Bb3:s Bb3:s |
          F3:s A3:s A3:s A3:s F3:s A3:s A3:s A3:s E3:s G3:s G3:s G3:s E3:s G3:s G3:s G3:s | r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r |
          r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r | D4:q. D4:e A3 Bb3 |
          A3 A3:e.~ A3:t A3:t D3 r | r Bb3:e.~ Bb3:t Bb3:t Bb3 Ab3 |
          Db4:q. G3:s Bb3:s Ab3:e C4:e Bb3:e G3:e | F3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s |
          Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s | Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s |
          Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s | Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Db4:s Db4:s |
          Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Bb3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s Ab3:s | F3:e F3:e r:e F3:e r:e Gb3:e r:e Gb3:e |
          r:e F3:e r:e Eb3:e r:e Eb3:e r:e Eb3:e | r:e Gb3:e r:e F3:e r r:e F3:e |
          r:e Ab3:e r:e G3:e r Bb4~ | Bb4:s Ab4:s C5:s Ab4:s G4:s F4:s Ab4:s F4:s Db4:e.~ Db4:t Db4:t Db4:e.~ Db4:t Db4:t |
          C4:s G3:s C4:s E4:s G4:s E4:s G4:s E4:s C4:e r:e r | G3:s C3:s E3:s G3:s C4:s G3:s C4:s G3:s E3:e r:e r |
          C4:s E3:s G3:s C4:s E4:s C4:s E4:s C4:s E4:s G3:s C4:s E4:s G4:s E4:s G4:s E4:s | C4:e r:e r r:h |
          r:h G3:s E3:s G3:s E3:s G3:s E3:s G3:s E3:s | C3 r C4:e r:e C4:e r:e |
          C4:e r:e r C4:e r:e C4:e r:e | C4:e r:e C4:e r:e C4:e r:e C4:e r:e |
          C4:e r:e C4:e r:e C4:e r:e C4:e r:e | r:e E4:e r:e Bb3:e r:e G3:e r |
          r:s A3:s A3:s A3:s r:s A3:s A3:s A3:s r:s Bb3:s Bb3:s Bb3:s r:s Bb3:s Bb3:s Bb3:s | r:s A3:s A3:s A3:s r:s G3:s G3:s G3:s r:s G3:s G3:s G3:s r:s G3:s G3:s G3:s |
          r:s A3:s A3:s A3:s r:s C4:s C4:s C4:s r:s F4:s F4:s F4:s r:s D4:s D4:s D4:s | r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s |
          Bb3:h~ Bb3:e r:e r | Bb3:h~ Bb3:e r:e r |
          r:s D4:s D4:s D4:s r:s D4:s D4:s D4:s r:s C4:s C4:s C4:s r:s C4:s C4:s C4:s | C4 A3:e.~ A3:t A3:t D3 r |
          r Bb3:e.~ Bb3:t Bb3:t Bb3 A3 | D4:q. D4:e A3:e C4:e Bb3:e G3:e |
          F3 r r:h | r:w |
          E3 F3 G3 E3 | F3:h A3:h |
          Bb3:h B3:h | C4:e r:e r r:h |
          r:e F4:e F4:e F4:e E4:e Bb3:e Bb3:e Bb3:e | F3:s F4:s F4:s F4:s F3:s F4:s F4:s F4:s F3:s F4:s F4:s F4:s F3:s F4:s F4:s F4:s |
          F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s | F3:s F4:s F4:s F4:s F3:s F4:s F4:s F4:s F3:s F4:s F4:s F4:s F3:s F4:s F4:s F4:s |
          F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s G3:s | F3:e r:e r C4:e r:e r |
          F4:e r:e r r:h | r:h C4:q. A3:e |
          F3:e r:e A3:e r:e F3:e r:e r
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          F3 r Bb2 r | C3:h. Bb2 |
          A2 E3 F3 Bb2 | C3 C4 C3:e r:e r |
          C3:h~ C3:e r:e r | C3:h~ C3:e r:e r |
          Bb2 Bb3 C4 C3 | F3 F2 F2:e r:e r |
          F3 F3 Bb2 Bb2 | C3 C3 C3 Bb2 |
          A2 E3 F3 Bb2 | C3 C4 C3 r |
          r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r | r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r |
          Bb3 B3 C4 C3 | F3 A3:e.~ A3:t A3:t D3 r |
          r Bb3:e.~ Bb3:t Bb3:t C#3 D3 | Bb2 Bb3 C4 C3 |
          F3 F2:e.~ F2:t F2:t F2 r | F3 r Bb3 r |
          A3 r E3 r | F3 r Bb2 r |
          C3 r C3:e G3:e E3:e C3:e | C#3 r A2 r |
          D3 r G3 r | A3 A3 A2 A2 |
          D3:e F3:e A3:e G3:e F3:e E3:e D3:e C3:e | B2:h G2:h |
          C3 r E3 r | F3:e r:e F3:e r:e F3:e r:e F3:e r:e |
          G3:e r:e r G3:e r:e r | G2:e G3:e G3:e G3:e G2:e G2:e G2:e G2:e |
          C3:q. r:s. C3:t F3:e.~ F3:t F3:t A3:e.~ A3:t A3:t | C4:e r:e r:e r:s. C4:t F3:e.~ F3:t F3:t A3:e.~ A3:t A3:t |
          C4 r:e r:s. C3:t F3:e.~ F3:t F3:t Ab3:e.~ Ab3:t Ab3:t | C4:e r:e r:e r:s. C4:t F3:e.~ F3:t F3:t Ab3:e.~ Ab3:t Ab3:t |
          C4:e r:e F3:e r:e C3:e r:e F3:e r:e | C3:e r:e C3:e r:e C3:e r:e C3:e r:e |
          C3:e r:e C3:e r:e r:h | F3:e r:e F3:e r:e Bb2:e r:e Bb2:e r:e |
          C3:e r:e C3:e r:e C3:e r:e Bb2:e r:e | A2:e r:e E3:e r:e F3:e r:e Bb2:e r:e |
          C3:e r:e C3:e r:e C3:e r:e C3:e r:e | C3:h~ C3:e r:e r |
          C3:h~ C3:e r:e r | Bb3:e r:e Bb3:e r:e C4:e r:e C3:e r:e |
          F3:e r:e F2:e r:e F3:e r:e r | F3 F3 Bb2 Bb2 |
          C3 C3 C3 Bb2 | A2 E3 F3 Bb2 |
          C3 C4 C3 r | r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r |
          r:s C3:s E3:s C3:s E3:s C3:s E3:s G3:s Bb3:e r:e r | Bb3 B3 C4 C3 |
          F3 A3:e.~ A3:t A3:t D3 r | r Bb3:e.~ Bb3:t Bb3:t C3 Db3 |
          Bb2 Bb3 C4 C3 | F3:e r:e F3:e r:e F3:e r:e F3:e r:e |
          F2:e r:e F3:e r:e F3:e r:e F3:e r:e | F2:e r:e F3:e r:e F3:e r:e F3:e r:e |
          Eb3:e r:e Eb3:e r:e Ab2:e r:e Ab2:e r:e | Db3:e r:e Db3:e r:e F3:e r:e F3:e r:e |
          Gb3:e r:e Gb3:e r:e Ab3:e r:e Ab3:e r:e | Db3 Db3 Gb2 Gb2 |
          Ab2 Ab2 Ab2 Cb3 | Bb2 Bb2 Bb2 Db3 |
          C3 C3 C3 C4~ | C4:s Ab3:s C4:s Ab3:s G3:s F3:s Ab3:s F3:s Db3:e.~ Db3:t Db3:t Db3:e.~ Db3:t Db3:t |
          C3:s G2:s C3:s E3:s G3:s E3:s G3:s E3:s C3:e r:e r | G3:s C3:s E3:s G3:s C4:s G3:s C4:s G3:s E3:e r:e r |
          C3:e G2:s C3:s E3:s C3:s E3:s C3:s E3:s G2:s C3:s E3:s G3:s E3:s G3:s E3:s | C3:e r:e r r:h |
          r:h G3:s E3:s G3:s E3:s G3:s E3:s G3:s E3:s | C3 r C3:e r:e C3:e r:e |
          C3 r C3:e r:e C3:e r:e | C3:e r:e C3:e r:e C3:e r:e C3:e r:e |
          C3:e r:e C3:e r:e C3:e r:e C3:e r:e | C3:e r:e C3:e r:e C3:e r:e r |
          F3:e r:e F3:e r:e Bb2:e r:e Bb2:e r:e | C3:e r:e C3:e r:e C3:e r:e Bb2:e r:e |
          A2:e r:e E3:e r:e F3:e r:e Bb2:e r:e | C3:e r:e C4:e r:e C3:e r:e C3:e r:e |
          C3:h~ C3:e r:e r | C3:h~ C3:e r:e r |
          Bb3 B3 C4 C3 | F3 A3:e.~ A3:t A3:t D3 r |
          r Bb3:e.~ Bb3:t Bb3:t C#3 D3 | Bb2 Bb3 C4 C3 |
          F3 r r D4:e.~ D4:t D4:t | G3 r r G3:e.~ G3:t G3:t |
          C3 D3 E3 C3 | F3:h A2:h |
          Bb2:h B2:h | C3:e r:e r r:h |
          C3:e C4:e C4:e C4:e C3:e C3:e C3:e C3:e | F2:s F3:s F3:s F3:s F2:s F3:s F3:s F3:s F2:s F3:s F3:s F3:s F2:s F3:s F3:s F3:s |
          F2:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s | F2:s F3:s F3:s F3:s F2:s F3:s F3:s F3:s F2:s F3:s F3:s F3:s F2:s F3:s F3:s F3:s |
          F2:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s F3:s | F3:e r:e r F3:e r:e r |
          F3:e r:e r r:h | r:h C4:q. A3:e |
          F3:e r:e F2:e r:e F2:e r:e r
        `,
      },
    ],
  },
  {
    slug: "beethoven-romance-in-g",
    part: "Solo violin",
    title: "Romance No. 1 in G",
    composer: "Ludwig van Beethoven, Op. 40",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 60,
    pickup: 2,
    level: "Advanced",
    source: "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=944",
    // Solo violin, complete (92 bars with pickup). Top voice of the double stops. In the two long tutti passages (bars 13-19 and 49-55, with their lead-ins) the line follows the orchestra's first violins. Grace notes and turns omitted; trills written as plain notes.
    notes: `
      G4 F#4 | G4:q. A4:e B4 D5:e. C5:s | B4 A4:e r:e B4 B4 | B4:q. E5:e D5 C#5 |
      D5~ D5:s C#5:s C5:s A4:s G4 r | r:w | r:w | r:w | r:e D4:e F#4:e A4:e D5 C#5 |
      C5 B4 A4:q. G4:e | G4 F#4 G4 G#4 | A4 E5:e r:e G4 B4:e. A4:s | G4:e B4:e A4:e C#5:e D5 C#5 |
      C5 B4 A4:q. G4:e | G4 F#4 G4 G#4 | A4:e. C5:s E5:e E5:e G4 B4:e. A4:s | G4:e r:e r C5:h |
      B4:h C5:e r:e A4:e r:e | B4:e r:e r A5:h | G5:h A5:e r:e F#5:e r:e |
      G5:e r:e r E5:s D5:s C5:s B4:s D5:s C5:s B4:s A4:s | G4:q. G#4:e A4:e B4:e C5:e F#4:e |
      A4 G4:e r:e D5:s C#5:s D5:s C#5:s E5:t D5:t C5:t B4:t D5:t C5:t B4:t A4:t |
      G4~ G4:s F#4:s G4:s G#4:s A4:s B4:s C5:s C#5:s D5:s D#5:s E5:s F#4:s |
      G4 r:e G4:e G5:e.~ G5:t F#5:t E5:e.~ E5:t D5:t |
      D5 C#5:e C#5:e A5:e.~ A5:t G5:t F#5:e.~ F#5:t E5:t | E5 D5:e D5:e D6:q. C#6:s B5:s |
      B5 A5~ A5:s A#5:s B5:s A#5:s C#6:s B5:s A5:s G5:s |
      G5:e F#5:e~ F#5:s A5:s G5:s E5:s E5:e D5:e~ D5:s F#5:s E5:s C#5:s | D5:e r:e r r:h |
      A5~ A5:s B5:s C#6:s D6:s D6:s C#6:s B5:s A5:s A5:s G5:s F#5:s E5:s | D5:e r:e r r:h |
      A5:s G#5:s A5:s G#5:s A5:s F#6:s E6:s D6:s D6:s C#6:s B5:s A5:s A5:s G5:s F#5:s E5:s |
      D5 r:s D5:s C#5:s D5:s E5:s F#5:s G5:s A5:s B5:s G5:s E5:s C#5:s |
      E5:e D5:e r:s D5:s C#5:s D5:s E5:s F#5:s G5:s A5:s B5:s G5:s E5:s C#5:s |
      E5:s D5:s C#5:s D5:s E5:s F#5:s G5:s A5:s Bb5:s B5:s D6:s C6:s B5:s A5:s G5:s F#5:s |
      E5:s D5:s C#5:s C5:s B4:s D5:s C5:s A4:s G4 F#4 | G4:q. A4:e B4 D5:e. C5:s | B4 A4 B4 B4 |
      B4:q. E5:e D5 C#5 | D5~ D5:s C#5:s C5:s A4:s G4 r | r:w | r:w | r:w | r:h D5 C#5 |
      C5 B4 A4:q. G4:e | G4 F#4 G4 G#4 | A4 E5:e r:e G4 B4:e. A4:s | G4:e B4:e A4:e C#5:e D5 C#5 |
      C5 B4 A4:q. G4:e | G4 F#4 G4 G#4 | A4:e. C5:s E5:e E5:e G4 B4:e. A4:s | G4:e r:e r C5:h |
      B4:h C5:e r:e A4:e r:e | B4:e r:e r A5:h | G5:h A5:e r:e F#5:e r:e | G5:e r:e r r r:e B4:e |
      E5:e. F#5:s G5:e E5:e B5:q. A5:e | A5:s G5:s F#5:s E5:s D#5:s E5:s E5:e F#5 r:e B4:e |
      E5:e. F#5:s G5:e E5:e B5:h~ | B5:s F#5:s D5:s B4:s C#5:s. B4:t C#5:s. D5:t B4 r:e B4:e |
      E5:s D#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s B5:s A#5:s B5:s C6:s B5:s A5:s G5:s F#5:s |
      G5:s F#5:s E5:s D#5:s E5:s F#5:s G5:s A#5:s B5:s B4:s A#4:s B4:s C5:s C#5:s D5:s D#5:s |
      E5:s D#5:s E5:s F#5:s G5:s G#5:s A5:s A#5:s B5:s A#5:s B5:s C#6:s D6:s D#6:s E6:s E#6:s |
      F#6:s E#6:s F#6:s E#6:s F#6:s E6:s D6:s C#6:s B5 r:e B5:e |
      G#5:e. E5:s F#5:e G#5:e B5:e A5:e r:s E5:s C6:s B5:s |
      B5:s A5:s A5:s G5:s G5:s F#5:s F#5:s E5:s D#5:e F#5:e r:e B4:e |
      E5:e. F#5:s G5:e E5:e C6:q. B5:t A5:t G5:t F#5:t |
      E5 F#5:s. E5:t F#5:s. G5:t E5 r:s B4:s B5:s A5:s |
      G#5:s F#5:s E5:s D#5:s E5:s F#5:s G5:s G#5:s A5:s A4:s C5:s E5:s A5:s E5:s C6:s B5:s |
      A5:s B5:s G5:s A5:s F#5:s G5:s E5:s F#5:s D#5:s B4:s A#4:s B4:s C5:s C#5:s D5:s D#5:s |
      E5:s D#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s C6:s B5:s C6:s B5:s C6:s B5:s C6:s B5:s |
      C6:s B5:s C6:s B5:s C6:s B5:s C6:s B5:s C6:s B5:s A5:s G5:s F#5:s G5:s A5:s B5:s |
      C6:s B5:s A5:s G5:s F#5:s G5:s A5:s B5:s C6:s B5:s A5:s G5:s F#5:s E5:s D5:s C5:s |
      B4:s A4:s G4:s F#4:s E4:s D4:s C#4:s D4:s Eb4:s E4:s F4:s F#4:s G4:s G#4:s A4:s A#4:s |
      B4:s C5:s C#5:s D5:s Eb5:s E5:s F5:s F#5:s G5 F#5 | G5:q. A5:e B5 D6:e. C6:s |
      B5 A5:e r:e B3:s3 D#4:s3 F#4:s3 B4:s3 D#5:s3 F#5:s3 B5:s3 B5:s3 B5:s3 B5:s3 B5:s3 B5:s3 |
      B5:e C#6:s D#6:s E6:s F#6:s G6:s E6:s D6 F#6:e. E6:s | D6:e r:e r D6 C#6 |
      C6 B5 B5:s A5:s G#5:s A5:s G#5:s A5:s B5:s G5:s |
      G5 F#5 G5:s F#5:s G5:s F#5:s G5:s F#5:s G5:s G#5:s |
      A5:e. B5:s C6:s D6:s D#6:s E6:s G5 B5:e. A5:s | G5:e r:e r r:h | r:w |
      r:e D6:e D6:e D6:e D6:h~ | D6:w~ | D6:h~ D6:q. D#6:e |
      E6~ E6:t D#6:t F#6:t E6:t D6:t C6:t B5:t A5:t A5:e G5 A5:s. F#5:t |
      G5:e r:e r D6~ D6:s C#6:s C6:s A5:s | G5:e r:e r D6~ D6:t C#6:t E6:t D6:t C6:t B5:t C6:t A5:t |
      G5:e r:e r G5:e r:e B5:e r:e | G3:h
    `,
    accompaniment: [
      {
        name: "Violin 1",
        instrument: "violin",
        notes: `
          r:h | r:w |
          r:w | r:w |
          r:h G4 F#4 | G4:q. A4:e B4 D5:e. C5:s |
          B4 A4:e r:e B4 B4 | B4:q. E5:e D5 C#5 |
          D5:h r:h | r:w |
          r:w | r:w |
          r:h D5 C#5 | C5 B4 A4:q. G4:e |
          G4 F#4 G4 G#4 | A4:e. C5:s E5:e E5:e G4 B4:e. A4:s |
          G4:e r:e r C5:h | B4:h C5:e r:e A4:e r:e |
          B4:e r:e r A5:h | G5:h A5:e r:e F#5:e r:e |
          G5:e r:e r r:h | B3:e D4:e B3:e D4:e C4:e D4:e C4:e D4:e |
          B3:e D4:e B3:e D4:e B3:e D4:e C4:e D4:e | B3:e D4:e B3:e D4:e C4:e D4:e C4:e D4:e |
          B3:e B4:e B4:e B4:e r:e G5:e r:e E5:e | r:e C#5:e C#5:e C#5:e r:e A5:e r:e F#5:e |
          r:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e | E5:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          r:e A4:e r:e G4:e r:e F#4:e r:e E4:e | D4:e. E4:s F#4:e D4:e A4:q. G4:e |
          F#4:e F#4:e F#4:e F#4:e r:e F#4:e r:e G4:e | F#4:e r:e r r:h |
          F#4:e F#4:e F#4:e F#4:e r:e F#4:e r:e G4:e | F#4:e F#4:e F#4:e F#4:e G4:e G4:e G4:e G4:e |
          F#4:e F#4:e F#4:e F#4:e G4:e G4:e G4:e G4:e | F#4:e r:e r r:h |
          F#4:e r:e r G4:e r:e r | r:w |
          r:w | r:w |
          r:h G4 F#4 | G4:q. A4:e B4 D5:e. C5:s |
          B4 A4:e r:e B4 B4 | B4:q. E5:e D5 C#5 |
          D5:e r:e r r:h | r:w |
          r:w | r:w |
          r:e B4:e A4:e C#5:e D5 C#5 | C5 B4 A4:q. G4:e |
          G4 F#4 G4 G#4 | A4:e. C5:s E5:e E5:e G4 B4:e. A4:s |
          G4:e r:e r C5:h | B4:h C5:e r:e A4:e r:e |
          B4:e r:e r A5:h | G5:h A5:e r:e F#5:e r:e |
          G5:e r:e r r:h | r:e G4:e r:e G4:e r:e A4:e r:e A4:e |
          r:e G4:e r:e A#4:e r:e B4:e r | r:e G4:e r:e G4:e r:e F#4:e r:e E#4:e |
          r:e F#4:e r:e A#4:e r:e B4:e r | r:e G4:e r:e G4:e r:e A4:e r:e A4:e |
          r:e G4:e r:e E5:e r:e D#5:e r | r:e B4:e r:e B4:e r:e B4:e r:e B4:e |
          r:e B4:e r:e A#4:e r:e B4:e r | r:e B4:e r:e B4:e r:e C5:e r:e C5:e |
          r:e A4:e r:e A#4:e B4:e r:e r | r:e G4:e r:e G4:e r:e C5 F#4:e |
          r:e G4:e r:e A4:e G4:e r:e r | r:e G#4:e r:e G#4:e r:e A4:e r:e C5:e |
          r:e A4:e r:e A#4:e B4:e r:e r | r:e G4:e r:e G4:e r:e C5 C5:e |
          r:e C5 C5:e C5:e r:e r | F#4:e r:e r r:h |
          r:w | r:h B3:s D4:s G4:s D4:s C4:s D4:s F#4:s D4:s |
          B3:s D4:s G4:s D4:s C#4:s D4:s A4:s D4:s B4:s D4:s B4:s D5:s C5:s E4:s A4:s C5:s | B4:s D4:s G4:s B4:s F#4:s A4:s F#4:s E4:s D#4:s F#4:s B4:s A4:s G4:s F#4:s E4:s D#4:s |
          E4:s B4:s A4:s B4:s B4:s B4:s G4:s B4:s F#4:s A4:s D5:s F#4:s G4:s C#5:s A4:s G4:s | F#4:s D4:s C#4:s D4:s F#4:s D4:s A4:s F#4:s D5:s A4:s F#4:s D5:s G4:s C#5:s A4:s G4:s |
          C5:s A4:s D4:s C5:s D4:s B4:s G4:s D4:s E4:s A4:s G#4:s A4:s G#4:s A4:s B4:s G4:s | G4:s D4:s G4:s B4:s F#4:s D4:s F#4:s A4:s D4:s D5:s D5:s D5:s r:s D5:s r:s G#4:s |
          r:s A4:s A4:s A4:s r:s A4:s r:s Bb4:s r:s B4:s B4:s B4:s r:s F#4:s F#4:s F#4:s | G4:s D4:s B4:s G4:s D5:s B4:s G5:s D5:s C5:h |
          B4:h C5:e r:e A4:e r:e | B4:e r:e r r:h |
          r:h Ab5:e. G5:s F5:e G5:e | Ab5:e. G5:s F5:e G5:e Ab5:e. G5:s F5:e F5:e |
          E5:e A4:e C5:e E5:e r:e G4:e r:e F#4:e | G4:e r:e r G4:e D4:e F#4:e D4:e |
          G4:e r:e r G4:e D4:e F#4:e D4:e | G4:e r:e r G5:e r:e B5:e r:e |
          G3:h
        `,
      },
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:h | r:w |
          r:w | r:w |
          r:h D4 D4 | D4:q. D4:e D4 B4:e. A4:s |
          G4 F#4:e r:e D#4 F#4 | E4:q. B4:e F#4 G4 |
          F#4:h r:h | r:w |
          r:w | r:w |
          r:h F#4 G4 | A4 D4 E4 Bb3 |
          A3:q. D4:e D4 F4 | E4 r:e G4:e G4 F#4 |
          G4:e r:e r A4:h | G4:e. C4:s D4:e B3:e A4:e r:e F#4:e r:e |
          G4:e r:e r A5:h | G5:h A5:e r:e F#5:e r:e |
          G5:e r:e r r:h | r D5 D5 D5 |
          D5:h r:h | r D5 D5 D5 |
          D5:e D4:e D4:e D4:e r:e B4:e r:e B4:e | r:e E4:e E4:e E4:e r:e C#5:e r:e C#5:e |
          r:e F#4:e F#4:e F#4:e G4:e G4:e G4:e G4:e | G4:e G4:e G4:e G4:e G4:e G4:e G4:e G4:e |
          r:e F#4:e r:e E4:e r:e D4:e r:e C#4:e | D4:e r:e r r:h |
          D4:e D4:e D4:e D4:e r:e D4:e r:e C#4:e | D4:e r:e r r:h |
          D4:e D4:e D4:e D4:e r:e D4:e r:e C#4:e | D4:e D4:e D4:e D4:e C#4:e C#4:e E4:e E4:e |
          D4:e D4:e D4:e D4:e C#4:e C#4:e E4:e E4:e | D4:e r:e r r:h |
          C4:e r:e r B3:e r:e r | r:w |
          r:w | r:w |
          r:h B3:e D4:e A3:e D4:e | D4:e C4:e B3:e D4:e D4:e G4 A4:e |
          G4 F#4:e E4:e D#4:e F#4:e E4:e A4:e | G4:e A4:e G4:e B4:e F#4:e F4:e E4:e G4:e |
          F#4:e r:e r r:h | r:w |
          r:w | r:w |
          r:e D4 G4:e F#4 G4 | A4 D4:e G4:e E4:q. Bb3:e |
          A3:q. A3:e D4:e B3:e D4:e F4:e | E4:e A3 Bb3:e B3:e C#4:e D4:e C4:e |
          B3:e r:e r A4:h | B3:e. C4:s D4:e B3:e A4:e r:e F#4:e r:e |
          G4:e r:e r A5:h | G5:h A5:e r:e F#5:e r:e |
          G5:e r:e r r:h | r:e E4:e r:e E4:e r:e F#4:e r:e D#4:e |
          r:e E4:e r:e E4:e r:e D#4:e r | r:e B3:e r:e B3:e r:e B3:e r:e B3:e |
          r:e B3:e r:e E4:e r:e D#4:e r | r:e E4:e r:e E4:e r:e F#4:e r:e D#4:e |
          r:e E4:e r:e A#4:e r:e B4:e r | r:e G4:e r:e G4:e r:e F#4:e r:e E#4:e |
          r:e F#4:e r:e F#4:e r:e F#4:e r | r:e D4:e r:e D4:e r:e C4:e r:e C4:e |
          r:e E4:e r:e E4:e D#4:e r:e r | r:e E4:e r:e E4:e r:e E4 C4:e |
          r:e E4:e r:e D#4:e E4:e r:e r | r:e E4:e r:e E4:e r:e E4:e r:e E4:e |
          r:e E4:e r:e E4:e D#4:e r:e r | r:e E4:e r:e E4:e r:e E4 E4:e |
          r:e F#4 F#4:e F#4:e r:e r | A3:e r:e r r:h |
          r:w | r:h D5 D5 |
          D5:q. C5:e B4:e D4:e E4:e A4:e~ | A4:e G4:e F#4:e A4:e~ A4:e D#4:e D#4:e B4:e~ |
          B4:e B4 B4:e D4:e F#4:e C#4:e G4:e | F#4:e r:e r F#4 G4 |
          A4 D4 E4:q. E4:e | B3 A3:e D4:e~ D4:s G4:s G4:s G4:s r:s G4:s r:s F4:s |
          r:s E4:s E4:s E4:s r:s E4:s r:s G4:s r:s G4:s G4:s G4:s r:s C4:s C4:s C4:s | B3:e r:e r A4:h |
          B3:e. C4:s D4:e B3:e A4:e r:e F#4:e r:e | G4:e r:e r r:h |
          r:h Ab4:e. G4:s F4:e G4:e | Ab4:e. G4:s F4:e G4:e Ab4:e. G4:s F4:e F4:e |
          E4:e r:e r r:e B3:e r:e C4:e | B3:e r:e r B3:e D4:e C4:e D4:e |
          B3:e r:e r B3:e D4:e C4:e D4:e | B3:e r:e r G5:e r:e B5:e r:e |
          G3:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:h | r:w |
          r:w | r:w |
          r:h B3 C4 | D4:q. D4:e G4 E4 |
          D4 D4:e C4:e B3 D#4 | E4:q. G4:e A4 E4 |
          D4:h r:h | r:w |
          r:w | r:w |
          r:h D4 D4 | D4 D4 C4 E4 |
          D4:q. A3:e B3 B3 | C4 r:e Bb3:e B3 C4 |
          B3:e r:e r D3:e. E3:s F#3:e D3:e | G3:e. A3:s B3:e G3:e C4:e r:e D4:e r:e |
          G3:e r:e r D4:e. E4:s F#4:e D4:e | G4:e r:e r C5:e r:e D5:e r:e |
          G4:e r:e r r:h | G3:e D3:e G3:e D3:e F#3:e D3:e A3:e D3:e |
          G3:e D3:e G3:e D3:e G3:e D3:e F#3:e D3:e | G3:e D3:e G3:e D3:e F#3:e D3:e A3:e D3:e |
          G3:e G4:e G4:e G4:e r:e E4:e r:e G4:e | r:e A4:e A4:e A4:e r:e F#4:e r:e A4:e |
          r:e B4:e B4:e B4:e B4:e D4:e D4:e D4:e | E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e |
          r:e D4:e r:e B3:e r:e A3:e r:e G3:e | F#3:e r:e r r:h |
          D3:e. E3:s F#3:e D3:e A3:e r:e A3:e r:e | D4:e r:e r r:h |
          D3:e. E3:s F#3:e D3:e A3:e r:e A3:e r:e | A3:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e |
          A3:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A3:e r:e r r:h |
          D4:e r:e r D4:e r:e r | r:w |
          r:w | r:w |
          r:h G3:e B3:e D4:e C4:e | B3:e A3:e G3:e F#3:e G3:e F4:e E4:e C4:e |
          D4:e C#4:e D4:e C4:e B3:e D#4:e E4:e D#4:e | E4:e F#4:e E4:e G3:e A3:e B3:e E3:e A3:e |
          D3:e D4:e A3:e F#3:e D3:e r:e r | r:w |
          r:w | r:w |
          r:e G3:e F#3:e E3:e D3:e D4:e E4:e D4:e | F#4:e D4:e G4:e B3:e C4:e B3:e C4:e C#4:e |
          D4:e C#4:e D4:e C4:e B3:e D4:e F4:e B3:e | C4:e B3:e C4:e C#4:e D4:e G3 F#3:e |
          G3:e r:e r D3:e. E3:s F#3:e D3:e | G3:e. A3:s B3:e G3:e C4:e r:e D4:e r:e |
          G3:e r:e r D4:e. E4:s F#4:e D4:e | A4:e r:e r C4:e r:e D4:e r:e |
          G3:e r:e r r:h | r:e B3:e r:e B3:e r:e B3:e r:e B3:e |
          r:e B3:e r:e C4:e r:e B3:e r | r:e E4:e r:e E4:e r:e D4:e r:e D4:e |
          r:e D4:e r:e F#4:e r:e F#4:e r | r:e B3:e r:e B3:e r:e B3:e r:e B3:e |
          r:e B3:e r:e E4:e r:e F#4:e r | r:e E4:e r:e E4:e r:e D4:e r:e D4:e |
          r:e D4:e r:e E4:e r:e D4:e r | r:e E4:e r:e E4:e r:e E4:e r:e E4:e |
          E3:e r:e E3:e r:e F#3:e r:e r | r:e B3:e r:e B3:e r:e A3 A3:e |
          r:e B3:e r:e B3:e B3:e r:e r | r:e B3:e r:e B3:e r:e C4:e r:e C4:e |
          E3:e r:e E3:e r:e F#3:e r:e r | r:e B3:e r:e B3:e r:e A3 A3:e |
          r:e D4 D4:e D4:e r:e r | C4:e r:e r r:h |
          r:w | r:h G3 A3 |
          B3:q. F#3:e G3 C4 | D4:q. C4:e B3 F#4:e B3:e~ |
          B3:e A3:e B3:e G3:e A3:e D4:e A3:e C#4:e | D4:e r:e r D4:h~ |
          D4 G3 C4:q. C#4:e | D4:q. C4:e B3:s D4:s D4:s D4:s r:s D4:s r:s D4:s |
          r:s E4:s E4:s E4:s r:s E4:s r:s E4:s r:s D4:s D4:s D4:s r:s D4:s D4:s D4:s | D4:e r:e r D3:e. E3:s F#3:e D3:e |
          G3:e. A3:s B3:e G3:e C4:e r:e D4:e r:e | G3:e r:e r r:h |
          r:h F3:e. G3:s Ab3:e G3:e | F3:e. G3:s Ab3:e G3:e F3:e. G3:s G#3:e G#3:e |
          G#3:e A3:e C4:e E4:e r:e D4:e r:e D4:e | D4:e r:e r G3:e D3:e A3:e D3:e |
          G3:e r:e r G3:e D3:e A3:e D3:e | G3:e r:e r G4:e r:e B4:e r:e |
          G3:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r:h | r:w |
          r:w | r:w |
          r:h G3 A3 | B3:q. F#3:e G3 C3 |
          D3:q. C3:e B2 A3 | G3:e. F#3:s G3:e E3:e A3 A2 |
          D3:h r:h | r:w |
          r:w | r:w |
          r:h D3 E3 | F#3 G3 C3 C#3 |
          D3 D4:e C4:e B3 B3 | C4 r:e C#4:e D4 D3 |
          G3:e r:e r D3:e. E3:s F#3:e D3:e | G3:e. A3:s B3:e G3:e C3:e r:e D3:e r:e |
          G2:e r:e r D3:e. E3:s F#3:e D3:e | G3:e r:e r C3:e r:e D3:e r:e |
          G2:e r:e r r:h | G2:w~ |
          G2 G2 G2 G2 | G2:w~ |
          G2 r E3 G3 | A3:e r:e r F#3 A3 |
          B3:e r:e r B2 B3 | C#3:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e |
          D4:e r:e G3:e r:e A3:e r:e A2:e r:e | D3:e r:e r r:h |
          D3:e. E3:s F#3:e D3:e A3:e r:e A2:e r:e | D3:e r:e r r:h |
          D3:e. E3:s F#3:e D3:e A3:e r:e A2:e r:e | D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e |
          D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | D3:e r:e r r:h |
          D3:e r:e r G3:e r:e r | r:w |
          r:w | r:w |
          r:h G3:e B3:e D4:e C4:e | B3:e A3:e G3:e F#3:e G3:e F3:e E3:e C3:e |
          D3:e C#3:e D3:e C3:e B2:e A3:e G3:e F#3:e | E3:e D#3:e E3:e G2:e A2:e G#2:e A2:e A2:e |
          D3:e D4:e A3:e F#3:e D3:e r:e r | r:w |
          r:w | r:w |
          r:e G3:e F#3:e E3:e D3:e D3:e E3:e D3:e | F#3:e D3:e G3:e B2:e C3:e B2:e C3:e C#3:e |
          D3:e C#3:e D3:e C3:e B2:e D3:e F3:e B2:e | C3:e B2:e C3:e C#3:e D3:e E3:e D3:e D3:e |
          G2:e r:e r D3:e. E3:s F#3:e D3:e | G3:e. A3:s B3:e G3:e C4:e r:e D4:e r:e |
          G3:e r:e r D3:e. E3:s F#3:e D3:e | G3:e r:e r C3:e r:e D3:e r:e |
          G2:e r:e r r:h | E3:e r:e E3:e r:e D#3:e r:e B2:e r:e |
          E3:e r:e C3:e r:e B2:e r:e r | E3:e r:e E3:e r:e F#3:e r:e G3:e r:e |
          F#3:e r:e F#3:e r:e B2:e r:e r | E3:e r:e E3:e r:e D#3:e r:e B2:e r:e |
          E3:e r:e C4:e r:e B3:e r:e r | E3:e r:e E3:e r:e F#3:e r:e G3:e r:e |
          F#3:e r:e F#3:e r:e B2:e r:e r | E3:e r:e E3:e r:e A3:e r:e A3:e r:e |
          C3:e r:e C3:e r:e B2:e r:e r | E3:e r:e E3:e r:e A2:q. A3:e |
          B3:e r:e B2:e r:e E3:e r:e r | E3:e r:e E3:e r:e A3:e r:e A3:e r:e |
          C3:e r:e C3:e r:e B2:e r:e r | E3:e r:e E3:e r:e A3:h |
          D3:h~ D3:e r:e r | D3:e r:e r r:h |
          r:w | r:h G3 A3 |
          B3:q. F#3:e G3 C3 | D3:e D4 C4:e B3 A3 |
          G3:e F#3:e G3:e E3:e A3 A2 | D3:e r:e r D3 E3 |
          F#3 G3 C3:q. C#3:e | D3:e D4 C4:e B3:e r:e B3:e B3:e |
          C4:e r:e C4:e C#4:e D4:e r:e D3:e r:e | G3:e r:e r D3:e. E3:s F#3:e D3:e |
          G3:e. A3:s B3:e G3:e C3:e r:e D3:e r:e | G3:e r:e r r:h |
          r:h B3:q. B3:e | B3:q. B3:e B3:e B2:e B3:e B3:e |
          C4:e r:e r D3:e r:e D3:e r:e | G3:e r:e r G3:h~ |
          G3:e r:e r G3:h~ | G3:e r:e r G2:e r:e G3:e r:e |
          G2:h
        `,
      },
    ],
  },
  {
    slug: "telemann-canonic-sonata-1-allegro",
    part: "Violin 1",
    title: "Canonic Sonata No. 1 in G, 3rd movement (Allegro)",
    composer: "Georg Philipp Telemann, TWV 40:118",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 96,
    level: "Easy",
    source: "https://www.mutopiaproject.org/ftp/TelemannGP/TelemannGP-canons-sonate1/TelemannGP-canons-sonate1.ly",
    notes: `
      D5:e G5 F#5:e | B4:e E5 D5:e | G4:e C5 B4:e | E5 D5 |
      C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e | D4 r |
      D5:e G5 F#5:e | B4:e E5 D5:e | D5:e C5 B4:e | E5 D5 |
      C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e | D4 D5~ |
      D5:e C5:s B4:s C5:e B4:s A4:s | B4:e A4:s G4:s A4:e G4:s F#4:s | G4:e B4:e C5:e D5:e | G4 r |
      G4:s A4:s B4:e B4:s A4:s G4:e | D5:e D5:e D5:e G5:e | F#5:s G5:s A5:e B5:s A5:s G5:e | A5:e D5:e D5:e E5:e |
      F#5:s G5:s F#5:e F#5:e G5:e | A5:s B5:s A5:e A5:e B5:e | C#5 D5 | E5:e A4:e F#5:e A4:e |
      G5 A5:e G5:s F#5:s | B5:e B4:e A5 | G5:e F#5:s E5:s F#5:e D5:e | C#5 D5 |
      E5:e A5:e F#5:e D5:e | A4 A5~ | A5:e G5:s F#5:s G5:e F#5:s E5:s | F#5:e E5:s D5:s E5:e D5:s C#5:s |
      D5:e F#4:e G4:e A4:e | D4 r | D5:e G5 F#5:e | B4:e E5 D5:e |
      G4:e C5 B4:e | E5 D5 | C5:e B4:s A4:s B4:e G4:e | F#4 G4 |
      A4:e D5:e B4:e G4:e | D4 r | D5:e G5 F#5:e | B4:e E5 D5:e |
      G4:e C5 B4:e | E5 D5 | C5:e B4:s A4:s B4:e G4:e | F#4 G4 |
      A4:e D5:e B4:e G4:e | D4 D5~ | D5:e C5:s B4:s C5:e B4:s A4:s | B4:e A4:s G4:s A4:e G4:s F#4:s |
      G4:e B4:e C5:e D5:e | G4 r | G5:e G5:s F#5:s G5:e A5:e | B5 E5 |
      D#5:e B4:e G5:e E5:e | B5 E5 | D#5:e B4:e G5 | F#5 B4:e C#5:s B4:s |
      A#4:e F#4:e D5 | C#5 B4:e C#5:s B4:s | A#4:e F#4:e D5 | C#5 B4:e C#5:s D5:s |
      E5:e D5:s C#5:s D5:e E5:s F#5:s | G5 F#5 | E5:e B5:e A#5:e A5:e | G#5:e G5:e F#5:e B4:e |
      E5 D5 | C#5:e B4:s A#4:s B4:e F#5:e | F#4:e F#5:e F#4:e F#5:e | F#5:e E5:s D5:s E5:e D5:s C#5:s |
      D5:e C#5:s B4:s C#5:e B4:s A#4:s | B4:e D4:e E4:e F#4:e | B4 r:e A4:e | G4:e A4:s B4:s C5:s E5:s D5:s C5:s |
      D5:e G5 F#5:e | B4:e E5 D5:e | G4:e C5 B4:e | E5 D5 |
      C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e | D4 r |
      D5:e G5 F#5:e | B4:e E5 D5:e | G4:e C5 B4:e | E5 D5 |
      C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e | G4 D5~ |
      D5:e C5:s B4:s C5:e B4:s A4:s | B4:e A4:s G4:s A4:e G4:s F#4:s | G4:e B4:e C5:e D5:e | G4 r
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:h | D5:e G5 F#5:e | B4:e E5 D5:e | G4:e C5 B4:e |
          E5 D5 | C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e |
          D4 r | D5:e G5 F#5:e | B4:e E5 D5:e | D5:e C5 B4:e |
          E5 D5 | C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e |
          D4 D5~ | D5:e C5:s B4:s C5:e B4:s A4:s | B4:e A4:s G4:s A4:e G4:s F#4:s | G4:e B4:e C5:e D5:e |
          G4 r | G4:s A4:s B4:e B4:s A4:s G4:e | D5:e D5:e D5:e G5:e | F#5:s G5:s A5:e B5:s A5:s G5:e |
          A5:e D5:e D5:e E5:e | F#5:s G5:s F#5:e F#5:e G5:e | A5:s B5:s A5:e A5:e B5:e | C#5 D5 |
          E5:e A4:e F#5:e A4:e | G5 A5:e G5:s F#5:s | B5:e B4:e A5 | G5:e F#5:s E5:s F#5:e D5:e |
          C#5 D5 | E5:e A5:e F#5:e D5:e | A4 A5~ | A5:e G5:s F#5:s G5:e F#5:s E5:s |
          F#5:e E5:s D5:s E5:e D5:s C#5:s | D5:e F#4:e G4:e A4:e | D4 r | D5:e G5 F#5:e |
          B4:e E5 D5:e | G4:e C5 B4:e | E5 D5 | C5:e B4:s A4:s B4:e G4:e |
          F#4 G4 | A4:e D5:e B4:e G4:e | D4 r | D5:e G5 F#5:e |
          B4:e E5 D5:e | G4:e C5 B4:e | E5 D5 | C5:e B4:s A4:s B4:e G4:e |
          F#4 G4 | A4:e D5:e B4:e G4:e | D4 D5~ | D5:e C5:s B4:s C5:e B4:s A4:s |
          B4:e A4:s G4:s A4:e G4:s F#4:s | G4:e B4:e C5:e D5:e | G4 r | G5:e G5:s F#5:s G5:e A5:e |
          B5 E5 | D#5:e B4:e G5:e E5:e | B5 E5 | D#5:e B4:e G5 |
          F#5 B4:e C#5:s B4:s | A#4:e F#4:e D5 | C#5 B4:e C#5:s B4:s | A#4:e F#4:e D5 |
          C#5 B4:e C#5:s D5:s | E5:e D5:s C#5:s D5:e E5:s F#5:s | G5 F#5 | E5:e B5:e A#5:e A5:e |
          G#5:e G5:e F#5:e B4:e | E5 D5 | C#5:e B4:s A#4:s B4:e F#5:e | F#4:e F#5:e F#4:e F#5:e |
          F#5:e E5:s D5:s E5:e D5:s C#5:s | D5:e C#5:s B4:s C#5:e B4:s A#4:s | B4:e D4:e E4:e F#4:e | B4 r:e A4:e |
          G4:e A4:s B4:s C5:s E5:s D5:s C5:s | D5:e G5 F#5:e | B4:e E5 D5:e | G4:e C5 B4:e |
          E5 D5 | C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e |
          D4 r | D5:e G5 F#5:e | B4:e E5 D5:e | G4:e C5 B4:e |
          E5 D5 | C5:e B4:s A4:s B4:e G4:e | F#4 G4 | A4:e D5:e B4:e G4:e |
          G4 D5~ | D5:e C5:s B4:s C5:e B4:s A4:s | B4:e A4:s G4:s A4:e G4:s F#4:s | G4 r
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-a-minor-allegro",
    part: "Violin 1",
    title: "Concerto in A minor, Op. 3 No. 6, 1st movement (Allegro)",
    composer: "Antonio Vivaldi, RV 356",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [4, 4],
    bpm: 88,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/6/notes1.ily",
    notes: `
      E5:e | A5:e A5:e A5:e A5:e A5:e C6:s B5:s A5:e C6:s B5:s |
      A5:e C6:s B5:s A5:e G5:s F5:s E5:e D5:s C5:s B4:e E5:e | C5:e A4:e A4:e A5:e A5:e A5:e A5:e A5:e |
      A5:s G5:s F5:s E5:s F5:e D5:e G5:e G5:e G5:e G5:e | G5:s F5:s E5:s D5:s E5:e C5:e F5:e F5:e F5:e F5:e |
      F5:s E5:s D5:s C5:s D5:e B4:e E5:e E5:e E5:e E5:e | E5:s D5:s C5:s B4:s C5:e A4:e r:s A4:s C5:s E5:s A5:e A5:e |
      A5:s A4:s C5:s E5:s A5:e A5:e A5:s A4:s C5:s E5:s Bb5:e Bb5:e | Bb5:e A5:s G#5:s A5:e B5:e D5:h~ |
      D5:s E4:s G#4:s B4:s D5:e D5:e D5:s E4:s G#4:s B4:s D5:e D5:e | D5:s E4:s G#4:s B4:s D5:e E5:e C5:e B4:s A4:s F5:e E5:s D5:s |
      E5:e A5:e E4:e G#5:e A5 r:e E5:e | A5:e A5:e A5:e A5:e A5:e C6:s B5:s A5:e C6:s B5:s |
      A5:e C6:s B5:s A5:e G5:s F5:s E5:e D5:s C5:s B4:e E5:e | C5:e A4:e A4:e E5:e E5:e G5:s F5:s E5:e E5:e |
      A5:e G5:s F5:s E5:e E5:e Bb5:e G5:s F5:s E5:e E5:e | A5:e C#5:e D5:e F4:e G4:e D5:e A3:e C#5:e |
      D5 r:e D5:e D5:e F5:s E5:s D5:e D5:e | G5:e F5:s E5:s D5:e D5:e A5:e F5:s E5:s D5:e D5:e |
      G5:e B4:e C5:e E4:e F4:e C5:e G3:e B4:e | C5 r:e E5:e E5:e C5:s D5:s E5:e E5:e |
      E5:e C5:s D5:s E5:e E5:e E5:e F5:s G5:s A5:e G5:s F5:s | E5:e D5:s C5:s B4:e E5:e C5:e A4:e A4:e E5:e |
      E5:s A4:s B4:s A4:s E5:s A4:s B4:s A4:s A5:s A4:s B4:s A4:s E5:s A4:s B4:s A4:s | A5:s A4:s B4:s A4:s E5:s A4:s B4:s A4:s G5:s A4:s B4:s A4:s E5:s A4:s B4:s A4:s |
      G5:s A4:s B4:s A4:s E5:s A4:s B4:s A4:s F5:s A4:s B4:s A4:s D5:s A4:s B4:s A4:s | F5:s A4:s B4:s A4:s D5:s A4:s B4:s A4:s F5:e A5:s G5:s F5:e F5:e |
      D6:e. C6:s B5:s A5:s G5:s F5:s E5:e C5:s D5:s E5:s F5:s G5:s A5:s | D5:e B4:s C5:s D5:s E5:s F5:s G5:s C5:e A4:s B4:s C5:s D5:s E5:s F5:s |
      B4:e G4:s A4:s B4:s C5:s D5:s E5:s C5:e A4:s B4:s C5:s D5:s E5:s F5:s | D5:e B4:s C5:s D5:s E5:s F5:s G5:s E5:e C5:s D5:s E5:s F5:s G5:s A5:s |
      D#5:e B4:e r:e E5:e E5:e G5:s F#5:s E5:e E5:e | A5:e G5:s F#5:s E5:e E5:e B5:e G5:s F#5:s E5:e E5:e |
      C6:e D#5:e E5:e G4:e A4:e E5:e B3:e D#5:e | E5 r:e B4:e E5:e E5:e E5:e E5:e |
      E5:e G5:s F#5:s E5:e G5:s F#5:s E5:e G5:s F#5:s E5:e D5:s C5:s | B4:e A4:s G4:s F#4:e B4:e G4:e E4:e E4:e B4:e |
      E5:e E5:e E5:e E5:e E5:s D5:s C5:s B4:s C5:e A4:e | D5:e D5:e D5:e D5:e D5:s C5:s B4:s A4:s B4:e G4:e |
      C5:e C5:e C5:e C5:e C5:s B4:s A4:s G4:s A4:e F#4:e | B4:e B4:e B4:e B4:e B4:s A4:s G4:s F#4:s G4:e E4:e |
      A5:e F#5:s G5:s A5:e A5:e A5:e F#5:s G5:s A5:e A5:e | A5:e F#5:s G5:s A5:e B5:e G5:q. F#5:s E5:s |
      B5:e A5:s G5:s F#5:s E5:s D#5:s F#5:s E5:e E4:e r:e E5:e | B5:e A5:s G5:s F#5:s E5:s D#5:s F#5:s E5:e E4:e r:e B5:s C6:s |
      D6:e D6:e D6:e D6:e E5:e B5:s C6:s D6:e D6:e | E5:e B5:s C6:s D6:e C6:s B5:s C6:e A4:e A4:e A5:s B5:s |
      C6:e C6:e C6:e C6:e D4:e A5:s B5:s C6:e C6:e | D4:e A5:s B5:s C6:e B5:s A5:s B5:e G3:e G3:e G5:s A5:s |
      Bb5:e Bb5:e Bb5:e Bb5:e E5:e G5:s A5:s Bb5:e Bb5:e | C#5:s E5:s F5:s G5:s A5:s G5:s F5:s E5:s F5:e D5:e D4:e D5:s E5:s |
      F5:s D5:s C5:s B4:s G5:s F5:s E5:s D5:s E5:e C5:e C4:e C5:s D5:s | E5:s C5:s B4:s A4:s F5:s E5:s D5:s C5:s D5:e B4:e B3:e B4:s C5:s |
      D5:s B4:s A4:s G#4:s E5:s D5:s C5:s B4:s C5:e A4:e A3:e C5:s D5:s | E5:e F#5:s G#5:s A5:e G#5:s F#5:s E5:e A3:e A3:e C5:s D5:s |
      E5:e F#5:s G#5:s A5:e G#5:s F#5:s E5:e A3:e A3:e C5:s D5:s | E5:e D5:s C5:s B4:s A4:s G#4:s B4:s A4:e A3:e A3:e E5:e |
      A5:e A5:e A5:e A5:e A5:e C6:s B5:s A5:e C6:s B5:s | A5:e C6:s B5:s A5:e G5:s F5:s E5:e D5:s C5:s B4:e G#5:e |
      A5:s C5:s B4:s A4:s E5:s C5:s B4:s A4:s A5:s C5:s B4:s A4:s E5:s C5:s B4:s A4:s | A5:s C#5:s B4:s A4:s E5:s C#5:s B4:s A4:s A5:s C#5:s B4:s A4:s A5:s G5:s F#5:s E5:s |
      F#5:s F#4:s E4:s D4:s A4:s F#4:s E4:s D4:s D5:s F#4:s E4:s D4:s A4:s F#4:s E4:s D4:s | D5:s F#4:s E4:s D4:s D5:s C5:s B4:s A4:s B4:s B3:s A3:s G3:s D4:s B3:s A3:s G3:s |
      G4:s B3:s A3:s G3:s D4:s B3:s A3:s G3:s G4:s B3:s A3:s G3:s G4:s F4:s E4:s D4:s | E4:s G4:s F4:s E4:s C5:s G4:s F4:s E4:s C5:s A4:s G4:s F4:s D5:s A4:s G4:s F#4:s |
      D5:s B4:s A4:s G4:s E5:s B4:s A4:s G#4:s E5:s C5:s B4:s A4:s F5:s C5:s B4:s A4:s | F5:s D5:s C5:s B4:s G5:s D5:s C5:s B4:s G5:s E5:s D5:s C5:s A5:s E5:s D5:s C#5:s |
      A5:s F#5:s E5:s D5:s B5:s A5:s G#5:s F#5:s G#5:s E4:s G#4:s B4:s D5:e D5:e | D5:s E4:s G#4:s B4:s D5:e D5:e D5:s E4:s G#4:s B4:s D5:e E5:e |
      C5:e B4:s A4:s F5:e E5:s D5:s E5:e A5:e E4:e G#5:e | A5 r:e E5:e A5:s G5:s A5:s E5:s A5:s G5:s A5:s E5:s |
      F#5:s E5:s D5:s E5:s F#5:s G5:s A5:s F#5:s G5:s F#5:s G5:s D5:s G5:s F5:s G5:s D5:s | E5:s D5:s C5:s D5:s E5:s F5:s G5:s E5:s F5:s E5:s F5:s C5:s F5:s E5:s F5:s C5:s |
      D5:s C5:s B4:s C5:s D5:s E5:s F5:s D5:s E5:s D5:s E5:s B4:s E5:s D5:s E5:s B4:s | C5:s A4:s C5:s E5:s A5:e A5:e A5:s A4:s C5:s E5:s A5:e A5:e |
      A5:s A4:s C5:s E5:s Bb5:e Bb5:e Bb5:e A5:s G#5:s A5:e B5:e | D5:h~ D5:s E4:s G#4:s B4:s D5:e D5:e |
      D5:s E4:s G#4:s B4:s D5:e D5:e D5:s E4:s G#4:s B4:s D5:e E5:e | C5:e B4:s A4:s F5:e E5:s D5:s E5:e A5:e E4:e G#5:e |
      A5:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          E5:e | A5:e A5:e A5:e A5:e A5:e C6:s B5:s A5:e C6:s B5:s | A5:e C6:s B5:s A5:e G5:s F5:s E5:e D5:s C5:s B4:e E5:e | C5:e A4:e A4:e A5:e A5:e A5:e A5:e A5:e |
          A5:s G5:s F5:s E5:s F5:e D5:e G5:e G5:e G5:e G5:e | G5:s F5:s E5:s D5:s E5:e C5:e F5:e F5:e F5:e F5:e | F5:s E5:s D5:s C5:s D5:e B4:e E5:e E5:e E5:e E5:e | E5:s D5:s C5:s B4:s C5:e A4:e r:s A4:s C5:s E5:s A5:e A5:e |
          A5:s A4:s C5:s E5:s A5:e A5:e A5:s A4:s C5:s E5:s Bb5:e Bb5:e | Bb5:e A5:s G#5:s A5:e B5:e D5:h~ | D5:s E4:s G#4:s B4:s D5:e D5:e D5:s E4:s G#4:s B4:s D5:e D5:e | D5:s E4:s G#4:s B4:s D5:e E5:e C5:e B4:s A4:s F5:e E5:s D5:s |
          E5:e A5:e E4:e G#5:e A5 r | A3 r A3 r | A3 r A3 r | A3 r C#4 r |
          C#4 r C#4 r | C#4 r r:h | r:h B3 r | B3 r B3 r |
          B3 r r:h | r r:e E5:e E5:e C5:s D5:s E5:e E5:e | E5:e C5:s D5:s E5:e E5:e E5:e F5:s G5:s A5:e G5:s F5:s | E5:e D5:s C5:s B4:e E5:e C5:e A4:e A4 |
          A3 r A3 r | A3 r A3 r | A3 r D4 r | D4 r D4 r |
          B3 r C4 r | B3 r A3 r | D4 r A3 r | B3 r C4 r |
          B3 r G4 r | F#4 r G4 r | A4 r r:h | r r:e B4:e E5:e E5:e E5:e E5:e |
          E5:e G5:s F#5:s E5:e G5:s F#5:s E5:e G5:s F#5:s E5:e D5:s C5:s | B4:e A4:s G4:s F#4:e B4:e G4:e E4:e E4:e B4:e | E5:e E5:e E5:e E5:e E5:s D5:s C5:s B4:s C5:e A4:e | D5:e D5:e D5:e D5:e D5:s C5:s B4:s A4:s B4:e G4:e |
          C5:e C5:e C5:e C5:e C5:s B4:s A4:s G4:s A4:e F#4:e | B4:e B4:e B4:e B4:e B4:s A4:s G4:s F#4:s G4:e E4:e | A5:e F#5:s G5:s A5:e A5:e A5:e F#5:s G5:s A5:e A5:e | A5:e F#5:s G5:s A5:e B5:e G5:q. F#5:s E5:s |
          B5:e A5:s G5:s F#5:s E5:s D#5:s F#5:s E5:e E4:e r | r:w | B4 r G#4 r | G#4 r A4 r |
          A3 r F#4 r | F#4 r G4 r | G4 r G4 r | E4 r D4 r |
          D4 r C4 r | C4 r B3 r | B3 r A3 r | A3 r A3 r |
          A3 r A3 r | r:h r r:e E5:e | A5:e A5:e A5:e A5:e A5:e C6:s B5:s A5:e C6:s B5:s | A5:e C6:s B5:s A5:e G5:s F5:s E5:e D5:s C5:s B4:e E5:e |
          C5:e A4:e r A3 r | A3 r A3 r | D4 r D4 r | D4 r G3 r |
          G3 r G3 r | C4 r F4 r | G4 r A4 r | B4 r C5 r |
          D5 r r:s E4:s G#4:s B4:s D5:e D5:e | D5:s E4:s G#4:s B4:s D5:e D5:e D5:s E4:s G#4:s B4:s D5:e E5:e | C5:e B4:s A4:s F5:e E5:s D5:s E5:e A5:e E4:e G#5:e | A5 r C#4 r |
          D4 r B3 r | C4 r A3 r | B3 r G#3 r | C5:s A4:s C5:s E5:s A5:e A5:e A5:s A4:s C5:s E5:s A5:e A5:e |
          A5:s A4:s C5:s E5:s Bb5:e Bb5:e Bb5:e A5:s G#5:s A5:e B5:e | D5:h~ D5:s E4:s G#4:s B4:s D5:e D5:e | D5:s E4:s G#4:s B4:s D5:e D5:e D5:s E4:s G#4:s B4:s D5:e E5:e | C5:e B4:s A4:s F5:e E5:s D5:s E5:e A5:e E4:e G#5:e |
          A5:w
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:e | r r:e E5:e C5:e A4:e r:e E5:e | C5:e A4:e r:e C5:e A4:e E4:e r:e G#4:e | E4:e C4:e r:e A4:e C#5:e E5:e r:e E4:e |
          F4:e A4:e r:e A4:e B4:e D5:e r:e D4:e | E4:e G4:e r:e G4:e A4:e C5:e r:e C4:e | D4:e F4:e r:e D4:e G#4:e B4:e r:e B3:e | C4:e E4:e r:e A4:e C5:e A4:e r:e A4:e |
          C5:e A4:e r:e A4:e C5:e A4:e r:e E4:e | F4:e E4:e D4:e D5:e G#4:h | B4:e E4:e G#4:e B4:e B4:e E4:e G#4:e B4:e | B4:e E4:e G#4:e B4:e E4:e A4:e A4:e D5:e |
          A4:e F4:e E4:e E4:e C4 r | A3 r A3 r | A3 r A3 r | A3 r C#4 r |
          C#4 r C#4 r | C#4 r r:h | r:h B3 r | B3 r B3 r |
          B3 r r:h | r r:e C5:e C5:e A4:e r:e C5:e | C5:e A4:e r:e C5:e C5:e A4:e r:e C5:e | A4:e E4:e r:e G#4:e E4:e C4:e C4 |
          A3 r A3 r | A3 r A3 r | A3 r D4 r | D4 r D4 r |
          B3 r C4 r | B3 r A3 r | G3 r A3 r | B3 r C4 r |
          B3 r G4 r | F#4 r G4 r | A4 r r:h | r r:e G4:e G4:e E4:e r:e B4:e |
          G4:e E4:e r:e B4:e G4:e E4:e r:e G4:e | E4:e B3:e r:e D#4:e B3:e G3:e r:e E4:e | G#4:e B4:e r:e B3:e C4:e E4:e r:e E4:e | F#4:e A4:e r:e A3:e B3:e D4:e r:e D4:e |
          E4:e G4:e r:e G3:e A3:e C4:e r:e A4:e | D#4:e F#4:e r:e F#3:e G3:e B3:e r:e G4:e | F#4:e r:e G4:e r:e F#4:e r:e E4:e r:e | D#4:q. D#4:e B3 B4:e C5:e |
          F#4:e B4:e D#4:e B4:e G4 r | r:w | B4 r G#4 r | G#4 r A4 r |
          A3 r F#4 r | F#4 r G4 r | G4 r G4 r | E4 r D4 r |
          D4 r C4 r | C4 r B3 r | B3 r A3 r | A3 r A3 r |
          A3 r A3 r | r:h r r:e C5:e | C5:e A4:e r:e E5:e C5:e A4:e r:e E5:e | C5:e A4:e r:e C5:e A4:e E4:e r:e G#4:e |
          E4 r A3 r | A3 r A3 r | D4 r D4 r | D4 r G3 r |
          G3 r G3 r | C4 r F4 r | G4 r A4 r | B4 r C5 r |
          D5 r D5:e E4:e G#4:e B4:e | B4:e E4:e G#4:e B4:e B4:e E4:e G#4:e B4:e | E4:e A4:e A4:e D5:e A4:e F4:e E4:e E4:e | C4 r C#4 r |
          D4 r B3 r | C4 r A3 r | B3 r G#3 r | r r:e A4:e C5:e A4:e r:e A4:e |
          C5:e A4:e r:e E4:e F4:e E4:e D4:e D5:e | G#4:h B4:e E4:e G#4:e B4:e | B4:e E4:e G#4:e B4:e B4:e E4:e G#4:e B4:e | E4:e A4:e A4:e D5:e A4:e F4:e E4:e E4:e |
          C4:w
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r:e | r:e A3:e C4:e A3:e r:e A3:e C4:e A3:e | r:e A3:e C4:e A3:e r:e A3:e G#3:e E3:e | A2:e A3:e C4:e A3:e r:e C#4:e C#3:e A2:e |
          r:e D4:e D3:e D4:e r:e B3:e B2:e G2:e | r:e C4:e C3:e C4:e r:e A3:e A2:e F2:e | r:e B3:e B2:e B3:e r:e G#3:e G#2:e E2:e | r:e A3:e A2:e A3:e r:e A3:e C4:e A3:e |
          r:e A3:e C4:e A3:e r:e A3:e D4:e C#4:e | D4:e E4:e F4:e D4:e B3:e A3:s G#3:s A3:e B3:e | E3~ E3:s E3:s G#3:s B3:s E3~ E3:s E3:s G#3:s B3:s | E3~ E3:s B3:s G#3:s E3:s A3:e C4:e D4:e B3:e |
          C4:e D4:e E4:e E3:e A2:e A3:e C4:e A3:e | r:e A3:e C4:e A3:e r:e A3:e C4:e A3:e | r:e A3:e C4:e A3:e r:e A3:e G#3:e E3:e | r:e A3:e C4:e A3:e r:e E4:e C#4:e A3:e |
          r:e E4:e C#4:e A3:e r:e G3:e C#3:e A2:e | r:e A3:e F3:e D3:e E3:e F3:s G3:s A3:e A2:e | D3:e D4:e F3:e D3:e r:e D4:e B3:e G3:e | r:e D4:e B3:e G3:e r:e F3:e B2:e G2:e |
          r:e G3:e E3:e C3:e D3:e E3:s F3:s G3:e G2:e | C3:e E4:e C4:e A3:e r:e A3:e C4:e A3:e | r:e A3:e C4:e A3:e r:e A3:e C4:e A3:e | r:e A3:e G#3:e E3:e A2:e A3:e C4:e A3:e |
          r:e A3:e C4:e A3:e r:e A3:e C4:e A3:e | r:e A3:e C#4:e A3:e r:e A3:e C#4:e A3:e | r:e A3:e C#4:e A3:e r:e D4:e F3:e D3:e | r:e D4:e F3:e D3:e r:e D4:e D3:e C3:e |
          r:e B3:e D4:e B3:e r:e E4:e C4:e C3:e | r:e D4:e B3:e B2:e r:e C4:e A3:e A2:e | r:e B3:e G3:e G2:e r:e C4:e A3:e A2:e | r:e D4:e B3:e B2:e r:e E4:e C4:e C3:e |
          r:e B3:e G3:e E3:e r:e B3:e G3:e E3:e | r:e B3:e G3:e E3:e r:e B3:e G3:e E3:e | r:e B3:e G3:e E3:e F#3:e G3:s A3:s B3:e B2:e | E2:e E3:e G3:e E3:e r:e E3:e G3:e E3:e |
          r:e E3:e G3:e E3:e r:e E3:e G3:e E3:e | r:e E3:e D#3:e B2:e E2:e E3:e G3:e E3:e | r:e G#3:e G#2:e E2:e r:e A3:e A2:e A3:e | r:e F#3:e F#2:e D2:e r:e G3:e G2:e G3:e |
          r:e E3:e E2:e C2:e r:e F#3:e F#2:e F#3:e | r:e D#4:e D#3:e B2:e r:e E3:e E2:e E3:e | F#3:e r:e E3:e r:e D#3:e r:e C#3:e r:e | B2:e B3:e D#3:e B2:e E3:e F#3:e G3:e A3:e |
          D#3:e E3:e B3:e B2:e E2:e E3:e G3:e E3:e | D#3:e E3:e B3:e B2:e E2:e E3:e G3:e E3:e | r:e B3:e G#3:e E3:e r:e E3:e B3:e E3:e | r:e E3:e B3:e E3:e r:e A3:e C4:e A3:e |
          r:e A3:e F#3:e D3:e r:e D3:e A3:e D3:e | r:e D3:e A3:e D3:e r:e G3:e B3:e G3:e | r:e G3:e Bb3:e G3:e r:e Bb3:e G3:e E3:e | A2:e A3:e C#4:e A3:e r:e D3:e F3:e D3:e |
          r:e G3:e B3:e G3:e r:e C3:e E3:e C3:e | r:e F3:e A3:e F3:e r:e B2:e D3:e B2:e | r:e E3:e G#3:e E3:e r:e A2:e C3:e A2:e | r:e A2:e C3:e A2:e r:e A2:e C3:e A2:e |
          r:e A2:e C3:e A2:e r:e A2:e C3:e A2:e | G#2:e A2:e E3:e E2:e A2:e A3:e C4:e A3:e | r:e A3:e C4:e A3:e r:e A3:e C4:e A3:e | r:e A3:e C4:e A3:e r:e A3:e G#3:e E3:e |
          A2:e A3:e A2:e A3:e r:e A3:e A2:e A3:e | r:e A3:e A2:e A3:e r:e A3:e C#4:e A3:e | r:e D4:e D3:e D4:e r:e D4:e D3:e D4:e | r:e D3:e F#3:e D3:e r:e G3:e G2:e G3:e |
          r:e G3:e G2:e G3:e r:e G2:e B2:e G2:e | r:e C4:e E3:e C3:e r:e A3:e F#3:e D3:e | r:e B3:e G#3:e E3:e r:e C4:e A3:e F3:e | r:e D4:e B3:e G3:e r:e E4:e C#4:e A3:e |
          r:e F#3:e D#3:e B2:e E3~ E3:s E3:s G#3:s B3:s | E3~ E3:s E3:s G#3:s B3:s E3~ E3:s B3:s G#3:s E3:s | A3:e C4:e D4:e B3:e C4:e D4:e E4:e E3:e | A2:e A3:e C4:e A3:e r:e C#4:e C#3:e C#4:e |
          r:e D4:e C4:e C3:e r:e B3:e B2:e B3:e | r:e C4:e B3:e B2:e r:e A3:e A2:e A3:e | r:e B3:e A3:e A2:e r:e G#3:e G#2:e G#3:e | A2:e A3:e C4:e A3:e r:e A3:e C4:e A3:e |
          r:e A3:e D4:e C#4:e D4:e E4:e F4:e D4:e | B3:e A3:s G#3:s A3:e B3:e E3~ E3:s E3:s G#3:s B3:s | E3~ E3:s E3:s G#3:s B3:s E3~ E3:s B3:s G#3:s E3:s | A3:e C4:e D4:e B3:e C4:e D4:e E4:e E3:e |
          A2:w
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-a-minor-largo",
    part: "Violin 1",
    title: "Concerto in A minor, Op. 3 No. 6, 2nd movement (Largo)",
    composer: "Antonio Vivaldi, RV 356",
    genre: "classical",
    key: "D minor",
    fifths: -1,
    time: [4, 4],
    bpm: 44,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/6/notes2.ily",
    notes: `
      D5:s E5:s F5:s E5:s D5:s F5:s E5:s D5:s E5:e A4:e r |
      E5:s D5:s E5:s F5:s E5:s F5:s G5:s A5:s F5:s E5:s D5:e r:s F5:s G5:s A5:s |
      Bb5:s A5:s G5:s F5:s Bb5:s A5:s G5:s F5:s E5:s D5:s E5:s F5:s E5:s F5:s G5:s E5:s |
      A5:s G5:s F5:s E5:s A5:s G5:s F5:s E5:s D5:s C#5:s D5:s E5:s D5:s E5:s F5:s D5:s |
      G5:s F5:s E5:s D5:s G5:s F5:s E5:s D5:s C#5:s B4:s A4:e r:s E5:s F5:s G5:s |
      F5:e E5:s D5:s C#5:e. D5:s D5 r:s D5:s E5:s F5:s |
      E5:s. F5:t E5:s. F5:t E5:s. F5:t E5:s. F5:t E5:e D5:s C5:s B4:e. A4:s |
      A4 r:s A4:s B4:s C#5:s D5:t C#5:t D5:t E5:t D5:t C#5:t D5:t E5:t D5:t C#5:t D5:t E5:t C#5:t B4:t C#5:t D5:t |
      B4 r:s B4:s C5:s D5:s E5:t D5:t E5:t F5:t E5:t D5:t E5:t F5:t E5:t D5:t E5:t F5:t D5:t C#5:t D5:t E5:t |
      C#5 r:s C#5:s D5:s E5:s F5:t E5:t F5:t G5:t F5:t E5:t F5:t G5:t F5:t E5:t F5:t G5:t E5:t D5:t E5:t F5:t |
      D5 r:s D5:s E5:s F5:s G5:t A5:t Bb5:t A5:t G5:t F5:t E5:t D5:t G5:t A5:t Bb5:t A5:t G5:t F5:t E5:t D5:t |
      C#5:s3 B4:s3 A4:s3 F5:s3 E5:s3 D5:s3 C#5:e. D5:s D5 r:s D5:s F5:s D5:s |
      Eb5:s. F5:t Eb5:s. F5:t Eb5:s. F5:t Eb5:s. F#5:t G5:q. A5:s G5:s |
      F5:e E5:s D5:s C#5:e. D5:s D5:h
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          A5:w~ | A5:w | Bb5:w | A5:w |
          G5:w | F5 r:e E5:e F5:h | E5:q. E5:e E5:e D5:s C5:s B4:e. C5:s | C5 C#5 D5:h~ |
          D5:h E5:h~ | E5:h F5:h~ | F5:h G5:h~ | G5:e F5:e E5:e. F5:s F5 r |
          r:h r r:e A5:s G5:s | F5:e E5:s D5:s C#5:e. D5:s D5:h
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          F5:h E5:h~ | E5:h F5:h~ | F5:h G5:h | E5:h F5:h |
          Bb4:q. D5:e E5 C#5 | A4 r:e C#5:e D5:h~ | D5:q. D5:e C5:e B4:s A4:s G#4:e. A4:s | A4:w |
          B4:w | C#5:h C5:h | D5:w | C#5:e D5:e C#5:e. D5:s D5 r |
          r:h r r:e E5:e | D5:e E5:s F5:s E5:e. D5:s D5:h
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          D5:h C#5:h~ | C#5:h D5:h~ | D5:h E5:h~ | E5:h D5:h~ |
          D5:h C#5:h | D5:e A4:e r:e A4:e A4:h | B4:q. B4:e E4:e F4:s A4:s E4:e E4:e | E4:h F4 D5 |
          B4:h G#4:h | C#5:h A4:h | D5:w | E5:e A4:e A4:e A4:e A4 r |
          r:h r r:e A4:e | A4:e Bb4:e E4:e A4:e F4:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          D4:h A4:h~ | A4:h D5:h~ | D5:h C#5:h | C5:h B4:h |
          Bb4:h A4 A3 | D4 r:e A3:e D4:h | G#3:q. G#3:e A3:e D4:e E4:e E3:e | A3:q. G3:e F3 F#4 |
          G4:h G#4:h | A4:w | Bb4:h Bb3:h | A3:e D4:e A4:e A3:e D4 r |
          r:h r r:e C#4:e | D4:e G3:e A3 D4:h
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-a-minor-presto",
    part: "Violin 1",
    title: "Concerto in A minor, Op. 3 No. 6, 3rd movement (Presto)",
    composer: "Antonio Vivaldi, RV 356",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [2, 4],
    bpm: 100,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/6/notes3.ily",
    notes: `
      r:e E5:e A5:e B5:e | C6:e r:e B5:e r:e | A5 r:e A5:e | G5:e F5:e E5:e D5:e |
      C5:e B4:e A4:e B4:e | C5:e r:e D5:e r:e | E5 r | r:e E5:e A5:e B5:e |
      C6:e r:e B5:e r:e | A5 r:e A5:e | G5:e F5:e E5:e D5:e | C5:e B4:e A4:e B4:e |
      C5:e r:e D5:e r:e | E5 r:e E5:e | C6:e C6:e C6:e C6:e | C6:s D5:s D5:s C6:s C6:s D5:s D5:s C6:s |
      B5:e B5:e B5:e B5:e | B5:s C5:s C5:s B5:s B5:s C5:s C5:s B5:s | A5:e A5:e A5:e A5:e | G#5:e F#5:s G#5:s A5:e B5:s A5:s |
      G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s E5:s F5:e E5:s D5:s | E5:q. F5:e | E5:q. F5:e |
      E5:e D5:s E5:s F5:e F5:e | E5:e D5:s E5:s F5:e F5:e | E5:e F#5:s G#5:s A5:e A5:s B5:s | C6:e C6:s B5:s E6 |
      r:e A5:e E5:e G#5:e | A5:e E5:e A5:s C6:s B5:s D6:s | C6:e r:e B5:e r:e | A5 r:e A5:e |
      G5:s A5:s F5:s G5:s E5:s F5:s D5:s E5:s | C5:s D5:s B4:s D5:s A4:e A5:e | G5:s A5:s F5:s G5:s E5:s F5:s D5:s E5:s | C5:s D5:s B4:s C5:s A4:e E5:e |
      E5:s G5:s F5:s G5:s E5:s G5:s F5:s E5:s | A5:s G5:s F5:s E5:s A5:s G5:s F5:s E5:s | F5:s D5:s C#5:s D5:s F5:s D5:s C#5:s D5:s | G5:s F5:s E5:s D5:s G5:s F5:s E5:s D5:s |
      E5:s C5:s B4:s C5:s E5:s C5:s B4:s C5:s | F5:s E5:s D5:s C5:s F5:s E5:s D5:s C5:s | D5:s B4:s A4:s B4:s D5:s B4:s A4:s B4:s | E5:s D5:s C5:s B4:s E5:s D5:s C5:s B4:s |
      C5:s A4:s C5:s E5:s A5:s B5:s A5:s B5:s | C5:s A4:s C5:s E5:s A5:s B5:s A5:s B5:s | D#5:s B4:s D#5:s F#5:s A5:s B5:s A5:s B5:s | D#5:s B4:s D#5:s F#5:s A5:s B5:s A5:s B5:s |
      G5:e F#5:s E5:s D#5:e. E5:s | E5:e B4:e E5:e F#5:e | G5:e r:e F#5:e r:e | E5:e B4:e E5:e F#5:e |
      G5:e r:e F#5:e r:e | E5 r:e B4:e | G5:s A5:s G5:s A5:s G5:s A5:s G5:s A5:s | G5:e F#5:s G5:s A5:s G5:s F#5:s E5:s |
      F#5:s G5:s F#5:s G5:s F#5:s G5:s F#5:s G5:s | F#5:e E5:s F#5:s G5:s F#5:s E5:s D#5:s | E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s | E5:e D#5:s E5:s F#5:s E5:s D#5:s C#5:s |
      D#5:e C#5:s D#5:s B4:e B5:e | G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s E5:s F5:e E5:s D5:s |
      E5:q. F5:e | E5:q. F5:e | E5:e D5:s E5:s F5:e F5:e | E5:e D5:s E5:s F5:e F5:e |
      E5:e F#5:s G#5:s A5:e A5:s B5:s | C6:e C6:s D6:s E6:e E5:e | A5:e A5:s B5:s C6:e C6:s D6:s | E6:e E5:e E5:e E5:e |
      A5:e A5:s B5:s C6:e C6:s D6:s | E6:e E5:e E5:e E5:e | A5:s A4:s C#5:s E5:s A5:s A4:s C#5:s E5:s | A5:s A4:s C#5:s E5:s A5:s A4:s C#5:s E5:s |
      G5:s A4:s C#5:s E5:s G5:s A4:s C#5:s E5:s | G5:s A4:s C#5:s E5:s G5:s A4:s C#5:s E5:s | F5:s D4:s F#4:s A4:s D5:s D4:s F#4:s A4:s | D5:s D4:s F#4:s A4:s D5:s D4:s F#4:s A4:s |
      C5:s D4:s F#4:s A4:s C5:s D4:s F#4:s A4:s | C5:s D4:s F#4:s A4:s C5:s D4:s F#4:s A4:s | B4:s G4:s A4:s B4:s C5:s D5:s E5:s F5:s | G5:s C5:s D5:s E5:s F5:s G5:s A5:s B5:s |
      C6:s G5:s E5:s G5:s C6:s G5:s E5:s G5:s | C6:s G5:s E5:s G5:s C6:s G5:s E5:s G5:s | C6:s G5:s D5:s G5:s C6:s G5:s D5:s G5:s | C6:s G5:s D5:s G5:s C6:s G5:s D5:s G5:s |
      B5:s G5:s D5:s G5:s B5:s G5:s D5:s G5:s | B5:s G5:s D5:s G5:s B5:s G5:s D5:s B5:s | C6:e G4:e C5:e D5:e | E5:e r:e D5:e r:e |
      C5:e G4:e C5:e D5:e | E5:e r:e D5:e r:e | C5 r:e E5:e | A5:e A5:e A5:e A5:e |
      A5:e G5:s F#5:s B5:e A5:e | G5:e F#5:s E5:s B4:e D#5:e | E5:e B4:e E5:e F#5:e | G5:e r:e F#5:e r:e |
      E5:e B4:e E5:e F#5:e | G5:e r:e F#5:e r:e | E5 r:e E5:e | C6:e C6:e C6:e C6:e |
      C6:s D5:s D5:s C6:s C6:s D5:s D5:s C6:s | B5:e B5:e B5:e B5:e | B5:s C5:s C5:s B5:s B5:s C5:s C5:s B5:s | A5:e A5:e A5:e A5:e |
      G#5:s E5:s G#5:s E5:s B5:s E5:s G#5:s E5:s | B5:s E5:s G#5:s E5:s B5:s E5:s G#5:s E5:s | A5:s E5:s E5:s E5:s A5:s E5:s E5:s E5:s | B5:s E5:s E5:s E5:s B5:s E5:s E5:s E5:s |
      C6:s E5:s E5:s E5:s C6:s E5:s E5:s E5:s | D6:s E5:s E5:s E5:s D6:s E5:s E5:s E5:s | E6:e E5:e A5:e B5:e | C6:e r:e B5:e r:e |
      A5 r:e A5:e | G5:e F5:e E5:e D5:e | C5:e B4:e A4:e B4:e | C5:e r:e D5:e r:e |
      E5 r:e E5:e | C6:s D6:s C6:s D6:s C6:s D6:s C6:s D6:s | C6:e B5:s C6:s D6:s C6:s B5:s A5:s | B5:s C6:s B5:s C6:s B5:s C6:s B5:s C6:s |
      B5:e A5:s B5:s C6:s B5:s A5:s G#5:s | A5:s B5:s A5:s B5:s A5:s B5:s A5:s B5:s | G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s G#5:s A5:e B5:s A5:s |
      G#5:e F#5:s E5:s F5:e E5:s D5:s | E5:s A5:s G#5:s A5:s E5:e F5:e | E5:s A5:s G#5:s A5:s E5:e F5:e | E5:e D5:s E5:s F5:e F5:e |
      E5:e D5:s E5:s F5:e F5:e | E5:e F#5:s G5:s A5:e A5:s B5:s | C6:e C6:s D6:s E6:e E5:e | F5:e E5:e A5:e C5:e |
      B4:e A5:e B4:e G#5:e | A5:e E5:e A5:e A5:e | G#5:s F#5:s E5:s F#5:s G5:e A5:e | F#5:s E5:s D5:s E5:s F5:e G5:e |
      E5:s D5:s C5:s D5:s E5:e F5:e | D5:s C5:s B4:s C5:s D5:e E5:e | C5:s A4:s C5:s E5:s A5:e C5:e | B4:e A5:e B4:e G#5:e |
      A5:h
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:e E5:e A5:e B5:e | C6:e r:e B5:e r:e | A5 r:e A5:e | G5:e F5:e E5:e D5:e |
          C5:e B4:e A4:e B4:e | C5:e r:e D5:e r:e | E5 r | r:e E5:e A5:e B5:e |
          C6:e r:e B5:e r:e | A5 r:e A5:e | G5:e F5:e E5:e D5:e | C5:e B4:e A4:e B4:e |
          C5:e r:e D5:e r:e | E5 r:e E5:e | C6:e C6:e C6:e C6:e | C6:s D5:s D5:s C6:s C6:s D5:s D5:s C6:s |
          B5:e B5:e B5:e B5:e | B5:s C5:s C5:s B5:s B5:s C5:s C5:s B5:s | A5:e A5:e A5:e A5:e | G#5:e F#5:s G#5:s A5:e B5:s A5:s |
          G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s E5:s F5:e E5:s D5:s | E5:q. F5:e | E5:q. F5:e |
          E5:e D5:s E5:s F5:e F5:e | E5:e D5:s E5:s F5:e F5:e | E5:e F#5:s G#5:s A5:e A5:s B5:s | C6:e C6:s B5:s E6 |
          r:e A5:e E5:e G#5:e | A5 r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:e B4:e E5:e F#5:e | G5:e r:e F#5:e r:e | E5:e B4:e E5:e F#5:e |
          G5:e r:e F#5:e r:e | E5 r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r r:e B5:e | G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s E5:s F5:e E5:s D5:s |
          E5:q. F5:e | E5:q. F5:e | E5:e D5:s E5:s F5:e F5:e | E5:e D5:s E5:s F5:e F5:e |
          E5:e F#5:s G#5:s A5:e A5:s B5:s | C6:e C6:s D6:s E6 | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:e G4:e C5:e D5:e | E5:e r:e D5:e r:e |
          C5:e G4:e C5:e D5:e | E5:e r:e D5:e r:e | C5 r:e E5:e | A5:e A5:e A5:e A5:e |
          A5:e G5:s F#5:s B5:e A5:e | G5:e F#5:s E5:s B4:e D#5:e | E5:e B4:e E5:e F#5:e | G5:e r:e F#5:e r:e |
          E5:e B4:e E5:e F#5:e | G5:e r:e F#5:e r:e | E5 r:e E5:e | C6:e C6:e C6:e C6:e |
          C6:s D5:s D5:s C6:s C6:s D5:s D5:s C6:s | B5:e B5:e B5:e B5:e | B5:s C5:s C5:s B5:s B5:s C5:s C5:s B5:s | A5:e A5:e A5:e A5:e |
          G#5 r | r:h | r:h | r:h |
          r:h | r:h | r:e E5:e A5:e B5:e | C6:e r:e B5:e r:e |
          A5 r:e A5:e | G5:e F5:e E5:e D5:e | C5:e B4:e A4:e B4:e | C5:e r:e D5:e r:e |
          E5 r | r:h | r:h | r:h |
          r:h | r:h | G#5:e F#5:s G#5:s A5:e B5:s A5:s | G#5:e F#5:s G#5:s A5:e B5:s A5:s |
          G#5:e F#5:s E5:s F5:e E5:s D5:s | E5 r | r:h | E5:e D5:s E5:s F5:e F5:e |
          E5:e D5:s E5:s F5:e F5:e | E5 r | r r:e E5:e | F5:e E5:e A5:e C5:e |
          B4:e A5:e B4:e G#5:e | A5 r | r:h | r:h |
          r:h | r:h | r:s A4:s C5:s E5:s A5:e C5:e | B4:e A5:e B4:e G#5:e |
          A5:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          C4 r:e E4:e | E4:e r:e G#4:e r:e | E4:e D4:e E4:e C4:e | D4 B4 |
          E4 r:e G#4:e | E4:e r:e A4:e r:e | G#4:e A4:e B4:e G#4:e | E4 r:e E4:e |
          E4:e r:e G#4:e r:e | E4:e D4:e E4:e C4:e | D4 B4 | E4 r:e G#4:e |
          E4:e r:e A4:e r:e | G#4:e A4:e B4:e G#4:e | E4 r:e A4:e | A4:e A4:e F4:e F4:e |
          F4:s G3:s G3:s F4:s F4:s G3:s G3:s F4:s | E4:e E4:e E4:e E4:e | E4:s F3:s F3:s E4:s D4:s F3:s F3:s A4:s | B4:e A4:s B4:s C5:e D5:s C5:s |
          B4:e A4:s B4:s C5:e D5:s C5:s | B4:e C5:e A4:e B4:e | C5:q. D5:e | C5:q. D5:e |
          C5:e B4:s C5:s D5:e D5:e | C5:e B4:s C5:s D5:e D5:e | C5 r | E4 r:e D4:e |
          E4:e D4:s C4:s B3:e B3:e | C4 r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | G4 r:e B4:e | B4:e r:e D#4:e r:e | B3 r:e B4:e |
          B4:e r:e D#4:e r:e | B3 r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r r:e D#5:e | B4:e A4:s B4:s C5:e D5:s C5:s | B4:e A4:s B4:s C5:e D5:s C5:s | B4:e C5:e A4:e B4:e |
          C5:q. D5:e | C5:q. D5:e | C5:e B4:s C5:s D5:e D5:e | C5:e B4:s C5:s D5:e D5:e |
          C5 r | E4 r | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | r:h | r:h |
          r:h | r:h | E4 r:e G4:e | G4:e r:e B3:e r:e |
          A3 r:e G4:e | G4:e r:e B3:e r:e | E4:e F4:e G4:e E4:e | D#4 r:e D#4:e |
          D#4:e E4:e F#4:e D#4:e | B3:e C4:e B3:e B3:e | G3 r:e B4:e | B4:e r:e D#4:e r:e |
          B3 r:e B4:e | B4:e r:e D#4:e r:e | G4:e A4:e B4:e G#4:e | E4 r:e A4:e |
          A4:e A4:e F4:e F4:e | F4:s G3:s G3:s F4:s F4:s G3:s G3:s F4:s | E4:e E4:e E4:e E4:e | E4:s F3:s F3:s E4:s D4:s F3:s F3:s A3:s |
          B3 r | r:h | r:h | r:h |
          r:h | r:h | C4 r:e E4:e | E4:e r:e G#4:e r:e |
          E4:e D4:e E4:e C4:e | D4 B4 | E4 r:e G#4:e | E4:e r:e A4:e r:e |
          G#4 r | r:h | r:h | r:h |
          r:h | r:h | B4:e A4:s B4:s C5:e D5:s C5:s | B4:e A4:s B4:s C5:e D5:s B4:s |
          B4:e C5:e A4:e B4:e | C5 r | r:h | C5:e B4:s C5:s D5:e D5:e |
          C5:e B4:s C5:s D5:e D5:e | C5 r | r r:e C5:e | D5:e C5:e r:e E4:e |
          F4 E4 | C4 r | r:h | r:h |
          r:h | r:h | E4 r:e E4:e | F4 E4 |
          C4:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          A2 r:e G#2:e | A2:e D3:e E3:e E2:e | A3:e B3:e C4:e A3:e | B3 G#3 |
          A3 r:e E3:e | A3:e r:e F3:e r:e | E3:e F#3:e G#3:e E3:e | A3 r:e G#3:e |
          A3:e C3:e E3:e E2:e | A3:e B3:e C4:e A3:e | B3 G#3 | A3 r:e E3:e |
          A3:e r:e F3:e r:e | E3:e F#3:e G#3:e E3:e | A3:e A2:e r:e A3:e | D4:e D4:e D4:e D4:e |
          G3:e G2:e r:e G3:e | C4:e C4:e C4:e C4:e | F3:e F2:e r:e F3:e | E3:e E3:e A2:e A2:e |
          E3:e E3:e A2:e A2:e | E3 D3 | A2:e B2:e C3:e G#2:e | A2:e B2:e C3:e G#2:e |
          A2 G#2 | A2 G#2 | A2 r | A2 r:e B2:e |
          C3:e D3:e E3:e E2:e | A3:e B3:e C4:e G#3:e | A3:e D4:e E4:e E3:e | A3:e B3:e C4:e A3:e |
          B3 G#3 | A3:e B3:e C4:e A3:e | B3 G#3 | A3:e B3:e C4:e A3:e |
          E3 r | C#4:e A3:e C#4:e A3:e | D4:e D3:e r | B3:e G3:e B3:e G3:e |
          C4:e C3:e r | A3:e F3:e A3:e F3:e | B3:e B2:e r | G#3:e E3:e G#3:e E3:e |
          A3:e A2:e r:e A3:e | A3:e A2:e r:e A3:e | B3:e B2:e r:e B3:e | B3:e B2:e r:e B3:e |
          E4:e A3:e B3:e B2:e | E3 r:e D#3:e | E3:e A3:e B3:e B2:e | E3 r:e D#3:e |
          E3:e A3:e B3:e B2:e | E3:e F#3:e G3:e D#3:e | E3:e E2:e r:e E3:e | A3:e A3:e A3:e A3:e |
          D4:e D3:e r:e D3:e | G3:e G3:e G3:e G3:e | C4:e C3:e r:e C4:e | F#3:e F#3:e F#3:e F#3:e |
          B2:e C#3:e D#3:e B2:e | E3:e E3:e A2:e A2:e | E3:e E3:e A2:e A2:e | E3 D3 |
          A2:e B2:e C3:e G#2:e | A2:e B2:e C3:e G#2:e | A2 G#2 | A2 G#2 |
          A2 r | A2 r | A2 r | A2 r |
          A2 r | A2 r | A3:e B3:e C#4:e A3:e | A2 r |
          A3:e B3:e C#4:e A3:e | A2 r | D3:e E3:e F#3:e D3:e | D2 r |
          D3:e E3:e F#3:e D3:e | D2 r | E3:e D3:e C3:e B2:e | E3:e C3:e B2:e G2:e |
          C3 r | C3 r | G3 r | G3 r |
          G2 r | G2 r | C3 r:e B2:e | C3:e F3:e G3:e G2:e |
          C3 r:e B2:e | C3:e F3:e G3:e G2:e | C4:e D4:e E4:e C4:e | F#3:e E3:e D#3:e C#3:e |
          B2:e C#3:e D#3:e B2:e | E3:e A3:e B3:e B2:e | E3 r:e D#3:e | E3:e A3:e B3:e B2:e |
          E3 r:e D#3:e | E3:e A3:e B3:e B2:e | E3:e F#3:e G#3:e E3:e | A3:e A2:e r:e A3:e |
          D4:e D4:e D4:e D4:e | G3:e G2:e r:e G3:e | C4:e C4:e C4:e C4:e | F3:e F2:e r:e F3:e |
          E3 r | r:h | A2 r | r:h |
          A2 r | r:h | A2 r:e G#2:e | A2:e D3:e E3:e E2:e |
          A3:e B3:e C4:e A3:e | B3 G#3 | A3 r:e D4:e | A3:e r:e F3:e r:e |
          E3:e F#3:e G#3:e E3:e | A3:e A2:e r:e A3:e | D4:e D4:e D4:e D4:e | G3:e G2:e r:e G3:e |
          C4:e C4:e C4:e C4:e | F3:e F2:e r:e F3:e | E3:e E3:e A2:e A2:e | E3:e E3:e A2:e A2:e |
          E3 D3 | A2:e B2:e C3:e G#2:e | A2:e B2:e C3:e G#2:e | A2 G#2 |
          A2 G#2 | A2 r | r r:e A2:e | D3:e A2:e r:e A2:e |
          D3 E3 | A2:e A3:s B3:s C4:e A3:e | E4:e D4:e C#4:e A3:e | D4:e C4:e B3:e G3:e |
          C4:e B3:e A3:e F3:e | B3:e A3:e G#3:e E3:e | A2:e B2:e C3:e A2:e | D3:e B2:e E3:e E2:e |
          A2:h
        `,
      },
    ],
  },
  {
    slug: "bach-partita-1-corrente",
    title: "Corrente from Partita No. 1",
    composer: "Johann Sebastian Bach, Partita No. 1 for solo violin, BWV 1002",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [3, 4],
    bpm: 110,
    pickup: 0.5,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1002/partita-1/partita-1-lys/3.ly",
    notes: `
      B4:e | B4:e B3:e D4:e F#4:e B4:e D5:e | C#5:e F#4:e A#3:e E4:e D4:e C#4:e | B3:e D4:e F#4:e B4:e D5:e F#5:e |
      E5:e A4:e C#4:e G4:e F#4:e E4:e | D4:e F#4:e A4:e D5:e F#5:e A5:e | G5:e B4:e E4:e D5:e C#5:e B4:e | A#4:e G5:e F#5:e E4:e D#4:e A4:e |
      G#4:e F#5:e E5:e D4:e C#4:e E4:e | A#4:e E5:e E5:e D5:e C#5:e D5:e | C#5:e F#4:e A#3:e G4:e F#4:e E4:e | D4:e F#4:e B4:e D5:e F#5:e B5:e |
      G5:e B4:e E4:e G4:e B4:e D5:e | C#5:e E4:e A3:e C#4:e E4:e G4:e | F#4:e D5:e A5:e E5:e D5:e C5:e | B4:e G4:e B4:e D5:e G5:e B5:e |
      C#6:e E5:e G4:e E5:e A5:e C#6:e | D6:e A5:e F#5:e D5:e A4:e C#6:e | D4:e D6:e C#6:e B5:e A#5:e B5:e | C#6:e E5:e A#4:e G5:e F#5:e E5:e |
      D5:e F#5:e B5:e G#5:e A5:e F#5:e | E#5:e G#5:e B5:e D6:e C#6:e B4:e | A4:e C#5:e F#5:e A5:e C#6:e E5:e | D#5:e F#5:e A5:e C#6:e B5:e A4:e |
      G#4:e B4:e E#5:e G#5:e B5:e F#4:e | E#4:e G#4:e C#5:e E#5:e G#5:e B5:e | A5:e C#5:e F#4:e G5:e F#5:e E5:e | D5:e F#4:e B3:e C5:e B4:e A4:e |
      G4:e B4:e D5:e G5:e E#5:e F#5:e | B4:e E#4:e G#3:e E#4:e B4:e D5:e | C#5:e A4:e G#4:e F#4:e C#4:e E#4:e | F#4:e A#4:e C#5:e E5:e D5:e B4:e |
      C#5:e A#4:e F#4:q. :|: C#5:e | C#5:e F#5:e C#5:e A#4:e F#4:e D4:e | G#3:e E4:e A#3:e F#4:e C#5:e E5:e |
      D5:e F#4:e B3:e F#4:e B4:e D5:e | E5:e A4:e D#4:e A4:e F#5:e A4:e | G4:e E4:e G4:e B4:e E5:e G5:e | A5:e D5:e G#4:e D5:e B5:e D5:e |
      C5:e E5:e A5:e F#5:e G5:e E5:e | D#5:e F#5:e A5:e C6:e B5:e A4:e | G4:e B5:e A5:e F#4:e E4:e G5:e | F#5:e B4:e D#4:e A4:e G4:e F#4:e |
      E4:e G5:e F#5:e D4:e C4:e E5:e | D5:e G#4:e B3:e F5:e E5:e D5:e | C5:e A4:e C5:e E5:e F5:e A5:e | D#5:e F#4:e A3:e F#5:e D#5:e B4:e |
      B5:e G5:e E5:e G5:e B4:e D#5:e | E4:e F#4:e G4:e B4:e D#5:e E5:e | G#5:e B4:e D4:e B4:e E5:e G#5:e | A5:e E5:e C#5:e E5:e C#5:e A4:e |
      F#4:e D5:e B4:e G#4:e E5:e D5:e | C#5:e E5:e C#5:e A4:e E4:e G4:e | F#4:e A5:e G5:e E4:e D4:e F#5:e | E5:e A4:e C#4:e B4:e A4:e G4:e |
      F#4:e D5:e C#5:e E4:e D4:e B4:e | C#4:e E4:e G4:e B4:e A4:e G4:e | F#4:e C4:e B3:e G4:e A4:e A3:e | G3:e D4:e B4:e D5:e C#5:e E5:e |
      A5:e G4:e F#4:e D5:e A3:e C#5:e | D5:e D4:e C#4:e B3:e A#3:e B3:e | A#3:e C#4:e F#4:e A#4:e C#5:e E5:e | D5:e F#5:e D5:e B4:e G#4:e B4:e |
      E#4:e G#4:e C#5:e E#5:e G#5:e B5:e | A#5:e C#6:e A#5:e F#5:e C#5:e E5:e | D#5:e C6:e B5:e A4:e G#4:e D5:e | C#5:e B5:e A5:e G4:e F#4:e C5:e |
      B4:e A5:e G5:e F#4:e E4:e B4:e | A#4:e G5:e F#5:e E4:e D#4:e A4:e | G#4:e B4:e D5:e F#5:e E5:e D4:e | C#4:e B3:e A#3:e G5:e F#5:e E5:e |
      D5:e F#5:e D5:e B4:e F#4:e A#4:e | B4:e A4:e G4:e F#4:e E4:e D#4:e | E4:e D#4:e E4:e G#3:e E4:e D5:e | C#5:e B4:e A4:e G#4:e F#4:e E#4:e |
      F#4:e E#4:e F#4:e A#3:e F#4:e E5:e | D#5:e F#5:e A5:e C6:e B5:e A5:e | G5:e F#5:e E#5:e F#5:e C#5:e D5:e | E5:e A#4:e B4:e C#5:e F#4:e A#4:e |
      B3:e D4:e F#4:e B4:e D5:e F#5:e | B5:h r:e :|
    `,
  },
  {
    slug: "bach-partita-1-tempo-di-borea",
    title: "Tempo di Borea (Bourrée) from Partita No. 1",
    composer: "Johann Sebastian Bach, Partita No. 1 for solo violin, BWV 1002",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [2, 2],
    bpm: 120,
    pickup: 1,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1002/partita-1/partita-1-lys/7.ly",
    notes: `
      F#5 | B5 F#5 B5 F#5 | G5 G5:e F#5:e E5 G5 | F#5 E5 D5 C#5 |
      E5:e D5:e C#5:e D5:e B4 D5:e C#5:e | D5 F#4 G4 D5 | C#5 C#5:e B4:e C#5 A5:e E5:e | C#5 E4 F#4 C#5 |
      B4 B4:e A4:e B4 B5:e G5:e | E5 G5:e E5:e C#5 E5:e C#5:e | A4 B4:e C#5:e D5:e E5:e F#5:e G5:e | A5 D5 E5 C#5 |
      D5:e C#5:e D5 B5 D5 | C#5:e B4:e C#5 A5 C5 | B4 D5 C#5:e D5:e E5 | G4 G4:e F#4:e G4 E5:e F#4:e |
      G4 E5:e F#4:e G4 E5:e F#4:e | G4 C#5 A5:h~ | A5:e D6:e C#6:e B5:e A5:e G5:e B5:e A5:e | G5:e F#5:e E5:e D5:e A4 C#5 |
      D5:h. :|: F#5 | E5 F#5 G5 F#5 | E5 E5:e D5:e E5 A5 |
      C#5 D5 E5 D5 | C#5 C#5:e B4:e C#5 D#5 | E5 G5 B3 F#5 | E5:e D#5:e E5 E5 G5:e F#5:e |
      G5 B5 G5 F#5:e E5:e | E5:h. G5 | C#5 G5 C#5 G5 | G5 F#5:e E5:e F#5 B5 |
      C#5 B5 C#5 A5 | G#5:e F#5:e E#5:e D#5:e C#5 C#6:e B5:e | C#6 E5 E5 C#6 | E5 D5:e C#5:e D5 B5:e A#5:e |
      B5 D5 D5 B5 | C#5:e D#5:e E#5:e F#5:e G#5:e A5:e B5:e G#5:e | B5:e A5:e G#5:e F#5:e C#5 E#5 | F#5 F#4:e G4:e F#4:e E4:e D#4:e C#4:e |
      B3 A5 D#5 A5 | A5 G5:e F#5:e G5:e E4:e F#4:e G4:e | A3 G5 C#5 G5 | G5 F#5:e E5:e F#5:e D5:e C#5:e B4:e |
      A#4 E5 G4 E5 | F#4:e C#5:e E5:e D5:e E5:e G5:e F#5:e E5:e | D5:e C#5:e B4:e A4:e G4:e A#4:e B4:e C#5:e | D5:e B4:e C#5:e A#4:e F#4:e C#5:e F#5:e G#5:e |
      A#5:e B5:e A#5:e B5:e C#6:e D6:e C#6:e D6:e | E6:e F#5:e A#4:e F#5:e E6:e F#5:e A#4:e B4:e | C#5:e D5:e E5:e F#5:e G#5:e A#5:e B5:e C#6:e | D6:e E#5:e B4:e E#5:e D6:e E#5:e B4:e C#5:e |
      D5:e E5:e D5:e C#5:e B4:e A4:e G#4:e F#4:e | E#4:e D6:e C#6:e B5:e A#5:e G5:e F#5:e E5:e | D5:e C#5:e D5:e B4:e F#4 A#4 | B4 D5:e C#5:e B4 B3:e A3:e |
      G3 D5:e C#5:e B4:e A#4:e B4 | F#5 B4:e A#4:e B4 C5:e B4:e | A4:e G4:e F#4:e E4:e D#4:e C5:e B4:e A4:e | G4:e F#4:e E4:e F#4:e G4:e A4:e B4:e C#5:e |
      D5:e F#5:e B5:e G#5:e E#5:e C#5:e D6:e C#6:e | B5:e A#5:e B5:e C#6:e F#5 C#6:e D5:e | E5 C#6:e D5:e E5 C#6:e D5:e | E5 G5:e F#5:e G5:h~ |
      G5:e F#5:e E5:e D5:e C#5:e B4:e A#4:e C#5:e | E4:e G4:e F#4:e E4:e D4:e C#4:e B3:e A#3:e | B5 F#5 B5 F#5 | G5 G5:e F#5:e E5 G5 |
      F#5 E5 D5 E5:e C#5:e | B4:h. :|
    `,
  },
  {
    slug: "bach-partita-1-borea-double",
    title: "Double of the Tempo di Borea from Partita No. 1",
    composer: "Johann Sebastian Bach, Partita No. 1 for solo violin, BWV 1002",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [2, 2],
    bpm: 120,
    pickup: 1.5,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1002/partita-1/partita-1-lys/8.ly",
    notes: `
      B4:e D5:e F#5:e | B5:e F#5:e D5:e B4:e D5:e F#5:e B5:e F#5:e | G5:e F#5:e E5:e D5:e C#5:e B4:e A#4:e G5:e | F#5:e D5:e C#5:e E5:e D5:e B4:e F#4:e C#5:e |
      E5:e D5:e C#5:e D5:e B4:e F#4:e B4:e C#5:e | D5:e B4:e F#4:e D4:e B3:e D4:e G4:e B4:e | C#5:e G4:e A3:e G4:e C#5:e E5:e A5:e E5:e | C#5:e A4:e E4:e C#4:e A3:e C#4:e F#4:e A4:e |
      B4:e F#4:e G3:e F#4:e B4:e D5:e F#5:e A5:e | B5:e G5:e E5:e G5:e E5:e C#5:e E5:e C#5:e | G4:e A4:e B4:e C#5:e D5:e E5:e F#5:e G5:e | A5:e F#4:e A4:e D5:e G4:e E5:e A4:e C#5:e |
      D5:e A4:e B3:e A4:e D5:e B5:e D5:e G#4:e | C#5:e G4:e A3:e G4:e C#5:e A5:e C5:e F#4:e | G4:e B4:e D5:e F#4:e E4:e C#5:e D5:e E5:e | G4:e F#4:e E4:e D4:e C#4:e E5:e F#5:e G5:e |
      E4:e D4:e C#4:e B3:e A3:e G5:e A5:e B5:e | C#6:e D6:e E6:e D6:e C#6:e B5:e A5:e G5:e | F#5:e E5:e G5:e F#5:e E5:e D5:e C#5:e B4:e | A4:e G4:e F#4:e D5:e E4:e D5:e A3:e C#5:e |
      D5:e D4:e F#4:e A4:e D5:e :|: F#5:e A5:e F#5:e | E5 F#5 G5 F#5 | E5:e D5:e C#5:e D5:e E5:e G4:e F#4:e D5:e |
      C#5 D5 E5 D5 | C#5:e B4:e A4:e B4:e C#5:e A4:e F#4:e D#5:e | E5:e B4:e G5:e A3:e B3:e G5:e F#5:e D#5:e | E5:e D#5:e E5:e C5:e B4:e A4:e G4:e F#4:e |
      G4:e B4:e E5:e B5:e A5:e G5:e F#5:e E5:e | E5:e B4:e G4:e B4:e E4:e B4:e G5:e D5:e | C#5:e E5:e A4:e G4:e F#4:e A5:e G5:e E4:e | D4:e G5:e F#5:e E5:e D5:e F#5:e B5:e D5:e |
      E#4:e C#5:e G#5:e B5:e A5:e C#5:e F#4:e A5:e | G#5:e F#5:e E#5:e D#5:e C#5:e G#5:e A5:e B5:e | C#6:e E5:e B4:e E5:e A#4:e E5:e C#6:e E5:e | B4:e E5:e D5:e C#5:e D5:e F#5:e G#5:e A5:e |
      B5:e D5:e A4:e D5:e G#4:e D5:e F#4:e D5:e | E#4:e G#4:e C#5:e D#5:e E#5:e F#5:e G#5:e A5:e | B5:e A5:e G#5:e F#5:e C#5:e A5:s G#5:s F#5:e E#5:e | F#5:e B4:e A4:e G#4:e F#4:e E4:e D#4:e C#4:e |
      B3:e D#4:e F#4:e A4:e C5:e D#5:e F#5:e A5:e | E4:e A5:e G5:e F#5:e G5:e D4:e C#4:e B3:e | A3:e C#4:e E4:e G4:e Bb4:e C#5:e E5:e G5:e | D4:e G5:e F#5:e E5:e D5:e C#5:e E5:e B4:e |
      B4:e A#4:e E5:e A4:e A4:e G#4:e E5:e G4:e | G4:e F#4:e E4:e D#4:e E4:e G4:e F#4:e E4:e | D4:e B3:e D4:e F#4:e G4:e A#4:e B4:e C#5:e | F#4:e D5:e C#5:e B4:e A#4:e C#5:e F#4:e G#4:e |
      A#4:e B4:e C#5:e D5:e E5:e F#5:e G5:e F#5:e | G5:e E5:e A#4:e E5:e G5:e E5:e G5:e E5:e | G5:e E5:e A#4:e B4:e C#5:e D5:e E5:e F#5:e | G#5:e E#5:e B4:e E#5:e G#5:e E#5:e G#5:e E#5:e |
      G#5:e E#5:e B4:e C#5:e D5:e E#5:e F#5:e G#5:e | A#5:e E5:e C#5:e D5:e E5:e F#5:e G#5:e A#5:e | B5:e C#6:e D6:e B5:e F#5:e B5:e C#6:e A#5:e | B5:e F#5:e E5:e C#5:e D5:e B4:e A#4:e B4:e |
      G3:e D5:e C#5:e B4:e A#4:e B4:e E5:e B4:e | F#5:e D5:e C#5:e B4:e A#4:e B4:e F#4:e G4:e | A4:e C5:e B4:e A4:e D#4:e A4:e G4:e F#4:e | E4:e B4:e C#5:e D5:e E5:e F#5:e G#5:e E5:e |
      B4:e D5:e C#5:e B4:e E#4:e B4:e A#4:e G#4:e | F#4:e C#5:e D5:e E5:e F#5:e G#5:e A#5:e B5:e | C#6:e E5:e A#4:e E5:e C#6:e E5:e C#6:e E5:e | C#6:e E5:e A#4:e B4:e C#5:e D5:e E5:e F#5:e |
      G5:e A5:e G5:e F#5:e E5:e D5:e C#5:e B4:e | A#5:e B5:e A#5:e G#5:e F#5:e E5:e D5:e C#5:e | D5:e B4:e D5:e F#5:e B5:e F#5:e D5:e B4:e | G5:e F#5:e E5:e D5:e C#5:e B4:e A#4:e G5:e |
      F#5:e D5:e C#5:e E5:e D5:e B4:e F#4:e A#4:e | B3:h r:e :|
    `,
  },
  {
    slug: "bach-double-concerto-vivace",
    part: "Solo violin 1",
    title: "Concerto for Two Violins in D minor, 1st movement (Vivace), Violin 1",
    composer: "Johann Sebastian Bach, BWV 1043",
    genre: "classical",
    key: "D minor",
    fifths: -1,
    time: [4, 4],
    bpm: 84,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1043/concerto-in-d-minor/concerto-in-d-minor-lys/solo_violin1_1.ly",
    notes: `
      r:w | r:w |
      r:w | r:w |
      A4:s B4:s C5:s D5:s E5:e A5:e G#5:e E5:e B4:e D5:e | C#5:e A4:e G5:q. F#5:s E5:s F#5:e D5:e |
      B4:e D5:e F5:e A4:e G#4:e E5:e A4:e D5:e | C5 B4 A4:s G#4:s A4:s B4:s C5:s D5:s E5:s F5:s |
      G5:e G4:e G5~ G5:e E5:e A4:e G5:e | F5:s E5:s D5:s E5:s F5:s E5:s D5:s G5:s A5:h~ |
      A5:s G5:s F#5:s E5:s F#5:s D5:s E5:s F#5:s G5:h~ | G5:s F5:s E5:s F5:s G5:s A5:s Bb5:s G5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C#5:s |
      D5:e D6 C#6:e D6 r:e F5:e | E5:e A5:e A4~ A4:e D5:s E5:s F#5:s G5:s A5:s F#5:s |
      G5:e D5:s C5:s D5:s B4:s C5:s D5:s G4:e C5:e G5~ | G5:e F#5:s G5:s A5:e C5:e~ C5:e Bb4:s C5:s D5:e A5:e~ |
      A5:e G5:e~ G5:e F5:e~ F5:e E5:s D5:s C#5:s D5:s B4:s C#5:s | D5:s E5:s F5:s G5:s A5:e D6:e C#6:e A5:e E5:e G5:e |
      F#5:e D5:e C6:q. B5:s A5:s B5:e G5:e | E5:e G5:e Bb5:e D5:e C#5:e A5:e D5:e G5:e |
      F5 E5 D5:e C5:s Bb4:s A4:s G4:s F4:s E4:s | F4:e A5:e E4:e G5:e D4:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s |
      Bb4:e D6:e A4:e C6:e G4:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s | E5:s Bb5:s A5:s G5:s A5:s E5:s D5:s C#5:s D5:s A5:s G5:s F5:s G5:s D5:s C#5:s B4:s |
      C#5:s G5:s F5:s E5:s F5:s E5:s D5:s F5:s E5:s D5:s C#5:s B4:s A4~ | A4:s F4:s D4:s F4:s G4:s E4:s C#4:s E4:s F4:e D4:e D5~ |
      D5:s Bb4:s G4:s Bb4:s C5:s A4:s F#4:s A4:s Bb4:e G4:e Bb5~ | Bb5:s G4:s F4:s E4:s F4:e A5:e~ A5:s F4:s E4:s D4:s E4:e G5:e~ |
      G5:s E4:s D4:s C#4:s D4:e D5:e~ D5:s F5:s E5:s D5:s E5:s G5:s F5:s E5:s | F5:s A4:s B4:s C#5:s D5:s E5:s F5:s D5:s G4:s D5:s F5:e~ F5:s D5:s B4:s G4:s |
      E5:s G4:s A4:s B4:s C5:s D5:s E5:s C5:s F4:s C5:s Eb5:e~ Eb5:s C5:s A4:s F4:s | D5:e F5:e G5:e D5:e E5:e G5:e A5:e E5:e |
      F5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s A5:s G5:s F5:s E5:s D5:s C5:s Bb4:s | A4:e F5:s G5:s A5:e F4:e~ F4:s E4:s D4:s C4:s B3:e B4:e~ |
      B4:e E5:s F5:s G5:e E4:e~ E4:s D4:s C#4:s B3:s A3:e A4:e~ | A4:s D5:s F5:s A5:s D6:s A5:s F5:s D5:s A4:s C5:s E5:s A5:s C6:s A5:s E5:s C5:s |
      A4:s B4:s D5:s F5:s B5:s F5:s D5:s A4:s G#4:s B4:s D5:s E5:s B5:e r:e | r:w |
      r:w | r:w |
      r:h r r:s D4:s C4:s B3:s | C4:e E5:e B3:e D5:e A3:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s |
      F4:e A5:e E4:e G5:e D4:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s | B4:s F5:s E5:s D5:s E5:s B4:s A4:s G#4:s A4:s E5:s D5:s C5:s D5:s A4:s G#4:s F#4:s |
      G#4:s D5:s C5:s B4:s C5:s B4:s A4:s C5:s B4:s A4:s G#4:s F#4:s E4:e r:e | A4:s B4:s C5:s D5:s E5:e A5:e G#5:e E5:e B4:e D5:e |
      C#5:e A4:e G5~ G5:e F#5:s E5:s F#5:e D5:e | B4:e D5:e F5:e A4:e G#4:e E5:e A4:e D5:e |
      C5 B4 A4 r:s F4:s E4:s D4:s | C4:e A4:e D4:e B4:e C4:e A4:e B3:e G#4:e |
      C4:e A4:e E4:e B4:e C5:e A4:e r:s G5:s F5:s E5:s | D5:s F5:s A5:s D6:s E5:s G5:s A5:s C#6:s D6:s A5:s F5:s D5:s C#5:s E5:s G5:s A5:s |
      D5:s F5:s A5:s D6:s E5:s G5:s A5:s C#6:s D6:s A5:s F5:s D5:s D4:s E4:s F4:s D4:s | E4:s D4:s E4:s F4:s E4:s F#4:s G4:s E4:s F#4:s E4:s F#4:s G4:s F#4:s G4:s A4:s F#4:s |
      G4:e D5:e r:e Bb5:e A5:s G5:s F#5:s E5:s F#5:s D5:s E5:s F#5:s | G5:h~ G5:s F5:s G5:s A5:s G5:s Bb5:s A5:s G5:s |
      A5:h~ A5:s G5:s F#5:s E5:s D5:s C5:s Bb4:s A4:s | Bb4:e. C5:s A4:e. G4:s G4:s G5:s F#5:s E5:s D5:s C5:s Bb4:s A4:s |
      G4:s Bb4:s D5:s G5:s A4:s C5:s D5:s F#5:s G5:s D5:s Bb4:s G4:s F#4:s A4:s C5:s D5:s | G4:s Bb4:s D5:s G5:s A4:s C5:s D5:s F#5:s G5:s D5:s Bb4:s G4:s G3:s Ab4:s G4:s F4:s |
      Eb4:e C5:e F4:e D5:e Eb4:e C5:e D4:e B4:e | Eb4:e C5:e G4:e D5:e Eb5:e C5:e r:s G4:s F4:s G4:s |
      A4:s G4:s A4:s Bb4:s A4:s Bb4:s C5:s A4:s Bb4:s A4:s Bb4:s C5:s D5:s C5:s D5:s E5:s | F#5:s E5:s F#5:s G5:s F#5:s G5:s A5:s F#5:s G5:s C5:s Bb4:s A4:s Bb4:s D5:s G5:e~ |
      G5:e A4:e G5~ G5:e A4:e D4:e F5:e~ | F5:e F4:e Eb5~ Eb5:e F4:e Bb3:e D5:e |
      E4:s F4:s G4:s Bb4:s C#5:s Bb5:s A5:s G5:s F4:s G4:s A4:s C#5:s D5:s A5:s G5:s F5:s | G4:s A4:s C#5:s D5:s E5:s G5:s F5:s E5:s A4:s C#5:s D5:s E5:s F5:e D5:e~ |
      D5:e G5:s A5:s Bb5:e G4:e~ G4:s F4:s E4:s D4:s C4:e C5:e~ | C5:e F5:s G5:s A5:e F4:e~ F4:s Eb4:s D4:s C4:s Bb3:e Bb4:e~ |
      Bb4:s C5:s Bb4:s A4:s G4:s F4:s E4:s D4:s C4:s D5:s C5:s Bb4:s A4:s G4:s F#4:s E4:s | D4:e D5:e Eb5:e Bb4:e C5:e Eb5:e F5:e C5:e |
      D5:s F5:s G5:s A5:s Bb5:s C6:s D6:s Bb5:s E5:s Bb5:s D6:e~ D6:s Bb5:s G5:s E5:s | C#6:s E5:s F5:s G5:s A5:s Bb5:s C6:s A5:s D5:s A5:s C6:e~ C6:s A5:s F#5:s D5:s |
      Bb5:e G5:e D5:e D6:e~ D6:e A5:s F5:s D5~ | D5:e Bb4:e G4:e G5:e~ G5:e E5:s C#5:s A4:s G4:s F4:s E4:s |
      F4:e A5:e E4:e G5:e D4:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s | Bb4:e D6:e A4:e C6:e G4:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
      E5:s Bb5:s A5:s G5:s A5:s E5:s D5:s C#5:s D5:s A5:s G5:s F5:s G5:s D5:s C#5:s B4:s | C#5:s G5:s F5:s E5:s F5:s E5:s D5:s F5:s E5:s D5:s C#5:s B4:s A4~ |
      A4:s F4:s D4:s F4:s G4:s E4:s C#4:s E4:s F4:e D4:e D5~ | D5:s Bb4:s G4:s Bb4:s C5:s A4:s F#4:s A4:s Bb4:e G4:e Bb5~ |
      Bb5:s G4:s F4:s E4:s F4:e A5:e~ A5:s F4:s E4:s D4:s E4:e G5:e~ | G5:s E4:s D4:s C#4:s D4:e D5:e~ D5:s F5:s E5:s D5:s E5:s G5:s F5:s E5:s |
      F5:s G5:s F5:s E5:s D5:e D6:e C#6:e A5:e E5:e G5:e | F#5:e D5:e C6~ C6:e B5:s A5:s B5:e G5:e |
      E5:e G5:e Bb5:e D5:e C#5:e A5:e D5:e G5:e | F5 E5 D5:h |
    `,
    accompaniment: [
      {
        name: "Solo violin 2",
        instrument: "violin",
        notes: `
          D4:s E4:s F4:s G4:s A4:e D5:e C#5:e A4:e E4:e G4:e | F#4:e D4:e C5:q. B4:s A4:s B4:e G4:e |
          E4:e G4:e Bb4:e D4:e C#4:e A4:e D4:e G4:e | F4 E4 D4:s C#4:s D4:s E4:s F#4:s G#4:s A4:s B4:s |
          C5:s B4:s A4:s B4:s C5:s B4:s C5:s D5:s E5:h~ | E5:s D5:s C#5:s B4:s C#5:s A4:s B4:s C#5:s D5:h~ |
          D5:s C5:s B4:s C5:s D5:s E5:s F5:s D5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G#4:s | A4:e A5 G#5:e A5:e A4:s G#4:s A4:s B4:s C5:s A4:s |
          B4:s A4:s B4:s C5:s B4:s C#5:s D5:s B4:s C#5:s B4:s C#5:s D5:s C#5:s D5:s E5:s C#5:s | D5:e A5:e r:e F5:e E5:s D5:s C#5:s B4:s C#5:s A4:s B4:s C#5:s |
          D5:h~ D5:s C5:s D5:s E5:s D5:s F5:s E5:s D5:s | E5:h~ E5:s D5:s C#5:s B4:s A4:s G4:s F4:s E4:s |
          D4:s C5:s Bb4:s A4:s G4:s F4:s E4:s G4:s F4:e D4:e A4~ | A4:s B4:s C#5:s D5:s E5:e G5:e F#5:e D5:e A4:e C5:e |
          B4:e G4:e F5:q. E5:s D5:s E5:e C5:e | A4:e C5:e Eb5:e G4:e F#4:e D5:e G4:e C5:e |
          Bb4 A4 G4 r:e E4:e | A4:h~ A4:s G#4:s A4:s B4:s C#5:s D5:s E5:s C#5:s |
          D5:s Bb4:s A4:s G4:s A4:s F#4:s G4:s A4:s D4:e G4:e D5~ | D5:e C#5:s D5:s E5:s F5:s G5:e~ G5:s E5:s F5:s G5:s A5:e E5:e~ |
          E5:e D5 C#5:e D5 r | r:w |
          r:w | r:w |
          r:h r r:s G4:s F4:s E4:s | F4:e A5:e E4:e G5:e D4:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s |
          Bb4:e D6:e A4:e C6:e G4:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s | E5:s Bb5:s A5:s G5:s A5:s E5:s D5:s C#5:s D5:s A5:s G5:s F5:s G5:s D5:s C#5:s B4:s |
          C#5:s G5:s F5:s E5:s F5:s E5:s D5:s F5:s E5:s D5:s C#5:s B4:s A4~ | A4:e D5:s E5:s F5:e D4:e~ D4:s C4:s B3:s A3:s B3:e G4:e~ |
          G4:e C5:s D5:s E5:e C4:e~ C4:s Bb3:s A3:s G3:s A3:e F4:e~ | F4:s G4:s F4:s E4:s D4:s C4:s B3:s A3:s G3:s A4:s G4:s F4:s E4:s D4:s C#4:s B3:s |
          A3:e A4:e Bb4:e F4:e G4:e Bb4:e C5:e G4:e | A4:s C5:s D5:s E5:s F5:s G5:s A5:s F5:s B4:s F5:s A5:e~ A5:s F5:s D5:s B4:s |
          G#5:s B4:s C5:s D5:s E5:s F#5:s G5:s E5:s A4:s E5:s G5:e~ G5:s E5:s C#5:s A4:s | F5:e D5:e A4:e A5:e~ A5:e E5:s C5:s A4~ |
          A4:e F4:e D4:e D5:e~ D5:e B4:s G#4:s E4:s D4:s C4:s B3:s | C4:e E5:e B3:e D5:e A3:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s |
          F4:e A5:e E4:e G5:e D4:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s | B4:s F5:s E5:s D5:s E5:s B4:s A4:s G#4:s A4:s E5:s D5:s C5:s D5:s A4:s G#4:s F#4:s |
          G#4:s D5:s C5:s B4:s C5:s B4:s A4:s C5:s B4:s A4:s G#4:s F#4:s E4~ | E4:s C4:s A3:s C4:s D4:s B3:s G#3:s B3:s C4:e A3:e A4~ |
          A4:s F4:s D4:s F4:s G4:s E4:s C#4:s E4:s F4:e D4:e F5~ | F5:s D4:s C4:s B3:s C4:e E5:e~ E5:s C4:s B3:s E4:s B3:e D5:e~ |
          D5:s B3:s A3:s G#3:s A3:e A4:e~ A4:s C5:s B4:s A4:s B4:s D5:s C5:s B4:s | C5:s B4:s A4:s B4:s C5:s B4:s C5:s D5:s E5:h~ |
          E5:s D5:s C#5:s B4:s C#5:s A4:s B4:s C#5:s D5:h~ | D5:s C5:s B4:s C5:s D5:s E5:s F5:s D5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G#4:s |
          A4:e A5 G#5:e A5:e G5:s F5:s E5:s D5:s C5:s B4:s | A4:s C5:s E5:s A5:s B4:s D5:s E5:s G#5:s A5:s E5:s C5:s A4:s G#4:s B4:s D5:s E5:s |
          A4:s C5:s E5:s A5:s B4:s D5:s E5:s G#5:s A5:s E5:s C5:s A4:s A3:s Bb4:s A4:s G4:s | F4:e D5:e G4:e E5:e F4:e D5:e E4:e C#5:e |
          F4:e D5:e A4:e E5:e F5:e D5:e r:e D5:e~ | D5:e G4:e C5~ C5:e A4:e D4:e C5:e |
          Bb4:s A4:s G4:s A4:s Bb4:s A4:s Bb4:s C5:s D5:h~ | D5:s C5:s B4:s A4:s B4:s G4:s A4:s B4:s C5:h~ |
          C5:s Bb4:s A4:s Bb4:s C5:s D5:s Eb5:s C5:s D5:s Eb5:s D5:s C5:s Bb4:s A4:s G4:s F#4:s | G4:e G5 F#5:e G5 r:s Eb4:s D4:s C4:s |
          Bb3:e G4:e C4:e A4:e Bb3:e G4:e A3:e F#4:e | Bb3:e G4:e D4:e A4:e Bb4:e G4:e r:s F5:s Eb5:s D5:s |
          C5:s Eb5:s G5:s C6:s D5:s F5:s G5:s B5:s C6:s G5:s Eb5:s C5:s B4:s D5:s F5:s G5:s | C5:s Eb5:s G5:s C6:s D5:s F5:s G5:s B5:s C6:s G5:s Eb5:s C5:s C4:e Eb5:e~ |
          Eb5:e F4:e Eb5~ Eb5:e F4:e Bb3:e D5:e~ | D5:e D4:e C5~ C5:e D4:e G3:s Bb3:s A3:s B3:s |
          C#4:s B3:s C#4:s D4:s C#4:s D4:s E4:s C#4:s D4:s C#4:s D4:s E4:s F4:s E4:s F4:s G4:s | A4:s G4:s A4:s Bb4:s A4:s Bb4:s C5:s A4:s Bb4:s Eb4:s D4:s C4:s D4:s F4:s Bb4:e~ |
          Bb4:e Bb4:e G4:e E5:e~ E5:e A4:e F4:e D5:e~ | D5:e G4:e E4:e C#5:e D5~ D5:s C5:s Bb4:s A4:s |
          Bb4:s D4:s E4:s F#4:s G4:s A4:s Bb4:s G4:s C4:s G4:s Bb4:e~ Bb4:s G4:s E4:s C4:s | A4:s C4:s D4:s E4:s F4:s G4:s Ab4:s F4:s Bb3:s F4:s Ab4:e~ Ab4:s F4:s D4:s Bb3:s |
          G4:e Bb4:e C5:e G4:e A4:e C5:e D5:e A4:e | Bb4:s C5:s Bb4:s A4:s G4:s F4:s Eb4:s D4:s C4:s D5:s C5:s Bb4:s A4:s G4:s F4:s Eb4:s |
          D4:e Bb4:s C5:s D5:e Bb4:e~ Bb4:s A4:s G4:s F4:s E4:e E5:e~ | E5:e A4:s Bb4:s C5:e A4:e~ A4:s G4:s F#4:s E4:s D4~ |
          D4:s G4:s Bb4:s D5:s G5:s D5:s Bb4:s G4:s D4:s F4:s A4:s D5:s F5:s D5:s A4:s F4:s | D4:s E4:s G4:s Bb4:s E5:s Bb4:s G4:s D4:s C#4:s E4:s G4:s A4:s E5:e r:e |
          r:w | r:w |
          r:w | r:h r r:s G4:s F4:s E4:s |
          F4:e A5:e E4:e G5:e D4:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s | Bb4:e D6:e A4:e C6:e G4:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
          E5:s Bb5:s A5:s G5:s A5:s E5:s D5:s C#5:s D5:s A5:s G5:s F5:s G5:s D5:s C#5:s B4:s | C#5:s G5:s F5:s E5:s F5:s E5:s D5:s F5:s E5:s D5:s C#5:s B4:s A4:e r:e |
          r:e A4:e D5:e F5:e E5:e C#5:e A4~ | A4:s G4:s F#4:s E4:s F#4:s D4:s E4:s F#4:s G4:h~ |
          G4:s F4:s E4:s F4:s G4:s A4:s Bb4:s G4:s A4:s Bb4:s A4:s G4:s F4:s E4:s D4:s C#4:s | D4:e D5 C#5:e D5:h
        `,
      },
      {
        name: "Orchestra violin 1",
        instrument: "violin",
        notes: `
          r:w | r:w |
          r:w | r:w |
          A4:s B4:s C5:s D5:s E5:e A5:e G#5:e E5:e B4:e D5:e | C#5:e A4:e G5:q. F#5:s E5:s F#5:e D5:e |
          B4:e D5:e F5:e A4:e G#4:e E5:e A4:e D5:e | C5 B4 A4:s G#4:s A4:s B4:s C5:s D5:s E5:s F5:s |
          G5:e G4:e G5~ G5:e E5:e A4:e G5:e | F5:s E5:s D5:s E5:s F5:s E5:s D5:s G5:s A5:h~ |
          A5:s G5:s F#5:s E5:s F#5:s D5:s E5:s F#5:s G5:h~ | G5:s F5:s E5:s F5:s G5:s A5:s Bb5:s G5:s A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C#5:s |
          D5:e D6 C#6:e D6 r:e F5:e | E5:e A5:e A4~ A4:e D5:s E5:s F#5:s G5:s A5:s F#5:s |
          G5:e D5:s C5:s D5:s B4:s C5:s D5:s G4:e C5:e G5~ | G5:e F#5:s G5:s A5:e C5:e~ C5:e Bb4:s C5:s D5:e A5:e~ |
          A5:e G5:e~ G5:e F5:e~ F5:e E5:s D5:s C#5:s D5:s B4:s C#5:s | D5:s E5:s F5:s G5:s A5:e D6:e C#6:e A5:e E5:e G5:e |
          F#5:e D5:e C6:q. B5:s A5:s B5:e G5:e | E5:e G5:e Bb5:e D5:e C#5:e A5:e D5:e G5:e |
          F5 E5 D5 r | D5:e r:e C#5:e r:e D5:e r:e r |
          D5:e r:e D5:e r:e D5:e r:e r | r:w |
          r:w | D5:e r:e E5:e r:e F5:e r:e r |
          G5:e r:e F#5:e r:e G5:e r:e r | r:w |
          r:w | D4:s E4:s F4:s G4:s A4:e D5:e B4:e G4:e r |
          C4:s D4:s E4:s F4:s G4:e C5:e A4:e F4:e r | r:w |
          r:w | F4:s G4:s A4:s Bb4:s C5:e F5:e D5:e B4:e r |
          E4:s F#4:s G#4:s A4:s B4:e E5:e C#5:e A4:e r | r:w |
          r:w | A4:e r:e G#4:e r:e A4:e r:e r |
          A4:e r:e A4:e r:e A4:e r:e r | r:w |
          r:w | A4:e r:e B4:e r:e C5:e r:e r |
          D5:e r:e C#5:e r:e D5:e r:e r | r:w |
          r:w | A4:s B4:s C5:s D5:s E5:e A5:e G#5:e E5:e B4:e D5:e |
          C#5:e A4:e G5~ G5:e F#5:s E5:s F#5:e D5:e | B4:e D5:e F5:e A4:e G#4:e E5:e A4:e D5:e |
          C5 B4 A4 r | E4:w~ |
          E4:h. r | A3:w~ |
          A3:h. r:e D4:e | E4:s D4:s E4:s F4:s E4:s F#4:s G4:s E4:s F#4:s E4:s F#4:s G4:s F#4:s G4:s A4:s F#4:s |
          G4:e D5:e r:e Bb5:e A5:s G5:s F#5:s E5:s F#5:s D5:s E5:s F#5:s | G5:h~ G5:s F5:s G5:s A5:s G5:s Bb5:s A5:s G5:s |
          A5:h~ A5:s G5:s F#5:s E5:s D5:s C5:s Bb4:s A4:s | Bb4:e. C5:s A4:e. G4:s G4 r |
          D4:w~ | D4:h. r |
          G3:w~ | G3:h. r |
          r:e C5:s Bb4:s C5:e r:e r:e D5:s Eb5:s D5:e r:e | r:e D5:s E5:s F#5:e r:e r:e G5:s F#5:s G5:e r:e |
          r:e G5:s F5:s G5:e r:e r:e F5:s E5:s D5:e r:e | r:e Eb5:s D5:s C5:e r:e r:e Bb4:s A4:s Bb4:e r:e |
          r:e G4:s F4:s E4:e r:e r:e F4:s E4:s D4:e r:e | r:e E4:s D4:s C#4:e A4:e F4:e r:e r |
          G3:s A3:s Bb3:s C4:s D4:e G4:e E4:e C4:e r | r:s G3:s A3:s Bb3:s C4:e F4:e D4:e Bb3:e r |
          r:w | r:w |
          Bb3:s C4:s D4:s Eb4:s F4:e Bb4:e G4:e E4:e r | A3:s B3:s C#4:s D4:s E4:e A4:e F#4:e D4:e r |
          r:w | r:w |
          D5:e r:e C#5:e r:e D5:e r:e r | D5:e r:e D5:e r:e D5:e r:e r |
          r:w | r:w |
          D5:e r:e E5:e r:e F5:e r:e r | G5:e r:e F#5:e r:e G5:e r:e r |
          r:w | r:w |
          D5:s E5:s F5:s G5:s A5:e D6:e C#6:e A5:e E5:e G5:e | F#5:e D5:e C6~ C6:e B5:s A5:s B5:e G5:e |
          E5:e G5:e Bb5:e D5:e C#5:e A5:e D5:e G5:e | F5 E5 D5:h
        `,
      },
      {
        name: "Orchestra violin 2",
        instrument: "violin",
        notes: `
          D4:s E4:s F4:s G4:s A4:e D5:e C#5:e A4:e E4:e G4:e | F#4:e D4:e C5:q. B4:s A4:s B4:e G4:e |
          E4:e G4:e Bb4:e D4:e C#4:e A4:e D4:e G4:e | F4 E4 D4:s C#4:s D4:s E4:s F#4:s G#4:s A4:s B4:s |
          C5:s B4:s A4:s B4:s C5:s B4:s C5:s D5:s E5:h~ | E5:s D5:s C#5:s B4:s C#5:s A4:s B4:s C#5:s D5:h~ |
          D5:s C5:s B4:s C5:s D5:s E5:s F5:s D5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G#4:s | A4:e A5 G#5:e A5:e A4:s G#4:s A4:s B4:s C5:s A4:s |
          B4:s A4:s B4:s C5:s B4:s C#5:s D5:s B4:s C#5:s B4:s C#5:s D5:s C#5:s D5:s E5:s C#5:s | D5:e A5:e r:e F5:e E5:s D5:s C#5:s B4:s C#5:s A4:s B4:s C#5:s |
          D5:h~ D5:s C5:s D5:s E5:s D5:s F5:s E5:s D5:s | E5:h~ E5:s D5:s C#5:s B4:s A4:s G4:s F4:s E4:s |
          D4:s C5:s Bb4:s A4:s G4:s F4:s E4:s G4:s F4:e D4:e A4~ | A4:s B4:s C#5:s D5:s E5:e G5:e F#5:e D5:e A4:e C5:e |
          B4:e G4:e F5:q. E5:s D5:s E5:e C5:e | A4:e C5:e Eb5:e G4:e F#4:e D5:e G4:e C5:e |
          Bb4 A4 G4 r:e E4:e | A4:h~ A4:s G#4:s A4:s B4:s C#5:s D5:s E5:s C#5:s |
          D5:s Bb4:s A4:s G4:s A4:s F#4:s G4:s A4:s D4:e G4:e D5~ | D5:e C#5:s D5:s E5:s F5:s G5:e~ G5:s E5:s F5:s G5:s A5:e E5:e~ |
          E5:e D5 C#5:e D5 r | A4:e r:e A4:e r:e A4:e r:e r |
          G4:e r:e A4:e r:e Bb4:e r:e r | r:w |
          r:w | A4:e r:e C#5:e r:e D5:e r:e r |
          D5:e r:e D5:e r:e D5:e r:e r | r:w |
          r:w | D4:s E4:s F4:s G4:s A4:e D5:e B4:e G4:e r |
          C4:s D4:s E4:s F4:s G4:e C5:e A4:e F4:e r | r:w |
          r:w | F4:s G4:s A4:s Bb4:s C5:e F5:e D5:e B4:e r |
          E4:s F#4:s G#4:s A4:s B4:e E5:e C#5:e A4:e r | r:w |
          r:w | E4:e r:e E4:e r:e E4:e r:e r |
          D4:e r:e E4:e r:e F4:e r:e r | r:w |
          r:w | E4:e r:e G#4:e r:e A4:e r:e r |
          A4:e r:e A4:e r:e A4:e r:e r | r:w |
          r:w | r:e A4:s B4:s C5:s B4:s C5:s D5:s E5:h~ |
          E5:s D5:s C#5:s B4:s C#5:s A4:s B4:s C#5:s D5:h~ | D5:s C5:s B4:s C5:s D5:s E5:s F5:s D5:s E5:s F5:s E5:s D5:s C5:s B4:s A4:s G#4:s |
          A4:e A5 G#5:e A5 r | E4:w~ |
          E4:h. r | A3:w~ |
          A3:h~ A3:e A4:e D5~ | D5:e G4:e C5~ C5:e A4:e D4:e C5:e |
          Bb4:s A4:s G4:s A4:s Bb4:s A4:s Bb4:s C5:s D5:h~ | D5:s C5:s B4:s A4:s B4:s G4:s A4:s B4:s C5:h~ |
          C5:s Bb4:s A4:s Bb4:s C5:s D5:s Eb5:s C5:s D5:s Eb5:s D5:s C5:s Bb4:s A4:s G4:s F#4:s | G4:e G5 F#5:e G5 r |
          D4:w~ | D4:h. r |
          G3:w~ | G3:h. r |
          r:e A4:s G4:s A4:e r:e r:e Bb4:s A4:s Bb4:e r:e | r:e A4:s Bb4:s C5:e r:e r:e Bb4:s C5:s D5:e r:e |
          r:e Eb5:s D5:s Eb5:e r:e r:e A4:s G4:s F4:e r:e | r:e F4:s G4:s A4:e r:e r:e F4:s Eb4:s D4:e r:e |
          r:e G4:s F4:s E4:e r:e r:e F4:s E4:s D4:e r:e | r:e E4:s D4:s C#4:e E4:e D4:e r:e r |
          G3:s A3:s Bb3:s C4:s D4:e G4:e E4:e C4:e r | r:s G3:s A3:s Bb3:s C4:e F4:e D4:e Bb3:e r |
          r:w | r:w |
          Bb3:s C4:s D4:s Eb4:s F4:e Bb4:e G4:e E4:e r | A3:s B3:s C#4:s D4:s E4:e A4:e F#4:e D4:e r |
          r:w | r:w |
          A4:e r:e A4:e r:e A4:e r:e r | G4:e r:e A4:e r:e Bb4:e r:e r |
          r:w | r:w |
          A4:e r:e C#5:e r:e D5:e r:e r | D5:e r:e D5:e r:e D5:e r:e r |
          r:w | r:w |
          r:e A4:e D5:e F5:e E5:e C#5:e A4~ | A4:s G4:s F#4:s E4:s F#4:s D4:s E4:s F#4:s G4:h~ |
          G4:s F4:s E4:s F4:s G4:s A4:s Bb4:s G4:s A4:s Bb4:s A4:s G4:s F4:s E4:s D4:s C#4:s | D4:e D5 C#5:e D5:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          F4:q. G4:e A4:e E4:e C#4:e r:e | r:e F#4:s G4:s A4:e D4:e G4:s F#4:s G4:s A4:s G4:s F4:s E4:s D4:s |
          C#4:s D4:s E4:s F4:s G4:s A4:s Bb4:s G4:s A4:e C#4:e D4~ | D4 C#4 D4:e A3:e~ A3:s B3:s C4:s D4:s |
          E4:e C4:e A3 B3:e E4:e G#4 | A4:e E4:e E5:e A4:e r:e A4:e A3:e D4:e |
          r:e F4:e B4:e D5:e r:e G#4:e E4:e A4:e | E4:e F4 E4:s D4:s C4:e E4:e A4:e A3:e |
          E4 r:e E3:e A3 r:e C#4:e | A4:s G4:s F4:s E4:s D4:s C#4:s D4:s E4:s A3:e E4:e G4:e E4:e |
          r:e A4:e A3:e A4:e r:e D4:e G4:e B3:e | C4:e C#4 D4:e E4:e E3:e F3:e Bb3:e |
          A3:e F4:e Bb4:e G4:e A4:s G4:s F4:s E4:s D4:s E4:s F4:s G4:s | A4:e E4:e r:e A4:e D4:e F#4:e G4:e F#4:e |
          D4:e G4:e r:e D4:e~ D4:s G3:s A3:s B3:s C4:s D4:s Eb4:s F4:s | Eb4:s D4:s C4:s Bb3:s A3:s Bb3:s C4:s A3:s A4:s G4:s F#4:s E4:s D4:s C4:s Bb3:s A3:s |
          Bb3:s D4:s C#4:s D4:s E4:e D4:e~ D4:e E4:s F4:s G4:s A4:s G4:s A4:s | F4:e A3:e D4:e F4:e E4:e C#4:e E4:e C#4:e |
          A3:e D4:e r:e A4:e~ A4:s D4:s E4:s F4:s G4:s A4:s Bb4:s C5:s | Bb4:s A4:s Bb4:s A4:s G4:e G3:e E4:s C#4:s D4:s E4:s F4:s G4:s A4:e |
          A3:e D4:e Bb4:e A4:e F4 r | D4:e r:e E4:e r:e F4:e r:e r |
          Bb3:e r:e F#4:e r:e G4:e r:e r | r:w |
          r:w | F4:e r:e A4:e r:e A4:e r:e r |
          G4:e r:e A4:e r:e Bb4:e r:e r | r:w |
          r:w | D4:s E4:s F4:s G4:s A4:e D5:e B4:e G4:e r |
          C4:s D4:s E4:s F4:s G4:e C5:e A4:e F4:e r | r:w |
          r:w | F4:s G4:s A4:s Bb4:s C5:e F4:e D5:e B4:e r |
          E4:s F#4:s G#4:s A4:s B4:e E5:e C#5:e A4:e r | r:w |
          r:w | A3:e r:e B3:e r:e C4:e r:e r |
          F4:e r:e C#4:e r:e D4:e r:e r | r:w |
          r:w | C4:e r:e E4:e r:e E4:e r:e r |
          D4:e r:e E4:e r:e F4:e r:e r | r:w |
          r:w | E4:e C4:e A3 B3:e E4:e G#4 |
          A4:e E4:e E5:e A4:e r:e A4:e A3:e D4:e | r:e F4:e B3:e D4:e r:e G#3:e E3:e A3:e |
          E4:e F4 E4:s D4:s C4 r | E4:w~ |
          E4:h. r | A3:w~ |
          A3:h. r:e A3:e | A3 r:e A3:e D4 r:e F#4:e |
          D5:s C5:s Bb4:s A4:s G4:s F#4:s G4:s A4:s D4:e A4:e C5:e A4:e | r:e D5:e D4:e D5:e r:e G4:e C5:e E4:e |
          F4:e F#4 G4:e A4:e A3:e Bb3:e C4:e | D4:e Eb4:e A3:e D4:e Bb3 r |
          D4:w~ | D4:h. r |
          G3:w~ | G3:h. r |
          r:e Eb4:s D4:s C4:e r:e r:e F4:s Eb4:s F4:e r:e | r:e F#4:s E4:s D4:e r:e r:e D4:s C4:s Bb3:e r:e |
          r:e A4:e E4:e r:e r:e D4:s C#4:s D4:e r:e | r:e C4:s D4:s Eb4:e r:e r:e D4:s Eb4:s F4:e r:e |
          r:e G4:s F4:s E4:e r:e r:e F4:s E4:s D4:e r:e | r:e E4:s D4:s C#4:e C#4:e A4:e r:e r |
          G3:s A3:s Bb3:s C4:s D4:e G4:e E4:e C4:e r | F3:s G3:s A3:s Bb3:s C4:e F4:e D4:e Bb3:e r |
          r:w | r:w |
          Bb3:s C4:s D4:s Eb4:s F4:e Bb4:e G4:e E4:e r | A3:s B3:s C#4:s D4:s E4:e A4:e F#4:e D4:e r |
          r:w | r:w |
          D4:e r:e E4:e r:e F4:e r:e r | Bb4:e r:e F#4:e r:e G4:e r:e r |
          r:w | r:w |
          F4:e r:e A4:e r:e A4:e r:e r | G4:e r:e A4:e r:e Bb4:e r:e r |
          r:w | r:w |
          A4:h~ A4:e E4:e C#4 | D4:e A3:e A4:e D4:e r:e D5:e D4:e G4:e |
          r:e Bb4:e E4:e G4:e r:e C#4:e A3:e D4:e | A4:e Bb4 A4:s G4:s F#4:h
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          D3:e D4:e C4:e Bb3:e A3:s G3:s A3:s Bb3:s A3:s G3:s F3:s E3:s | D3:s C3:s D3:s Eb3:s D3:s C3:s B2:s A2:s G2:h~ |
          G2:h~ G2:e F2:s E2:s F2:e Bb2:e | A2:e G2:e A2:e A2:e D2:e D3:e C3:e B2:e |
          A2:e A3:e G3:e F3:e E3:s D3:s E3:s F3:s E3:s D3:s C3:s B2:s | A2:s G#2:s A2:s B2:s A2:s G2:s F2:s E2:s D2:s C#3:s D3:s E3:s D3:s C3:s B2:s A2:s |
          G#2 r:e D3:e~ D3:e C3:s B2:s C3:e F3:e | E3:e D3:e E3:e E2:e A2 r |
          r:w | D3:s E3:s F3:s G3:s A3:e D4:e C#4:e A3:e E3:e G3:e |
          F#3:e D3:e C4~ C4:e B3:s A3:s B3:e G3:e | E3:e G3:e Bb3:e D3:e C#3:e A3:e D3:e G3:e |
          F3 E3 D3:s C#3:s D3:s E3:s F3:s G3:s A3:s B3:s | C#4:s B3:s A3:s B3:s C#4:s A3:s B3:s C#4:s D4:h~ |
          D4:s C4:s B3:s A3:s B3:s G3:s A3:s B3:s C4:h~ | C4:s Bb3:s A3:s Bb3:s C4:s D4:s Eb4:s C4:s D4:s Eb4:s D4:s C4:s Bb3:s A3:s G3:s F#3:s |
          G3:s F3:s E3:s D3:s C#3:s A2:s D3:s C3:s Bb2:s D3:s C#3:s D3:s E3:s F3:s G3:s E3:s | F3:s E3:s D3:s E3:s F3:s E3:s F3:s G3:s A3:h~ |
          A3:s G3:s F#3:s E3:s F#3:s D3:s E3:s F#3:s G3:h~ | G3:s F3:s E3:s F3:s G3:s A3:s Bb3:s G3:s A3:s Bb3:s A3:s G3:s F3:s E3:s D3:s C#3:s |
          D3:e Bb2:e G2:e A2:e D2 r | D3:e r:e A2:e r:e D2:e r:e r |
          G2:e r:e D3:e r:e G3:e r:e r | C4:e r:e F3:e r:e Bb3:e r:e E3:e r:e |
          A3:e r:e D3:e r:e A3:e E3:e C#3:e A2:e | D3:e r:e A2:e r:e D2:e r:e r |
          G2:e r:e D3:e r:e G3:e r:e r | C4:e r:e F3:e r:e Bb3:e r:e E3:e r:e |
          A3:e r:e D3:e r:e A3:e E3:e C#3:e A2:e | D3:e r:e r G3:e D3:e B2:e G2:e |
          C3:e r:e r F3:e C3:e F2:e A2:e | Bb2:e D3:e B2:e G2:e C3:e E3:e C#3:e A2:e |
          D3:e r:e r:e D2:e E2:e r:e r:e E3:e | F3:e r:e r:e D3:e B2:e B3:s C4:s D4:e B3:e |
          E3:e r:e r:e C#3:e A2:e A3:s B3:s C#4:e A3:e | D3:e r:e r:e D4:e C4:e r:e r:e C3:e |
          F3:e r:e r:e F2:e E2:e r:e r | A3:e r:e E3:e r:e A2:e r:e r |
          D3:e r:e A2:e r:e D2:e r:e r | G2:e r:e C3:e r:e F3:e r:e B2:e r:e |
          E3:e r:e A2:e r:e E3:e B2:e G#2:e E2:e | A2:e r:e E3:e r:e A3:e r:e r |
          D3:e r:e A2:e r:e D2:e r:e r | G3:e r:e C3:e r:e F3:e r:e B2:e r:e |
          E3:e r:e A2:e r:e E3:e E2:e G#2:e E2:e | A2:e A3:e G3:e F3:e E3:s D3:s E3:s F3:s E3:s D3:s C#3:s B2:s |
          A2:s G#2:s A2:s B2:s A2:s G2:s F#2:s E2:s D2:s C#3:s D3:s E3:s D3:s C3:s B2:s A2:s | G#2 r:e D3:e~ D3:e C3:s B2:s C3:e F3:e |
          E3:e D3:e E3:e E2:e A2:e A3:e G#3:e E3:e | A3:e r:e r r:h |
          r:e A3:e G#3:e E3:e A2:e A3:s B3:s C4:e C#4:e | D4:e r:e r r:h |
          r:e D4:e C#4:e A3:e D4:e D3:e F3:e D3:e | A3 r r:h |
          G2:s A2:s Bb2:s C3:s D3:e G3:e F#3:e D3:e A2:e C3:e | B2:e G2:e F3:q. E3:s D3:s E3:e C3:e |
          A2:e C3:e Eb3:e G2:e F#2:e D3:e G2:e Eb3:e | D3:e C3:e D3:e D2:e G2:e G3:e F#3:e D3:e |
          G3:e r:e r r:h | r:e G3:e F#3:e D3:e G2:e G3:s A3:s Bb3:e B3:e |
          C4:e r:e r r:h | r:e C3:e B2:e G2:e C2:e C3:s D3:s Eb3:e C3:e |
          F3:e r:e r:e A2:e Bb2:e r:e r:e Bb2:s C3:s | D3:e r:e r:e D2:e G2:e r:e r:e E2:e |
          A2:e r:e r:e A2:e D3:e r:e r:e D3:s Eb3:s | F3:e r:e r:e F2:e Bb2:e r:e r:e Bb3:s A3:s |
          G3:e r:e r:e E3:e F3:e r:e r:e D3:e | E3:e r:e r:e A2:e D3:e A2:e D2:e F2:e |
          G2:e r:e r C3:e G2:e E2:e C2:e | F2:e r:e r Bb2:e F3:e D3:e Bb2:e |
          Eb3:e G3:e E3:e C3:e F3:e A3:e F#3:e D3:e | G3:e r:e r:e G2:e A2:e r:e r:e A3:e |
          Bb3:e r:e r:e G3:e E3:e E2:s F2:s G2:e E2:e | A2:e r:e r:e F#3:e D3:e D2:s E2:s F#2:e D2:e |
          G2:e r:e r:e G3:e F3:e r:e r:e F2:e | Bb2:e r:e r:e Bb3:e A3:e r:e r |
          D3:e r:e A2:e r:e D2:e r:e r | G2:e r:e D3:e r:e G3:e r:e r |
          C4:e r:e F3:e r:e Bb3:e r:e E3:e r:e | A3:e r:e D3:e r:e A3:e E3:e C#3:e A2:e |
          D3:e r:e A2:e r:e D2:e r:e r | G2:e r:e D3:e r:e G3:e r:e r |
          C3:e r:e F3:e r:e Bb2:e r:e E3:e r:e | A2:e r:e D3:e r:e A3:e A2:e C#3:e A2:e |
          D3:s C#3:s D3:s E3:s F3:s E3:s F3:s G3:s A3:s G3:s A3:s Bb3:s A3:s G3:s F#3:s E3:s | D3:s C3:s D3:s Eb3:s D3:s C3:s Bb2:s A2:s G2:s F#2:s G2:s A2:s G2:s F2:s E2:s D2:s |
          C#2 r:e G3:e~ G3:e F3:s E3:s F3:e Bb3:e | A3:e G3:e A3:e A2:e D2:h
        `,
      },
    ],
  },
  {
    slug: "bach-violin-concerto-e-major-allegro",
    title: "Violin Concerto in E major, 1st movement (Allegro)",
    composer: "Johann Sebastian Bach, BWV 1042",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [2, 2],
    bpm: 92,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1042/concerto-in-e-major/concerto-in-e-major-lys/solo_violin_1.ly",
    notes: `
      E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
      A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s | B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s G#5:s E#5:s C#5:s B4:s C#5:s E#5:s G#5:s |
      A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s F#5:s D#5:s B4:s A4:s B4:s D#5:s F#5:s | G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s |
      F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s | F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3 r:e F#5:s G#5:t A5:t |
      G#5:e. F#5:t E5:t G#5:s F#5:s E5:s D#5:s E5:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s | E5:s E5:s B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s F#5:s B5:e |
      G#5:e F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r | E4 G#4 B4 r:e B4:e |
      C#5:s D#5:s E5:s C#5:s B4:e. B4:s C#5:s D#5:t E5:t D#5:s E5:t F#5:t B4:s D#5:s E5:s G#5:s | A5:s G#5:s F#5:s A5:s G#5:s F#5:s E5:s G#5:s F#5:s E5:s D#5:s C#5:s B4:s A4:s G#4:s F#4:s |
      E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
      A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s A4:s B4:s D#5:s F#5:s D#5:s C#5:s B4:s | A4:s B4:s D#5:s F#5:s A5:s G#5:s F#5:s E5:s D#5:s E5:s F#5:s D#5:s B4:s D#5:s C#5:s B4:s |
      A5:s G#5:s F#5:s E5:s D#5:s E5:s F#5:s D#5:s B4:s D#5:s C#5:s B4:s A5:s G#5:s F#5:s E5:s | D#5:s E5:s F#5:s D#5:s B4:e D#5:s E5:s F#5:e D#5:s E5:s F#5:e B5:e |
      F#5:e F#5:s E5:s D#5:e D#5:s C#5:s F#5:s B5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s | B4:s A5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s B4:s G#5:s E5:s D#5:s C#5:s E5:s C#5:s B4:s |
      A#4:s C#5:s E5:s G#5:s F#5:e. E5:s D#5:s F#5:s A#5:s B5:s C#5:s E5:s A#5:s B5:s | B4:s D#5:s A#5:s B5:s E#4:s C#5:s G#5:s B5:s A#5:s F#5:s C#5:s A#4:s F#4:s C#5:s D#5:s E5:s |
      F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s D#5:s B#4:s G#4:s F#4:s G#4:s B#4:s D#5:s | E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s C#5:s A#4:s F#4:s E4:s F#4:s A#4:s C#5:s |
      D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s | C#5:s D#5:s E5:s C#5:s B4:s C#5:s D#5:s B4:s A#4:s B4:s C#5:s A#4:s E4:s F#4:s G#4:s E4:s |
      C#4:s D#4:s E4:s C#4:s A#3:s B3:s C#4:s D#4:s E4:s F#4:s G#4:s A#4:s B4:s C#5:s D#5:s E5:t F#5:t | D#5:e C#5:s B4:s C#5:e B4:s A#4:s B4:s D#5:t E5:t F#5:s B4:s G#5:s B4:s A#5:s B4:s |
      B5:s A#5:t G#5:t F#5:s E5:s D#5:t E5:t F#5:s C#5:t D#5:t E5:s D#5:t C#5:t B4:s F#5:s D#5:s B5:s F#5:s D#5:s B4:s | F#4:s B4:t A#4:t B4:s F#4:s D#4:s F#4:t E4:t F#4:s D#4:s B3:h~ |
      B3:h~ B3:s F#4:s B4:s D#5:s E5:s C#5:s F#5:e | E5:s D#5:s C#5:s B4:s D#5:s C#5:s B4:s A#4:s B4 r |
      r:h B3:s D4:s E4:s G#4:s B4:s G#4:s F#4:s E4:s | D4:s E4:s G#4:s B4:s D5:s C#5:s B4:s A4:s G#4:s A4:s B4:s G#4:s E4:s G#4:s F#4:s E4:s |
      D5:s C#5:s B4:s A4:s G#4:s A4:s B4:s G#4:s E4:s G#4:s F#4:s E4:s D5:s C#5:s B4:s A4:s | G#4:s A4:s B4:s G#4:s E4:e G#4:s A4:s B4:e G#4:s A4:s B4:e E5:e |
      B4:e B4:s A4:s G#4:e F#4:s E4:s B4:s E5:s B4:s A4:s G#4:s B4:s G#4:s F#4:s | E4:s D5:s B4:s A4:s G#4:s B4:s G#4:s F#4:s E4:s C#5:s A4:s G#4:s F#4:s A4:s F#4:s E4:s |
      D#4:s F#4:s A4:s C#5:s B4:e. A4:s G#4:s B4:s D#5:s E5:s F#4:s A4:s D#5:s E5:s | E4:s G#4:s D#5:s E5:s A#3:s F#4:s C#5:s E5:s D#5:s B4:s F#4:s D#4:s B3:s F#5:s G#5:s A5:s |
      B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s G#5:s E#5:s C#5:s B4:s C#5:s E#5:s G#5:s | A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s F#5:s D#5:s B4:s A4:s B4:s D#5:s F#5:s |
      G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s | F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s |
      F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3:s D#4:s F#4:s A4:s B4:s D#5:s F#5:s G#5:t A5:t | G#5:e F#5:s E5:s F#5:e E5:s D#5:s E5:s G#5:t A5:t B5:s E5:s C#6:s E5:s D#6:s E5:s |
      E6:s D#6:t C#6:t B5:s A5:s G#5:t A5:t B5:s F#5:t G#5:t A5:s G#5:t F#5:t E5:s B5:s G#5:s E6:s B5:s G#5:s E5:s | B4:s E5:t D#5:t E5:s B4:s G#4:s B4:t A4:t B4:s G#4:s E4:h~ |
      E4:h~ E4:s B4:s E5:s G#5:s A5:s F#5:s B5:e | A5:s G#5:s F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r |
      G#5:s C#5:s B#4:s C#5:s G#4:s C#5:s D#5:s B#4:s C#5:s G#4:s A4:s F#4:s G#4:s C#5:s D#5:s E5:s | D#5:s G#5:s F##5:s G#5:s D#5:s G#5:s A#5:s F##5:s G#5:s D#5:s E5:s C#5:s D#5:s G#5:s F##5:s G#5:s |
      C#5:s B#4:s C#5:s F#5:s G#5:s E#5:s F#5:s C#5:s D5:s B4:s C#5:s G#4:s A4:s F#4:s G#4:s A4:s | B#3:s G#4:s D#5:s E5:s F#5:s D#5:s E5:s C#5:s B#4:s D#5:s F#5:s A5:s G#5:s F#5:s E5:s D#5:s |
      E5:s C#6:s E5:s C#6:s E5:s C#6:s E5:s C#6:s E5:s C#6:s E5:s C#6:s E5:s C#6:s E5:s C#6:s | D#5:s C#6:s D#5:s C#6:s D#5:s C#6:s D#5:s C#6:s D#5:s C#6:s D#5:s C#6:s D#5:s C#6:s D#5:s C#6:s |
      D#5:s B5:s D#5:s B5:s D#5:s B5:s D#5:s B5:s D5:s B5:s D5:s B5:s D5:s B5:s D5:s B5:s | C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s B5:s |
      C#5:s A5:s C#5:s A5:s C#5:s A5:s C#5:s A5:s C#5:s A5:s C#5:s A5:s C#5:s A5:s C#5:s A5:s | B#4:s A5:s B#4:s A5:s C#5:s A5:s C#5:s A5:s B#4:s A5:s B#4:s A5:s C#5:s A5:s C#5:s A5:s |
      D#5:s A5:s D#5:s A5:s D#5:s A5:s D#5:s A5:s D#5:s G#5:s D#5:s G#5:s D#5:s F#5:s D#5:s F#5:s | D#5:s E5:s D#5:s E5:s D#5:s E5:s D#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s |
      B4:s E#5:s B4:s E#5:s B4:s E#5:s B4:s E#5:s A4:s F#5:s A4:s F#5:s A4:s F#5:s A4:s F#5:s | A4:s D#5:s A4:s D#5:s A4:s D#5:s A4:s D#5:s G#4:s E5:s G#4:s E5:s G#4:s D5:s G#4:s D5:s |
      G#4:s C#5:s G#4:s C#5:s G#4:s C#5:s G#4:s C#5:s F#4:s D#5:s F#4:s D#5:s F#4:s C#5:s F#4:s C#5:s | F#4:s B#4:s F#4:s B#4:s F#4:s B#4:s F#4:s B#4:s E4:s C#5:s E4:s C#5:s E4:s C#5:s E4:s C#5:s |
      F##4:s C#5:s F##4:s C#5:s F##4:s C#5:s F##4:s C#5:s G#4:s B#4:s G#4:s B#4:s G#4:s B#4:s G#4:s B#4:s | C#5 E5 G#5 r:e E5:s F#5:s |
      G#5:e E5:s F#5:s G#5:e C#6:e G#5:e G#5:s F#5:s E5:e D#5:s C#5:s | A#5:s E5:s D#5:s C#5:s F#4:s C#5:s D#5:s E5:s A#5:s E5:s D#5:s C#5:s F#4:s C#5:s D#5:s E5:s |
      B5:s F#5:s D#5:s B5:s F#5:s D#5:s B4:s F#5:s D#5:s B4:s F#4:s D#4:s B3:e D#5:s E5:s | F#5:e D#5:s E5:s F#5:e B5:e F#5:e F#5:s E5:s D#5:e C#5:s B4:s |
      G#5:s D5:s C#5:s B4:s E4:s B4:s C#5:s D5:s G#5:s D5:s C#5:s B4:s E4:s B4:s C#5:s D5:s | A5:s E5:s C#5:s A5:s E5:s C#5:s A4:s E5:s C#5:s A4:s E4:s C#4:s A3:e C#4:s D4:s |
      E4:e C#4:s D4:s E4:e A4:e E4:e E4:s D4:s C#4:e B3:s A3:s | D5:s E5:s D5:s B4:s C#5:s D5:s C#5:s A4:s B4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D5:s |
      E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s G5:s A#5:s B5:s C#6:s G5:s F#5:s E5:s | D5:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s E5:t F#5:t G#5:s A5:s B5:s F#5:s E5:s D5:s |
      C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s D5:s G#5:t A5:t B5:s G#5:s C#5:s F#5:t G#5:t A5:s F#5:s | B4:s E5:t F#5:t G#5:s E5:s A4:s D5:t E5:t F#5:s D5:s G#4:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s |
      G#4:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s G#4:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s | G#4:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s G4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s |
      G4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s G4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s | G4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s F#4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s |
      F#4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s F#4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s | F#4:s C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s F#4:s D5:s B5:s D5:s B5:s D5:s B5:s D5:s |
      F#4:s D5:s B5:s D5:s B5:s D5:s B5:s D5:s F#4:s D5:s B5:s D5:s B5:s D5:s B5:s D5:s | F#4:s D5:s B5:s D5:s B5:s D5:s B5:s D5:s E#4:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s |
      E#4:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s E#4:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s | E#4:s C#5:s B5:s C#5:s B5:s C#5:s B5:s C#5:s A5:e G#5:s F#5:s G#5:e F#5:s E#5:s |
      F#5:s F#5:s E5:s F#5:s D5:s F#5:s C#5:s F#5:s D5:s F#5:s C#5:s F#5:s B4:s F#5:s A4:s F#5:s | G#4:s B4:s D5 C#5:e B4:s A4:s G#4:s F#4:s A4:s G#4:s F#4:s E#4:s |
      F#4:e C#5:e F#5:e A4:e G#4:s B4:s D5:s F#5:s E5:e G#5:e | A#5:e D5:s C#5:s D5:e B5:e G#5:e C#5:s B4:s C#5:e A5:e |
      A5:s F#5:s D#5:s B4:s G#5:e G#5:e F#5:e A#4:s F#4:s A#4:s C#5:s F#5:e~ | F#5:e F#5:e F#5:e F#5:e F#5 D#5:e B4:s C#5:s |
      E5:e E5:e E5:e E5:e E5:e A4:s B4:s A5:e A5:e | A5:e F#5:s G#5:s A5:e G#5:s F#5:s G#5:e B4:s C#5:s G#5:e G#5:e |
      G#5:e A5:s G#5:s F#5:s E5:s D#5:s C#5:s B4:s G#4:s A4:s F#4:s B3:e A5:e | G#5:s A5:s B5:s G#5:s F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s |
      C#5:s D#5:s E5:s B4:s C#5:s E5:s D#5:s F#5:s E5:s F#5:s G#5:s B4:s C#5:s E5:s D#5:s F#5:s | E5:s F#5:s G#5:s D#5:s E5:s G#5:s F#5:s A5:s G#5:s A5:s B5:s D#5:s E5:s G#5:s F#5:s A5:s |
      G#5:s A5:s B5:s G#5:s A5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s E5:s C#5:s D#5:s B4:s | A4:s B4:s C#5:s G#4:s A4:s E4:s F#4:s D#4:s B3 r:e D#5:e |
      A#5:s D#5:s C#5:s D#5:s F##4:s D#5:s C#5:s D#5:s E5:s C#5:s D#5:s B4:s C#5:s A#5:s G#5:s A#5:s | B4:s C#5:s D#5:s G#5:s D#5:s C#5:s B4:s A#4:s G#4:s A#4:s B4:s D#5:s B4:s A#4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s C#5:s G#4:s F#4:s E4:s D#4:s C#4:s D#4:s E4:s G#4:s C#5:s D#5:s E5:s C#5:s | F##5:s C#5:s A#5:s C#5:s F##5:s C#5:s A#5:s C#5:s F##5:s C#5:s A#5:s C#5:s F##5:s C#5:s A#5:s C#5:s |
      G#5:s B4:s B5:s B4:s G#5:s B4:s B5:s B4:s G#5:s B4:s B5:s B4:s G#5:s B4:s B5:s B4:s | A#5:s D#5:s C#6:s D#5:s A#5:s D#5:s C#6:s D#5:s A#5:s D#5:s C#6:s D#5:s A#5:s D#5:s C#6:s D#5:s |
      B5:s D#5:s D#6:s D#5:s B5:s D#5:s D#6:s D#5:s B5:s D#5:s D#6:s D#5:s B5:s D#5:s D#6:s D#5:s | E5:s D#5:s E5:s C#6:s C#6:s B5:s C#6:s A#5:s A#5:s G#5:s A#5:s F##5:s F##5:s G#5:s F##5:s E5:s |
      E5:s D#5:s E5:s C#5:s C#5:s B#4:s C#5:s F##4:s C#5 r:e C#5:s D#5:t E5:t | D#5:e C#5:s B4:s D#5:s C#5:s B4:s A#4:s G#4:h~ |
      G#4:h~ G#4:s G#3:s F#4:s G#3:s E4:s G#3:s D#4:s G#3:s | E4:s C#4:s B#3:s C#4:s A4~ A4:s E4:s D#4:s E4:s C#5~ |
      C#5:s A4:s G#4:s A4:s E5~ E5:s D#5:s C#5:s E5:s A#5~ | A#5:s G#5:s F##5:s A#5:s C#6~ C#6:s B5:s A#5:s C#6:s E6~ |
      E6:s D#6:s C#6:s B5:s A#5:s G#5:s F##5:s G#5:s E5:s D#5:s C##5:s D#5:s F##4:s G#4:s C##4:s D#4:s | B4~ B4:s. A#4:t G#4:t F##4:t G#4:s G#4 r |
      E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
      A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s | B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s G#5:s E#5:s C#5:s B4:s C#5:s E#5:s G#5:s |
      A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s F#5:s D#5:s B4:s A4:s B4:s D#5:s F#5:s | G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s |
      F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s | F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3 r:e F#5:s G#5:t A5:t |
      G#5:e. F#5:t E5:t G#5:s F#5:s E5:s D#5:s E5:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s | E5:s E5:s B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s F#5:s B5:e |
      G#5:e F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r | E4 G#4 B4 r:e B4:e |
      C#5:s D#5:s E5:s C#5:s B4:e. B4:s C#5:s D#5:t E5:t D#5:s E5:t F#5:t B4:s D#5:s E5:s G#5:s | A5:s G#5:s F#5:s A5:s G#5:s F#5:s E5:s G#5:s F#5:s E5:s D#5:s C#5:s B4:s A4:s G#4:s F#4:s |
      E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
      A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s A4:s B4:s D#5:s F#5:s D#5:s C#5:s B4:s | A4:s B4:s D#5:s F#5:s A5:s G#5:s F#5:s E5:s D#5:s E5:s F#5:s D#5:s B4:s D#5:s C#5:s B4:s |
      A5:s G#5:s F#5:s E5:s D#5:s E5:s F#5:s D#5:s B4:s D#5:s C#5:s B4:s A5:s G#5:s F#5:s E5:s | D#5:s E5:s F#5:s D#5:s B4:e D#5:s E5:s F#5:e D#5:s E5:s F#5:e B5:e |
      F#5:e F#5:s E5:s D#5:e D#5:s C#5:s F#5:s B5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s | B4:s A5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s B4:s G#5:s E5:s D#5:s C#5:s E5:s C#5:s B4:s |
      A#4:s C#5:s E5:s G#5:s F#5:e. E5:s D#5:s F#5:s A#5:s B5:s C#5:s E5:s A#5:s B5:s | B4:s D#5:s A#5:s B5:s E#4:s C#5:s G#5:s B5:s A#5:s F#5:s C#5:s A#4:s F#4:s C#5:s D#5:s E5:s |
      F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s D#5:s B#4:s G#4:s F#4:s G#4:s B#4:s D#5:s | E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s C#5:s A#4:s F#4:s E4:s F#4:s A#4:s C#5:s |
      D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s | C#5:s D#5:s E5:s C#5:s B4:s C#5:s D#5:s B4:s A#4:s B4:s C#5:s A#4:s E4:s F#4:s G#4:s E4:s |
      C#4:s D#4:s E4:s C#4:s A#3:s B3:s C#4:s D#4:s E4:s F#4:s G#4:s A#4:s B4:s C#5:s D#5:s E5:t F#5:t | D#5:e C#5:s B4:s C#5:e B4:s A#4:s B4:s D#5:t E5:t F#5:s B4:s G#5:s B4:s A#5:s B4:s |
      B5:s A#5:t G#5:t F#5:s E5:s D#5:t E5:t F#5:s C#5:t D#5:t E5:s D#5:t C#5:t B4:s F#5:s D#5:s B5:s F#5:s D#5:s B4:s | F#4:s B4:t A#4:t B4:s F#4:s D#4:s F#4:t E4:t F#4:s D#4:s B3:h~ |
      B3:h~ B3:s F#4:s B4:s D#5:s E5:s C#5:s F#5:e | E5:s D#5:s C#5:s B4:s D#5:s C#5:s B4:s A#4:s B4 r |
      r:h B3:s D4:s E4:s G#4:s B4:s G#4:s F#4:s E4:s | D4:s E4:s G#4:s B4:s D5:s C#5:s B4:s A4:s G#4:s A4:s B4:s G#4:s E4:s G#4:s F#4:s E4:s |
      D5:s C#5:s B4:s A4:s G#4:s A4:s B4:s G#4:s E4:s G#4:s F#4:s E4:s D5:s C#5:s B4:s A4:s | G#4:s A4:s B4:s G#4:s E4:e G#4:s A4:s B4:e G#4:s A4:s B4:e E5:e |
      B4:e B4:s A4:s G#4:e F#4:s E4:s B4:s E5:s B4:s A4:s G#4:s B4:s G#4:s F#4:s | E4:s D5:s B4:s A4:s G#4:s B4:s G#4:s F#4:s E4:s C#5:s A4:s G#4:s F#4:s A4:s F#4:s E4:s |
      D#4:s F#4:s A4:s C#5:s B4:e. A4:s G#4:s B4:s D#5:s E5:s F#4:s A4:s D#5:s E5:s | E4:s G#4:s D#5:s E5:s A#3:s F#4:s C#5:s E5:s D#5:s B4:s F#4:s D#4:s B3:s F#5:s G#5:s A5:s |
      B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s G#5:s E#5:s C#5:s B4:s C#5:s E#5:s G#5:s | A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s F#5:s D#5:s B4:s A4:s B4:s D#5:s F#5:s |
      G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s | F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s |
      F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3:s D#4:s F#4:s A4:s B4:s D#5:s F#5:s G#5:t A5:t | G#5:e F#5:s E5:s F#5:e E5:s D#5:s E5:s G#5:t A5:t B5:s E5:s C#6:s E5:s D#6:s E5:s |
      E6:s D#6:t C#6:t B5:s A5:s G#5:t A5:t B5:s F#5:t G#5:t A5:s G#5:t F#5:t E5:s B5:s G#5:s E6:s B5:s G#5:s E5:s | B4:s E5:t D#5:t E5:s B4:s G#4:s B4:t A4:t B4:s G#4:s E4:h~ |
      E4:h~ E4:s B4:s E5:s G#5:s A5:s F#5:s B5:e | A5:s G#5:s F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r |
    `,
    accompaniment: [
      {
        name: "Orchestra violin 1",
        instrument: "violin",
        notes: `
          E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
          A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s | B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5 r |
          A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5 r | G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s |
          F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s | F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3 r:e F#5:s G#5:t A5:t |
          G#5:e. F#5:t E5:t G#5:s F#5:s E5:s D#5:s E5:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s | E5:s E5:s B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s F#5:s B5:e |
          G#5:e F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
          r:w | r:w |
          E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
          A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:e r:e r | D#4 F#4 B4 r |
          F#4 B4 D#5 r | r r:e D#5:s E5:s F#5:e D#5:s E5:s F#5:e B5:e |
          F#5:e F#5:s E5:s D#5:e D#5:s C#5:s F#4:h~ | F#4:h r:h |
          r:h r:e F#4:e r:e F#4:e | r:e F#4:e r:e E#4:e F#4:e r:e r |
          F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5 r | E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5 r |
          D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s | C#5:s D#5:s E5:s C#5:s B4:s C#5:s D#5:s B4:s A#4:s B4:s C#5:s A#4:s E4:s F#4:s G#4:s E4:s |
          C#4:s D#4:s E4:s C#4:s A#3:s B3:s C#4:s D#4:s E4:s F#4:s G#4:s A#4:s B4:s C#5:s D#5:s E5:t F#5:t | D#5:e C#5:s B4:s C#5:e B4:s A#4:s B4 r |
          r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s B4 r | r:h r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s |
          B4:s B4:s F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s B4:s C#5:s D#5:s B4:s E5:s C#5:s F#5:e | E5:s D#5:s C#5:s B4:s D#5:s C#5:s B4:s A#4:s B4 r |
          E4 G#4 B4 r | G#4 B4 E5 r |
          B4 E5 G#5 r | r r:e G#4:s A4:s B4:e G#4:s A4:s B4:e E5:e |
          B4:e B4:s A4:s G#4:e F#4:s E4:s B3:h~ | B3:h r:h |
          r:h r:e B4:e r:e B4:e | r:e B4:e r:e A#4:e B4:e r:e r |
          B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5 r | A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5 r |
          G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s | F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s |
          F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3 r:e F#5:s G#5:t A5:t | G#5:e F#5:s E5:s F#5:e E5:s D#5:s E5 r |
          r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5 r | r:h r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s |
          E5:s E5:s B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s F#5:s B5:e | A5:s G#5:s F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r |
          C#4 E4 G#4 r | B3 D#4 G#4 r |
          A3 C#4 F#4 r | G#3 D#4 G#4 r |
          G#5:h F##5 G#5 | A#5:h. G#5:e F##5:e |
          G#5 D#5 E#5 F#5 | G#5:h. F#5:e E#5:e |
          F#5 C#5 D#5 E5 | F#5:w~ |
          F#5:h D#5 B#4 | G#4:w~ |
          G#4:h F#4:h~ | F#4:h E4:h~ |
          E4:h F#4 A4 | D#4:h E4:h~ |
          E4:h D#4:h | C#5 E5 G#5 r:e E5:s F#5:s |
          G#5:e E5:s F#5:s G#5:e C#6:e G#5:e G#5:s F#5:s E5:e D#5:s C#5:s | E4 A#4 C#5 r |
          B4 D#5 F#5 r:e D#5:s E5:s | F#5:e D#5:s E5:s F#5:e B5:e F#5:e F#5:s E5:s D#5:e C#5:s B4:s |
          D4 G#4 B4 r | A4 C#5 E5 r:e C#4:s D4:s |
          E4:e C#4:s D4:s E4:e A4:e E4:e E4:s D4:s C#4:e B3:s A3:s | D5:s E5:s D5:s B4:s C#5:s D5:s C#5:s A4:s B4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D5:s |
          E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5 r | D5:s D5:s D5:s D5:s D5:s D5:s D5:s D5:s D5 r |
          C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s D5:e r:e C#5:e r:e | B4:e r:e A4:e r:e E4 G#4 |
          B4 r:e G#4:s A4:s B4:e G#4:s A4:s B4:e E5:e | B4:e B4:s A4:s G#4:e F#4:s E4:s A4:e A3:e r:e A4:s G#4:s |
          A4:e A3:s B3:s C#4:e E4:e A4:e E4:e A4:e C#5:e | E5:e C#5:e A4:e G4:e F#4 A#4 |
          C#5 r:e A#4:s B4:s C#5:e A#4:s B4:s C#5:e F#5:e | C#5:e C#5:s B4:s A#4:e G#4:s F#4:s D5:e B3:e r:e B4:s A#4:s |
          B4:e B3:s C#4:s D4:e F#4:e B4:e F#4:e B4:e D5:e | F#5:e D5:e B4:e G#4:e C#4 E#4 |
          G#4 r:e E#4:s F#4:s G#4:e E#4:s F#4:s G#4:e C#5:e | G#4:e G#4:s F#4:s E#4:e D#4:s C#4:s A5:e G#5:s F#5:s G#5:e F#5:s E#5:s |
          F#5:w | G#5 r:e C#5:e B4:s A4:s G#4:s F#4:s A4:s G#4:s F#4:s E#4:s |
          F#4 r r:h | r:w |
          r:h r r:e A#4:s B4:s | C#5:e E5:s D#5:s C#5:e A#5:e B5:e F#5:e B4:e D5:s C#5:s |
          B4:e D5:s C#5:s B4:e G#5:e A5:e E5:e A4:e C#5:e | F#5:e D#5:s E5:s F#5:e E5:s D#5:s E5:e G#4:s A4:s B4:e A4:s G#4:s |
          A4:e C#5:e F#5:e A5:e A5 r:e A5:e | G#5:s A5:s B5:s G#5:s F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s |
          C#5:s D#5:s E5:s B4:s C#5:s E5:s D#5:s F#5:s E5:s F#5:s G#5:s B4:s C#5:s E5:s D#5:s F#5:s | E5:s F#5:s G#5:s D#5:s E5:s G#5:s F#5:s A5:s G#5:s A5:s B5:s D#5:s E5:s G#5:s F#5:s A5:s |
          G#5:s A5:s B5:s G#5:s A5:s F#5:s G#5:s E5:s D#5:h~ | D#5:h~ D#5 r |
          A#4 C#5 E5 r | G#4 B4 D#5 r |
          C#5 E5 G#5 r | D#5:w~ |
          D#5:w~ | D#5:w~ |
          D#5:w | E5:w~ |
          E5:h~ E5 r:e E5:e | D#5:e C#5:s B4:s D#5:s C#5:s B4:s A#4:s G#4:e D#5:s D#5:s E5:s E5:s C#5:s C#5:s |
          D#5:s D#5:s B4:s B4:s C#5:s C#5:s A#4:s A#4:s B4:e r:e r | r r:s E4:s D4:s E4:s C#4 r:s A4:s G#4:s A4:s |
          E4 r:s C#5:s B4:s C#5:s F##4 r:s E5:s D#5:s E5:s | C#5 r:s A#5:s G#5:s A#5:s F##5:h |
          r:w | r:w |
          E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
          A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s | B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5 r |
          A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5 r | G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s |
          F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s | F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3 r:e F#5:s G#5:t A5:t |
          G#5:e. F#5:t E5:t G#5:s F#5:s E5:s D#5:s E5:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s | E5:s E5:s B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s F#5:s B5:e |
          G#5:e F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
          r:w | r:w |
          E4 G#4 B4 r:e G#4:s A4:s | B4:e G#4:s A4:s B4:e E5:e B4:e B4:s A4:s G#4:e F#4:s E4:s |
          A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:e r:e r | D#4 F#4 B4 r |
          F#4 B4 D#5 r | r r:e D#5:s E5:s F#5:e D#5:s E5:s F#5:e B5:e |
          F#5:e F#5:s E5:s D#5:e D#5:s C#5:s F#4:h~ | F#4:h r:h |
          r:h r:e F#4:e r:e F#4:e | r:e F#4:e r:e E#4:e F#4:e r:e r |
          F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5:s F#5 r | E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5 r |
          D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s | C#5:s D#5:s E5:s C#5:s B4:s C#5:s D#5:s B4:s A#4:s B4:s C#5:s A#4:s E4:s F#4:s G#4:s E4:s |
          C#4:s D#4:s E4:s C#4:s A#3:s B3:s C#4:s D#4:s E4:s F#4:s G#4:s A#4:s B4:s C#5:s D#5:s E5:t F#5:t | D#5:e C#5:s B4:s C#5:e B4:s A#4:s B4 r |
          r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s B4 r | r:h r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s |
          B4:s B4:s F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s B4:s C#5:s D#5:s B4:s E5:s C#5:s F#5:e | E5:s D#5:s C#5:s B4:s D#5:s C#5:s B4:s A#4:s B4 r |
          E4 G#4 B4 r | G#4 B4 E5 r |
          B4 E5 G#5 r | r r:e G#4:s A4:s B4:e G#4:s A4:s B4:e E5:e |
          B4:e B4:s A4:s G#4:e F#4:s E4:s B3:h~ | B3:h r:h |
          r:h r:e B4:e r:e B4:e | r:e B4:e r:e A#4:e B4:e r:e r |
          B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5:s B5 r | A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5:s A5 r |
          G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s G#5:s A5:s B5:s C#6:s A5:s G#5:s A5:s B5:s G#5:s | F#5:s G#5:s A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s A4:s B4:s C#5:s A4:s |
          F#4:s G#4:s A4:s F#4:s D#4:s E4:s F#4:s D#4:s B3 r:e F#5:s G#5:t A5:t | G#5:e F#5:s E5:s F#5:e E5:s D#5:s E5 r |
          r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5 r | r:h r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s |
          E5:s E5:s B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5:s F#5:s G#5:s E5:s A5:s F#5:s B5:e | A5:s G#5:s F#5:s E5:s G#5:s F#5:s E5:s D#5:s E5 r
        `,
      },
      {
        name: "Orchestra violin 2",
        instrument: "violin",
        notes: `
          B3 E4 G#4 r:e E4:s F#4:s | G#4:e E4:s F#4:s G#4:e B4:e G#4:e E4:e E4:e G#4:e~ |
          G#4:e F#4 E4:e D#4 r | D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s C#5 r |
          C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s D#5 r | E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:e r:e D#5:e r:e |
          C#5:e r:e B4:e r:e A4:e r:e F#4:e G#4:e | A4:e F#4:s G#4:s A4:e F#4:s G#4:s A4 r:e F#5:e |
          E5:e B4:e C#5:e B4:e E4:e B4 A4:e | G#4:e B4 A4:e G#4:e D#5:s D#5:s E5:s E5:s F#5:s F#5:s |
          B4:e C#5:e C#5:e B4:e B4 r:e E4:s F#4:s | G#4:e B3:e E4:e E4:s F#4:s G#4:e G#4:s F#4:s E4:e B3:e |
          r:w | r:w |
          B3 E4 G#4 r:e E4:s F#4:s | G#4:e E4:s F#4:s G#4:e B4:e G#4:e E4:e E4:e G#4:e~ |
          G#4:e F#4 E4:e D#4:e r:e r | B3 D#4 F#4 r |
          D#4 F#4 B4 r | r r:e B4:s C#5:s D#5:e B4:s C#5:s D#5:e F#5:e |
          D#5:e B4:e B4:e F#4:e D#4:h~ | D#4:h r:h |
          r:h r:e D#4:e r:e D#4:e | r:e D#4:e r:e C#4:e C#4:e r:e r |
          A#4:s A#4:s A#4:s A#4:s A#4:s A#4:s A#4:s A#4:s B#4 r | C#5:s C#5:s C#5:s C#5:s B4:s B4:s B4:s B4:s A#4 r |
          B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:e r:e A#4:e r:e | G#4:e r:e F#4:e r:e E4:e r:e C#4:e D#4:e |
          E4:e C#4:s D#4:s E4:e C#4:s B3:s A#3 r:e C#5:e | B4:e F#4:e G#4:e F#4:e F#4 r |
          r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s B4 r | r:h r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s |
          B4:e F#4 E4:e D#4:e F#4:s F#4:s B4:s B4:s C#5:s C#5:s | B4:e D#4:e G#4:e F#4:e F#4 r |
          B3 E4 G#4 r | E4 G#4 B4 r |
          G#4 B4 E5 r | r r:e E4:s F#4:s G#4:e E4:s F#4:s G#4:e B4:e |
          G#4:e E4:e E4:e B3:e G#3:h~ | G#3:h r:h |
          r:h r:e G#4:e r:e G#4:e | r:e G#4:e r:e F#4:e F#4:e r:e r |
          D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s C#5 r | C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s D#5 r |
          E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:e r:e D#5:e r:e | C#5:e r:e B4:e r:e A4:e r:e F#4:e G#4:e |
          A4:e F#4:s G#4:s A4:e F#4:s G#4:s A4 r:e F#5:e | E5:e B4:e C#5:e B4:e B4 r |
          r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5 r | r:h r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s |
          E5:e B4 A4:e G#4:e B4:s B4:s E5:s E5:s F#5:s F#5:s | E5:e G#4:e C#5:e B4:e B4 r |
          C#4 E4 G#4 r | B3 D#4 G#4 r |
          A3 C#4 F#4 r | G#3 D#4 G#4 r |
          C#5:h~ C#5:e D#5:e C#5:e B4:e | A#4 D#5~ D#5:e E5:e D#5:e C#5:e |
          D#5 B4~ B4:e C#5:e B4:e A4:e | G#4 C#5~ C#5:e D5:e C#5:e B4:e |
          C#5 B4 A4 G#4 | F#4 C#5 D#5 E5 |
          D#5:h. D#4 | E4:h E5:h |
          D5 C#5:h C#5 | B4:w |
          C#5 B4 A4:h | G#4:w |
          A#4:h G#4:h | G#4 C#5 E5 r:e C#5:s D#5:s |
          E5:e C#5:s D#5:s E5:e G#5:e E5:e C#5:e C#5:e G#4:e | E4 A#4 C#5 r |
          F#4 B4 D#5 r:e B4:s C#5:s | D#5:e B4:s C#5:s D#5:e F#5:e D#5:e B4:e B4:e F#4:e |
          D4 G#4 B4 r | E4 A4 C#5 r:e A3:s B3:s |
          C#4:e A3:s B3:s C#4:e E4:e C#4:e A3:e A3:e E4:e | F#4:e B4 A4:e G#4 r |
          C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s A#4 r | B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4 r |
          A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:e r:e G#4:e r:e | F#4:e r:e E4:e r:e E4 G#4 |
          B4 r:e G#4:s A4:s B4:e G#4:s A4:s B4:e E5:e | B4:e B4:s A4:s G#4:e F#4:s E4:s A4:e A3:e r:e A4:s G#4:s |
          A4:e A3:s B3:s C#4:e E4:e A4:e E4:e A4:e C#5:e | E5:e C#5:e A4:e G4:e F#4 A#4 |
          C#5 r:e A#4:s B4:s C#5:e A#4:s B4:s C#5:e F#5:e | C#5:e C#5:s B4:s A#4:e G#4:s F#4:s D5:e B3:e r:e B4:s A#4:s |
          B4:e B3:s C#4:s D4:e F#4:e B4:e F#4:e B4:e D5:e | F#5:e D5:e B4:e G#4:e C#4 E#4 |
          G#4 r:e E#4:s F#4:s G#4:e E#4:s F#4:s G#4:e C#5:e | G#4:e G#4:s F#4:s E#4:e D#4:s C#4:s C#5:e D5:e D5:e C#5:e |
          C#5 A#4 B4:h~ | B4 r:e E#4:e C#4:e D4 C#4:e |
          C#4 r r:h | r:w |
          r:w | r:w |
          r:w | r:w |
          r:h r r:e D#5:e | B4:e r:e B4:e r:e C#5:e r:e G#4:e r:e |
          A4:e r:e A4:e r:e G#4:e G#4 F#4:e | C#5:e D#5:s D#5:s C#5:s C#5:s F#5:s F#5:s E5:s E5:s D#5:s D#5:s C#5:s C#5:s F#5:s F#5:s |
          E5 r:s D#5:s E5:s C#5:s B4:h~ | B4:h~ B4 r |
          r A#4 C#5 E5 | r G#4 B4 D#5 |
          r C#5 E5 G#5 | C#5:w |
          B4:w | F##4:w |
          G#4:w | A#4:w~ |
          A#4:h~ A#4 r:e A#4:e | B4:e A#4:s G#4:s B4:s A#4:s G#4:s F##4:s G#4:e B4:s B4:s C#5:s C#5:s A#4:s A#4:s |
          B4:s B4:s G#4:s G#4:s A#4:s A#4:s F##4:s F##4:s G#4:e r:e r | r r:s C#4:s B3:s C#4:s A3 r:s C#5:s B4:s C#5:s |
          A4 r:s E5:s D5:s E5:s C#5 r:s C#5:s B4:s C#5:s | A#4 r:s C#5:s B4:s C#5:s A#4:h |
          r:w | r:w |
          B3 E4 G#4 r:e E4:s F#4:s | G#4:e E4:s F#4:s G#4:e B4:e G#4:e E4:e E4:e G#4:e~ |
          G#4:e F#4 E4:e D#4 r | D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s C#5 r |
          C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s D#5 r | E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:e r:e D#5:e r:e |
          C#5:e r:e B4:e r:e A4:e r:e F#4:e G#4:e | A4:e F#4:s G#4:s A4:e F#4:s G#4:s A4 r:e F#5:e |
          E5:e B4:e C#5:e B4:e E4:e B4 A4:e | G#4:e B4 A4:e G#4:e D#5:s D#5:s E5:s E5:s F#5:s F#5:s |
          B4:e C#5:e C#5:e B4:e B4 r:e E4:s F#4:s | G#4:e B3:e E4:e E4:s F#4:s G#4:e G#4:s F#4:s E4:e B3:e |
          r:w | r:w |
          B3 E4 G#4 r:e E4:s F#4:s | G#4:e E4:s F#4:s G#4:e B4:e G#4:e E4:e E4:e G#4:e~ |
          G#4:e F#4 E4:e D#4:e r:e r | B3 D#4 F#4 r |
          D#4 F#4 B4 r | r r:e B4:s C#5:s D#5:e B4:s C#5:s D#5:e F#5:e |
          D#5:e B4:e B4:e F#4:e D#4:h~ | D#4:h r:h |
          r:h r:e D#4:e r:e D#4:e | r:e D#4:e r:e C#4:e C#4:e r:e r |
          A#4:s A#4:s A#4:s A#4:s A#4:s A#4:s A#4:s A#4:s B#4 r | C#5:s C#5:s C#5:s C#5:s B4:s B4:s B4:s B4:s A#4 r |
          B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:e r:e A#4:e r:e | G#4:e r:e F#4:e r:e E4:e r:e C#4:e D#4:e |
          E4:e C#4:s D#4:s E4:e C#4:s B3:s A#3 r:e C#5:e | B4:e F#4:e G#4:e F#4:e F#4 r |
          r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s B4 r | r:h r:e F#4:s F#4:s G#4:s G#4:s A#4:s A#4:s |
          B4:e F#4 E4:e D#4:e F#4:s F#4:s B4:s B4:s C#5:s C#5:s | B4:e D#4:e G#4:e F#4:e F#4 r |
          B3 E4 G#4 r | E4 G#4 B4 r |
          G#4 B4 E5 r | r r:e E4:s F#4:s G#4:e E4:s F#4:s G#4:e B4:e |
          G#4:e E4:e E4:e B3:e G#3:h~ | G#3:h r:h |
          r:h r:e G#4:e r:e G#4:e | r:e G#4:e r:e F#4:e F#4:e r:e r |
          D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s D#5:s C#5 r | C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s C#5:s D#5 r |
          E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:s E5:e r:e D#5:e r:e | C#5:e r:e B4:e r:e A4:e r:e F#4:e G#4:e |
          A4:e F#4:s G#4:s A4:e F#4:s G#4:s A4 r:e F#5:e | E5:e B4:e C#5:e B4:e B4 r |
          r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s E5 r | r:h r:e B4:s B4:s C#5:s C#5:s D#5:s D#5:s |
          E5:e B4 A4:e G#4:e B4:s B4:s E5:s E5:s F#5:s F#5:s | E5:e G#4:e C#5:e B4:e B4 r
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G#3 B3 E4 r:e B3:e | E4:e B3:e E4:e B3:e E4:e B3:e B3:e B3:e |
          E4:e D#4:e B3:e B3:e B3 r | G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s E#4 r |
          F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4 r | B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s C#5:e r:e G#4:e r:e |
          A4:e r:e E4:e r:e F#4:e r:e D#4:e E4:e | F#4:e D#4:s E4:s F#4:e D#4:s E4:s F#4 r:e B4:e |
          B4:e A4:s G#4:s F#4:e A4:e G#4:e G#4 F#4:e | E4:e G#4 F#4:e E4:e B4:s B4:s E4:s E4:s B3:s B3:s |
          E4:e G#4:e A4:e F#4:e G#4 r | r:w |
          r:w | r:w |
          G#3 B3 E4 r:e B3:e | E4:e B3:e E4:e B3:e E4:e B3:e B3:e B3:e |
          E4:e D#4:e B3:e B3:e B3 D#4 | F#4 r B3 D#4 |
          F#4 r B3 D#4 | F#4 r:e F#4:e B4:e F#4:e B4:e F#4:e |
          B4:e F#4:e F#4:e D#4:e B3:h~ | B3:h r:h |
          r:h r:e B3:e r:e A#3:e | r:e G#3:e r:e C#4:e F#3:e r:e r |
          D#4:s D#4:s D#4:s D#4:s D#4:s D#4:s D#4:s D#4:s D#4 r | G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s F#4 r |
          F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s G#4:e r:e D#4:e r:e | E4:e r:e B3:e r:e C#4:e r:e A#3:e B3:e |
          C#4:e A#3:s B3:s C#4:e A#3:s B3:s C#4 r:e F#4:e | F#4:e E4:s D#4:s C#4:e E4:e D#4 r |
          r:e B3:s B3:s B3:s B3:s F#4:s F#4:s F#4 r | r:h r:e D#4:s D#4:s E4:s E4:s C#4:s C#4:s |
          D#4:e D#4 C#4:e B3:e B4:s A#4:s G#4:s G#4:s F#4:s F#4:s | F#4:e G#4:e G#4:e C#4:e D#4 r |
          G#3 B3 E4 G#4 | B4 r E4 G#4 |
          B4 r E4 G#4 | B4 r:e B3:e E4:e B3:e E4:e B3:e |
          E4:e B3:e B3:e G#3:e E3:h~ | E3:h r:h |
          r:h r:e E4:e r:e D#4:e | r:e C#4:e r:e F#3:e B3:e r:e r |
          G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s E#4 r | F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4 r |
          B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s C#5:e r:e G#4:e r:e | A4:e r:e E4:e r:e F#4:e r:e D#4:e E4:e |
          F#4:e D#4:s E4:s F#4:e D#4:s E4:s F#4 r:e B4:e | B4:e A4:s G#4:s F#4:e A4:e G#4 r |
          r:e E4:s E4:s E4:s E4:s B4:s B4:s B4 r | r:h r:e G#4:s G#4:s A4:s A4:s F#4:s F#4:s |
          G#4:e G#4 F#4:e E4:s E4:s D#4:s D#4:s C#4:s C#4:s B3:s B3:s | B3:e C#4:e C#4:e F#4:e G#4 r |
          C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e |
          A3:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | G#3:e G#3:e G#3:e G#3:e G#3:e G#3:e G#3:e G#3:e |
          G#3:e C#4 D#4:e E4:q. G#4:e | D#4 F##4 G#4:h~ |
          G#4:e B3 C#4:e D4:q. F#4:e | C#4 E#4 F#4:h~ |
          F#4:e F#4 E#4:e F#4 C#4 | D#4:e F#4 E4:e F#4:e A4 C#5:e |
          F#4:e D#4 F#4:e G#4:e G#3 B#3:e | C#4:e E4:e G#4:e B#4:e C#5:e G#4 A4:e |
          B4:e C#4:e E#4:e G#4:e A4:h~ | A4:e B3:e D#4:e F#4:e G#4:h~ |
          G#4:e A3:e C#4:e E4:e A3:e A4 F#4:e~ | F#4:e G#3:e B#3:e D#4:e G#3:e C#4:e E4:e G#4:e |
          E4:e C#4:e A#3:e C#4:e D#4:e E4:e F#4 | E4 G#4 C#5 r:e G#4:e |
          C#5:e G#4:e C#5:e G#4:e C#5:e G#4:e G#4:e E4:e | E4 A#4 C#5 r |
          D#4 F#4 B4 r:e F#4:e | B4:e F#4:e B4:e F#4:e B4:e F#4:e F#4:e D#4:e |
          D4 G#4 B4 r | C#4 E4 A4 r:e E3:e |
          A3:e E3:e A3:e E3:e A3:e E3:e E3:e C#4:e~ | C#4:e B3:e E3:e E4:e E4 r |
          G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s F#4 r | F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s G#4 r |
          E4:s E4:s E4:s E4:s E4:s E4:s E4:s E4:s F#4:e r:e C#4:e r:e | D4:e r:e E4:e r:e B3:e E4:e E4:e E4:e |
          E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e | E4:e E4:e E4:e E4:e E4:e A3:e A3:e A3:e |
          A3:e A3:e A3:e A3:e A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e C#4:e A#3:e A#3:e A#3:e |
          A#3:e A#3:e A#3:e A#3:e A#3:e A#3:e A#3:e A#3:e | A#3:e A#3:e A#3:e A#3:e F#3:e B3:e B3:e B3:e |
          B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e | B3:e B3:e B3:e B3:e G#3:e C#4:e C#4:e C#4:e |
          C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e | C#4:e C#4:e C#4:e C#4:e F#4:e A4:e B4:e G#4:e |
          F#4:h D4:h~ | D4 r:e G#3:e F#3:e A3:e B3:e G#3:e |
          A3 r r:h | r:w |
          r:w | r:w |
          r:w | r:w |
          r:h r r:e F#4:e | E4:e r:e F#4:e r:e G#4:e r:e G#4:e r:e |
          E4:e G#4 F#4:e C#5:e B4 A4:e | G#4:e B4:s B4:s G#4:s G#4:s B4:s B4:s B4:s B4:s A4:s A4:s G#4:s G#4:s B4:s B4:s |
          B4 r:s A4:s B4:s G#4:s F#4:h~ | F#4:h~ F#4 r |
          r:h G#4 F##4 | D#4 r G#4 B4 |
          G#4 r C#4 E4 | D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e |
          D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e | D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e |
          D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e | C#4:w~ |
          C#4:h C#4 r:e C#4:e | B3:e E4 D#4:e B3:e r:e r |
          r:e D#4:s D#4:s E4:s E4:s C#4:s C#4:s D#4:e r:e r | r:s E4:s D#4:s E4:s C#4 r:s C#4:s B3:s C#4:s A3 |
          r:s C#5:s B4:s C#5:s A4 r:s B4:s A#4:s G#4:s F##4 | r:s B4:s A#4:s G#4:s F##4:e D#4:e D#4:h |
          r:w | r:w |
          G#3 B3 E4 r:e B3:e | E4:e B3:e E4:e B3:e E4:e B3:e B3:e B3:e |
          E4:e D#4:e B3:e B3:e B3 r | G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s E#4 r |
          F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4 r | B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s C#5:e r:e G#4:e r:e |
          A4:e r:e E4:e r:e F#4:e r:e D#4:e E4:e | F#4:e D#4:s E4:s F#4:e D#4:s E4:s F#4 r:e B4:e |
          B4:e A4:s G#4:s F#4:e A4:e G#4:e G#4 F#4:e | E4:e G#4 F#4:e E4:e B4:s B4:s E4:s E4:s B3:s B3:s |
          E4:e G#4:e A4:e F#4:e G#4 r | r:w |
          r:w | r:w |
          G#3 B3 E4 r:e B3:e | E4:e B3:e E4:e B3:e E4:e B3:e B3:e B3:e |
          E4:e D#4:e B3:e B3:e B3 D#4 | F#4 r B3 D#4 |
          F#4 r B3 D#4 | F#4 r:e F#4:e B4:e F#4:e B4:e F#4:e |
          B4:e F#4:e F#4:e D#4:e B3:h~ | B3:h r:h |
          r:h r:e B3:e r:e A#3:e | r:e G#3:e r:e C#4:e F#3:e r:e r |
          D#4:s D#4:s D#4:s D#4:s D#4:s D#4:s D#4:s D#4:s D#4 r | G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s F#4 r |
          F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s G#4:e r:e D#4:e r:e | E4:e r:e B3:e r:e C#4:e r:e A#3:e B3:e |
          C#4:e A#3:s B3:s C#4:e A#3:s B3:s C#4 r:e F#4:e | F#4:e E4:s D#4:s C#4:e E4:e D#4 r |
          r:e B3:s B3:s B3:s B3:s F#4:s F#4:s F#4 r | r:h r:e D#4:s D#4:s E4:s E4:s C#4:s C#4:s |
          D#4:e D#4 C#4:e B3:e B4:s A#4:s G#4:s G#4:s F#4:s F#4:s | F#4:e G#4:e G#4:e C#4:e D#4 r |
          G#3 B3 E4 G#4 | B4 r E4 G#4 |
          B4 r E4 G#4 | B4 r:e B3:e E4:e B3:e E4:e B3:e |
          E4:e B3:e B3:e G#3:e E3:h~ | E3:h r:h |
          r:h r:e E4:e r:e D#4:e | r:e C#4:e r:e F#3:e B3:e r:e r |
          G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s G#4:s E#4 r | F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4:s F#4 r |
          B4:s B4:s B4:s B4:s B4:s B4:s B4:s B4:s C#5:e r:e G#4:e r:e | A4:e r:e E4:e r:e F#4:e r:e D#4:e E4:e |
          F#4:e D#4:s E4:s F#4:e D#4:s E4:s F#4 r:e B4:e | B4:e A4:s G#4:s F#4:e A4:e G#4 r |
          r:e E4:s E4:s E4:s E4:s B4:s B4:s B4 r | r:h r:e G#4:s G#4:s A4:s A4:s F#4:s F#4:s |
          G#4:e G#4 F#4:e E4:s E4:s D#4:s D#4:s C#4:s C#4:s B3:s B3:s | B3:e C#4:e C#4:e F#4:e G#4 r
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          E3 E2 E3 r:e E2:e | E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e D#3:e |
          C#3:e D#3:e E3:e E2:e B2 r | G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s G#3:s C#3 r |
          F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s B2 r | E2:s F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s C#3:e C#4 B3:e |
          A3:e A2 G#2:e F#2:e F#3 E3:e | D#3:h~ D#3:s E3:s F#3:s D#3:s B2:e D#3:e |
          E3:e G#3:e A3:e B3:e C#4:e G#3:s G#3:s A3:s A3:s B3:s B3:s | C#4:s C#4:s G#3:s G#3:s A3:s A3:s B3:s B3:s C#4:s C#4:s B3:s B3:s C#4:s C#4:s D#4:s D#4:s |
          E4:e C#4:e A3:e B3:e E3 r | r:h E3 G#3 |
          A3 r:s G#3:s F#3:s E3:s A3 r:e G#3:e | F#3:e D#3:e E3:e E2:e B2 r |
          E3 E2 E3 r:e E2:e | E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e D#3:e |
          C#3:e D#3:e E3:e E2:e B2 r:e B3:e | B3:e B2:e r:e B3:e B3:e B2:e r:e B3:e |
          B3:e B2:e r:e B3:e B3:e B2:e r | r r:e B2:e B3:e D#4:s C#4:s B3:e D#4:s C#4:s |
          B3:e D#4:s C#4:s B3:e B2:e B3:e D#4:s C#4:s B3:e F#3:e | B3:e D#4:s C#4:s B3:e F#3:e G#3:e C#4:s B3:s A#3:e G#3:e |
          F#3:e G#3:e A#3:e F#3:e B3:e r:e A#3:e r:e | G#3:e r:e C#3:e r:e F#3 r |
          D#3:s E3:s F#3:s G#3:s A#3:s B3:s C#4:s D#4:s G#3 r | C#3:s D#3:s E3:s F#3:s G#3:s A#3:s B3:s C#4:s F#3 r |
          B2:s C#3:s D#3:s E3:s F#3:s G#3:s A#3:s B3:s G#3:e G#2 F#2:e | E2:e E3 D#3:e C#3:e C#4 B3:e |
          A#3:h~ A#3:e F#3:e G#3:e A#3:e | B3:e D#3:s D#3:s E3:s E3:s F#3:s F#3:s B2:e D#3:e E3:e F#3:e |
          G#3:e D#3:s D#3:s E3:s E3:s F#3:s F#3:s B2 r | r:w |
          r:e D#3:s D#3:s E3:s E3:s F#3:s F#3:s G#3:s G#3:s F#3:s F#3:s G#3:s G#3:s A#3:s A#3:s | B3:e G#3:e E3:e F#3:e B2 r |
          E3 E2 E3 r:e E3:e | E3:e E2:e r:e E3:e E3:e E2:e r:e E3:e |
          E3:e E2:e r:e E3:e E3:e E2:e r | r r:e E2:e E3:e G#3:s F#3:s E3:e G#3:s F#3:s |
          E3:e G#3:s F#3:s E3:e E2:e E3:e G#3:s F#3:s E3:e B2:e | E3:e G#3:s F#3:s E3:e B2:e C#3:e F#3:s E3:s D#3:e C#3:e |
          B2:e C#3:e D#3:e B2:e E3:e r:e D#3:e r:e | C#3:e r:e F#2:e r:e B2 r |
          G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s G#3:s C#3 r | F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s B2 r |
          E2:s F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s C#3:e C#4 B3:e | A3:e A2 G#2:e F#2:e F#3 E3:e |
          D#3:h~ D#3:e C#3:e D#3:e B2:e | E3:e G#2:s G#2:s A2:s A2:s B2:s B2:s E2:e G#3:e A3:e B3:e |
          C#4:e G#2:s G#2:s A2:s A2:s B2:s B2:s E2 r | r:w |
          r:e G#2:s G#2:s A2:s A2:s B2:s B2:s C#3:s C#3:s B2:s B2:s C#3:s C#3:s D#3:s D#3:s | E3:e C#3:e A2:e B2:e E2:e G#3:s F#3:s E3:e D#3:e |
          C#3:e G#3 F#3:e E3:e C#3:e E3:e A3:e | B2:e D#4 C#4:e B3:e G#3:e B3:e E4:e |
          A2:e A3 G#3:e F#3:e E3:e D#3:e F#3:e | G#2:e B#3 C#4:e D#4:e C#4:e B#3:e G#3:e |
          C#4:e C#4:e B3:e B3:e A#3:e A#3:e G#3:e G#3:e | F##3:e F##3:e D#3:e D#3:e G#3:e G#3:e G#2:e G#2:e |
          G#3:e G#3:e A3:e A3:e G#3:e G#3:e F#3:e F#3:e | E#3:e E#3:e C#3:e C#3:e F#3:e F#3:e F#2:e F#2:e |
          F#3:e F#3:e G#3:e G#3:e F#3:e F#3:e E3:e E3:e | D#3:e D#3:e E3:e E3:e D#3:e D#3:e C#3:e C#3:e |
          B#2:e B#2:e D#3:e D#3:e B#2:e B#2:e G#2:e G#2:e | C#3:e C#3:e D#3:e D#3:e E3:e E3:e F#3:e F#3:e |
          G#3:e G#3:e C#3:e C#3:e F#3:e F#3:e A3:e A3:e | B3:e B3:e B2:e B2:e E3:e E3:e G#3:e G#3:e |
          A3:e A3:e G#3:e G#3:e A3:e A3:e F#3:e F#3:e | G#3:e G#3:e G#3:e G#3:e G#3:e G#3:e G#3:e G#3:e |
          G#3:e G#3:e G#3:e G#3:e G#2:e G#2:e G#2:e G#2:e | C#3 C#2 C#3 r:e C#3:e |
          C#4:e E4:s D#4:s C#4:e E4:s D#4:s C#4:e E4:s D#4:s C#4:e C#3:e | F#3:e F#2:e r:e F#3:e F#3:e F#2:e r:e F#3:e |
          B3 B2 B3 r:e B2:e | B3:e D#4:s C#4:s B3:e D#4:s C#4:s B3:e D#4:s C#4:s B3:e B2:e |
          E3:e E2:e r:e E3:e E3:e E2:e r:e E3:e | A3 A2 A3 r:e A2:e |
          A3:e C#4:s B3:s A3:e C#4:s B3:s A3:e C#4:s B3:s A3:e A2:e | F#2:e G#2:e A2 E2 r |
          C#3:s D3:s E3:s F#3:s G#3:s A3:s B3:s C#4:s F#3 r | B2:s C#3:s D3:s E3:s F#3:s G#3:s A3:s B3:s E3 r |
          A2:s B2:s C#3:s D3:s E3:s F#3:s G#3:s A3:s F#2:e F#3 E3:e | D3:e B2:e C#3:e D3:e E3:e E2:e r:e E3:e |
          E3:e E2:s F#2:s G#2:e B2:e E3:e B2:e E3:e G#3:e | B3:e G#3:e E3:e G#3:e A2 C#3 |
          E3 r:e C#3:s D3:s E3:e C#3:s D3:s E3:e A3:e | E3:e E3:s D3:s C#3:e B2:s A2:s A#2 r:e F#3:e |
          F#3:e F#2:s G#2:s A#2:e C#3:e F#3:e C#3:e F#3:e A#3:e | C#4:e A#3:e F#3:e A#3:e B2 D3 |
          F#3 r:e D3:s E3:s F#3:e D3:s E3:s F#3:e B3:e | F#3:e F#3:s E3:s D3:e C#3:s B2:s E#2 r:e C#3:e |
          C#3:e C#2:s D#2:s E#2:e G#2:e C#3:e G#2:e C#3:e E#3:e | G#3:e E#3:e C#3:e E#3:e F#3:e D3:e B2:e C#3:e |
          A2:e A#2:e r:e F#3:e B3:e A3:e G#3:e F#3:e | E#3:e G#3:s F#3:s E#3:e C#3:e F#3:e D3:e B2:e C#3:e |
          F#2 A2 C#3 r:e C#3:e | F#2 B2 E3 r:e F#3:e |
          B2 E3 A#3 r:e C#4:s B3:s | A#3:e C#4:s B3:s A#3:e F#3:e B3:e B2:e B3:e B3:s A3:s |
          G#3:e B3:s A3:s G#3:e E3:e A3:e G#3:e F#3:e A3:e | D#3:e F#3:e B2:e B3:e E3:e B2:e E2:e E3:e |
          A3:e G#3:e A3:e F#3:e D#3 r:e B2:e | E3:e E4 D#4:e C#4:e C#3 B2:e |
          A2:e G#2:s G#2:s A2:s A2:s B2:s B2:s C#3:s C#3:s G#2:s G#2:s A2:s A2:s B2:s B2:s | C#3:s C#3:s B2:s B2:s C#3:s C#3:s D#3:s D#3:s E3:s E3:s B2:s B2:s C#3:s C#3:s D#3:s D#3:s |
          E3:s E3:s G#3:s G#3:s C#4:s C#4:s A3:s A3:s B3:h~ | B3:h~ B3:e B2:e A#2:e G#2:e |
          F##2:e F##2:e F##2:e F##2:e F##2:e F##2:e F##2:e F##2:e | G#2:e G#2:e G#2:e G#2:e G#2:e G#2:e G#2:e G#2:e |
          C#3:e C#3:e C#3:e C#3:e C#3:e C#3:e C#3:e C#3:e | D#3 F##3 A#3 r |
          D#3 G#3 B3 r | D#3 F##3:e A#3:e C#4 r |
          D#3 G#3:e B3:e D#4 r | F##2:w~ |
          F##2:h~ F##2 r:e F##3:e | G#3:e E3:e C#3:e D#3:e G#2:e r:e r |
          r:h r:e G#2:s G#2:s A#2:s A#2:s B#2:s B#2:s | C#3:e C#3:e C#3:e C#3:e C#3:e C#3:e C#3:e C#3:e |
          C#3:e C#3:e C#3:e C#3:e A#2:e A#2:e A#2:e A#2:e | F##2:e F##2:e F##2:e F##2:e D#2:h |
          r:w | r:w |
          E3 E2 E3 r:e E2:e | E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e D#3:e |
          C#3:e D#3:e E3:e E2:e B2 r | G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s G#3:s C#3 r |
          F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s B2 r | E2:s F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s C#3:e C#4 B3:e |
          A3:e A2 G#2:e F#2:e F#3 E3:e | D#3:h~ D#3:s E3:s F#3:s D#3:s B2:e D#3:e |
          E3:e G#3:e A3:e B3:e C#4:e G#3:s G#3:s A3:s A3:s B3:s B3:s | C#4:s C#4:s G#3:s G#3:s A3:s A3:s B3:s B3:s C#4:s C#4:s B3:s B3:s C#4:s C#4:s D#4:s D#4:s |
          E4:e C#4:e A3:e B3:e E3 r | r:h E3 G#3 |
          A3 r:s G#3:s F#3:s E3:s A3 r:e G#3:e | F#3:e D#3:e E3:e E2:e B2 r |
          E3 E2 E3 r:e E2:e | E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e G#3:s F#3:s E3:e D#3:e |
          C#3:e D#3:e E3:e E2:e B2 r:e B3:e | B3:e B2:e r:e B3:e B3:e B2:e r:e B3:e |
          B3:e B2:e r:e B3:e B3:e B2:e r | r r:e B2:e B3:e D#4:s C#4:s B3:e D#4:s C#4:s |
          B3:e D#4:s C#4:s B3:e B2:e B3:e D#4:s C#4:s B3:e F#3:e | B3:e D#4:s C#4:s B3:e F#3:e G#3:e C#4:s B3:s A#3:e G#3:e |
          F#3:e G#3:e A#3:e F#3:e B3:e r:e A#3:e r:e | G#3:e r:e C#3:e r:e F#3 r |
          D#3:s E3:s F#3:s G#3:s A#3:s B3:s C#4:s D#4:s G#3 r | C#3:s D#3:s E3:s F#3:s G#3:s A#3:s B3:s C#4:s F#3 r |
          B2:s C#3:s D#3:s E3:s F#3:s G#3:s A#3:s B3:s G#3:e G#2 F#2:e | E2:e E3 D#3:e C#3:e C#4 B3:e |
          A#3:h~ A#3:e F#3:e G#3:e A#3:e | B3:e D#3:s D#3:s E3:s E3:s F#3:s F#3:s B2:e D#3:e E3:e F#3:e |
          G#3:e D#3:s D#3:s E3:s E3:s F#3:s F#3:s B2 r | r:w |
          r:e D#3:s D#3:s E3:s E3:s F#3:s F#3:s G#3:s G#3:s F#3:s F#3:s G#3:s G#3:s A#3:s A#3:s | B3:e G#3:e E3:e F#3:e B2 r |
          E3 E2 E3 r:e E3:e | E3:e E2:e r:e E3:e E3:e E2:e r:e E3:e |
          E3:e E2:e r:e E3:e E3:e E2:e r | r r:e E2:e E3:e G#3:s F#3:s E3:e G#3:s F#3:s |
          E3:e G#3:s F#3:s E3:e E2:e E3:e G#3:s F#3:s E3:e B2:e | E3:e G#3:s F#3:s E3:e B2:e C#3:e F#3:s E3:s D#3:e C#3:e |
          B2:e C#3:e D#3:e B2:e E3:e r:e D#3:e r:e | C#3:e r:e F#2:e r:e B2 r |
          G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s G#3:s C#3 r | F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s F#3:s B2 r |
          E2:s F#2:s G#2:s A2:s B2:s C#3:s D#3:s E3:s C#3:e C#4 B3:e | A3:e A2 G#2:e F#2:e F#3 E3:e |
          D#3:h~ D#3:e C#3:e D#3:e B2:e | E3:e G#2:s G#2:s A2:s A2:s B2:s B2:s E2:e G#3:e A3:e B3:e |
          C#4:e G#2:s G#2:s A2:s A2:s B2:s B2:s E2 r | r:w |
          r:e G#2:s G#2:s A2:s A2:s B2:s B2:s C#3:s C#3:s B2:s B2:s C#3:s C#3:s D#3:s D#3:s | E3:e C#3:e A2:e B2:e E2 r
        `,
      },
    ],
  },
  {
    slug: "boccherini-minuet",
    title: "Minuet from String Quintet in E, Op. 11 No. 5",
    composer: "Luigi Boccherini",
    genre: "classical",
    key: "A major",
    fifths: 3,
    time: [3, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/imslp-string-quintets-g271-276-op11-boccherini-luigi",
    notes: `
      |: A5:s G#5:s A5:s B5:s |
      A5:e A4:q C#5:q E5:e | E5:e D5:e D5:q D5:s C#5:s D5:s E5:s | D5:e E4:q B4:q D5:e |
      D5:e C#5:e C#5:q A5:e. F#5:s | E5:e D#5:e D#5:e D#5:e A5:e. F#5:s | E5:e D#5:e D#5:e D#5:e A5:e. F#5:s |
      G#5:e E5:e C#5:e A5:e F#5:q | E5:q E4:e r:e :|: C5:e. E4:s |
      B4:e E4:e E4:e E4:e A4:e. E4:s | G#4:e E4:e E4:e E4:e C5:e. E4:s | B4:e E4:e E4:e E4:e A4:e. E4:s |
      G#4:e E4:e E4:e E4:e A5:s G#5:s A5:s B5:s | A5:e A4:q C#5:q E5:e | E5:e D5:e D5:q D5:s C#5:s D5:s E5:s |
      D5:e E4:q B4:q D5:e | D5:e C#5:e C#5:q D5:e. B4:s | A4:e G#4:e G#4:e G#4:e D5:e. B4:s |
      A4:e G#4:e G#4:e G#4:e D5:e. B4:s | C#5:e A4:e F#4:e D5:e B4:q | A4:q A3:e r:e :|: r:q |
      r:h. | r:e G5:s F#5:s E5:e E5:s D5:s C#5:e C#5:s B4:s | A4:e B4:s C#5:s D5:s E5:s F#5:s G5:s A5:e A4:e |
      F#5:e A4:s G4:s F#4:e F#4:s E4:s D4:e r:e | r:h. | B4:h. | C#5:e E5:e D5:q C#5:e B4:e |
      A4:e E4:e A3:e r:e :|: r:q |
      r:e A4:e A5:e A5:e A5:e r:e | r:e A4:e A5:e A5:e A5:e r:e | r:e A4:e A5:e A5:e A5:e A5:e |
      A5:e A4:q A4:e A4:e r:e |
      r:e A4:e A5:e A5:e A5:e r:e | r:e A4:e A5:e A5:e A5:e r:e | r:e A4:e A5:e A5:e A5:e A5:e |
      A5:e r:e r:q r:q | r:h. |
      r:e G5:s F#5:s E5:e E5:s D5:s C#5:e C#5:s B4:s | A4:e B4:s C#5:s D5:s E5:s F#5:s G5:s A5:e A4:e |
      F#5:e F#5:s G5:s A5:e G5:e F#5:e E5:e | D5:e C#5:e B4:e A4:e G4:e F#4:e |
      E4:e E4:q E4:q E4:e | F#4:e A4:e G4:q F#4:e E4:e | D4:e A3:e D4:e r:e :| A5:s G#5:s A5:s B5:s |
      A5:e A4:q C#5:q E5:e | E5:e D5:e D5:q D5:s C#5:s D5:s E5:s | D5:e E4:q B4:q D5:e |
      D5:e C#5:e C#5:q A5:e. F#5:s | E5:e D#5:e D#5:e D#5:e A5:e. F#5:s | E5:e D#5:e D#5:e D#5:e A5:e. F#5:s |
      G#5:e E5:e C#5:e A5:e F#5:q | E5:q E4:e r:e C5:e. E4:s |
      B4:e E4:e E4:e E4:e A4:e. E4:s | G#4:e E4:e E4:e E4:e C5:e. E4:s | B4:e E4:e E4:e E4:e A4:e. E4:s |
      G#4:e E4:e E4:e E4:e A5:s G#5:s A5:s B5:s | A5:e A4:q C#5:q E5:e | E5:e D5:e D5:q D5:s C#5:s D5:s E5:s |
      D5:e E4:q B4:q D5:e | D5:e C#5:e C#5:q D5:e. B4:s | A4:e G#4:e G#4:e G#4:e D5:e. B4:s |
      A4:e G#4:e G#4:e G#4:e D5:e. B4:s | C#5:e A4:e F#4:e D5:e B4:q | A4:q A3:e r:e
    `,
  },
  {
    slug: "saint-saens-the-swan",
    title: "The Swan (Le cygne)",
    composer: "Camille Saint-Saëns, from The Carnival of the Animals",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [6, 4],
    bpm: 66,
    level: "Intermediate",
    source: "https://archive.org/details/lecygneextraitdu1980sain",
    notes: `
      r:h. r:h. |
      G5:q F#5:q B4:q E5:q D5:q G4:q | A4:h~ A4:e B4:e C5:h r:q |
      E4:h F#4:e G4:e A4:e B4:e C5:e D5:e E5:e F#5:e | B5:h.~ B5:e r:e r:q r:q |
      G5:q F#5:q B4:q E5:q D5:q G4:q | A#4:h~ A#4:e B4:e C#5:h. |
      F#4:q. G#4:e A#4:e B4:e C#5:e D5:e E5:e F#5:e G#5:e A#5:e | D6:h.~ D6:e r:e r:q r:q |
      D6:q B5:q G5:q E5:q F#5:q G5:q | D5:h~ D5:e E5:e F#5:h r:q |
      C6:q A5:q F5:q D5:q E5:q F5:q | C5:h~ C5:e D5:e E5:h r:q |
      E5:q A4:q B4:q C5:h D5:e E5:e | F#5:h. E5:h r:q |
      E5:q A4:q B4:q C#5:h D5:e E5:e | F5:h. F#5:h. |
      G5:q F#5:q B4:q E5:q D5:q G4:q | A4:h~ A4:e B4:e C5:h r:q |
      E4:h F#4:e G4:e A4:e B4:e C5:e D5:e E5:e F#5:e | B5:h.~ B5:h. |
      B5:q A5:q E5:q G5:q F#5:q C5:q | E5:q D5:q G4:q A4:q B4:q G4:q |
      B4:h. C5:q D5:q B4:q | E5:h. E5:q F#5:q D5:q |
      G5:h.~ G5:h.~ | G5:h.~ G5:e r:e r:q r:q | r:h. r:h. |
    `,
  },
  {
    slug: "dvorak-humoresque",
    title: "Humoresque, Op. 101 No. 7",
    composer: "Antonín Dvořák",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 60,
    level: "Intermediate",
    source: "https://archive.org/details/humoreskeop101no00dvok",
    notes: `
      |: G4:s. A4:t G4:s. A4:t B4:s. D5:t E5:s. D5:t | G5:s. F#5:t A5:s. G5:t F#5:s. A5:t G5:s. E5:t |
      D5:s. D5:t E5:s. D5:t G5:s. E5:t D5:s. B4:t | A4:h |
      G4:s. A4:t G4:s. A4:t B4:s. D5:t E5:s. D5:t | E5:s. F#5:t A5:s. G5:t F#5:s. A5:t G5:s. E5:t |
      D5:s. D5:t G5:s. G4:t A4:e D5:e | G4:q. r:e :|
      B4:e B5:s. A5:t A5:e G5:e | G5:e F#5:s. E5:t E5:e D5:e | D5:e C5:s E5:s D5:e C5:e | B4:s A4:s G4:q G4:s A4:s |
      B4:e B5:s. A5:t A5:e G5:e | G5:e F#5:s. E5:t E5:e D5:e | D5:s C5:s D5:s E5:s B4:s A4:s B4:s C5:s | B4:e Bb4:q A4:e |
      G4:s. A4:t G4:s. A4:t B4:s. D5:t E5:s. D5:t | G5:s. F#5:t A5:s. G5:t F#5:s. A5:t G5:s. E5:t |
      D5:s. D5:t E5:s. D5:t G5:s. E5:t D5:s. B4:t | A4:h |
      G4:s. A4:t G4:s. A4:t B4:s. D5:t E5:s. D5:t | G5:s. F#5:t A5:s. G5:t F#5:s. A5:t G5:s. E5:t |
      D5:s. D5:t Bb5:s. D5:t C#5:s. Bb5:t A5:s. E5:t | G5:q. r:e |
      G4:s A4:s Bb4:s A4:s Bb4:e A4:s G4:s | F4:e C4:e D4:s F4:e. | G4:s A4:s Bb4:s A4:s Bb4:e A4:s G4:s | F4:e D5:e Bb4:q |
      G4:s A4:s Bb4:s A4:s Bb4:e A4:s G4:s | F4:s G4:s F4:s C4:s D4:s F4:e. | G4:s A4:s Bb4:s A4:s Bb4:e A4:s G4:s | G4:e Eb5:e D5:q |
      G4:s A4:s Bb4:s A4:s Bb4:e A4:s G4:s | F4:s A4:t G4:t F4:s C4:s D4:s F4:e. |
      G4:s A4:s Bb4:s A4:s C5:s Bb4:s A4:s G4:s | F4:e C5:e Bb4:q |
      G5:s A5:s Bb5:s A5:s C6:s Bb5:s A5:s G5:s | F5:s G5:s F5:s C5:s D5:s F5:e. |
      G5:s A5:s Bb5:s A5:s Bb5:e A5:s G5:s | G5:e F5:s Eb5:s D5:q |
      G4:s. A4:t G4:s. A4:t B4:s. D5:t E5:s. D5:t | G5:s. F#5:t A5:s. G5:t F#5:s. A5:t G5:s. E5:t |
      D5:s. D5:t E5:s. D5:t G5:s. E5:t D5:s. B4:t | A4:h |
      G4:s. A4:t G4:s. A4:t B4:s. D5:t E5:s. D5:t | G5:s. F#5:t A5:s. G5:t F#5:s. A5:t G5:s. E5:t |
      D5:s. D5:t Bb5:s. D5:t C#5:s. Bb5:t A5:s. E5:t | G5:h |
      B4:e B5:s. A5:t A5:e G5:e | G5:e F#5:s. E5:t E5:e D5:e | D5:e C5:s E5:s D5:e C5:e | B4:s A4:s G4:q G4:s A4:s |
      B4:e B5:s. A5:t A5:e G5:e | G5:e F#5:s. E5:t E5:e D5:e | D5:s C5:s D5:s E5:s B4:s A4:s B4:s C5:s | B4:e D5:e G5:q |
    `,
  },
  {
    slug: "elgar-salut-damour",
    title: "Salut d'amour, Op. 12",
    composer: "Edward Elgar",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [2, 4],
    bpm: 66,
    level: "Advanced",
    source: "https://archive.org/details/salutdamourop12v00elga",
    notes: `
      r:h | r:h |
      |: G#5:q B4:e G#5:e | F#5:e E5:e D#5:e E5:e | A5:q A5:q | A5:q B4:e r:e |
      G#5:q B#4:e G#5:e | F#5:e E5:e D#5:e E5:e | F#5:q F#5:q | F#5:q. F##5:e |
      G#5:q B4:e G#5:e | F#5:e E5:e D#5:e E5:e | C#6:q C#6:q | C#6:q B5:e A5:e |
      G#5:q F#5:e E5:e | C#5:q D#5:q | [1 E5:h~ | E5:q B4:q :| [2 E5:h~ | E5:h |
      G5:q F#5:e E5:e | C5:q D5:e E5:e | F#5:q E5:e D5:e | B4:q C5:e D5:e |
      E5:q F#5:e G5:e | A5:q B5:e C6:e | D6:q F#6:e E6:e | D6:q. C6:e |
      B5:q A5:e G5:e | E5:q F#5:e G5:e | B5:e A5:e G5:e F#5:e | D#5:q E5:e F#5:e |
      G5:q A5:e B5:e | C6:q G6:e. F#6:s | E6:h | B5:h | E7:h | B6:h |
      E6:h | B5:h | C#6:h~ | C#6:q B5:e A5:e |
      G#5:q B4:e G#5:e | F#5:e E5:e D#5:e E5:e | A5:q A5:q | A5:q B4:e r:e |
      G#5:q B#4:e G#5:e | F#5:e E5:e D#5:e E5:e | F#5:q F#5:q | F#5:q. F##5:e |
      G#5:q B4:e G#5:e | F#5:e E5:e D#5:e E5:e | C#6:q C#6:q | C#6:q D#6:e E6:e |
      A6:e F#6:q E6:e | D6:e C6:e F#5:e. C#6:s | C#6:e B5:q G#5:e | F#5:e E5:e B4:e. C5:s |
      A5:e F#5:q E5:e | D5:e C5:e F#4:e. C#5:s | C#5:q B4:e G#4:e | F#4:e E4:e B3:e. B#3:s |
      C#4:e G#3:e A3:e B3:e | C#4:e A4:e G#4:e F#4:e | E4:e B#3:e C#4:e D#4:e | E4:e E5:e D#5:e C#5:e |
      B4:e D#4:e F#4:e E4:e | D#4:e B4:e B4:e. G#4:s | G#4:q F#4:q | C#4:q D#4:q |
      E4:h~ | E4:q G#4:e B4:e | B#4:q C#5:q | C##5:q D#5:q |
      E5:h~ | E5:q G#5:e B5:e | B#5:q C#6:q | C##6:q D#6:q |
      E6:h~ | E6:h~ | E6:h~ | E6:h~ | E6:h~ | E6:h~ | E6:h~ | E6:q r:q |
    `,
  },
  {
    slug: "massenet-meditation",
    title: "Méditation from Thaïs",
    composer: "Jules Massenet",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 56,
    level: "Advanced",
    source: "https://archive.org/details/thaismditationre00mass",
    notes: `
      r:w | r:w |
      F#5:h~ F#5:e D5:e A4:e3 D5:e3 F#5:e3 | B5:h C#6:q D6:q |
      D5:q. E5:e F#5:s3 G5:s3 F#5:s3 E5:s F#5:s A5:e A4:e | B4:h. C#5:e D5:e |
      F#5:e E5:e G5:h D#5:e E5:e | F#5:e G5:e A5:e B5:e B5:q B4:q |
      C#5:h D5:q E5:s D5:s C#5:s D5:s | E5:h F5:h |
      F#5:h~ F#5:e D5:e A4:e3 D5:e3 F#5:e3 | B5:h C#6:q D6:q |
      F#5:h~ F#5:e. D5:s A4:s D5:s F#5:s A5:s | C6:h D6:q E6:q |
      F#6:h~ F#6:e D#6:e B5:e3 F#5:e3 D#5:e3 |
      A5:q3 G5:e3 E5:e3 B4:e3 G4:e3 F#5:q3 E5:e3 B4:e3 G4:e3 E4:e3 |
      D5:q3 A4:e3 F#4:e3 D4:e3 A3:e3 B3:q C#4:e D4:e |
      E4:h F#4:q G4:q | E4:q F#4:q B3:q E4:q | D4:h C#4:h | D4:w |
      C5:h~ C5:e G4:e A4:e E4:e | G4:q F#4:h A#4:e3 C#5:e3 E5:e3 |
      E5:h~ E5:e B4:e C#5:e G4:e | B4:q A4:h C#5:e3 E5:e3 G5:e3 |
      G5:q. A5:e B5:e F#5:e D5:e B4:e |
      E5:e. F#5:s E5:s3 D#5:s3 E5:s3 F#5:s G5:s G5:e E5:e C5:e G4:e |
      Bb4:h A4:q G4:q | A5:q G5:e F5:e E5:q D5:e C5:e |
      D6:q. C6:e A5:q. C6:e | E6:q. D6:e C6:q A5:e C6:e |
      F6:q. E6:e G6:e F6:e C6:e Ab5:e | F5:e E5:e G5:e F5:e F5:e C5:e Ab4:e F4:e |
      F4:e.~ F4:t E4:t E4:q~ E4:e F4:q F4:e | F4:e.~ F4:t E4:t E4:q~ E4:e F4:q F4:e |
      F4:e.~ F4:t E4:t E4:q~ E4:e G4:q Bb4:e |
      Bb4:e. G4:s E4:s G4:s Bb4:s C#5:s E5:e F5:e F#5:e G5:e |
      G5:e F#5:e F5:e E5:e G5:e A5:e A#5:e B5:e | B5:q. G5:e~ G5:e E5:q C#5:e |
      F#5:h~ F#5:e D5:e A4:e3 D5:e3 F#5:e3 | B5:h C#6:q D6:q |
      D5:q. E5:e F#5:s3 G5:s3 F#5:s3 E5:s F#5:s A5:e A4:e | B4:h. C#5:e D5:e |
      F#5:e E5:e G5:h D#5:e E5:e | F#5:e G5:e A5:e B5:e B5:q B4:q |
      C#5:h D5:q E5:s D5:s C#5:s D5:s | E5:h F5:h |
      F#5:h~ F#5:e D5:e A4:e3 D5:e3 F#5:e3 | B5:h C#6:q D6:q |
      F#5:h~ F#5:e D5:e A4:s D5:s F#5:s A5:s | C6:h D6:q E6:q |
      F#6:h~ F#6:q3 D#6:e3 B5:e3 F#5:e3 D#5:e3 |
      A5:q3 G5:e3 E5:e3 B4:e3 G4:e3 F#5:q3 E5:e3 B4:e3 G4:e3 E4:e3 |
      D5:q3 A4:e3 F#4:e3 D4:e3 A3:e3 B3:q C#4:e D4:e |
      E4:h F#4:q G4:q | E4:q F#4:q B3:q E4:q | D4:h C#4:h |
      D4:h~ D4:e. F#4:s A4:s D5:s F#5:s A5:s | B5:h. C#6:q |
      F#6:q. D6:e A5:e F#5:e D5:e A4:e | G4:q Bb4:h C#4:q~ |
      C#4:e C#4:s3 D4:s3 E4:s3 D4:h F#4:q | A4:q D5:q F#5:q A5:q |
      A6:w~ | A6:h D4:h | E4:q. F#4:e F#4:h~ | F#4:h E4:h | D4:w |
      A5:w | A6:w~ | A6:w |
    `,
  },
  {
    slug: "handel-violin-sonata-in-d-affettuoso",
    title: "Violin Sonata in D major, 1st movement (Affettuoso)",
    composer: "George Frideric Handel, HWV 371",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 48,
    level: "Advanced",
    source: "https://archive.org/details/sixsonatasforvio00hand",
    notes: `
      r:e D4:e F#4:e A4:e E5:h~ | E5:e A4:e D5:e F#5:e B5:e. A5:s G5:s. F#5:t E5:s. D5:t | C#5:s. B4:t A4:e r:s A5:s A5:s G5:t A5:t B5:s. C#5:t D5:s. A4:t G5:e. F#5:s |
      F#5:q r:s F#5:s G5:s. A5:t E5:s. F#5:t G5:s. A5:t D5:s. F#5:t G5:s. A5:t | C#5:e E5:e~ E5:s. D5:t C#5:s B4:t A4:t G4:e F#4:e G#5:e F#5:t E5:t D5:t C#5:t |
      A4:q B5:e A5:t G#5:t F#5:t E5:t D5:e E5:e C#6:q~ | C#6:e A5:t G#5:t A5:t B5:t C#6:q~ C#6:s. F#5:t F#5:s E5:t F#5:t D6:e. C#6:t B5:t |
      G#5:s. E5:t B5:e B5:s E5:s D5:s. C#5:t D5:s. B5:t C#5:s. B4:t C#5:s. A5:t B4:s. A4:t | G#4:s E4:s D5:e~ D5:s. E4:t B4:s. D5:t C#5:s A5:s F#5:s E5:t D5:t C#5:e B4:s A4:s | A4:q r:q r:h | r:w |
      r:e A3:e C#4:e E4:e B4:h~ | B4:e E4:e A4:e C#5:e F#5:e. E5:s D5:s. C#5:t B4:s. A4:t | G#4:s. F#4:t E4:e G#5:q~ G#5:e B4:e~ B4:s B5:s A5:s. G#5:t |
      A5:e C#5:e E5:q~ E5:s G5:s F#5:s. E5:t C#6:e. E5:s | D5:e D6:s. C#6:t B5:q~ B5:s. A5:t G5:s F#5:t E5:t D5:e C#5:s. B4:t | B4:e D5:s. C#5:t C#5:e E5:s. D5:t D5:e. E5:t3 F#5:t3 G5:t3 E5:e. F#5:s |
      F#5:e. C#6:s D6:e C#6:s3 B5:s3 A#5:s3 B5:e F#5:e~ F#5:e D#5:s. E5:t | E5:e. B5:s D5:e. C#5:s C#5:e. A5:s G5:e. F#5:s | F#5:e D4:e F#4:e A4:e C5:q~ C5:s A5:s F#5:s D5:s |
      B4:e G4:e B4:e D5:e B5:e. A5:s G5:s. F#5:t E5:s. D5:t | C#5:e A4:e C#5:e E5:e C#6:e. B5:s A5:s. G5:t F#5:s. E5:t | D5:s. C#5:t D5:e r:e D5:e G5:q. F#5:s E5:s |
      F#5:q. E5:s D5:s C#5:e D5:e r:e G4:e | F#4:e. E4:s E4:e. D4:s D4:e. A4:s G#4:s. B4:t D5:e | r:s B5:s C#6:s. D6:t G#5:e. A5:s A5:h |
    `,
  },
  {
    slug: "handel-violin-sonata-in-d-allegro",
    title: "Violin Sonata in D major, 2nd movement (Allegro)",
    composer: "George Frideric Handel, HWV 371",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 88,
    level: "Advanced",
    source: "https://archive.org/details/sixsonatasforvio00hand",
    notes: `
      A5:h F#5:e D5:e F#5:e D5:e | E5:e A4:e E5:e A4:e D5:e E5:s F#5:s G5:e G5:e | G5:e F#5:s E5:s F#5:e G5:s A5:s B5:e B5:e B5:e. A5:t B5:t | C#6:e A5:e D6:e D5:e G5:e D5:e C#5:e G5:e |
      F#5:e A5:e F#5:e D5:e r:q A5:q~ | A5:q G#5:q F#5:h | E5:q r:e E5:e A4:q D5:q~ | D5:q C#5:q B4:h |
      A4:q r:q r:q D6:q~ | D6:q C#6:q B5:h | A5:q r:e A5:e D5:q G5:q~ | G5:q F#5:q E5:h |
      D5:s A5:s F#5:s A5:s D5:s A5:s F#5:s A5:s C#5:s A5:s E5:s A5:s C#5:s A5:s E5:s A5:s | D5:s A5:s F#5:s A5:s D5:s A5:s F#5:s A5:s C#5:s A5:s E5:s A5:s C#5:s A5:s E5:s A5:s |
      B4:s F#5:s D5:s F#5:s B4:s F#5:s D5:s F#5:s A4:s F#5:s C#5:s F#5:s A4:s F#5:s C#5:s F#5:s | G4:s D5:s B4:s D5:s G4:s D5:s B4:s D5:s F#4:s D5:s A4:s D5:s F#4:s D5:s A4:s D5:s |
      F#4:e D5:e F#5:e D5:e A5:q A4:q | r:e D5:e F#5:e D5:e A5:q A4:q | r:e E5:e G5:e E5:e B5:q D5:q | r:e G4:e B4:e G4:e D5:q D4:q |
      D5:s A4:s D5:s F#5:s E5:s G5:s F#5:s E5:s F#5:s D5:s F#5:s A5:s C#5:s E5:s D5:s C#5:s | D5:s A4:s D5:s F#5:s E5:s G5:s F#5:s E5:s F#5:s D5:s F#5:s A5:s G5:s B5:s A5:s G5:s |
      A5:s C#6:s B5:s A5:s B5:s D6:s C#6:s B5:s C#6:e. A5:s G#5:e. G#5:s | A5:s E4:s A4:s C#5:s B4:s D5:s C#5:s B4:s C#5:s A4:s C#5:s E5:s D5:s F#5:s E5:s D5:s |
      E5:s C#5:s E5:s A5:s F#5:s A5:s G#5:s F#5:s G#5:s E5:s A5:s E5:s B5:s E5:s C#6:s E5:s | G#5:e A5:e B5:e C#6:e G#5:e E5:e r:q |
      D5:h C#5:e A4:e C#5:e A4:e | B4:e E4:e B4:e E4:e A4:e B4:s C#5:s D5:e D5:e | D5:e C#5:s B4:s C#5:e D5:s E5:s F#5:e F#5:e F#5:e. E5:t F#5:t | G#5:e E5:e A5:e A4:e D5:e A4:e G#4:e D5:e |
      C#5:s E5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s E5:s F#5:s G#5:s A5:s E5:s B5:s E5:s | C#6:q A5:q F#5:q r:q |
      r:s A5:s G5:s A5:s F#5:s G5:s E5:s F#5:s D5:s A4:s B4:s C#5:s D5:s A4:s E5:s A4:s | F#5:q D5:q B4:q r:q |
      r:s D6:s C6:s D6:s B5:s C6:s A5:s B5:s G5:s D5:s E5:s F#5:s G5:s B5:s A5:s G5:s | F#5:s A5:s G5:s A5:s F#5:s G5:s E5:s F#5:s G5:s D5:s B4:s D5:s G4:s D5:s B4:s D5:s |
      F#4:s C5:s A4:s C5:s F#4:s C5:s A4:s C5:s B4:e D4:e E4:e E5:e | F#5:e D5:e r:e D6:e G5:q C6:q~ | C6:q B5:q A5:h |
      G5:s G4:s B4:s G4:s D5:s G4:s B4:s G4:s F#5:s A4:s D5:s A4:s F#5:s A4:s D5:s A4:s | A5:s D5:s F#5:s D5:s A5:s D5:s F#5:s D5:s D6:e F#5:e G5:q | r:e E5:e F#5:q r:e D#5:e E5:q |
      r:e C#5:e D5:e B4:e C5:q r:e A#4:e | B4:e G5:s F#5:s E5:s G5:s F#5:s E5:s A#5:s F#5:s G#5:s A#5:s B5:s F#5:s C#6:s F#5:s |
      D6:s F#5:s D5:s F#5:s B4:s F#5:s D5:s F#5:s B5:s E5:s G5:s E5:s B5:s E5:s G5:s E5:s | C#6:s A4:s C#5:s A4:s E5:s A4:s C#5:s A4:s A5:s D5:s F#5:s D5:s A5:s D5:s F#5:s D5:s |
      B5:s G4:s B4:s G4:s D5:s G4:s B4:s G4:s G5:s C#5:s E5:s C#5:s G5:s C#5:s E5:s C#5:s | A#5:e F#5:e A#5:e F#5:e C#6:q A#5:e F#5:e |
      B5:q. C#6:s D6:s E5:q. C#6:e | D6:s C#6:s B5:s A#5:s B5:e E5:e D5:q C#5:e. B4:s | B4:s F#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s B4:s D5:s C#5:s B4:s A4:s B4:s G4:s A4:s |
      F#4:e D4:e F#4:e D4:e A4:h | G4:e E4:e G4:e E4:e B4:h | A4:e F#4:e A4:e F#4:e D5:h |
      G#4:s D5:s B4:s D5:s G#4:s D5:s B4:s D5:s E5:s B5:s G#5:s B5:s E5:s B5:s G#5:s B5:s | A4:s E5:s C#5:s E5:s A4:s E5:s C#5:s E5:s E4:q r:q |
      A5:h F#5:e D5:e F#5:e D5:e | E5:e A4:e E5:e A4:e D5:e E5:s F#5:s G5:e G5:e | G5:e F#5:s E5:s F#5:e G5:s A5:s B5:e B5:e B5:e. A5:t B5:t |
      C#6:s E5:s A5:s E5:s C#6:s E5:s A5:s E5:s D6:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s | E5:e A5:e F#5:e D5:e C#5:e E5:e C#5:e A4:e | D5:e B4:e D5:e F#5:e A5:e F#5:e D5:e F#4:e |
      G4:s D4:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:q r:q |
      D5:s A4:s D5:s F#5:s E5:s G5:s F#5:s E5:s F#5:s D5:s F#5:s A5:s C#5:s E5:s D5:s C#5:s | D5:s A4:s D5:s F#5:s E5:e F#5:s G5:s C#5:s E4:s A4:s C#5:s B4:s D5:s C#5:s B4:s |
      C#5:s A4:s C#5:s E5:s D5:s F#5:s E5:s D5:s E5:s C#5:s E5:s G5:s F#5:s A5:s G5:s F#5:s | G5:s D5:s C#5:s B4:s C#5:s G5:s F#5:s E5:s F#5:s D4:s F#4:s A4:s D5:s C#5:s B4:s A4:s |
      B4:s D5:s C#5:s E5:s D5:s F#5:s E5:s G5:s F#5:s D4:s F#4:s A4:s D5:s C#5:s B4:s A4:s | B4:s D5:s C#5:s E5:s D5:s F#5:s E5:s G5:s F#5:q r:e A5:e |
      B4:q r:e B5:e C#5:q r:e A5:e | D5:q r:e D5:e G5:s E5:s B5:s A5:s G5:s F#5:s E5:s D5:s |
      C#5:s A4:s C#5:s E5:s G4:s B4:s A4:s G4:s F#4:s D4:s F#4:s A4:s D5:s F#5:s E5:s D5:s | C#5:s A4:s C#5:s E5:s G5:s B5:s A5:s G5:s F#5:s A5:s G5:s B5:s A5:s G5:s F#5:s E5:s |
      C#5:s E5:s D5:s F#5:s E5:s G5:s F#5:s E5:s D5:e D5:e G5:q~ | G5:e A5:e F#5:e E5:e F#5:q E5:e. D5:s |
      D5:q r:e A5:e B5:e B5:e B5:e. A5:t B5:t | C#6:e A5:e D6:e G5:e F#5:q E5:e. D5:s | D5:w |
`,
  },
  {
    slug: "beethoven-spring-sonata-allegro",
    title: "“Spring” Sonata, 1st movement (Allegro)",
    composer: "Ludwig van Beethoven, Violin Sonata No. 5, Op. 24",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [4, 4],
    bpm: 100,
    level: "Advanced",
    source: "https://archive.org/details/sonatenfrpianofo00beet",
    notes: `
      A5:h G5:s F5:s E5:s F5:s G5:s F5:s E5:s D5:s |:
      C5:h D5:s C5:s B4:s C5:s D5:s C5:s Bb4:s A4:s | G4:q. F4:e E4:e F4:e F5:e D5:e | C5:h Bb4:q r:q |
      Bb4:q. C5:s Bb4:s A4:e Bb4:e Bb5:e G5:e | F5:h E5:q r:q | E5:q. F5:s E5:s D#5:e E5:e D6:e C6:e |
      C6:h Bb5:e A5:e G5:e F5:e | F#5:e G5:e A5:e Bb5:e B4:e C5:e D5:e E5:e | F5:q r:q r:h |
      A3:e C4:e F4:e C4:e A3:e C4:e F4:e C4:e | A3:e C4:e F4:e C4:e A3:e C4:e F4:e C4:e | A3:e D4:e F4:e D4:e A3:e D4:e F4:e D4:e |
      Bb3:e D4:e G4:e D4:e Bb3:e D4:e G4:e D4:e | Bb3:e D4:e G4:e D4:e Bb3:e D4:e G4:e D4:e | Bb3:e E4:e G4:e E4:e Bb3:e G4:e E4:e Bb3:e |
      G3:e Bb3:e E4:e Bb3:e G3:e C4:e E4:e C4:e | A3:e C4:e F4:e C4:e A3:e D4:e F4:e D4:e | A3:e D4:e F4:e D4:e F4:e B3:e D4:e F4:e |
      E4:e G4:e E4:e C4:e Bb3:e G4:e E4:e Bb3:e | A3:e F4:e Ab3:e F4:e G3:e B3:e D4:e F4:e | E4:e G4:e E4:e C4:e Bb3:e G4:e E4:e Bb3:e |
      A3:e F4:e Ab3:e F4:e G3:e B3:e D4:e F4:e | E4:q r:e F4:e E4:q r:e F4:e | E4:q C5:q r:h |
      Eb5:h Db5:s Eb5:s F5:s Eb5:s Db5:s C5:s Bb4:s C5:s | Db5:s C5:s Bb4:s Ab4:s G4:s Ab4:s Bb4:s Ab4:s G4:s F4:s Eb4:s Db4:s C4:s Db4:s Eb4:s Db4:s | C4:q Bb3:q Ab3:q G3:q |
      D5:h~ D5:e C#5:e D5:e A4:e | B4:q r:q r:h | G5:h~ G5:e F#5:e G5:e D5:e |
      Eb5:q r:q r:h | r:e C4:e Eb4:e F#4:e C5:e D5:e Eb5:e C5:e | B4:q r:q r:h |
      G5:w | G4:q. F#4:e G4:q. F#4:e | G4:e F#4:e G4:e F#4:e F4:e E4:e Eb4:e D4:e |
      C4:q r:q G5:h~ | G5:h G5:h~ | G5:q G5:h F5:q |
      D5:q B4:q G4:q F4:q | E4:q r:q G5:h~ | G5:h G5:h~ |
      G5:q G5:h F5:q | D5:q B4:q G4:q F4:q | Eb4:e Eb5:s F5:s G5:e G5:e G5:e G5:e G5:e G5:e |
      G5:h F#5:q r:q | r:e D5:s Eb5:s F5:e F5:e F5:e F5:e F5:e F5:e | F5:h E5:q r:q |
      r:e C5:s D5:s Eb5:e Eb5:e Eb5:e Eb5:e Eb5:e Eb5:e | Eb5:q D5:h D#5:q | E5:q.~ E5:s D5:s C5:h~ |
      C5:h D5:q.~ D5:s B4:s | C5:e r:e E4:e r:e G4:e r:e C5:e r:e | E5:e r:e G5:e r:e C6:e r:e E6:e r:e |
      G6:e r:e r:q r:h | r:w | r:q Eb4:e r:e G4:e r:e C5:e r:e |
      Eb5:e r:e G5:e r:e C6:e r:e Eb6:e r:e | G6:e r:e r:q r:h | r:w |
      r:w | r:e C6:s D6:s Eb6:e Eb6:e Eb6:e Eb6:e Eb6:e Eb6:e | Eb6:q D6:q r:h |
      r:e B5:s C6:s D6:e D6:e D6:e D6:e D6:e D6:e | D6:q C6:q r:h | r:e A5:s B5:s C6:e C6:e C6:e C6:e C6:e C6:e |
      C6:q G5:h E5:q~ | E5:e C5:e G4:e E4:e F4:e G4:e F4:e G4:e | E4:e C4:s D4:s E4:s F4:s G4:s A4:s B4:s C5:s B4:s A4:s G4:s F4:s E4:s D4:s |
      C4:s B3:s C4:s D4:s E4:s F4:s G4:s A4:s Bb4:s A4:s G4:s F4:s E4:s D4:s C4:s Bb3:s | A3:e Bb3:s C4:s D4:s E4:s F4:s G4:s A4:s Bb4:s A4:s G4:s F4:s E4:s D4:s C4:s | B3:e C4:s D4:s E4:s F4:s G4:s A4:s B4:s C5:s D5:s E5:s F5:s G5:s A5:s B5:s |
      C6:q C4:q C5:h | r:q E4:q E5:h | r:q F4:q F5:h~ |
      F5:q Ab4:q Ab5:q G5:e F5:e | E5:q r:q r:h | C5:h~ C5:e. C5:s C5:e. B4:t C5:t |
      F5:q E5:h. | C5:h~ C5:e. C5:s C5:e. B4:t C5:t | A5:q G5:h. |
      C5:h~ C5:e. C5:s C5:e. B4:t C5:t | G5:h A5:h | Bb5:h E5:h |
      [1 A5:h G5:s F5:s E5:s F5:s G5:s F5:s E5:s D5:s :|
      [2 A5:h E6:s D6:s C#6:s D6:s E6:s D6:s C#6:s B5:s | A5:q r:q E5:s D5:s C#5:s D5:s E5:s D5:s C#5:s B4:s | A4:q r:q E4:s D4:s C#4:s D4:s E4:s D4:s C#4:s B3:s |
      A3:q A3:q A3:q A3:q | Bb3:e r:e D4:e r:e F4:e r:e Bb4:e r:e | D5:e r:e F5:e r:e Bb5:e r:e D6:e r:e |
      Eb6:e r:e r:q r:h | r:w | r:q Db4:e r:e F4:e r:e Bb4:e r:e |
      Db5:e r:e F5:e r:e Bb5:e r:e Db6:e r:e | Eb6:e r:e r:q r:h | r:w |
      Bb3:e3 A4:e3 Bb4:e3 Db5:e3 A4:e3 Bb4:e3 Db5:e3 A4:e3 Bb4:e3 Db5:e3 A4:e3 Bb4:e3 | Db5:e3 A4:e3 Bb4:e3 Db5:e3 A4:e3 Bb4:e3 E5:e3 A4:e3 Bb4:e3 F5:e3 A4:e3 Bb4:e3 | G5:q C6:h Bb5:q |
      G5:q E5:q C5:q Bb4:q | Ab4:e3 E5:e3 F5:e3 Ab5:e3 E5:e3 F5:e3 Ab5:e3 E5:e3 F5:e3 Ab5:e3 E5:e3 F5:e3 | Ab5:e3 E5:e3 F5:e3 Ab5:e3 E5:e3 F5:e3 B5:e3 E5:e3 F5:e3 C6:e3 E5:e3 F5:e3 |
      D6:q G5:h F5:q | D5:q B4:q G4:q F4:q | Eb4:e3 B4:e3 C5:e3 Eb5:e3 B4:e3 C5:e3 Eb5:e3 B4:e3 C5:e3 Eb5:e3 B4:e3 C5:e3 |
      Eb5:e3 B4:e3 C5:e3 Eb5:e3 B4:e3 C5:e3 F#5:e3 B4:e3 C5:e3 G5:e3 B4:e3 C5:e3 | A5:q C6:h C6:q | A5:q F#5:q D5:q C5:q |
      G3:e3 F#4:e3 G4:e3 Bb4:e3 F#4:e3 G4:e3 Bb4:e3 F#4:e3 G4:e3 Bb4:e3 F#4:e3 G4:e3 | Bb4:e3 F#4:e3 G4:e3 Bb4:e3 F#4:e3 G4:e3 C#5:e3 F#4:e3 G4:e3 D5:e3 F#4:e3 G4:e3 | E5:q A5:h G5:q |
      D4:q F5:h F5:q | Bb3:q F5:h F5:q | G#3:q F5:h F5:q |
      E5:q r:q r:h | A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s | A5:q r:q r:h |
      A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s | A5:q r:q r:h | A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s |
      A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s | A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s G#4:s | A4:e C4:e F4:e C4:e A3:e C4:e F4:e C4:e |
      A3:e C4:e F4:e C4:e A3:e C4:e F4:e C4:e | A3:e D4:e F4:e D4:e A3:e D4:e F4:e D4:e | Bb3:e D4:e G4:e D4:e Bb3:e D4:e G4:e D4:e |
      Bb3:e D4:e G4:e D4:e Bb3:e D4:e G4:e D4:e | Bb3:e E4:e G4:e E4:e G3:e Bb4:e G4:e E4:e | Bb3:e E4:e G4:e E4:e C4:e E4:e G4:e E4:e |
      C4:e F4:e A4:e F4:e C4:e F4:e A3:e A4:e | D4:e D5:e Bb4:e D5:e G4:e Bb4:e G3:e Bb3:e | A3:s C4:s Bb3:s A3:s Bb3:s C4:s D4:s E4:s F4:s G4:s A4:s Bb4:s C5:s D5:s E5:s3 F5:s3 G5:s3 |
      A5:h G5:s F5:s E5:s F5:s G5:s F5:s E5:s D5:s | C5:h D5:s C5:s B4:s C5:s D5:s C5:s Bb4:s A4:s | G4:q. F4:e E4:e F4:e F5:e D5:e |
      C5:h B4:q r:q | Bb4:q. C5:s Bb4:s A4:e Bb4:e Bb5:e G5:e | F5:h E5:q r:q |
      Eb5:q. F5:s Eb5:s D5:e Eb5:e Eb6:e C6:e | Bb5:h A5:q A5:q~ | A5:e Bb5:e Bb5:e Bb5:e Bb5:e Ab5:e Ab5:e Ab5:e |
      Ab5:e G5:e G5:e G5:e G5:e F5:e F5:e F5:e | E5:e G4:e E4:e C4:e Bb3:e G4:e E4:e Bb3:e | Ab3:e Ab4:e F4:e C4:e Ab3:e F4:e Ab3:e F4:e |
      E4:e G4:e E4:e C4:e Bb3:e G4:e E4:e Bb3:e | Ab3:e Ab4:e F4:e C4:e Ab3:e F4:e Ab3:e F4:e | E4:q r:e F4:e E4:q r:e F4:e |
      E4:q C5:q r:h | Db5:h Cb5:s Db5:s Eb5:s Db5:s Cb5:s Bb4:s Ab4:s Bb4:s | Cb5:s Bb4:s Ab4:s Gb4:s F4:s Gb4:s Ab4:s Gb4:s F4:s Eb4:s Db4:s Cb4:s Bb3:s Cb4:s Db4:s Cb4:s |
      Bb4:q Ab4:q Gb4:q F4:q | C5:h~ C5:e B4:e C5:e G4:e | Ab4:q r:q r:h |
      F5:h~ F5:e E5:e F5:e C5:e | Db5:q r:q r:h | r:e F4:e Ab4:e B4:e F5:e G5:e Ab5:e F5:e |
      E5:q r:q r:h | C6:w | C5:q. B4:e C5:q. B4:e |
      C5:e B4:e C5:e B4:e Bb4:e A4:e Ab4:e G4:e | F4:q r:q C6:h~ | C6:h C6:h~ |
      C6:q C6:h Bb5:q | G5:q E5:q C5:q Bb4:q | A4:q r:q C6:h~ |
      C6:h C6:h~ | C6:q C6:h Bb5:q | G5:q E5:q C5:q Bb4:q |
      Ab4:e Ab5:s Bb5:s C6:e C6:e C6:e C6:e C6:e C6:e | C6:h B5:q r:q | r:e G5:s Ab5:s Bb5:e Bb5:e Bb5:e Bb5:e Bb5:e Bb5:e |
      Bb5:h A5:q r:q | r:e F5:s G5:s Ab5:e Ab5:e Ab5:e Ab5:e Ab5:e Ab5:e | Ab5:q G5:h G#5:q |
      A5:q.~ A5:s G5:s F5:h~ | F5:h G5:q.~ G5:s E5:s | F5:e r:e A3:e r:e C4:e r:e F4:e r:e |
      A4:e r:e C5:e r:e F5:e r:e A5:e r:e | C6:e r:e r:q r:h | r:w |
      r:q Ab3:e r:e C4:e r:e F4:e r:e | Ab4:e r:e C5:e r:e F5:e r:e Ab5:e r:e | C6:e r:e r:q r:h |
      r:w | r:w | r:e F4:s G4:s Ab4:e Ab4:e Ab4:e Ab4:e Ab4:e Ab4:e |
      Ab4:q G4:q r:h | r:e E5:s F5:s G5:e G5:e G5:e G5:e G5:e G5:e | G5:q F5:q r:h |
      r:e D6:s E6:s F6:e F6:e F6:e F6:e F6:e F6:e | F6:q C6:h A5:q~ | A5:e F5:e C5:e A4:e Bb4:e G4:e E4:e Bb3:e |
      A3:e F4:s G4:s A4:s Bb4:s C5:s D5:s E5:s F5:s E5:s D5:s C5:s Bb4:s A4:s G4:s | F4:s E4:s F4:s G4:s A4:s Bb4:s C5:s D5:s Eb5:s D5:s C5:s Bb4:s A4:s G4:s F4:s Eb4:s | D4:e Eb4:s F4:s G4:s A4:s Bb4:s C5:s D5:s Eb5:s D5:s C5:s Bb4:s A4:s G4:s F4:s |
      E4:s F4:s G4:s A4:s Bb4:s A4:s G4:s F4:s E4:s F4:s G4:s A4:s Bb4:s C5:s D5:s E5:s | F5:q F4:q F5:h | r:q A4:q A5:h |
      r:q Bb4:q Bb5:h~ | Bb5:q Db5:q Db6:q C6:e Bb5:e | A5:q r:q r:h |
      F5:h~ F5:e. F5:s F5:e. E5:t F5:t | Bb5:q A5:h. | F5:h~ F5:e. F5:s F5:e. E5:t F5:t |
      D6:q C6:h. | F5:h~ F5:e. F5:s F5:e. E5:t F5:t | C6:h D6:h |
      Eb6:h A5:h | D6:h A5:s G5:s F#5:s G5:s A5:s G5:s F#5:s E5:s | D5:q r:q r:h |
      r:h A4:s G4:s F#4:s G4:s A4:s G4:s F#4:s E4:s | D4:q D4:q D4:q D4:q | Eb4:h Bb4:s Ab4:s G4:s Ab4:s Bb4:s Ab4:s G4:s F4:s |
      E4:q E4:q E4:q E4:q | F4:q C5:s Bb4:s A4:s Bb4:s C5:s Bb4:s A4:s G4:s F#4:q | G4:q D5:s C5:s Bb4:s C5:s D5:s C5:s Bb4:s A4:s G#4:q |
      A4:q. Bb4:e B4:q. C5:e | C#5:e D5:e Eb5:e E5:e F5:e F#5:e G5:e G#5:e | A5:q r:q r:h |
      r:w | r:e D4:e E4:e F#4:e G4:e A4:e Bb4:e B4:e | C5:e C4:e D4:e E4:e F4:e G4:e Ab4:e A4:e |
      Bb4:e D5:q C5:e Bb4:e A4:e G4:e F4:e | E4:e C5:q Bb4:e A4:e G4:e F4:e Eb4:e | D4:e D5:e G5:e F5:e~ F5:e B4:e E5:e D5:e~ |
      D5:e G4:e C5:e Bb4:e B4:e E4:e A4:e D4:e | G4:q r:q F4:q r:q | F4:q r:q F4:q r:q |
      F4:q r:q r:h | Bb5:e3 G5:e3 E5:e3 Bb4:e3 G4:e3 E4:e3 Bb3:e3 E4:e3 E4:e3 E4:e3 E4:e3 E4:e3 | F4:q r:q r:h |
      Bb5:h C6:s Bb5:s A5:s Bb5:s C6:s Bb5:s A5:s G5:s | F5:q r:q r:h | Bb5:h C6:s Bb5:s A5:s Bb5:s C6:s Bb5:s A5:s G5:s |
      F5:q r:q r:h | Bb5:h C6:s Bb5:s A5:s Bb5:s C6:s Bb5:s A5:s G5:s | F5:q G5:q A5:h~ |
      A5:q Bb5:e A5:e G5:q C6:q | F5:e3 C4:e3 F4:e3 A3:e3 C4:e3 F4:e3 A3:e3 C4:e3 F4:e3 A3:e3 C4:e3 F4:e3 | Bb3:e3 G4:e3 E4:e3 Bb3:e3 G4:e3 E4:e3 Bb3:e3 G4:e3 E4:e3 Bb3:e3 G4:e3 E4:e3 |
      A3:e3 C4:e3 F4:e3 A3:e3 C4:e3 F4:e3 A3:e3 C4:e3 F4:e3 A3:e3 C4:e3 F4:e3 | Bb3:e3 G4:e3 E4:e3 Bb3:e3 G4:e3 E4:e3 Bb3:e3 G4:e3 E4:e3 Bb3:e3 G4:e3 E4:e3 | A3:q r:q r:e D6:s C6:s Bb5:s A5:s G5:s F5:s |
      E5:s F5:s G5:s F5:s E5:s D5:s C5:s Bb4:s A4:s Bb4:s C5:s D5:s E5:s F5:s G5:s A5:s | Bb5:q r:q C6:q r:q | F5:q r:q r:h |
    `,
  },
  {
    slug: "beethoven-spring-sonata-scherzo",
    title: "“Spring” Sonata, 3rd movement (Scherzo)",
    composer: "Ludwig van Beethoven, Violin Sonata No. 5, Op. 24",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [3, 4],
    bpm: 150,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/sonatenfrpianofo00beet",
    notes: `
      r:e A4:s Bb4:s |
      C5:q r:e. C5:s C5:q | D5:e r:e C5:e r:e r:q | Bb4:e r:e A4:e r:e r:q | G4:e r:e F4:e r:e r:e A4:s Bb4:s |
      C5:q r:e. C5:s C5:q | F5:e r:e E5:e r:e r:q | D5:e r:e C5:e r:e r:q | B4:e r:e C5:e r:e r:e A5:s Bb5:s |
      C6:q r:e. C6:s C6:q | r:q D6:e r:e C6:e r:e | r:q Bb5:e r:e A5:e r:e | r:q G5:e r:e F5:e A5:s Bb5:s |
      C6:q r:e. C6:s C6:q | r:q F6:e r:e E6:e r:e | r:q D6:e r:e C6:e r:e | r:q B5:e r:e C6:e r:e |
      |: r:h. | r:e A4:e C#5:e E5:e A5:e C#6:e | E6:q r:q r:q | r:e A4:e C#5:e E5:e A5:e Bb5:e |
      C6:q r:e. C6:s C6:q | r:q D6:e r:e C6:e r:e | r:q Bb5:e r:e A5:e r:e | r:q G5:e r:e F5:e r:e :|
      r:q G5:e r:e F5:e r:e | r:q G5:q r:q | r:q F5:q r:q |
      |: G3:e A3:e Bb3:e G3:e A3:e Bb3:e | C4:e D4:e E4:e F4:e G4:e A4:e | Bb4:e C5:e D5:e E5:e F5:e G5:e | A5:e Bb5:e C6:e D6:e E6:e F6:e |
      G6:e F6:e E6:e D6:e C6:e Bb5:e | A5:e G5:e F5:e E5:e D5:e C5:e | B4:e D5:e F5:e D5:e B4:e D5:e | C5:q C5:q r:q :|
      |: Eb6:h. | D6:h. | C6:h. | Bb5:q r:q r:q |
      D4:e E4:e F#4:e D4:e E4:e F#4:e | G4:e Bb4:e C5:e D5:e E5:e F5:e | G5:e A5:e Bb5:e C6:e D6:e E6:e |
      [1 F6:q F6:q r:q :| [2 F6:q F6:q r:e A4:s Bb4:s |
      C5:q r:e. C5:s C5:q | D5:e r:e C5:e r:e r:q | Bb4:e r:e A4:e r:e r:q | G4:e r:e F4:e r:e r:e A4:s Bb4:s |
      C5:q r:e. C5:s C5:q | F5:e r:e E5:e r:e r:q | D5:e r:e C5:e r:e r:q | B4:e r:e C5:e r:e r:e A5:s Bb5:s |
      C6:q r:e. C6:s C6:q | r:q D6:e r:e C6:e r:e | r:q Bb5:e r:e A5:e r:e | r:q G5:e r:e F5:e A5:s Bb5:s |
      C6:q r:e. C6:s C6:q | r:q F6:e r:e E6:e r:e | r:q D6:e r:e C6:e r:e | r:q B5:e r:e C6:e r:e |
      r:h. | r:e A4:e C#5:e E5:e A5:e C#6:e | E6:q r:q r:q | r:e A4:e C#5:e E5:e A5:e Bb5:e |
      C6:q r:e. C6:s C6:q | r:q D6:e r:e C6:e r:e | r:q Bb5:e r:e A5:e r:e | r:q G5:e r:e F5:e r:e |
      r:q G5:e r:e F5:e r:e | r:q G5:q r:q | r:q F5:q r:q |
    `,
  },
  {
    slug: "bach-partita-3-bourree",
    title: "Bourrée from Partita No. 3",
    composer: "Johann Sebastian Bach, Partita No. 3 for solo violin, BWV 1006",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [2, 2],
    bpm: 144,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      B4:q |
      C#5:q A4:e B4:e C#5:e D#5:e E5:q | G#4:e B4:e E5:q E5:e D#5:e E5:q | F#4:e G#4:e A4:e B4:e C#5:e A4:e B4:q |
      A4:e G#4:e F#4:e G#4:e E4:q G#5:e E5:e | F#5:e D#5:e B4:e C#5:e D#5:e E5:e F#5:e A5:e | G#5:e E5:e B4:e D#5:e E5:e F#5:e G#5:e B5:e |
      F#5:e D#5:e B4:e C#5:e D#5:e E5:e F#5:e A5:e | G#5:e E5:e B4:e D#5:e E5:e F#5:e G#5:e B5:e | E5:e D#5:e C#5:e D#5:e E5:e D#5:e C#5:e B4:e |
      A#4:e G#4:e F#4:e G#4:e A#4:e B4:e C#5:e D#5:e | E5:e D#5:e C#5:e D#5:e E5:e D#5:e C#5:e B4:e | A#4:e G#4:e F#4:e G#4:e A#4:e B4:e C#5:e E5:e |
      D#5:e C#5:e B4:e C#5:e D#5:e E5:e F#5:e A4:e | G#4:e B4:e E5:e D#5:e E5:e A#5:e B5:e C#5:e | E4:e D#5:e C#5:e B4:e F#4:e C#5:e B4:e A#4:e |
      B4:e F#4:e D#4:e F#4:e B3:q :|: F#5:q |
      G#5:q E5:e F#5:e G#5:e A#5:e B5:q | D#5:e F#5:e B5:q B5:e A#5:e B5:q | C#5:e E5:e A5:e C#5:e B#4:e D#5:e G#5:e F#5:e |
      F#5:e E5:e D#5:e E5:e C#5:q E5:e C#5:e | G#4:e A4:e B4:e C#5:e D5:e G#5:e B5:e D5:e | C#5:e B4:e A4:e B4:e C#5:e E5:e A5:e C#5:e |
      G#4:e A4:e B4:e C#5:e D5:e G#5:e B5:e D5:e | C#5:e B4:e A4:e B4:e C#5:e E5:e A5:e C#5:e | D5:e B4:e G#4:e F#4:e E#4:e G#4:e B4:e D5:e |
      C#5:e A4:e F#4:e E4:e D4:e C#4:e D4:e C#5:e | B4:e A5:e G#5:e F#5:e C#5:e G#5:e F#5:e E#5:e | F#5:e C#5:e A4:e C#5:e F#4:q A5:e F#5:e |
      D#5:e F#5:e B4:e C#5:e D#5:e E5:e F#5:e A5:e | G#5:e B5:e E5:e F#5:e G#5:e A5:e B5:e D5:e | C#5:e E5:e A4:e C#5:e F#5:e G#5:e A5:e F#5:e |
      E5:e D#5:e C#5:e D#5:e B4:q B4:q | C#5:q A4:e B4:e C#5:e D#5:e E5:e F#5:e | D#5:e F#5:e A5:e F#5:e D#5:e B4:e C#5:e A4:e |
      G#4:e E5:e B5:q A5:e G#5:e F#5:e G#5:e | E5:e B4:e G#4:e B4:e E4:q :|
    `,
  },
  {
    slug: "bach-partita-3-gavotte",
    title: "Gavotte en Rondeau from Partita No. 3",
    composer: "Johann Sebastian Bach, Partita No. 3 for solo violin, BWV 1006",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [2, 2],
    bpm: 132,
    pickup: 2,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      B4 G#5 |
      G#5 F#5:e E5:e F#5 A5 | A5:h B5:e G#5:e A5:e F#5:e | B4:e F#5:s G#5:s A5:e F#5:e G#5:e E5:e F#5:e D#5:e | E5:e B4:e G#4:e E4:e G#4:e B4:e E5:e G#5:e |
      A4:e G#5:e F#5:e E5:e F#5:e G#5:e A5:e F#5:e | A5:h B4 G#5 | C#5 F#5 F#4 D#5 | E5:h :| B4 G#5 |
      C#5 C#5:e B#4:e C#5:e E5:e D#5:e B#4:e | B#4 C#5 C#5:e D#5:e E5:e G#5:e | C#5:e D#5:e E5:e A5:e D#5:e F#5:e E5:e C#5:e |
      B#4:e D#5:e G#4:e F#4:e E4:e G#4:e C#5:e E5:e | G#5:e A5:e B5:e C#5:e E#4:e C#5:e G#5:e B5:e | B5:e G#5:e A5:e F#5:e A4:e B#4:e D#5:e F#5:e |
      F#5:e D#5:e E5:e C#5:e G#4 B#4 | C#4:h B4 G#5 |
      G#5 F#5:e E5:e F#5 A5 | A5:h B5:e G#5:e A5:e F#5:e | B4:e F#5:s G#5:s A5:e F#5:e G#5:e E5:e F#5:e D#5:e | E5:e B4:e G#4:e E4:e G#4:e B4:e E5:e G#5:e |
      A4:e G#5:e F#5:e E5:e F#5:e G#5:e A5:e F#5:e | A5:h B4 G#5 | C#5 F#5 F#4 D#5 | E5:h E4:e F#4:e G#4:e A4:e |
      B4 E4:e F#4:e G#4:e F#4:e G#4:e F#4:e | G#4:e F#4:e G#4:e E4:e C#5:e A4:e D#5:e E5:e | B4:e G#4:e D#5:e E5:e A4:e F#4:e D#5:e E5:e |
      G#4:e F#4:e E4:e F#4:e G#4:e B4:e E5:e G#5:e | F#5 B4:e C#5:e D#5:e C#5:e D#5:e C#5:e | D#5:e C#5:e D#5:e B4:e G#5:e E5:e A#5:e B5:e |
      F#5:e D#5:e A#5:e B5:e E5:e C#5:e A#5:e B5:e | E5:e D#5:e C#5:e B4:e E5:e D#5:e E5:e D#5:e | C#5:e B4:e A#4:e B4:e E5:e D#5:e E5:e C#5:e |
      E5:h A#5:e E5:e C#6:e E5:e | F#4:e E5:e A#5:e E5:e A#5:e E5:e C#6:e E5:e | E5:h F#4 D#5 | D#5 C#5:e B4:e C#5 E5 |
      E5 D#5:e C#5:e D#5:e E5:e F#5:e D#5:e | B4:e G#4:e E4:e E5:e C#5:q. B4:e | B4:h B4 G#5 |
      G#5 F#5:e E5:e F#5 A5 | A5:h B5:e G#5:e A5:e F#5:e | B4:e F#5:s G#5:s A5:e F#5:e G#5:e E5:e F#5:e D#5:e | E5:e B4:e G#4:e E4:e G#4:e B4:e E5:e G#5:e |
      A4:e G#5:e F#5:e E5:e F#5:e G#5:e A5:e F#5:e | A5:h B4 G#5 | C#5 F#5 F#4 D#5 | E5:h E4:e G#4:e B4:e E5:e |
      F#4:e E5:e D5:e C#5:e D5:e F#4:e G#4:e D5:e | C#5:e B4:e A4:e G#4:e F#4:e C#5:e F#5:e A5:e | B4:e A5:e G#5:e F#5:e G#5:e E#5:e F#5:e B#4:e |
      C#5:e F#5:e E#5:e F#5:e G#5:e A5:e B5:e G#5:e | A5:e C#5:e F#4:e G#4:e A4:e B4:e C#5:e E5:e | D5:e F#4:e B3:e C#4:e D4:e E4:e F#4:e A4:e |
      G#4:e B4:e E4:e F#4:e G#4:e A4:e B4:e D5:e | C#5:e B4:e A4:e C#5:e F#5:e E#5:e F#5:e C#5:e | A#4:e C#5:e E5:e G5:e F#5:e E5:e D5:e C#5:e |
      D5:e C#5:e B4:e F#5:e B5:e A#5:e B5:e D5:e | E#4:e C#5:e B5:e D6:e C#6:e B5:e A5:e G#5:e | A5:e G#5:e F#5:e A5:e B4:e D5:e A5:e G#5:e |
      A4:e C#5:e G#5:e F#5:e G#4:e B4:e F#5:e E5:e | F#4:e A4:e E5:e D5:e E#4:e D5:e C#5:e B4:e | A4:e C#5:e F#5:e G#5:e G#5:q. F#5:e | F#5:h E5 G#5 |
      G#5 F#5:e E5:e F#5 A5 | A5:h B5:e G#5:e A5:e F#5:e | B4:e F#5:s G#5:s A5:e F#5:e G#5:e E5:e F#5:e D#5:e | E5:e B4:e G#4:e E4:e G#4:e B4:e E5:e G#5:e |
      A4:e G#5:e F#5:e E5:e F#5:e G#5:e A5:e F#5:e | A5:h B4 G#5 | C#5 F#5 F#4 D#5 | E5:h G#5:e F#5:e G#5 |
      C#5:e B#4:e C#5 F#5:e E5:e F#5 | B#4:h E4:e G#4:e C#5:e E5:e | F#4:e A4:e D#5:e F#5:e G#4:e B4:e E#5:e G#5:e |
      G#5 F#5 E5:e D#5:e E5:e C#5:e | D#5:e B4:e E5 D#5:e C#5:e F#5 | E5:e D#5:e C#5:e B4:e D#5:e C#5:e D#5 |
      G#5:e F##5:e G#5 C#5:e B#4:e C#5 | A#5:h G#5:e F##5:e G#5:e B5:e | G#5:e F##5:e G#5:e B5:e G#5:e F##5:e G#5:e B5:e |
      E5:e C#5:e E5:e C#5:e A4:e C#5:e E5:e C#5:e | D#5:e B4:e D#5:e B4:e G#4:e B4:e D#5:e B4:e | E5:e C#5:e E5:e C#5:e A4:e C#5:e E5:e C#5:e |
      D#5:e B4:e D#5:e B4:e G#4:e B4:e D#5:e B4:e | D#5:e B4:e D#5:e B4:e C#5:e B4:e C#5:e B4:e | A#4:e C#5:e A#4:e C#5:e F##4:e A#4:e F##4:e A#4:e |
      D#4:e E#4:e F##4:e G#4:e A#4:e B4:e C#5:e D#5:e | E5:e D#5:e C##5:e D#5:e E5:e D#5:e C##5:e D#5:e | F##4:e A#4:e C#5:e E5:e D#5:e F##5:e A#5:e C#6:e |
      B5:e A#5:s G#5:s F##5:e G#5:e B4:e3 C#5:e3 D#5:e3 C#5:e3 B4:e3 A#4:e3 | G#4:h B4 G#5 |
      G#5 F#5:e E5:e F#5 A5 | A5:h B5:e G#5:e A5:e F#5:e | B4:e F#5:s G#5:s A5:e F#5:e G#5:e E5:e F#5:e D#5:e | E5:e B4:e G#4:e E4:e G#4:e B4:e E5:e G#5:e |
      A4:e G#5:e F#5:e E5:e F#5:e G#5:e A5:e F#5:e | A5:h B4 G#5 | C#5 F#5 F#4 D#5 | E5:h
    `,
  },
  {
    slug: "bach-partita-3-preludio",
    title: "Preludio from Partita No. 3",
    composer: "Johann Sebastian Bach, Partita No. 3 for solo violin, BWV 1006",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [3, 4],
    bpm: 76,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      r:e E6:s D#6:s E6:e B5:e G#5:e B5:e | E5:s F#5:s E5:s D#5:s E5:e B4:e G#4:e B4:e |
      E4:s B4:s F#4:s B4:s G#4:s B4:s A4:s B4:s G#4:s B4:s F#4:s B4:s | E4:s E5:s D#5:s C#5:s B4:s E5:s D#5:s C#5:s B4:s A4:s G#4:s F#4:s |
      E4:s B4:s F#4:s B4:s G#4:s B4:s A4:s B4:s G#4:s B4:s F#4:s B4:s | E4:s E5:s D#5:s C#5:s B4:s E5:s D#5:s C#5:s B4:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s A4:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s F#5:s | G#5:s B5:s E5:s F#5:s G#5:s A5:s B5:s C#6:s D#6:s E6:s C#6:s D#6:s |
      E6:s B5:s A5:s B5:s G#5:s B5:s A5:s B5:s G#5:s B5:s F#5:s B5:s | E5:s E6:s D#6:s C#6:s B5:s E5:s C#6:s E5:s B5:s E5:s A5:s E5:s |
      G#5:s B5:s F#5:s B5:s G#5:s B5:s A5:s B5:s G#5:s B5:s F#5:s B5:s | E5:s E6:s D#6:s C#6:s B5:s E5:s C#6:s E5:s B5:s E5:s A5:s E5:s |
      G#5:s E5:s E5:s E5:s D#5:s E5:s E5:s E5:s F#5:s E5:s D#5:s E5:s | E5:s E5:s G#5:s E5:s F#5:s E5:s G#5:s E5:s A5:s E5:s F#5:s E5:s |
      G#5:s E5:s E5:s E5:s D#5:s E5:s E5:s E5:s F#5:s E5:s D#5:s E5:s | E5:s E5:s G#5:s E5:s F#5:s E5:s G#5:s E5:s A5:s E5:s F#5:s E5:s |
      G#5:s E5:s G#5:s E5:s G#5:s E5:s G#5:s E5:s G#5:s E5:s G#5:s E5:s | G#5:s E5:s G#5:s D#5:s G#5:s E5:s G#5:s D#5:s G#5:s E5:s G#5:s D#5:s |
      G#5:s E5:s G#5:s D5:s G#5:s E5:s G#5:s D5:s G#5:s E5:s G#5:s D5:s | A5:s E5:s A5:s C#5:s A5:s E5:s A5:s C#5:s A5:s E5:s A5:s C#5:s |
      A5:s E5:s A5:s B4:s A5:s E5:s A5:s B4:s A5:s E5:s A5:s B4:s | G#5:s E5:s G#5:s B4:s G#5:s E5:s G#5:s B4:s G#5:s E5:s G#5:s B4:s |
      G#5:s E5:s G#5:s A4:s G#5:s E5:s G#5:s A4:s G#5:s E5:s G#5:s A4:s | F#5:s E5:s F#5:s A4:s F#5:s E5:s F#5:s A4:s F#5:s E5:s F#5:s A4:s |
      F#5:s E5:s F#5:s G#4:s F#5:s E5:s F#5:s G#4:s F#5:s E5:s F#5:s G#4:s | E5:s E5:s E5:s G#4:s E5:s E5:s E5:s G#4:s E5:s E5:s E5:s G#4:s |
      E5:s E5:s E5:s F#4:s E5:s E5:s E5:s F#4:s E5:s E5:s E5:s F#4:s | D#5:s E5:s D#5:s F#4:s D#5:s E5:s D#5:s F#4:s D#5:s E5:s D#5:s F#4:s |
      E4:s F#4:s E4:s F#4:s G#4:s B4:s E4:s F#4:s G#4:s B4:s E4:s F#4:s | G#4:s A4:s G#4:s A4:s B4:s E5:s G#4:s A4:s B4:s E5:s G#4:s A4:s |
      B4:s C#5:s B4:s C#5:s D5:s G#5:s B4:s C#5:s D5:s G#5:s B4:s C#5:s | D5:s B5:s G#5:s E5:s D5:s B4:s G#4:s E4:s D4:s C#4:s D4:s B3:s |
      C#4:s D#4:s C#4:s D#4:s E#4:s G#4:s C#4:s D#4:s E#4:s G#4:s C#4:s D#4:s | E#4:s F#4:s E#4:s F#4:s G#4:s C#5:s E#4:s F#4:s G#4:s C#5:s E#4:s F#4:s |
      G#4:s A4:s G#4:s A4:s B4:s E#5:s G#4:s A4:s B4:s E#5:s G#4:s A4:s | B4:s G#5:s E#5:s C#5:s B5:s G#5:s A5:s F#5:s E#5:s G#5:s C#5:s B4:s |
      A4:s C#5:s A4:s F#4:s F#5:s D#5:s E5:s C#5:s B#4:s D#5:s G#4:s F#4:s | E4:s G#4:s E4:s C#4:s E4:s G#4:s C#5:s G#4:s E5:s C#5:s G#5:s C#5:s |
      B#4:s D#5:s B#4:s G#4:s G#5:s F##5:s G#5:s F##5:s G#5:s D#5:s E5:s C#5:s | B#4:s D#5:s B#4:s G#4:s F#5:s E#5:s F#5:s E#5:s F#5:s D#5:s E5:s C#5:s |
      B#4:s D#5:s B#4:s G#4:s A4:s G#4:s A4:s G#4:s A4:s D#4:s E4:s C#4:s | B#3:s F#4:s C#4:s F#4:s D#4:s F#4:s C#4:s F#4:s B#3:s F#4:s D#4:s F#4:s |
      G#3:s F#4:s D#5:s F#4:s B#4:s F#4:s D#5:s F#4:s B#4:s F#4:s D#5:s F#4:s | G#3:s E4:s C#5:s E4:s E5:s E4:s C#5:s E4:s E5:s E4:s C#5:s E4:s |
      G#3:s F#4:s D#5:s F#4:s B#4:s F#4:s D#5:s F#4:s B#4:s F#4:s D#5:s F#4:s | G#3:s E4:s C#5:s E4:s E5:s E4:s C#5:s E4:s E5:s E4:s C#5:s E4:s |
      G#3:s F##4:s C#5:s F##4:s E5:s F##4:s C#5:s F##4:s E5:s F##4:s C#5:s F##4:s | G#3:s F##4:s C#5:s F##4:s E5:s F##4:s C#5:s F##4:s E5:s F##4:s C#5:s F##4:s |
      G#3:s G#4:s C#5:s G#4:s D#5:s G#4:s C#5:s G#4:s D#5:s G#4:s C#5:s G#4:s | G#3:s F#4:s B#4:s F#4:s D#5:s F#4:s B#4:s F#4:s D#5:s F#4:s B#4:s F#4:s |
      C#4:s C#5:s B4:s A4:s G#4:s C#5:s G#4:s F#4:s E4:s G#4:s E4:s D#4:s | C#4:s C#5:s G#4:s F#4:s E4:s G#4:s E4:s D#4:s C#4:s E4:s C#4:s B3:s |
      A#3:s F#4:s C#5:s F#4:s E5:s F#4:s C#5:s F#4:s E5:s F#4:s C#5:s F#4:s | A#3:s F#4:s E5:s F#4:s C#5:s F#4:s E5:s F#4:s C#5:s F#4:s E5:s F#4:s |
      B3:s B5:s A#5:s G#5:s F#5:s B5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s | B4:s B5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s B4:s D#5:s B4:s A4:s |
      G#4:s D5:s E5:s D5:s G#5:s D5:s B5:s D5:s G#5:s D5:s E5:s D5:s | G#4:s D5:s E5:s D5:s G#4:s D5:s F#4:s D5:s G#4:s D5:s E4:s D5:s |
      C#5:s E5:s A5:s G#5:s A5:s E5:s D5:s E5:s C#5:s E5:s B4:s E5:s | A4:s A5:s G#5:s F#5:s E5:s A4:s F#5:s A4:s E5:s A4:s D5:s A4:s |
      C#5:s E5:s B4:s E5:s C#5:s E5:s D5:s E5:s C#5:s E5:s B4:s E5:s | A4:s A5:s G#5:s F#5:s E5:s A4:s F#5:s A4:s E5:s A4:s D5:s A4:s |
      C#5:s A4:s A4:s A4:s G#4:s A4:s A4:s A4:s B4:s A4:s G#4:s A4:s | A4:s A4:s C#5:s A4:s B4:s A4:s C#5:s A4:s D5:s A4:s B4:s A4:s |
      C#5:s A4:s A4:s A4:s G#4:s A4:s A4:s A4:s B4:s A4:s G#4:s A4:s | A4:s A4:s C#5:s A4:s B4:s A4:s C#5:s A4:s D5:s A4:s B4:s A4:s |
      C#5:s A4:s C#5:s A4:s C#5:s A4:s C#5:s A4:s C#5:s A4:s C#5:s A4:s | C#5:s A4:s C#5:s G#4:s C#5:s A4:s C#5:s G#4:s C#5:s A4:s C#5:s G#4:s |
      C#5:s A4:s C#5:s G4:s C#5:s A4:s C#5:s G4:s C#5:s A4:s C#5:s G4:s | D5:s A4:s D5:s F#4:s D5:s A4:s D5:s F#4:s D5:s A4:s D5:s F#4:s |
      D5:s A4:s D5:s E4:s D5:s A4:s D5:s E4:s D5:s A4:s D5:s E4:s | C#5:s A4:s C#5:s E4:s C#5:s A4:s C#5:s E4:s C#5:s A4:s C#5:s E4:s |
      C#5:s A4:s C#5:s D4:s C#5:s A4:s C#5:s D4:s C#5:s A4:s C#5:s D4:s | B4:s A4:s B4:s D4:s B4:s A4:s B4:s D4:s B4:s A4:s B4:s D4:s |
      B4:s A4:s B4:s C#4:s B4:s A4:s B4:s C#4:s B4:s A4:s B4:s C#4:s | A4:s A4:s A4:s C#4:s A4:s A4:s A4:s C#4:s A4:s A4:s A4:s C#4:s |
      A4:s A4:s A4:s B3:s A4:s A4:s A4:s B3:s A4:s A4:s A4:s B3:s | G#4:s A4:s G#4:s B3:s G#4:s A4:s G#4:s B3:s G#4:s A4:s G#4:s B3:s |
      A3:s B3:s A3:s B3:s C#4:s E4:s A3:s B3:s C#4:s E4:s A3:s B3:s | C#4:s D4:s C#4:s D4:s E4:s A4:s C#4:s D4:s E4:s A4:s C#4:s D4:s |
      E4:s F#4:s E4:s F#4:s G4:s C#5:s E4:s F#4:s G4:s C#5:s E4:s F#4:s | G4:s E5:s C#5:s D5:s E5:s C#5:s A#4:s B4:s C#5:s A#4:s F#4:s E4:s |
      D4:s C#4:s B3:s C#4:s D4:s F#4:s B3:s C#4:s D4:s F#4:s B3:s C#4:s | D4:s E4:s D4:s E4:s F#4:s B4:s D4:s E4:s F#4:s B4:s D4:s E4:s |
      F#4:s G#4:s F#4:s G#4:s A4:s D#5:s F#4:s G#4:s A4:s D#5:s F#4:s G#4:s | A4:s F#5:s D#5:s E5:s F#5:s D#5:s B#4:s C#5:s D#5:s B#4:s G#4:s F#4:s |
      E#4:s D6:s B5:s C#6:s D6:s B5:s E#5:s F#5:s G#5:s E#5:s C#5:s B4:s | A4:s C#6:s A5:s B5:s C#6:s A5:s F#5:s G#5:s A5:s F#5:s D5:s C#5:s |
      B4:s D6:s B5:s C#6:s D6:s B5:s G#5:s A5:s B5:s G#5:s E#5:s G#5:s | C#5:s D#5:s C#5:s D#5:s E#5:s G#5:s C#5:s D#5:s E#5:s G#5:s C#5:s D#5:s |
      E#5:s F#5:s E#5:s F#5:s G#5:s B5:s E#5:s F#5:s G#5:s B5:s E#5:s F#5:s | G#5:s A5:s G#5:s A5:s B5:s D6:s G#5:s A5:s B5:s D6:s G#5:s A5:s |
      B5:s D6:s B5:s G#5:s E#5:s B5:s G#5:s E#5:s C#5:s B5:s A5:s G#5:s | F#5:s G#5:s A5:s F#5:s B4:s A5:s G#5:s F#5:s C#5:s G#5:s F#5:s E#5:s |
      D5:s E5:s F#5:s D5:s G#4:s F#5:s E5:s D5:s A#4:s E5:s D5:s C#5:s | B4:s C#5:s D5:s B4:s E#4:s D5:s C#5:s B4:s F#4:s C#5:s B4:s A4:s |
      G#4:s A4:s B4:s A4:s G#4:s B4:s A4:s B4:s G#4:s B4:s F#4:s B4:s | E#4:s F#4:s G#4:s A4:s B4:s E#4:s D5:s E#4:s C#5:s E#4:s B4:s E#4:s |
      F#4:s A4:s F#4:s C#4:s A3:s C#4:s F#4:s C#4:s A4:s C#4:s F#4:s C#4:s | E#4:s G#4:s E#4:s C#4:s E#4:s G#4:s C#5:s G#4:s E#5:s C#5:s G#5:s B4:s |
      A4:s C#5:s A4:s F#4:s A4:s C#5:s F#5:s C#5:s A5:s F#5:s C#6:s F#5:s | E#5:s G#5:s E#5:s C#5:s C#6:s B#5:s C#6:s B#5:s C#6:s G#5:s A5:s F#5:s |
      E#5:s G#5:s E#5:s C#5:s B5:s A#5:s B5:s A#5:s B5:s G#5:s A5:s F#5:s | E#5:s G#5:s E#5:s C#5:s D5:s C#5:s D5:s C#5:s D5:s G#4:s A4:s F#4:s |
      E#4:s G#4:s C#5:s B5:s B5:s G#5:s A5:s F#5:s E#5:s G#5:s C#5:s B4:s | A4:s C#5:s F#5:s C#6:s C#6:s A5:s B5:s G#5:s F#5:s A5:s D5:s C#5:s |
      B4:s D5:s G4:s F#4:s E#4:s G#4:s C#4:s B3:s A3:s C#4:s F#4:s G#4:s | A4:s F#4:s B4:s F#4:s C#5:s F#4:s D5:s F#4:s C#4:s F#4:s G#4:s E#4:s |
      F#4:s A4:s G#4:s A4:s A4:s A4:s G#4:s A4:s F#4:s A4:s E4:s A4:s | D#4:s A4:s E4:s A4:s F#4:s A4:s G#4:s A4:s A4:s A4:s F#4:s A4:s |
      G#4:s A4:s G#4:s F#4:s E4:s E5:s D#5:s E5:s C#5:s E5:s B4:s E5:s | A#4:s E5:s B4:s E5:s C#5:s E5:s D#5:s E5:s E5:s E5:s C#5:s E5:s |
      D#5:s E5:s D#5:s C#5:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s F#5:s | B5:s B4:s A4:s B4:s G#4:s B4:s F#4:s B4:s E4:s B4:s D4:s B4:s |
      C#4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s E5:s | A5:s A4:s G#4:s A4:s F#4:s A4:s E4:s A4:s D#4:s A4:s C#4:s A4:s |
      B3:s D#4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D#5:s E5:s F#5:s D#5:s | G#5:s E4:s D4:s E4:s C#4:s E4:s B3:s E4:s A3:s E4:s G#3:s E4:s |
      A3:s E4:s C#5:s B4:s C#5:s E5:s A5:s G#5:s A5:s F#5:s C#5:s E5:s | B3:s F#4:s D#5:s C#5:s D#5:s F#5:s A5:s G#5:s A5:s F#5:s D#5:s F#5:s |
      B3:s G#4:s B4:s A4:s B4:s E5:s G#5:s F#5:s G#5:s E5:s B4:s E5:s | B3:s A#4:s C#5:s B4:s C#5:s E5:s A#5:s G#5:s A#5:s E5:s C#5:s E5:s |
      D#5:s B5:s A#5:s G#5:s F#5:s B5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s | B4:s B5:s A5:s G#5:s F#5:s A5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s |
      B4:s A5:s G#5:s F#5:s E5:s G#5:s E5:s D#5:s C#5:s E5:s C#5:s B4:s | A4:s G#5:s F#5:s E5:s D#5:s F#5:s D#5:s C#5:s B4:s D#5:s B4:s A4:s |
      G#4:s E5:s C#5:s B4:s A4:s C#5:s A4:s G#4:s F#4:s A4:s F#4:s E4:s | D#4:s F#4:s A4:s C#5:s B4:s D#5:s F#5:s G#5:s A5:s G#5:s A5:s F#5:s |
      G#5:s E5:s G#5:s B5:s E6:s B5:s G#5:s E5:s B4:s F#5:s E6:s D#6:s | E6:s B5:s G#5:s E5:s D5:s E5:s C#5:s E5:s D5:s E5:s B4:s E5:s |
      C#5:s E5:s A5:s E5:s C#5:s E5:s B4:s E5:s C#5:s E5:s A4:s E5:s | B4:s E5:s G#5:s E5:s B4:s E5:s A4:s E5:s B4:s E5:s G#4:s E5:s |
      A4:s E5:s F#5:s E5:s D#5:s E5:s E5:s E5:s F#5:s E5:s G#5:s E5:s | A5:q. B5:e G#5:q |
      A3:s A5:s G#5:s A5:t F#5:t F#5:q. E5:e | E5:s E6:s D#6:s C#6:s B5:s E6:s A5:s E6:s G#5:s E6:s F#5:s E6:s |
      E5:s E5:s D#5:s C#5:s B4:s E5:s A4:s E5:s G#4:s E5:s F#4:s E5:s | E4:s G#4:s B4:s D#5:s E5:s G#5:s B5:s D#6:s E6:e r:e |
    `,
  },
  {
    slug: "bach-partita-2-giga",
    title: "Giga from Partita No. 2",
    composer: "Johann Sebastian Bach, Partita No. 2 for solo violin, BWV 1004",
    genre: "classical",
    key: "D minor",
    fifths: -1,
    time: [12, 8],
    bpm: 96,
    pickup: 0.5,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      A4:e |
      D4:e F4:e A4:e D5:e E5:e F5:e E5:e G5:s F5:s E5:s D5:s C#5:e A4:e E4:e |
      C#4:e E4:e A4:e E5:e F5:e G5:e F5:e A5:s G5:s F5:s E5:s D5:e A4:e F4:e |
      D4:e F5:s E5:s D5:s F5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s D5:s E5:s D5:s C5:s E5:s A5:s G5:s F5:s E5:s D5:s C5:s |
      Bb4:s C5:s D5:s C5:s Bb4:s D5:s G5:s F5:s E5:s D5:s C#5:s B4:s A4:s B4:s C#5:s B4:s A4:s C#5:s E5:s D5:s C#5:s B4:s A4:s G4:s |
      F4:s A4:s G4:s F4:s E4:s D4:s A3:e D5:e C#5:e D4:e. E4:s F4:s G4:s A4:s Bb4:s C5:s D5:s E5:s F5:s |
      G5:s E5:s C5:s G4:s E4:s G4:s C5:s G4:s E4:s C4:s E4:s G4:s A4:s G4:s F4:s G4:s A4:s Bb4:s C5:s D5:s E5:s F5:s G5:s A5:s |
      Bb5:s A5:s Bb5:s D6:s E5:s G5:s A5:s G5:s A5:s C6:s D5:s F5:s G5:s F5:s G5:s Bb5:s C5:s E5:s F5:s E5:s F5:s A5:s G5:s F5:s |
      E5:s D5:s E5:s F5:s E5:s D5:s C5:s Bb4:s C5:s D5:s C5:s Bb4:s A4:s Bb4:s C5:s F5:s C5:s A4:s F4:s G4:s A4:s C5:s A4:s F4:s |
      D4:s Eb4:s F4:s Bb4:s F4:s D4:s Bb3:s C4:s D4:s F4:s D4:s Bb3:s G3:s Bb3:s D4:s G4:s Bb4:s D5:s G5:s Bb5:s G5:s D5:s Bb4:s G4:s |
      E4:s G4:s C5:s E5:s G5:s Bb5:s C5:s Bb4:s C5:s Bb5:s C5:s Bb5:s F4:s A4:s C5:s E5:s F5:s A5:s C5:s Bb4:s C5:s A5:s C5:s A5:s |
      E4:s G4:s C5:s E5:s G5:s Bb5:s C5:s Bb4:s C5:s Bb5:s C5:s Bb5:s F4:s A4:s C5:s E5:s F5:s A5:s C5:s Bb4:s C5:s A5:s C5:s A5:s |
      Bb4:s D5:s F5:s A5:s Bb5:s D6:s F5:s E5:s F5:s D6:s F5:s D6:s A4:s C5:s E5:s G5:s A5:s C6:s E5:s D5:s E5:s C6:s E5:s C6:s |
      G4:s Bb4:s D5:s F5:s G5:s Bb5:s C5:s Bb4:s C5:s Bb5:s C5:s Bb5:s F4:s A4:s C5:s E5:s F5:s A5:s C5:s Bb4:s C5:s A5:s F5:s D5:s |
      Bb4:s A4:s Bb4:s C5:s D5:s Bb4:s G4:s F4:s G4:s A4:s Bb4:s G4:s E4:s D4:s E4:s F4:s G4:s E4:s C4:s E4:s G4:s C5:s E5:e~ |
      E5:s Bb4:s A4:s G4:s F4:s E4:s D4:s C#4:s B3:s A3:s G4:s E4:s F4:s D4:s F4:s A4:s D5:s C#5:s D5:s A4:s D5:s F5:s B5:s A5:s |
      B5:s F5:s E5:s D5:s C5:s B4:s A4:s G#4:s F#4:s E4:s D5:s B4:s C5:s A4:s C5:s E5:s A5:s G#5:s A5:s B5:s C6:s G#5:s A5:s C6:s |
      F5:s G5:s A5:s E5:s F5:s A5:s D5:s E5:s F5:s C#5:s D5:s F5:s G#4:e. A4:s B4:s C5:s D5:s E5:s F5:s D5:s B5:s D5:s |
      C5:s D5:s E5:s C5:s A5:s C5:s B4:s C5:s D5:s B4:s G#5:s B4:s C5:s D5:s E5:s C5:s A5:s C5:s D5:s E5:s F5:s D5:s B5:s D5:s |
      C5:s D5:s E5:s B4:s C5:s A4:s B4:s C5:s D5:s A4:s B4:s G#4:s A4:s A3:s C#4:s E4:s G4:e~ G4:s E4:s C#4:s A3:s C#4:s E4:s |
      F4:s D4:s F4:s A4:s D5:s C#5:s D5:s A4:s D5:s F5:s A5:s G#5:s A5:s E5:s C#5:s A4:s E4:s C#4:s A3:q :|: E5:e |
      A4:e C#5:e E5:e G4:e A4:e Bb4:e C#4:e E4:s D4:s C#4:s B3:s A3:e C#4:e E4:e |
      G4:s A4:s Bb4:s A4:s G4:s Bb4:s E5:s D5:s C#5:s B4:s A4:s G4:s F4:s E4:s F4:s G4:s A4:s F4:s D4:e. D5:s C5:s Bb4:s |
      A4:s C5:s Bb4:s A4:s G4:s F#4:s Eb5:s D5:s C5:s Bb4:s A4:s G4:s F#4:s A4:s G4:s F#4:s E4:s D4:s A5:s G5:s F#5:s E5:s D5:s C5:s |
      Bb4:s D5:s C5:s Bb4:s A4:s G4:s C6:s Bb5:s A5:s G5:s F#5:s E5:s D5:s E5:s F#5:s A5:s G5:s F5:s Eb5:s D5:s C5:s Bb4:s A4:s G4:s |
      F#4:s A4:s D5:s F#5:s A5:s C6:s D5:s C5:s D5:s C6:s D5:s C6:s G4:s Bb4:s D5:s F#5:s G5:s Bb5:s D5:s C5:s D5:s Bb5:s D5:s Bb5:s |
      F#4:s A4:s D5:s F#5:s A5:s C6:s D5:s C5:s D5:s C6:s D5:s C6:s G4:s Bb4:s D5:s F#5:s G5:s Bb5:s D5:s C5:s D5:s Bb5:s D5:s Bb5:s |
      C4:s Eb4:s G4:s Bb4:s C5:s Eb5:s F4:s Eb4:s F4:s Eb5:s F4:s Eb5:s Bb3:s D4:s F4:s A4:s Bb4:s D5:s Eb4:s D4:s Eb4:s D5:s Eb4:s D5:s |
      A3:s C4:s Eb4:s G4:s A4:s C5:s D4:s C4:s D4:s C5:s D4:s C5:s G3:s Bb3:s D4:s F#4:s G4:s Bb4:s D4:s F#4:s G4:s Bb4:s D5:s G5:s |
      Eb5:s D5:s Eb5:s F5:s G5:s Eb5:s C5:s Bb4:s C5:s D5:s Eb5:s C5:s A4:s G4:s A4:s Bb4:s C5:s A4:s F#4:s A4:s D5:s F#5:s A5:s C6:s |
      Bb5:s A5:s C6:s Bb5:s A5:s G5:s D5:s G5:s F#5:s G5:s A5:s F#5:s G5:s Eb5:s D5:s C5:s Bb4:s A4:s Bb4:s G4:s A4:s Bb4:s C5:s D5:s |
      E5:s F5:s G5:s E5:s Bb4:s E5:s C4:s E4:s G4:s Bb4:s A4:s G4:s A4:s Bb4:s C5:s A4:s F4:s A4:s Bb3:s D4:s F4:s A4:s F4:s D4:s |
      C#5:s D5:s E5:s C#5:s G4:s C#5:s A3:s C#4:s E4:s G4:s F4:s E4:s F4:s D4:s F4:s A4:s D5:s C#5:s D5:s A4:s D5:s F5:s A5:s C5:s |
      Bb4:s A5:s G5:s F5:s E5:s D5:s C5:s D5:s E5:s F5:s G5:s Bb4:s A4:s G5:s F5:s E5:s D5:s C5:s Bb4:s C5:s D5:s E5:s F5:s A4:s |
      G4:s F5:s E5:s D5:s C#5:s B4:s A4:s B4:s C#5:s D5:s E5:s G4:s F4:s A4:s D5:s A4:s F4:s A4:s D4:s F4:s A4:s F4:s D4:s F4:s |
      Bb3:s F4:s D5:s F5:s E5:s C#5:s A3:s F4:s D5:s F5:s E5:s C#5:s G3:s F4:s D5:s F5:s E5:s D5:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
      C#5:s E5:s F5:s G5:s A5:s E5:s D5:s C#5:s B4:s A4:s E5:s G4:s F4:s G4:s A4:s F4:s D5:s F4:s E4:s F4:s G4:s E4:s C5:s E4:s |
      D4:s E4:s F4:s D4:s Bb4:s D4:s C4:s D4:s E4:s C4:s A4:s C4:s Bb3:s C4:s D4:s Bb3:s G4:s D4:s G4:s A4:s Bb4:s G4:s Eb5:s G4:s |
      A3:s B3:s C#4:s A3:s G4:s A3:s G4:s A4:s Bb4:s G4:s C#5:s G4:s F4:s G4:s A4:s F4:s D5:s A4:s D5:s E5:s F5:s D5:s B5:s D5:s |
      G#4:s A4:s B4:s C#5:s D5:s E5:s F5:s E5:s D5:s C#5:s D5:s G#4:s A4:s C#5:s D5:s E5:s F5:s G5:s A5:s Bb5:s E5:s F5:s G5:s C#5:s |
      D5:s D4:s F4:s A4:s D5:s E5:s F5:s D5:s F5:s A5:s D6:s C#6:s D6:s A5:s F5:s D5:s A4:s F4:s D4:q :|
    `,
  },
  {
    slug: "bach-violin-concerto-a-minor-allegro",
    title: "Violin Concerto in A minor, 1st movement (Allegro)",
    composer: "Johann Sebastian Bach, BWV 1041",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [2, 4],
    bpm: 76,
    pickup: 0.5,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      E5:e | A5:q r:e E5:e | F5:q r:e D5:e | E5:s D5:s C5:s E5:s D5:s C5:s B4:s D5:s | C5:e A4:e r:s A4:s G#4:s A4:s | B4:s A4:s G#4:s A4:s C5:s A4:s G#4:s A4:s | D5:s A4:s G#4:s A4:s E5:s A4:s G#4:s A4:s |
      F5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s | G#4:e E4:e B5:q~ | B5:e A5:s G#5:s A5:e C6:e~ | C6:e F#5:e A5:q~ | A5:e G5:s F#5:s G5:e B5:e~ | B5:s A5:s G5:s F#5:s E5:q~ | E5:e F#5:s G5:s A5:e C5:e |
      B4:e A5:e G5:e B4:e | A4:s B4:s C5:s B4:s A4:s G4:s F#4:s E4:s | D#4:e C5:e B4:e E5:e | G5:q F#5:q~ | F#5:s G5:s A5:s F#5:s D#5:s E5:s F#5:s D#5:s | B5:e E5:e F#5:e D#5:e | E5:s D5:s C5:s B4:s A4:e A4:e | A4:s B4:s C5:e~ C5:s B4:s A4:s G4:s |
      F#4:s G4:s A4:e~ A4:s G4:s F#4:s E4:s | D#4:e B4:e G4:e F#4:s E4:s | E4:q r:s E5:s D5:s E5:s | A5:s G#5:s A5:e~ A5:s E5:s D5:s E5:s | C6:e B5:e~ B5:s E5:s D5:s E5:s | B5:s A5:s B5:e~ B5:s E5:s D5:s E5:s | D6:e C6:e~ C6:s E5:s D5:s E5:s |
      C6:s B5:s A5:s G5:s F5:s D5:s C5:s D5:s | B5:s A5:s G5:s F5:s E5:s C5:s B4:s C5:s | A5:s G5:s F5:s E5:s D5:s B4:s A4:s B4:s | G#5:s A5:s G#5:s F#5:s E5:s D5:s C5:s B4:s | C5:s D5:s C5:s B4:s A4:s A5:s E5:s G5:s | F5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s | B4:s C5:s B4:s A4:s G4:s G5:s D5:s F5:s |
      E5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s | A4:s Bb4:s A4:s G4:s F4:s F5:s C5:s E5:s | D5:s E5:s D5:s C5:s B4:s A4:s G#4:s F#4:s | G#4:s A4:s G#4:s F#4:s E4:s E5:s B4:s D5:s | C5:s D5:s C5:s B4:s A4:s A5:s E5:s G5:s | F5:s G5:s F5:s E5:s D5:s F5:s B4:s D5:s | E5:s D5:s C5:s E5:s D5:s C5:s B4:s D5:s |
      C5:e A4:e r:s E4:s A4:s C5:s | F5:t G5:t A5:e F5:s D#5:t E5:t F#5:e D#5:s | E5:s B4:s G4:s E4:s D#4:s E4:s G4:s B4:s | E5:t F5:t G5:e E5:s C#5:t D5:t E5:e C#5:s | D5:s A4:s F4:s D4:s C#4:s D4:s F4:s A4:s | D5:t E5:t F5:e D5:s B4:t C5:t D5:e B4:s | E5:s B4:s C5:s D5:s E5:s B4:s F5:s B4:s |
      E5:s B4:s C5:s D5:s E5:s C5:s F#5:s C5:s | G5:s G4:s B4:s D5:s G5:q~ | G5:s C5:s E5:s G5:s C6:q~ | C6:s C5:s F5:s A5:s C6:q~ | C6:e C5:e D5:e B5:e | C6:s G5:s E5:s C5:s C4:s C5:s B4:s C5:s | D5:s C5:s B4:s C5:s E5:s C5:s B4:s C5:s |
      F5:s C5:s B4:s C5:s G5:s C5:s B4:s C5:s | A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s | B4:e G4:e B5:q~ | B5:e A5:s G#5:s A5:e C6:e~ | C6:e F#5:s G5:s A5:s F#5:s G5:s E5:s | F#5:s D5:s C#5:s D5:s F#5:s D5:s A5:s F#5:s | D6:e D5:e A5:q~ |
      A5:e G5:s F#5:s G5:e B5:e~ | B5:e E5:s F#5:s G5:s E5:s F#5:s D#5:s | E5:s C5:s B4:s C5:s E5:s C5:s G5:s E5:s | C6:e C5:e G5:q~ | G5:e F#5:s G5:s A5:e C5:e | B4:e A5:e G5:e B4:e | A4:s B4:s C5:s B4:s A4:s G4:s F#4:s E4:s |
      D#4:e C5:e B4:e E5:e | G5:q F#5:q~ | F#5:s G5:s A5:s G5:s F#5:s A5:s E5:s A5:s | D#5:s E5:s F#5:s E5:s D#5:s F#5:s C5:s F#5:s | A4:s B4:s C5:s B4:s A4:s C5:s G4:s C5:s | F#4:s G4:s A4:s G4:s F#4:s A4:s E4:s A4:s | D#4:s A4:s B3:s C#4:s D#4:s E4:s F#4:s G4:s | A4:s B4:s C#5:s D#5:s E5:s F#5:s G5:s A5:s |
      B5:e E5:e F#5:e D#5:e | E5:s D5:s C5:s B4:s A4:e A4:e | A4:s B4:s C5:e~ C5:s B4:s A4:s G4:s | F#4:s G4:s A4:e~ A4:s G4:s F#4:s E4:s | D#4:e B4:e G4:e F#4:s E4:s | E4:q r:s B4:s A4:s B4:s | E5:s D#5:s E5:e~ E5:s B4:s A4:s B4:s | G5:e F#5:e~ F#5:s B4:s A4:s B4:s |
      F#5:s E5:s F#5:e~ F#5:s B4:s A4:s B4:s | A5:e G5:e~ G5:s E5:s D#5:s E5:s | F#5:s E5:s D#5:s E5:s G#5:s E5:s D#5:s E5:s | A5:s E5:s D#5:s E5:s B5:s E5:s D#5:s E5:s | C6:s A4:s G#4:s A4:s C#5:s A4:s G#4:s A4:s | D5:s A4:s G#4:s A4:s E5:s A4:s G#4:s A4:s | F5:s D4:s C#4:s D4:s F#4:s D4:s C#4:s D4:s |
      G4:s D4:s C#4:s D4:s A4:s D4:s C#4:s D4:s | B4:s G4:s F#4:s G4:s B4:s G4:s F#4:s G4:s | C5:s G4:s F#4:s G4:s D5:s G4:s F#4:s G4:s | E5:s C5:s B4:s C5:s E5:s C5:s B4:s C5:s | F5:s C5:s B4:s C5:s G5:s C5:s B4:s C5:s | A5:s Bb5:s A5:s G5:s F5:s E5:s D5:s C5:s | Bb4:s A4:s Bb4:s A5:s G5:s F5:s E5:s D5:s |
      C#5:s D5:s C#5:s B4:s A4:s G4:s F4:s E4:s | F4:s A4:s D5:s F5:s A5:q~ | A5:s G5:s F5:s A5:s G5:s F5:s E5:s G5:s | F5:s E5:s D5:s F5:s E5:s D5:s C#5:s E5:s | D5:q r:s D5:s C#5:s D5:s | E5:s D5:s C#5:s D5:s F5:s D5:s C#5:s D5:s | G5:s D5:s C#5:s D5:s A5:s D5:s C#5:s D5:s |
      Bb5:h~ | Bb5:s C5:s B4:s C5:s E5:s C5:s B4:s C5:s | F5:s C5:s B4:s C5:s G5:s C5:s B4:s C5:s | A5:h~ | A5:s D5:s E5:s F#5:s G5:s A5:s Bb5:s C6:s | D6:s C6:s Bb5:s A5:s G5:s F#5:s E5:s D5:s | G5:h~ |
      G5:s E5:s F5:s G5:s A5:s B5:s C#6:s D6:s | E6:s D6:s C#6:s B5:s A5:s G5:s F5:s E5:s | F5:s D6:s F5:s E5:s F5:s A5:s D6:s C6:s | B5:s G5:s C6:s G5:s D6:s G5:s B5:s G5:s | E5:s C6:s E5:s D5:s E5:s G5:s C6:s B5:s | A5:s F5:s B5:s F5:s C6:s F5:s A5:s F5:s | D5:s B5:s D5:s C5:s D5:s F5:s B5:s A5:s |
      G#5:s D5:s A5:s D5:s B5:s D5:s G#5:s D5:s | C5:s A5:s C5:s B4:s C5:s E5:s A5:s E5:s | F5:s A5:s D5:s C5:s D5:s F5:s A5:s B4:s | C5:e A5:e B4:e G#5:e | A5:q r:s A3:s G#3:s A3:s | B3:s A3:s G#3:s A3:s C#4:s A3:s G#3:s A3:s | D4:s A3:s G#3:s A3:s E4:s A3:s G#3:s A3:s |
      F4:s D4:s C#4:s D4:s F#4:s D4:s C#4:s D4:s | G4:s D4:s C#4:s D4:s A4:s D4:s C#4:s D4:s | Bb4:s G4:s F#4:s G4:s B4:s G4:s F#4:s G4:s | C5:s G4:s F#4:s G4:s D5:s G4:s F#4:s G4:s | Eb5:s C5:s B4:s C5:s E5:s C5:s B4:s C5:s | F5:s C5:s B4:s C5:s G5:s C5:s B4:s C5:s | Ab5:t Bb5:t C6:e Ab5:s F#5:t G5:t A5:e F#5:s |
      G5:s D5:s Bb4:s G4:s F#4:s G4:s Bb4:s D5:s | Eb5:t F5:t G5:e Eb5:s C#5:t D5:t E5:e C#5:s | D5:s A4:s F4:s D4:s C#4:s D4:s F4:s A4:s | Bb4:t C5:t D5:e Bb4:s G#4:t A4:t B4:e G#4:s | A4:s E4:s F#4:s G#4:s A4:s E4:s B4:s E4:s | C5:s G#4:s A4:s B4:s C5:s A4:s D5:s A4:s | G#4:s E4:s G#4:s B4:s E5:q~ |
      E5:s A4:s C5:s E5:s A5:q~ | A5:s A4:s D5:s F5:s A5:q~ | A5:e A4:e E4:e G#4:e | A3:e A4:e E5:q~ | E5:e D5:s C#5:s D5:e F5:e~ | F5:e B4:s C5:s D5:s B4:s C5:s A4:s | B4:s G4:s F#4:s G4:s B4:s G4:s D5:s B4:s |
      G5:e G4:e D5:q~ | D5:e C5:s B4:s C5:e E5:e~ | E5:e A4:s B4:s C5:s A4:s B4:s G#4:s | A4:s F4:s E4:s F4:s A4:s F4:s C5:s A4:s | F5:e F4:e C5:q~ | C5:e B4:s C5:s D5:e F4:e | E4:e D5:e C5:e E4:e |
      D4:s C5:s B4:s A4:s B4:s A4:s G#4:s F#4:s | G#4:e F5:e E5:e A5:e | C6:q B5:q~ | B5:s C6:s D6:s C6:s B5:s D6:s A5:s D6:s | G#5:s A5:s B5:s A5:s G#5:s B5:s F5:s B5:s | D5:s E5:s F5:s E5:s D5:s F5:s C5:s F5:s | B4:s C5:s D5:s C5:s B4:s D5:s A4:s D5:s |
      G#4:s D5:s E4:s F#4:s G#4:s A4:s B4:s C5:s | D5:s E5:s F#5:s G#5:s A5:s B5:s C6:s D6:s | E6:e A5:e B5:e G#5:e | A5:s G5:s F5:s E5:s D5:e D5:e | D5:s E5:s F5:e~ F5:s E5:s D5:s C5:s | B4:s C5:s D5:e~ D5:s C5:s B4:s A4:s | G#4:e E5:e C5:e B4:s A4:s | A4:q.
    `,
  },
  {
    slug: "paganini-caprice-24",
    title: "Caprice No. 24 (theme and variations 1–10)",
    composer: "Niccolò Paganini, Op. 1",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [2, 4],
    bpm: 60,
    level: "Advanced",
    source: "https://archive.org/details/24capriccipervio00paga",
    notes: `
    |: A4:e r:s A4:s A4:s C5:s B4:s A4:s | E5:e r:s E4:s E4:s G#4:s F#4:s E4:s | A4:e r:s A4:s A4:s C5:s B4:s A4:s | E5:q E4:e r:e :|
    A5:e r:s A5:s A5:s Bb5:s A5:s G5:s | F5:e r:s D5:s D5:s F5:s E5:s D5:s | G5:e r:s G5:s G5:s A5:s G5:s F5:s | E5:e r:s C5:s C5:s E5:s D5:s C5:s |
    F5:e r:s B4:s B4:s D5:s C5:s B4:s | E5:e r:s A4:s A4:s C5:s B4:s A4:s | F4:e r:s D#5:s E4:s E5:s D5:s B4:s | A4:q A3:e r:e |
    |: E6:e3 C6:e3 A5:e3 E5:e3 C5:e3 A4:e3 | B5:e3 G#5:e3 E5:e3 B4:e3 G#4:e3 E4:e3 | E6:e3 C6:e3 A5:e3 E5:e3 C5:e3 A4:e3 | E5:q E4:e r:e :|
    A6:e3 E6:e3 C#6:e3 A5:e3 E5:e3 C#5:e3 | A4:e3 D5:e3 F5:e3 A5:e3 D6:e3 F6:e3 | G6:e3 D6:e3 B5:e3 G5:e3 D5:e3 B4:e3 | G4:e3 C5:e3 E5:e3 G5:e3 C6:e3 E6:e3 |
    B5:e3 G#5:e3 F5:e3 D5:e3 B4:e3 G#4:e3 | A5:e3 E5:e3 C5:e3 A4:e3 E4:e3 C4:e3 | B4:e3 D5:e3 F5:e3 E4:e3 E5:e3 G#4:e3 | A4:q A3:e r:e |
    |: A4:s G#4:s A4:s G#4:s A4:s B4:s C5:s D5:s | E5:s D#5:s E5:s D#5:s E5:s D5:s C5:s B4:s | A4:s G#4:s A4:s G#4:s A4:s B4:s C5:s D5:s | E5:s D#5:s E5:s D#5:s E5:e E4:e :|
    A5:s G#5:s A5:s G#5:s A5:s G5:s F5:s E5:s | D5:s C#5:s D5:s C#5:s D5:s E5:s F5:s D5:s | G5:s F#5:s G5:s F#5:s G5:s F5:s E5:s D5:s | C5:s B4:s C5:s B4:s C5:s D5:s E5:s C5:s |
    F5:s E5:s F5:s E5:s F5:s D5:s C5:s B4:s | E5:s D#5:s E5:s D#5:s E5:s C5:s B4:s A4:s | B4:s A#4:s B4:s A#4:s B4:s F5:s E5:s G#4:s | A4:s G#4:s A4:s G#4:s A4:e r:e |
    |: C5:q. A4:e | G#4:e B4:e E5:q | C5:q. A4:e | B4:e D#5:e F5:e E5:e :|
    A5:q. C#5:e | D5:e E5:e F5:e F#5:e | G5:q. B4:e | C5:e D5:e D#5:e E5:e |
    F5:q. B4:e | E5:q. A4:e | B4:e F5:e E5:e G#4:e | B4:q A4:e r:e |
    |: A5:s A6:s G#6:s G6:s F#6:s F6:s E6:s D#6:s | F6:s E6:s D#6:s F6:s E6:s B5:s G#5:s E5:s | A5:s A6:s G#6:s G6:s F#6:s F6:s E6:s D#6:s | F6:s E6:s D#6:s F6:s E6:e E5:e :|
    A5:s A6:s G#6:s G6:s F#6:s F6:s E6:s D6:s | C#6:s E6:s A5:s C#6:s D6:s A5:s F5:s D5:s | G5:s G6:s F#6:s F6:s E6:s Eb6:s D6:s C6:s | B5:s D6:s G5:s B5:s C6:s G5:s E5:s C5:s |
    F5:s F6:s E6:s Eb6:s D6:s C#6:s C6:s B5:s | E5:s E6:s D#6:s D6:s C#6:s C6:s B5:s A5:s | F5:s E5:s Eb5:s D5:s C#5:s C5:s B4:s G#4:s | A4:s A6:s E6:s C6:s A5:s E5:s C5:s A4:s |
    |: A3:e F5:s F4:s E5:s E4:s A3:e | G#3:e D#6:s D#5:s E6:s E5:s G#3:e | A3:e F5:s F4:s E5:s E4:s A3:e | G#3:e D#6:s D#5:s E6:s E5:s r:e :|
    C#4:e Bb6:s Bb5:s A6:s A5:s C#4:e | D4:e E5:s E4:s F5:s F4:s C4:e | B3:e Ab6:s Ab5:s G6:s G5:s B3:e | C4:e D#5:s D#4:s E5:s E4:s C4:e |
    D4:e B5:s B4:s Bb5:s Bb4:s D4:e | E4:e G#5:s G#4:s A5:s A4:s F4:e | D4:e F6:s F5:s E6:s E5:s E4:e | A3:e C6:s C5:s A5:s A4:s r:e |
    |: E6:q. D6:s C6:s | B5:s A5:s G#5:s F5:s E5:s D5:s C5:s B4:s | C5:q. D5:s E5:s | D5:s C5:s B4:s A4:s G#4:q :|
    C#6:q. D6:s E6:s | F6:s G6:s A6:s B6:s C#7:s D7:s E7:s F7:s | B4:q. C5:s D5:s | E5:s F5:s G5:s A5:s B5:s C6:s D6:s E6:s |
    F6:q. E6:s D6:s | E6:q. D6:s C6:s | F5:e E5:s D5:s C5:s C5:s B4:s B4:s | A4:q A3:e r:e |
    |: E6:s3 F6:s3 E6:s3 C6:q A5:s3 B5:s3 A5:s3 | B5:s3 C6:s3 B5:s3 G#5:s3 A5:s3 G#5:s3 E5:s3 F5:s3 E5:s3 E4:e | E6:s3 F6:s3 E6:s3 C6:q A3:s3 B3:s3 A3:s3 | B3:s3 C4:s3 B3:s3 E4:s3 F4:s3 E4:s3 G#4:s3 A4:s3 G#4:s3 E4:e :|
    E6:s3 F6:s3 E6:s3 C#6:q A5:s3 B5:s3 A5:s3 | D6:s3 E6:s3 D6:s3 A4:s3 Bb4:s3 A4:s3 F4:s3 G4:s3 F4:s3 D4:s3 E4:s3 D4:s3 | D6:s3 E6:s3 D6:s3 B5:q G5:s3 A5:s3 G5:s3 | C6:s3 D6:s3 C6:s3 G4:s3 A4:s3 G4:s3 E4:s3 F4:s3 E4:s3 C4:s3 D4:s3 C4:s3 |
    D6:s3 E6:s3 D6:s3 F6:q D4:s3 E4:s3 D4:s3 | C6:s3 D6:s3 C6:s3 E6:q C4:s3 D4:s3 C4:s3 | D6:s3 E6:s3 D6:s3 B3:s3 C4:s3 B3:s3 B5:s3 C6:s3 B5:s3 G#3:s3 A3:s3 G#3:s3 | A3:s3 B3:s3 A3:s3 A5:s3 B5:s3 A5:s3 A3:e r:e |
    |: C5:e E5:e D5:e C5:e | E5:e B5:q E5:e | C5:e E5:e D5:e C5:e | E5:e A5:e G#5:e E5:e :|
    C#5:e D5:e E5:e C#5:e | D6:e E6:e F6:e D6:e | B4:e C5:e D5:e B4:e | E5:e F5:e G5:e E5:e |
    F5:e D5:e E5:e F5:e | E5:e D5:e C5:e C#5:e | D5:e A5:e A5:e G#5:e | A5:q A3:e r:e |
    |: C6:s A5:s E5:s C5:s A4:s E5:s C5:s A4:s | B5:s G#5:s E5:s D6:s B5:s E5:s G#5:s E5:s | C6:s A5:s E5:s C5:s A4:s E5:s C5:s A4:s | B5:s G#5:s E5:s E5:s B4:s G#4:s E4:e :|
    E6:s C#6:s A5:s E5:s C#5:s A4:s G4:s E4:s | F4:s D4:s D6:s A5:s F5:s D5:s F4:s D4:s | D6:s B5:s G5:s F5:s D5:s B4:s F4:s D4:s | E4:s C4:s C6:s G5:s E5:s C5:s E4:s C4:s |
    B5:s A5:s G#5:s F5:s E5:s D5:s C5:s B4:s | A4:s G4:s F4:s E4:s D4:s C4:s B3:s A3:s | F4:s D4:s A5:s F5:s G#4:s E4:s B5:s G#5:s | A5:s E5:s C5:s A4:s A3:e r:e |
    |: A6:q. E6:s C7:s | B6:s A6:s G#6:s F#6:s E6:s F#6:s G#6:s E6:s | A6:q A6:s B6:s C7:s D7:s | D#7:e. E7:s E6:q :|
    A6:q A6:s E7:s C#7:s A6:s | G6:s E6:s C#6:s A5:s G5:s F5:s E5:s D5:s | G6:q G6:s D7:s B6:s G6:s | F6:s D6:s B5:s G5:s F5:s E5:s D5:s C5:s |
    F6:q F6:s D6:s B5:s A5:s | G#5:s E5:s D5:s B4:s C5:s E5:s A5:s G5:s | F5:s D6:s B5:s A5:s G#5:s B6:s G#6:s E6:s | A6:q A5:e r:e |
    `,
  },
  {
    slug: "away-in-a-manger",
    part: "Violin 1",
    title: "Away in a Manger",
    composer: "James R. Murray",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 92,
    pickup: 1,
    level: "Beginner",
    notes: `
      D5 | D5:q. C5:e B4 | B4 A4 G4 | G4 F#4 E4 | D4:h D4 | D4:q. E4:e D4 | D4 A4 F#4 | E4 D4 G4 | B4:h D5 |
      D5:q. C5:e B4 | B4 A4 G4 | G4 F#4 E4 | D4:h D4 | C5:q. B4:e A4 | B4 A4 G4 | A4 E4 F#4 | G4:h
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          G4 | G4:q. A4:e G4 | G4 D4 D4 | E4 D4 C4 | B3:h B3 | C4:q. C4:e C4 | C4 C4 C4 | C4 B3 D4 | G4:h G4 | G4:q. A4:e G4 | G4 D4 D4 | E4 D4 C4 | B3:h D4 | F#4:q. G4:e F#4 | G4 D4 D4 | E4 C4 D4 | D4:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          B3 | B3:q. E4:e D4 | D4 C4 B3 | C4 G3 G3 | G3:h G3 | F#3:q. F#3:e F#3 | F#3 F#3 A3 | G3 G3 B3 | D4:h B3 | B3:q. E4:e D4 | D4 C4 B3 | C4 G3 G3 | G3:h G3 | A3:q. D4:e D4 | D4 C4 B3 | A3 A3 C4 | B3:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G3 | G3:q. G3:e G3 | G3 G3 G3 | C3 C3 C3 | G2:h G2 | D3:q. D3:e D3 | D3 D3 D3 | G3 G3 G3 | G3:h G3 | G3:q. G3:e G3 | G3 G3 G3 | C3 C3 C3 | G2:h B2 | D3:q. D3:e D3 | G3 G3 G3 | C3 A2 D3 | G3:h
        `,
      },
    ],
  },
  {
    slug: "bridal-chorus",
    title: "Bridal Chorus",
    composer: "Richard Wagner",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 69,
    level: "Beginner",
    notes: `
      D4 G4:e. G4:s | G4:h | D4 A4:e. F#4:s | G4:h | D4 G4:e. C5:s | C5 B4:e. A4:s | G4 F#4:e. G4:s | A4:h |
      D4 G4:e. G4:s | G4:h | D4 A4:e. F#4:s | G4:h | D4 G4:e. B4:s | D5 B4:e. G4:s | E4 A4:e. B4:s | G4:h
    `,
  },
  {
    slug: "camptown-races",
    title: "Camptown Races",
    composer: "Stephen Foster",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 112,
    level: "Beginner",
    notes: `
      A4 A4 F#4 A4 | B4 A4 F#4:h | F#4 E4:h r | F#4 E4:h r | A4 A4 F#4 A4 | B4 A4 F#4:h | E4:h F#4 E4 | D4:w |
      D4:q. D4:e F#4 A4 | D5:w | B4:q. B4:e D5 B4 | A4:w | A4 A4 F#4:e F#4:e A4:e A4:e | B4 A4 F#4:h | E4 F#4:e G4:e F#4 E4:e E4:e | D4:w
    `,
  },
  {
    slug: "good-king-wenceslas",
    part: "Violin 1",
    title: "Good King Wenceslas",
    composer: "Traditional (Piae Cantiones, 1582)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 108,
    level: "Beginner",
    notes: `
      G4 G4 G4 A4 | G4 G4 D4:h | E4 D4 E4 F#4 | G4:h G4:h | G4 G4 G4 A4 | G4 G4 D4:h | E4 D4 E4 F#4 | G4:h G4:h |
      D5 C5 B4 A4 | B4 A4 G4:h | E4 D4 E4 F#4 | G4:h G4:h | D4 D4 E4 F#4 | G4 G4 A4:h | D5 C5 B4 A4 | G4:h C5:h | G4:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          D4 D4 E4 D4 | D4 E4 A3:h | C4 D4 C4 C4 | D4:h D4:h |
          D4 D4 E4 D4 | D4 E4 A3:h | C4 D4 C4 C4 | D4:h D4:h |
          G4 G4 G4 F#4 | G4 F#4 E4:h | G3 D4 C4 C4 | D4:h D4:h |
          D4 D4 C4 C4 | B3 B3 D4:h | D4 G4 G4 F#4 | G4:h E4:h |
          D4:w
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          B3 B3 B3 A3 | B3 C4 F#3:h | G3 G3 G3 A3 | B3:h B3:h |
          B3 B3 B3 A3 | B3 C4 F#3:h | G3 G3 G3 A3 | B3:h B3:h |
          D4 E4 D4 D4 | D4 D4 B3:h | C4 G3 G3 A3 | B3:h B3:h |
          G3 G3 G3 A3 | G3 G3 F#3:h | G3 E4 D4 D4 | B3:h C4:h |
          B3:w
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G3 G3 E3 F#3 | G3 C3 D3:h | C3 B2 C3 A2 | G2:h G2:h |
          G3 G3 E3 F#3 | G3 C3 D3:h | C3 B2 C3 A2 | G2:h G2:h |
          B2 C3 D3 D3 | G3 D3 E3:h | C3 B2 C3 A2 | G2:h G2:h |
          B2 B2 C3 A2 | E3 E3 D3:h | B2 C3 D3 D3 | E3:h C3:h |
          G3:w
        `,
      },
    ],
  },
  {
    slug: "happy-birthday-to-you",
    title: "Happy Birthday to You",
    composer: "Patty and Mildred J. Hill",
    genre: "folk",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 100,
    pickup: 1,
    level: "Beginner",
    notes: `
      D4:e. D4:s | E4 D4 G4 | F#4:h D4:e. D4:s | E4 D4 A4 | G4:h D4:e. D4:s | D5 B4 G4 | F#4 E4 C5:e. C5:s | B4 G4 A4 | G4:h
    `,
  },
  {
    slug: "jingle-bells",
    title: "Jingle Bells",
    composer: "James Lord Pierpont",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 120,
    level: "Beginner",
    notes: `
      D4 B4 A4 G4 | D4:h. D4:e D4:e | D4 B4 A4 G4 | E4:h. E4 | E4 C5 B4 A4 | F#4:h. r | D5 D5 C5 A4 | B4:h. r |
      D4 B4 A4 G4 | D4:h. r | D4 B4 A4 G4 | E4:h. E4 | E4 C5 B4 A4 | D5 D5 D5 D5 | E5 D5 C5 A4 | G4:h. r |
      B4 B4 B4:h | B4 B4 B4:h | B4 D5 G4:q. A4:e | B4:w | C5 C5 C5:q. C5:e | C5 B4 B4 B4:e B4:e | B4 A4 A4 B4 | A4:h D5:h |
      B4 B4 B4:h | B4 B4 B4:h | B4 D5 G4:q. A4:e | B4:w | C5 C5 C5:q. C5:e | C5 B4 B4 B4:e B4:e | D5 D5 C5 A4 | G4:w
    `,
  },
  {
    slug: "oh-susanna",
    title: "Oh! Susanna",
    composer: "Stephen Foster",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 112,
    pickup: 1,
    level: "Beginner",
    notes: `
      D4:e E4:e |: F#4 A4 A4:q. B4:e | A4 F#4 D4:q. E4:e | F#4 F#4 E4 D4 | E4:h. D4:e E4:e | F#4 A4 A4:q. B4:e | A4 F#4 D4:q. E4:e | F#4 F#4 E4 E4 | [1 D4:h. D4:e E4:e :| [2 D4:h. r |
      G4:h G4:h | B4 B4:h B4 | A4 A4 F#4 D4 | E4:h. D4:e E4:e | F#4 A4 A4:q. B4:e | A4 F#4 D4:q. E4:e | F#4 F#4 E4 E4 | D4:h.
    `,
  },
  {
    slug: "sakura-sakura",
    title: "Sakura Sakura",
    composer: "Traditional (Japanese)",
    genre: "folk",
    key: "A minor",
    fifths: 0,
    time: [4, 4],
    bpm: 80,
    level: "Beginner",
    notes: `
      A4 A4 B4:h | A4 A4 B4:h | A4 B4 C5 B4 | A4 B4:e A4:e F4:h | E4 C4 E4 F4 | E4 E4:e C4:e B3:h |
      A4 B4 C5 B4 | A4 B4:e A4:e F4:h | E4 C4 E4 F4 | E4 E4:e C4:e B3:h | A4 A4 B4:h | A4 A4 B4:h | E4 F4 B4:e A4:e F4 | E4:w
    `,
  },
  {
    slug: "silent-night",
    part: "Violin 1",
    title: "Silent Night",
    composer: "Franz Xaver Gruber",
    genre: "holiday",
    key: "C major",
    fifths: 0,
    time: [3, 4],
    bpm: 88,
    level: "Beginner",
    notes: `
      G4:q. A4:e G4 | E4:h. | G4:q. A4:e G4 | E4:h. | D5:h D5 | B4:h. | C5:h C5 | G4:h. |
      A4:h A4 | C5:q. B4:e A4 | G4:q. A4:e G4 | E4:h. | A4:h A4 | C5:q. B4:e A4 | G4:q. A4:e G4 | E4:h. |
      D5:h D5 | F5:q. D5:e B4 | C5:h. | E5:h. | C5 G4 E4 | G4:q. F4:e D4 | C4:h.~ | C4:h.
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          E4:q. F4:e E4 | C4:h. | E4:q. F4:e E4 | C4:h. |
          F4:h F4 | D4:h. | E4:h E4 | E4:h. |
          F4:h F4 | A4:q. G4:e F4 | E4:q. F4:e E4 | C4:h. |
          F4:h F4 | A4:q. G4:e F4 | E4:q. F4:e E4 | C4:h. |
          F4:h F4 | B4:q. F4:e D4 | E4:h. | G4:h. |
          E4:q. G4:e C4 | E4:q. D4:e B3 | C4:h.~ | C4:h.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          C4:h C4 | G3:h. | C4:h C4 | G3:h. |
          B3:h B3 | G3:h. | G3:h G3 | C4:h. |
          C4:h C4 | A3:q. B3:e C4 | C4:q. C4:e C4 | G3:h. |
          C4:h C4 | A3:q. B3:e C4 | C4:q. C4:e C4 | G3:h. |
          B3:h B3 | D4:q. B3:e G3 | G3:h. | C4:h. |
          C4:h G3 | G3:q. G3:e F3 | E3:h.~ | E3:h.
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          C3:h C3 | C3:h. | C3:h C3 | C3:h. |
          G3:h G3 | G3:h. | C3:h C3 | C3:h. |
          F3:h F3 | F3:q. F3:e F3 | C3:q. C3:e C3 | C3:h. |
          F3:h F3 | F3:q. F3:e F3 | C3:q. C3:e C3 | C3:h. |
          G3:h G3 | G3:q. G3:e G3 | C3:h.~ | C3:h. |
          G3:h G3 | G2:q. G2:e G2 | C3:h.~ | C3:h.
        `,
      },
    ],
  },
  {
    slug: "angels-we-have-heard-on-high",
    title: "Angels We Have Heard on High",
    composer: "Traditional (French carol)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 104,
    level: "Easy",
    notes: `
      B4 B4 B4 D5 | D5:q. C5:e B4:h | B4 A4 B4 D5 | B4:q. A4:e G4:h | B4 B4 B4 D5 | D5:q. C5:e B4:h | B4 A4 B4 D5 | B4:q. A4:e G4:h |
      D5:h E5:e D5:e C5:e B4:e | C5:h D5:e C5:e B4:e A4:e | B4:h C5:e B4:e A4:e G4:e | A4:q. D4:e D4:h | G4 A4 B4 C5 | B4:h A4:h |
      D5:h E5:e D5:e C5:e B4:e | C5:h D5:e C5:e B4:e A4:e | B4:h C5:e B4:e A4:e G4:e | A4:q. D4:e D4:h | G4 A4 B4 C5 | B4:h A4:h | G4:w
    `,
  },
  {
    slug: "deck-the-halls",
    title: "Deck the Halls",
    composer: "Traditional (Welsh carol)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 108,
    level: "Easy",
    notes: `
      D5:q. C5:e B4 A4 | G4 A4 B4 G4 | A4:e B4:e C5:e A4:e B4:q. A4:e | G4 F#4 G4:h |
      D5:q. C5:e B4 A4 | G4 A4 B4 G4 | A4:e B4:e C5:e A4:e B4:q. A4:e | G4 F#4 G4:h |
      A4:q. B4:e C5 A4 | B4:q. C5:e D5 A4 | B4:e C#5:e D5 E5:e F#5:e G5 | F#5 E5 D5:h |
      D5:q. C5:e B4 A4 | G4 A4 B4 G4 | E5:e F#5:e G5:e E5:e D5:q. C5:e | B4 A4 G4:h
    `,
  },
  {
    slug: "god-rest-ye-merry-gentlemen",
    title: "God Rest Ye Merry, Gentlemen",
    composer: "Traditional (English carol)",
    genre: "holiday",
    key: "E minor",
    fifths: 1,
    time: [4, 4],
    bpm: 108,
    pickup: 1,
    level: "Easy",
    notes: `
      E4 | E4 B4 B4 A4 | G4 F#4 E4 D4 | E4 F#4 G4 A4 | B4:h. E4 | E4 B4 B4 A4 | G4 F#4 E4 D4 | E4 F#4 G4 A4 | B4:h. B4 |
      C5 A4 B4 C5 | D5 E5 B4 A4 | G4 E4 F#4 G4 | A4:h G4 A4 | B4:h C5 B4 | B4 A4 G4 F#4 | E4:h G4:e F#4:e E4 |
      A4:h G4 A4 | B4 C5 D5 E5 | B4 A4 G4 F#4 | E4:h.
    `,
  },
  {
    slug: "hark-the-herald-angels-sing",
    title: "Hark! The Herald Angels Sing",
    composer: "Felix Mendelssohn",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 100,
    level: "Easy",
    notes: `
      D4 G4 G4:q. F#4:e | G4 B4 B4 A4 | D5 D5 D5:q. C5:e | B4 A4 B4:h |
      D4 G4 G4:q. F#4:e | G4 B4 B4 A4 | D5 A4 A4:q. F#4:e | F#4 E4 D4:h |
      D5 D5 D5 G4 | C5 B4 B4 A4 | D5 D5 D5 G4 | C5 B4 B4 A4 |
      E5 E5 E5 D5 | C5 B4 C5:h | A4 B4:e C5:e D5:q. G4:e | G4 A4 B4:h |
      E5:q. E5:e E5 D5 | C5 B4 C5:h | A4 B4:e C5:e D5:q. G4:e | G4 A4 G4:h
    `,
  },
  {
    slug: "joy-to-the-world",
    part: "Violin 1",
    title: "Joy to the World",
    composer: "Lowell Mason (attr. Handel)",
    genre: "holiday",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 100,
    level: "Easy",
    notes: `
      D5:h C#5:q. B4:e | A4:h. G4 | F#4:h E4:h | D4:h. A4 | B4:h. B4 | C#5:h. C#5 | D5:h. D5 |
      D5 C#5 B4 A4 | A4:q. G4:e F#4 D5 | D5 C#5 B4 A4 | A4:q. G4:e F#4 F#4 |
      F#4 F#4 F#4 F#4:e G4:e | A4:h. G4:e F#4:e | E4 E4 E4 E4:e F#4:e | G4:h. F#4:e E4:e |
      D4 D5:h B4 | A4:q. G4:e F#4 G4 | F#4:h E4:h | D4:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          F#4:h A4:q. G4:e | F#4:h. E4 | D4:h C#4:h | D4:h. A4 |
          G4:h. G4 | E4:h. E4 | F#4:h. F#4 | F#4 A4 G4 F#4 |
          F#4:q. E4:e F#4 F#4 | F#4 A4 G4 F#4 | F#4:q. E4:e D4 D4 | D4 D4 D4 D4:e E4:e |
          F#4:h. E4:e D4:e | C#4 C#4 C#4 C#4:e D4:e | E4:h. D4:e C#4:e | D4 F#4:h G4 |
          F#4:q. E4:e D4 E4 | D4:h C#4:h | D4:w
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          D4:h D4:q. D4:e | D4:h. B3 | A3:h. A3 | F#3:h. D4 |
          D4:h. D4 | A3:h. A3 | A3:h. A3 | A3:h D4:h |
          D4:h A3 A3 | A3:h D4:h | D4:h A3 r | r:h. A3 |
          A3 A3 A3 A3 | A3:w | A3 A3 A3 A3 | F#3 A3:h D4 |
          D4:h. B3 | A3:h A3 G3 | F#3:w
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          D3:h D3:q. D3:e | D3:h. G2 | A2:w | D3:h. F#3 |
          G3:h. G3 | A3:h. A3 | D3:h. D3 | D3:h D3:h |
          D3:h. D3 | D3:h D3:h | D3:h. r | r:h. D3 |
          D3 D3 D3 D3 | A3:h. A2~ | A2:h A2 A2 | D3:h. D3 |
          D3:h. G2 | A2:h A2:h | D3:w
        `,
      },
    ],
  },
  {
    slug: "londonderry-air",
    title: "Londonderry Air",
    composer: "Traditional (Irish air)",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 69,
    pickup: 1.5,
    level: "Easy",
    notes: `
      C#4:e D4:e E4:e | F#4:q. E4:e F#4:e B4:e A4:e F#4:e | E4:e D4:e B3:q. D4:e F#4:e G4:e | A4:q. B4:e A4:e F#4:e D4:e F#4:e | E4:h~ E4:e C#4:e D4:e E4:e |
      F#4:q. E4:e F#4:e B4:e A4:e F#4:e | E4:e D4:e B3:q. C#4:e D4:e E4:e | F#4:q. G4:e F#4:e E4:e D4:e B3:e | D4:h~ D4:e A4:e B4:e C#5:e |
      D5:q. C#5:e C#5:e B4:e A4:e B4:e | A4:e F#4:e D4:q. A4:e B4:e C#5:e | D5:q. C#5:e C#5:e B4:e A4:e F#4:e | E4:h~ E4:e A4:e A4:e A4:e |
      F#5:q. E5:e E5:e D5:e B4:e D5:e | A4:e F#4:e D4:q. C#4:e D4:e E4:e | F#4:q. B4:e A4:e F#4:e E4:e D4:e | B3 D4:e D4
    `,
  },
  {
    slug: "o-christmas-tree",
    title: "O Christmas Tree",
    composer: "Traditional (German)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 96,
    pickup: 0.5,
    level: "Easy",
    notes: `
      D4:e | G4:e. G4:s G4:q. A4:e | B4:e. B4:s B4:q. B4:e | A4:e B4:e C5 F#4 | A4 G4:q. D4:e | G4:e. G4:s G4:q. A4:e | B4:e. B4:s B4:q. B4:e | A4:e B4:e C5 F#4 | A4 G4:q. D5:e |
      D5:e B4:e E5:q. D5:e | D5:e. C5:s C5:q. C5:e | C5:e A4:e D5:q. C5:e | C5:e. B4:s B4:q. D4:e | G4:e. G4:s G4:q. A4:e | B4:e. B4:s B4:q. B4:e | A4:e B4:e C5 F#4 | A4 G4:q.
    `,
  },
  {
    slug: "o-come-all-ye-faithful",
    part: "Violin 1",
    title: "O Come, All Ye Faithful",
    composer: "John Francis Wade (attr.)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 96,
    pickup: 1,
    level: "Easy",
    notes: `
      G4 | G4:h D4 G4 | A4:h D4:h | B4 A4 B4 C5 | B4:h A4 G4 | G4:h F#4 E4 | F#4 G4 A4 B4 | F#4:h E4:q. D4:e | D4:h. D5 |
      D5:h C5 B4 | C5:h B4:h | A4 B4 G4 A4 | F#4:q. E4:e D4 G4 | G4 F#4 G4 A4 | G4:h D4 B4 |
      B4 A4 B4 C5 | B4:h A4 B4 | C5 B4 A4 G4 | F#4:h G4 C5 | B4:h A4:q. G4:e | G4:h.
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          D4 | D4:h D4 B3 | D4:h D4:h | D4 D4 D4 E4 | D4:h D4 B3 | B3 C#4 D4 C#4 | D4 D4 D4 D4 | D4:h C#4:q. D4:e | D4:w | D4:h E4:e F#4:e G4 | E4 F#4 G4:h | D4 D4 E4 E4 | D4:h D4 G4 | G4 F#4 G4 A4 | G4:h D4 D4 | D4 D4 D4 F#4 | G4:h F#4 G4 | E4:e F#4:e G4 D4 C#4 | D4:h D4 E4 | D4:h D4:q. B3:e | B3:h.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          B3 | B3:h G3 G3 | F#3:h A3:h | G3 A3 G3 G3 | G3:h F#3 G3 | G3:h A3 A3 | D3 B3 F#3 E3 | A3:h G3:q. F#3:e | F#3:w | B3:h C4 D4 | C4:h D4:h | D4 G3 B3 C4 | A3:q. G3:e F#3 r | r:w | r:w | r:w | r:h r D4 | C4 D4 A3 A3 | A3:h G3:h | G3:h F#3:q. G3:e | G3:h.
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G2 | G2:h B2 G2 | D3:h F#3:h | G3 F#3 G3 C3 | D3:h D3 E3 | E3:h D3 A2 | A2 G2 F#2 G2 | A2:h A2:q. D3:e | D3:w | B3:h A3 G3 | A3:h G3:h | F#3 G3 E3 C3 | D3:h D3 r | r:w | r:w | r:w | r:h r G3 | A3 G3 F#3 E3 | D3 C3 B2 C3 | D3:h D3:q. G2:e | G2:h.
        `,
      },
    ],
  },
  {
    slug: "o-little-town-of-bethlehem",
    part: "Violin 1",
    title: "O Little Town of Bethlehem",
    composer: "Lewis H. Redner",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 92,
    pickup: 1,
    level: "Easy",
    notes: `
      B4 | B4 B4 A#4 B4 | D5 C5 E4 A4 | G4 F#4:e G4:e A4 D4 | B4:h. B4 | B4 B4 E5 D5 | D5 C5 E4 A4 | G4 F#4:e G4:e B4:q. A4:e | G4:h. B4 |
      B4 B4 A4 G4 | F#4:h F#4 F#4 | E4 F#4 G4 A4 | B4:h. B4 | B4 B4 A#4 B4 | D5 C5 E4 E5 | D5 G4 B4:q. A4:e | G4:h.
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          D4 | D4 D4 C#4 D4 | F4 E4 C4 E4 | D4 D4 D4 D4 | D4:h. D4 | D4 G4 G#4 G#4 | A4 E4 C4 E4 | D4 D4 F#4:q. F#4:e | G4:h. G4 | G4 G4 F#4 E4 | Eb4:h Eb4 Eb4 | E4 F#4 G4 E4 | F#4:h. G4 | D4 D4 C#4 D4 | E4 E4 C4 E4:e F#4:e | G4 C#4 D4:q. C4:e | B3:h.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G3 | G3 G3 G3 G3 | G#3 A3 A3 C4 | B3 A3:e B3:e C4 C4 | B3:h. G3 | G3 B3 B3 E4 | E4 E4 E4 C4 | B3 A#3:e B3:e D4:q. C4:e | B3:h. D4 | D4 B3 C4 C#4 | Eb4:h Eb4 B3 | E3 F#3 G3 E4 | Eb4:h. D4 | D4 B3 G3 G3 | G#3 A3 A3 C4 | B3 A3:e G3:e G3:q. F#3:e | G3:h.
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          G3 | G3 G3 G3 G3 | C3 C3 C3 C3 | D3 D3 D3 D3 | G3:h. G3 | G3 F3 E3 E3 | A3 A3 A2 C3 | D3:q. D3:e D3:q. D3:e | G3:h. G3 | G3 G3 A3 A#3 | B3:h B3 B2 | E3 F#3 G3 C4 | B3:h. G3 | G3 G3 G3 G3 | C3 C3 C3 C3 | D3 E3 D3:q. D3:e | G2:h.
        `,
      },
    ],
  },
  {
    slug: "skye-boat-song",
    title: "Skye Boat Song",
    composer: "Traditional (Scottish air)",
    genre: "folk",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 132,
    level: "Easy",
    notes: `
      D4:e. E4:s D4:e G4 G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4 E4:e | D4:h. | D4:e. E4:s D4:e G4 G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4 E4:e | G4:h. |
      B4:e. G4:s B4:e B4:q. | A4:e. E4:s A4:e A4:q. | G4:e. E4:s G4:e G4 G4:e | E4:h. | B4:e. G4:s B4:e B4:q. | A4:e. E4:s A4:e A4:q. | G4:e. E4:s G4:e G4 G4:e | E4:h. |
      D4:e. E4:s D4:e G4 G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4 E4:e | D4:h. | D4:e. E4:s D4:e G4 G4:e | A4:e. B4:s A4:e D5:q. | B4:e. A4:s B4:e E4 E4:e | G4:h.
    `,
  },
  {
    slug: "the-first-noel",
    part: "Violin 1",
    title: "The First Noel",
    composer: "Traditional (English carol)",
    genre: "holiday",
    key: "D major",
    fifths: 2,
    time: [3, 4],
    bpm: 96,
    pickup: 1,
    level: "Easy",
    notes: `
      F#4:e E4:e |: D4:q. E4:e F#4:e G4:e | A4:h B4:e C#5:e | D5 C#5 B4 | A4:h B4:e C#5:e | D5 C#5 B4 | A4 B4 C#5 | D5 A4 G4 | F#4:h F#4:e E4:e :|
      D4:q. E4:e F#4:e G4:e | A4:h D5:e C#5:e | B4:h B4 | A4:h. | D5 C#5 B4 | A4 B4 C#5 | D5 A4 G4 | F#4:h
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          D4 |: A3:h D4 | E4:h E4 | A4 A4 G4 | F#4:h D4:e E4:e | A4 F#4 G4 | A4 D4 G4 | F#4 F#4 E4 | D4:h C#4 :|
          A3:h D4 | C#4:h F#4 | G4:h G4 | F#4:h A4 | F#4 F#4 G4 | F#4:h G4 | F#4:h E4 | D4:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          A3:e G3:e |: F#3:h D4 | C#4:h B3 | A3 A3 B3:e C#4:e | D4:h B3:e A3:e | A3 A3 C#4 | D4 B3 G3 | A3 D4 A3 | A3:h A3:e G3:e :|
          F#3:h B3 | A3:h A3 | B3:q. C#4:e D4:e E4:e | F#4:h E4 | D4 D4 D4 | D4:h G3 | A3:h. | A3:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          D3 |: D3:h B2 | A2 A3 G3 | F#3 F#3 G3 | D3:h G3:e G3:e | F#3 D3 E3 | F#3 G3 E3 | F#3:e G3:e A3 A3 | D3:h A2 :|
          D3:h B2 | F#3:h D3 | G3:q. A3:e B3:e C#4:e | D4:h C#4 | B3 A3 G3 | D4 D3 E3 | F#3:e G3:e A3 A2 | D3:h
        `,
      },
    ],
  },
  {
    slug: "we-three-kings",
    title: "We Three Kings",
    composer: "John Henry Hopkins Jr.",
    genre: "holiday",
    key: "E minor",
    fifths: 1,
    time: [3, 4],
    bpm: 138,
    level: "Easy",
    notes: `
      B4:h A4 | G4:h E4 | F#4 G4 F#4 | E4:h. | B4:h A4 | G4:h E4 | F#4 G4 F#4 | E4:h. |
      G4:h G4 | A4:h A4 | B4:h B4 | D5 C5 B4 | A4 B4 A4 | G4:h F#4 | E4:h. | F#4:h. | A4:h. |
      G4:h G4 | G4:h D4 | G4:h E4 | G4:h. | G4:h G4 | G4:h D4 | G4:h E4 | G4:h. |
      G4:h G4 | A4:h B4 | C5:h B4 | A4:h B4 | G4:h G4 | G4:h D4 | G4:h E4 | G4:h.
    `,
  },
  {
    slug: "we-wish-you-a-merry-christmas",
    title: "We Wish You a Merry Christmas",
    composer: "Traditional (English carol)",
    genre: "holiday",
    key: "G major",
    fifths: 1,
    time: [3, 4],
    bpm: 132,
    pickup: 1,
    level: "Easy",
    notes: `
      D4 | G4 G4:e A4:e G4:e F#4:e | E4 E4 E4 | A4 A4:e B4:e A4:e G4:e | F#4 D4 D4 | B4 B4:e C5:e B4:e A4:e | G4 E4 D4:e D4:e | E4 A4 F#4 | G4:h D4 |
      G4 G4 G4 | F#4:h F#4 | G4 F#4 E4 | D4:h A4 | B4 A4 G4 | D5 D4 D4:e D4:e | E4 A4 F#4 | G4:h
    `,
  },
  {
    slug: "grieg-aases-death",
    title: "Åse's Death (Peer Gynt Suite No. 1)",
    composer: "Edvard Grieg, Op. 46 No. 2",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [4, 4],
    bpm: 50,
    level: "Easy",
    source: "https://www.mutopiaproject.org/ftp/GriegE/O46/02-lamortdase-strings/02-lamortdase-strings-lys/violiniI.ly",
    notes: `
      F#4 B4 C#5:h | F#4 B4 C#5:h | D5 C#5 B4 C#5:e D5:e | E5 D5 C#5:q. r:e | F#4 B4 C#5:h |
      F#4 B4 C#5:h | E5 D5 C#5 D5:e E5:e | A#4 B4:h r | C#5 F#5 G#5:h | C#5 F#5 G#5:h |
      A5 G#5 F#5 G#5:e A5:e | B5 A5 G#5:q. r:e | C#5 F#5 G#5:h | C#5 F#5 G#5:h | B5 A5 G#5 A5:e B5:e |
      E#5 F#5:h~ F#5:e r:e | F#5 B5 C#6:h | F#5 B5 C#6:h | D6 C#6 B5 C#6:e D6:e | E6 D6 C#6:q. r:e |
      F#5 B5 C#6:h | F#5 B5 C#6:h | E6 D6 C#6 D6:e E6:e | A#5 B5:h r | B5 Bb5 A5:h | B5 Bb5 A5:h |
      B5 Bb5 A5:h~ | A5 G5 F#5:q. r:e | E5 Eb5 D5:h | E5 Eb5 D5:h | E5 Eb5 D5:h~ | D5 C#5 B4:q. r:e |
      B4 Bb4 A4:h | B4 Bb4 A4:h | B4 Bb4 A4:h~ | A4 G4 F#4:q. r:e | E4 Eb4 D4:h | E4 Eb4 D4:h |
      E4 Eb4 D4:h~ | D4 C#4 B3:q. r:e | D4 C#4 B3:q. r:e | D4:h C#4:h | B3:h B3:e r:e r |
      B3:h~ B3:e r:e r | B3:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          F#4:h F#4:h | F#4:h F#4:h | D4 C#4 B3 C#4:e D4:e | E4 D4 C#4:q. r:e |
          F#4:h E#4:h | F#4:h E#4:h | E4 D4 C#4 D4:e E4:e | A#3 B3:h r |
          C#5:h C#5:h | C#5:h C#5:h | A4 G#4 F#4 G#4:e A4:e | B4 A4 G#4:q. r:e |
          C#5:h B#4:h | C#5:h B#4:h | B4 A4 G#4 A4:e B4:e | E#4 F#4:h~ F#4:e r:e |
          F#5:h F#5:h | F#5:h F#5:h | D5 C#5 B4 C#5:e D5:e | E5 D5 C#5:q. r:e |
          F#5 F#5 E#5:h | F#5 F#5 E#5:h | E5 D5 C#5 D5:e E5:e | A#4 B4:h r |
          E#5:h F#5:h | E#5:h F#5:h | E#5:h F#5:h | E#5:h C#5:q. r:e |
          A#4:h B4:h | A#4:h B4:h | A#4:h B4:h | A#4:h F#4:q. r:e |
          E#4:h F#4:h | E#4:h F#4:h | E#4:h F#4:h | E#4:h C#4:q. r:e |
          A#3:h B3:h | A#3:h B3:h | A#3:h B3:h | A#3:h B3:q. r:e |
          A#3:h B3:q. r:e | A#3:w | B3:h~ B3:e r:e r | B3:h~ B3:e r:e r |
          B3:w
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          B3:h A#3:h | B3:h A#3:h | B3:h B3:h | B3:h A#3:q. r:e |
          B3:h~ B3:h | B3:h~ B3:h | B3:h A#3 B3:e C#4:e | F#4~ F#4:h r |
          F#4:h E#4:h | F#4:h E#4:h | F#4:h F#4:h | F#4:h E#4:q. r:e |
          F#4:h F#4:h | F#4:h F#4:h | F#4:h E#4 F#4:e G#4:e | C#5 C#5:h~ C#5:e r:e |
          B4:h A#4:h | B4:h A#4:h | B4:h B4:h | B4:h A#4:q. r:e |
          B4 B4 B4:h | B4 B4 B4:h | B4 B4 A#4 B4:e C#5:e | F#4 F#4:h r |
          B4 C#5 D5:h | B4 C#5 D5:h | B4 C#5 D5 C#5:e C5:e | B4:h A#4:q. r:e |
          E4 F#4 G4:h | E4 F#4 G4:h | E4 F#4 G4 F#4:e F4:e | E4:h D4:q. r:e |
          B3 C#4 D4:h | B3 C#4 D4:h | B3 C#4 D4 C#4:e C4:e | B3:h A#3:q. r:e |
          E3 F#3 G3:h | E3 F#3 G3:h | E3 F#3 G3 F#3:e F3:e | E3:h D3:q. r:e |
          E3:h D3:q. r:e | E3:w | D3:h~ D3:e r:e r | D3:h~ D3:e r:e r |
          D3:w
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          D3 F#3 C#3:h | D3 F#3 C#3:h | D3 E3:e F#3:e G3 F#3 | E3 F#3:e G#3:e C#3:q. r:e |
          D3 F#3 C#3:h | D3 F#3 C#3:h | E3 F#3:e G#3:e A#3 G#3:e G3:e | F#3:e E3:e D3:h r |
          A3 C#4 G#3:h | A3 C#4 G#3:h | A3 B3:e C#4:e D4 C#4 | B3 C#4:e D#4:e G#3:q. r:e |
          A3 C#4 G#3:h | A3 C#4 G#3:h | B3 C#4:e D#4:e E#4 D#4:e D4:e | C#4:e B3:e A3:h~ A3:e r:e |
          B2 D3 C#3:h | B2 D3 C#3:h | B2 C#3:e D3:e E3 D3 | C#3 D3:e E3:e C#3:q. r:e |
          B2 D3 C#3:h | B2 D3 C#3:h | C#3 D3:e E3:e F#3 E3 | D3:e C#3:e B2:h r |
          G4:h D4:h | G4:h D4:h | G4:h B3:h | C#4:h F#4:q. r:e |
          C4:h G3:h | C4:h G3:h | C4:h G3:h | F#3:h B3:q. r:e |
          G3:h D3:h | G3:h D3:h | G3:h D3:h | C#3:h F#3:q. r:e |
          C3:h G2:h | C3:h G2:h | C3:h G2:h | F#2:h~ F#2:q. r:e |
          F#2:h~ F#2:q. r:e | F#2:w~ | F#2:h~ F#2:e r:e r | F#2:h~ F#2:e r:e r |
          F#2:w
        `,
      },
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          B2 D3 F#3:h | B2 D3 F#3:h | B2 C#3:e D3:e E3 D3 | C#3 D3:e E3:e F#3:q. r:e |
          B2 D3 G3:h | B2 D3 G3:h | C#3 D3:e E3:e F#3 E3 | D3:e C#3:e B2:h r |
          F#3 A3 C#4:h | F#3 A3 C#4:h | F#3 G#3:e A3:e B3 A3 | G#3 A3:e B3:e C#4:q. r:e |
          F#3 A3 D4:h | F#3 A3 D4:h | G#3 A3:e B3:e C#4 B3 | A3:e G#3:e F#3:h~ F#3:e r:e |
          B2 D3 F#3:h | B2 D3 F#3:h | B2 C#3:e D3:e E3 D3 | C#3 D3:e E3:e F#3:q. r:e |
          B2 D3 G3:h | B2 D3 G3:h | C#3 D3:e E3:e F#3 E3 | D3:e C#3:e B2:h r |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          G3:h D3:h | G3:h D3:h | G3:h D3:h | C#3:h F#3:q. r:e |
          C3:h G2:h | C3:h G2:h | C3:h G2:h | F#2:h B2:q. r:e |
          F#2:h B2:q. r:e | F#2:w | B2:h~ B2:e r:e r | B2:h~ B2:e r:e r |
          B2:w
        `,
      },
    ],
  },
  {
    slug: "tchaikovsky-march-of-the-wooden-soldiers",
    title: "March of the Wooden Soldiers (Album for the Young)",
    composer: "Pyotr Ilyich Tchaikovsky, Op. 39 No. 5",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 112,
    level: "Easy",
    source: "https://www.mutopiaproject.org/ftp/TchaikovskyPI/O39/05MarchOfTheWoodenSoldiers/05MarchOfTheWoodenSoldiers.ly",
    notes: `
      D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s | D5:e r:e D5:e r:e |
      B4:e. A#4:s B4:e r:s C#5:s | D5:e r:e E5:e r:e | F#5:e r:e F#5:e r:e |
      G5:e r:s F#5:s E5:e r:s D5:s | E5:e r:q. | D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s |
      D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s | D5:e r:e E5:e r:e | F#5:e r:e F#5:e r:e |
      E5:e r:s D5:s C#5:e r:s B4:s | A4:e r:q. | A4:e r:e A4:e r:e | Bb4:e. A4:s Bb4:e r:s G#4:s |
      A4:e r:e A4:e r:e | Bb4:e. A4:s Bb4:e r:s G#4:s | A4:e r:e B4:e r:e | C#5:e r:e C#5:e r:e |
      D5:e r:s C#5:s B4:e r:s A4:s | G#4:e r:q. | A4:e r:e A4:e r:e | Bb4:e. A4:s Bb4:e r:s G#4:s |
      A4:e r:e A4:e r:e | Bb4:e. A4:s Bb4:e r:s G#4:s | A4:e r:e B4:e r:e | C#5:e r:e C#5:e r:e |
      D5:e r:s C#5:s B4:e r:s C#5:s | A4:e r:q. | D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s |
      D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s | D5:e r:e E5:e r:e | F#5:e r:e F#5:e r:e |
      G5:e r:s F#5:s E5:e r:s D5:s | E5:e r:q. | D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s |
      D5:e r:e D5:e r:e | B4:e. A#4:s B4:e r:s C#5:s | D5:e r:e E5:e r:e | F#5:e r:e F#5:e r:e |
      E5:e r:s D#5:s E5:e r:s F#5:s | D5:e r:q.
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s | D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s |
          D3:e r:e A3:e r:e | D4:e r:q. | D3:e r:q. | A3:e A3:s A3:s A3:e A3:e |
          D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s | D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s |
          D3:e r:e A3:e r:e | D4:e r:e D3:e r:e | E3:h | A2:e A2:s A2:s A2:e A2:e |
          A2:e r:q. | A2:h | A2:e r:q. | A2:h |
          A2:e r:e E3:e r:e | C#3:e r:e F#3:e r:e | B2:e r:q. | E3:e r:s D3:s C#3:e r:s B2:s |
          A2:e r:q. | A2:h | A2:e r:q. | A2:h |
          A2:e r:e E3:e r:e | C#3:e r:e F#3:e r:e | B2:e r:e E3:e r:e | A2:e r:s A2:s B2:e r:s C#3:s |
          D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s | D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s |
          D3:e r:e A3:e r:e | D4:e r:q. | D3:e r:q. | A3:e A3:s A3:s A3:e A3:e |
          D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s | D3:e r:q. | D3:e. F#3:s G3:e r:s E3:s |
          D3:e r:e A3:e r:e | D4:e r:e B3:e r:e | G3:e r:e A3:e r:e | D3:e r:q.
        `,
      },
    ],
  },
  {
    slug: "bach-sheep-may-safely-graze",
    title: "Sheep May Safely Graze",
    composer: "Johann Sebastian Bach, from Cantata BWV 208",
    genre: "classical",
    key: "Bb major",
    fifths: -2,
    time: [4, 4],
    bpm: 60,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV208/Sheep/Sheep.ly",
    notes: `
      F5:e F5:s D5:s F5:e F5:s D5:s F5:e G5:e G5:e Bb5:e | Eb5:e Eb5:s C5:s Eb5:e Eb5:s C5:s Eb5:e A5:e A5:e C6:e |
      Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s | Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s |
      Bb4 D5:e C5:e C5:q. D5:e | Eb5 G5:e F5:e D5 C5:e Bb4:e |
      D5:e Bb4:e A4:e G4:e C5:q. D5:e | A4 G4:e F4:e F4:h |
      F4 Ab4:e G4:e G4:q. A4:e | Bb4 D5:e C5:e A4 G4:e F4:e |
      F5 G5:e F5:e F5:e D5:e C5:e Bb4:e | F5 G5:e F5:e F5:e D5:e C5:e Bb4:e |
      Eb5:q. F5:e D5:e C5:e Bb4:e C5:e | A4:q. Bb4:e Bb4:h |
      F5:e G5:e G5:e Bb5:e G5:e Eb5:e D5:e C5:e | F5:q. G5:e D5:q. C5:s Bb4:s |
      Bb4 F5:e F5:s D5:s F5:e G5:e G5:e Bb5:e | Eb5:e Eb5:s C5:s Eb5:e Eb5:s C5:s Eb5:e A5:e A5:e C6:e |
      Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s | Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s |
      D5 G5 F#5:q. G5:e | Eb5 D5 Bb4 A4:e G4:e |
      C5 D5:e B4:e C5:q. D5:e | Eb5 F5:e D5:e Eb5 G5:e F5:e |
      G5 Ab5 B4 C5:e D5:e | Eb5 D5:e C5:e C5:h |
      G5:e Ab5:e Ab5:e C6:e F5:e F5:s D5:s F5:e F5:s D5:s | F5:e B5:e B5:e D6:e C6:e~ C6:t D6:t Eb6:s C6:s Eb6:s D6:s G5:s |
      C6:e~ C6:t D6:t Eb6:s C6:s Eb6:s D6:s G5:s C6:e Eb6:t F6:t G6:s Eb6:s C6:s D6:s B5:s | C6:e Eb6:t F6:t G6:s Eb6:s C6:s D6:s B5:s G4 Bb4:e A4:e |
      Bb4:q. D5:e C5 Bb4:e A4:s Bb4:s | A4 G4:e F4:e F5 E5:e D5:e |
      D5:q. F5:e E5:e F5:s G5:s E5:e D5:e | C#5 B4:e A4:e C5:h~ |
      C5 Bb4:e C5:s A4:s Bb4:h~ | Bb4:e A4:e A4 Eb5:h~ |
      Eb5 D5:e F5:s E5:s F5:h~ | F5:e E5:e D5:e E5:e E5 D5:e C5:e |
      Bb4 A4:e Bb4:s G4:s C5:s Bb4:s A4:s Bb4:s C5:s Bb4:s C5:s D5:s | A4 G4:e F4:e F4:h |
      F5:e F5:s D5:s F5:e F5:s D5:s F5:e G5:e G5:e Bb5:e | Eb5:e Eb5:s C5:s Eb5:e Eb5:s C5:s Eb5:e A5:e A5:e C6:e |
      Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s | Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s |
      Bb4 D5:e C5:e C5:q. D5:e | Eb5 G5:e F5:e D5 C5:e Bb4:e |
      D5:e Bb4:e A4:e G4:e C5:q. D5:e | A4 G4:e F4:e F4:h |
      F4 Ab4:e G4:e G4:q. A4:e | Bb4 D5:e C5:e A4 G4:e F4:e |
      F5 G5:e F5:e F5:e D5:e C5:e Bb4:e | F5 G5:e F5:e F5:e D5:e C5:e Bb4:e |
      Eb5:q. F5:e D5:e C5:e Bb4:e C5:e | A4:q. Bb4:e Bb4:h |
      F5:e G5:e G5:e Bb5:e G5:e Eb5:e D5:e C5:e | F5:q. G5:e D5:q. C5:s Bb4:s |
      Bb4 F5:e F5:s D5:s F5:e G5:e G5:e Bb5:e | Eb5:e Eb5:s C5:s Eb5:e Eb5:s C5:s Eb5:e A5:e A5:e C6:e |
      Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s Bb5:e~ Bb5:t C6:t D6:s Bb5:s D6:s C6:s F5:s | Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s Bb5:e D6:t Eb6:t F6:s D6:s Bb5:s C6:s A5:s |
      Bb5 r:h.
    `,
    accompaniment: [
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb3:e Bb3:e A3:e A3:e G3:e G3:e F3:e F3:e | Eb3:e Eb3:e F3:e F3:e G3:e F3:s Eb3:s F3:e F2:e |
          Bb2:e Bb2:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e | A3:e A3:e A3:e A3:e Bb3:e Bb3:e Bb3:e Bb3:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e A2:e Bb2:e | C3:e C3:e C3:e C3:e F3:e F3:e Eb3:e Eb3:e |
          D3:e D3:e Bb2:e Bb2:e Eb3:e Eb3:e D3:e D3:e | C3:e C3:e C3:e C3:e F3:e F3:e Eb3:e Eb3:e | D3:e D3:e Eb3:e Eb3:e Bb2:e Bb2:e C3:e C3:e | D3:e D3:e Eb3:e Eb3:e Bb2:e Bb2:e D3:e D3:e |
          C3:e C3:e F3:e F3:e Bb2:e C3:e D3:e Eb3:e | F3:e F3:e F2:e F2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e A2:e A2:e | Bb2:e Bb2:e Eb3:e Eb3:e F3:e F3:e F2:e F2:e |
          Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb3:e Bb3:e A3:e A3:e G3:e G3:e F3:e F3:e | Eb3:e Eb3:e F3:e F3:e G3:e F3:s Eb3:s F3:e F2:e |
          Bb2:e Bb2:e Bb3:e Bb3:e A3:e A3:e Bb3:e Bb3:e | C4:e C4:e D4:e D4:e G3:e G3:e F3:e F3:e | Eb3:e Eb3:e D3:e D3:e Eb3:e Eb3:e B2:e B2:e | C3:e C3:e B2:e B2:e C3:e C3:e D3:e D3:e |
          Eb3:e Eb3:e F3:e F3:e F3:e F3:e Eb3:e F3:e | G3:e G3:e G2:e G2:e C3:e C3:e C3:e C3:e | C3:e C3:e C3:e C3:e C3:e C3:e C3:e C3:e | C3:e C3:e C3:e C3:e C4:e C4:e Bb3:e Bb3:e |
          Ab3:e Ab3:e G3:e G3:e F3:e F3:e G3:e G3:e | Ab3:e G3:s F3:s G3:e G2:e C3:e C3:e C3:e C3:e | D3:e D3:e D3:e D3:e E3:e E3:e E3:e E3:e | F3:e F3:e E3:e E3:e D3:e D3:e C3:e C3:e |
          Bb2:e Bb2:e A2:e A2:e G2:e G2:e G2:e G2:e | A2:e A2:e G2:e G2:e F#2:e F#2:e D2:e D2:e | G2:e G2:e F2:e F2:e E2:e E2:e C2:e C2:e | F2:e F2:e F2:e F2:e F2:e F2:e F2:e F2:e |
          Bb2:e Bb2:e Bb2:e Bb2:e G2:e G2:e G2:e G2:e | C3:e C3:e C3:e C3:e Bb2:e Bb2:e A2:e A2:e | G2:e G2:e G2:e G2:e A2:e A2:e Bb2:e Bb2:e | C3:e C3:e C2:e C2:e F2:h |
          Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb3:e Bb3:e A3:e A3:e G3:e G3:e F3:e F3:e | Eb3:e Eb3:e F3:e F3:e G3:e F3:s Eb3:s F3:e F2:e |
          Bb2:e Bb2:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e | A3:e A3:e A3:e A3:e Bb3:e Bb3:e Bb3:e Bb3:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e A2:e Bb2:e | C3:e C3:e C3:e C3:e F3:e F3:e Eb3:e Eb3:e |
          D3:e D3:e Bb2:e Bb2:e Eb3:e Eb3:e D3:e D3:e | C3:e C3:e C3:e C3:e F3:e F3:e Eb3:e Eb3:e | D3:e D3:e Eb3:e Eb3:e Bb2:e Bb2:e C3:e C3:e | D3:e D3:e Eb3:e Eb3:e Bb2:e Bb2:e D3:e D3:e |
          C3:e C3:e F3:e F3:e Bb2:e C3:e D3:e Eb3:e | F3:e F3:e F2:e F2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e A2:e A2:e | Bb2:e Bb2:e Eb3:e Eb3:e F3:e F3:e F2:e F2:e |
          Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e Bb2:e | Bb3:e Bb3:e A3:e A3:e G3:e G3:e F3:e F3:e | Eb3:e Eb3:e F3:e F3:e G3:e F3:s Eb3:s F3:e F2:e |
          Bb2 r:h.
        `,
      },
    ],
  },
  {
    slug: "brahms-waltz-in-a-flat",
    title: "Waltz in A-flat",
    composer: "Johannes Brahms, Op. 39 No. 15",
    genre: "classical",
    key: "Ab major",
    fifths: -4,
    time: [3, 4],
    bpm: 100,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/ftp/BrahmsJ/O39/waltz-op39-15/waltz-op39-15.ly",
    notes: `
      C5:q. Ab4:e Ab4:e C5:e | C5:q. Ab4:e Ab4:e C5:e | Db5:e Eb5:s Db5:s C5 Bb4 |
      C5:q. Ab4:e Ab4:e Eb5:e | F5:q. C5:e C5:e Eb5:e | F5:q. C5:e C5:e Eb5:e | G5:e F5:e Eb5 D5 |
      Eb5:q. G4:e G4:e C5:e | C5:q. Ab4:e Ab4:e C5:e | C5:q. Ab4:e Ab4:e C5:e |
      Db5:e Eb5:s Db5:s C5 Bb4 | C5:q. Ab4:e Ab4:e Eb5:e | F5:q. C5:e C5:e Eb5:e |
      F5:q. C5:e C5:e Eb5:e | G5:e F5:e Eb5 D5 | Eb5:q. C5:e C5:e Eb5:e | Eb5:q. Bb4:e Bb4:e Eb5:e |
      Eb5:q. C5:e C5:e Eb5:e | Ab5:q. Eb5:e Eb5:e Ab5:e | Ab5:q. F5:e F5:e Ab5:e |
      Bb5:q. F5:e F5:e Ab5:e | Ab5:e G5:e F5 Eb5 | C5:q. Ab4:e Ab4:e C5:e | C5:q. Ab4:e Ab4:e C5:e |
      Db5:e Eb5:s Db5:s C5 Bb4 | C5:q. Ab4:e Ab4:e Eb5:e | F5:q. C5:e C5:e Eb5:e |
      F5:q. C5:e C5:e Eb5:e | Ab5:e Eb5:e Db5 Bb4 | Ab4 r:e C5:e C5:e Eb5:e |
      Eb5:q. Bb4:e Bb4:e Eb5:e | Eb5:q. C5:e C5:e Eb5:e | Ab5:q. Eb5:e Eb5:e Ab5:e |
      Ab5:q. F5:e F5:e Ab5:e | Bb5:q. F5:e F5:e Ab5:e | Ab5:e G5:e F5 Eb5 |
      C6 r:e3 Ab4:e3 C5:e3 Ab5:e3 C6:e3 Ab5:e3 | C6 r:e3 Ab4:e3 C5:e3 Ab5:e3 C6:e3 Ab5:e3 |
      Db6:e Eb6:s Db6:s C6 Bb5 | C6 r:e3 Ab4:e3 C5:e3 Ab5:e3 C6:e3 C6:e3 |
      F6 r:e3 Ab4:e3 C5:e3 Ab5:e3 C6:e3 C6:e3 | F6 r:e3 Ab4:e3 C5:e3 Ab5:e3 C6:e3 C6:e3 |
      Ab6:e Eb6:e Db6 Bb5 | Ab5 r r
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          Ab2 Eb3 C3 | Ab2 Eb3 C3 | Ab2 Db3 F3 | Ab2 Eb3 C3 | F2 F3 Ab2 | F2 F3 Ab2 | Eb2 Eb3 G2 | C2 Eb3 C3 | Ab2 Eb3 C3 | Ab2 Eb3 C3 | Ab2 Db3 F3 | Ab2 Eb3 C3 | F2 F3 Ab2 | F2 F3 Ab2 | Eb2 Eb3 G2 | C2 Eb3 C3 | Eb2 Eb3 Eb3 | Ab2 Eb3 Eb3 | Ab2 Ab3 Ab3 | Db2 Ab3 Ab3 | Bb2 Ab3 F3 | Eb2 Eb3 Eb3 | Ab2 Eb3 C3 | Ab2 Eb3 C3 | Ab2 Db3 F3 | Ab2 Eb3 C3 | F2 F3 Ab2 | F2 F3 Ab2 | C2 Eb2 Eb3 | Ab2 Eb3 Eb3 | Eb2 Eb3 Eb3 | Ab2 Eb3 Eb3 | Ab2 Ab3 Ab3 | Db2 Ab3 Ab3 | Bb2 Ab3 F3 | Eb2 Eb3 Eb3 | Ab2 Eb3 C3 | Ab2 Eb3 C3 | Db2 Db3 F3 | Ab2 Eb3 C3 | F2 F3 Ab2 | F2 F3 Ab2 | C2 Eb2 Eb3 | Ab2 Eb3 r
        `,
      },
    ],
  },
  {
    slug: "faure-apres-un-reve",
    title: "Après un rêve",
    composer: "Gabriel Fauré, Op. 7 No. 1",
    genre: "classical",
    key: "C minor",
    fifths: -3,
    time: [3, 4],
    bpm: 60,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/ftp/FaureG/O7/apres/apres.ly",
    notes: `
      r:h. | G4 C5 D5 | Eb5~ Eb5:e3 D5:e3 C5:e3 Eb5:e3 D5:e3 C5:e3 | C5:h Bb4 |
      Db5:e F4:e Db5 C5:e B4:e | C5:q. C5:e Bb4:e. Ab4:s |
      G4~ G4:e3 Ab4:e3 Bb4:e3 Ab4:e3 Bb4:e3 C5:e3 | G4:h. | G4 Eb4:q3 F4:e3 G4:q3 Ab4:e3 |
      Bb4~ Bb4:e3 F4:e3 F4:e3 F4:e3 E4:e3 F4:e3 | Ab4:h G4 | C5 C5:q. Cb5:e | Bb4 Eb4 Eb4 |
      F4~ F4:e3 Gb4:e3 Ab4:e3 Gb4:e3 Ab4:e3 Bb4:e3 | Bb4:h Eb4 | r:h. | G4 C5 D5 |
      Eb5~ Eb5:e3 D5:e3 C5:e3 Eb5:e3 D5:e3 C5:e3 | C5:h Bb4 | Db5:e F4:e Db5 C5:e B4:e |
      C5:q. C5:e Bb4:e Ab4:e | G4~ G4:e3 Ab4:e3 Bb4:e3 Ab4:e3 Bb4:e3 C5:e3 | G4:h. |
      G4 Eb4:q3 F4:e3 G4:q3 Ab4:e3 | Bb4:q. F4:e F4:e3 E4:e3 F4:e3 | Ab4 G4 C4 |
      Db4~ Db4:e3 Eb4:e3 F4:e3 Eb4:e3 F4:e3 G4:e3 | G4 C4 E4 |
      F4:q3 F4:e3 F4:e3 G4:e3 Ab4:e3 Bb4:e3 Ab4:e3 Bb4:e3 | C5 C4 C5 | F5:h F4 |
      F4 F4:e3 G4:e3 A4:e3 Bb4:e3 C5:e3 Db5:e3 | Db5~ Db5:e3 C5:e3 Eb5:e3 Db5:e3 C5:e3 Bb4:e3 |
      Db5:h Bb4:e. Bb4:s | Eb5:h Db5 | Db5~ Db5:e3 C5:e3 Bb4:e3 Ab4:e3 G4:e3 F4:e3 |
      G4~ G4:e3 Ab4:e3 G4:e3 F4:e3 G4:e3 Ab4:e3 | G4:h G4 | C5:h C5 | C5:h C5:e. D5:s | Eb5:h. |
      D5:h D5 | D5:h C5 | Bb4:q. G4:e Eb4:e F4:e | G4~ G4:e3 F4:e3 Eb4:e3 F4:e3 G4:e3 Ab4:e3 | G4:h. |
      C4:h. | r:h.
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:h. | r:h. | F2:h. | Bb2:h. | Eb2:h. | Ab2:h D2 | G2:h.~ | G2:h. | C3:h. | Db3:h. | Bb2:h. | Ab2:h. | G2:h C3 | Cb3 Bb2:h | Eb2:h. | G2:h. | C3:h. | F2:h. | Bb2:h. | Eb2:h. | Ab2:h D2 | G2:h.~ | G2:h. | C3:h. | Db3:h. | E2:h. | F2:h G2 | C2:h. | Ab2:h F2 | C3:h Bb2 | A2:h. | Bb2:h. | Eb3:h.~ | Eb3 r r | r:h. | r C3 F2 | B2:h C3 | B2 G2 F2 | Eb2 Ab2 G2 | F2 Eb2 D2 | G2 A2:h | Bb2 B2:h | C3:h C2 | Eb2:h G2~ | G2:h.~ | G2:h. | C2:h C2 | C2:h r
        `,
      },
    ],
  },
  {
    slug: "gounod-ave-maria",
    title: "Ave Maria (Méditation on Bach's Prelude in C)",
    composer: "Charles Gounod, after J. S. Bach",
    genre: "classical",
    key: "C major",
    fifths: 0,
    time: [4, 4],
    bpm: 60,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/ftp/GounodC/AveMaria-PianoViolin/AveMaria-PianoViolin.ly",
    notes: `
      r:w | r:w |: E5:w | F5:w | G5:h. D5 | E5:h. r | A5:h~ A5:e A4:e B4:e C5:e |
      D5:q.~ D5:s E5:s D5 r | G5:h~ G5:e G4:e A4:e B4:e | C5:q.~ C5:s D5:s C5 r |
      C6:h~ C6:e C5:e D5:e E5:e | F#5:q. E5:e D5 A4 | B4:h~ B4:e r:e D5 | E5:h~ E5:e E5:e F5:e G5:e |
      A5:h A4 r | D5:h~ D5:e D5:e E5:e F5:e | G5:h G4 r | C5:h~ C5:e C5:e D5:e E5:e |
      F5:h~ F5:e F5:e G5:e A5:e | B5:q. A5:e G5 D5 | E5:h~ E5 r:e. E5:s | G5:h E5 r:e. E5:s |
      A5:h A4 r:e. A5:s | A5:h C5 r:e. A5:s | C6:h Eb5 r:e. C6:s | C6:h D5 r:e. D5:s |
      D5:h~ D5:e D5:e C5:e B4:e | G5:q. E5:e C5 r | F5:h~ F5:e F5:e E5:e D5:e | D6:q. B5:e G5:h |
      A5:h~ A5:e A5:e B5:e C6:e | E6:h~ E6:e C6:e G5:e E5:e | D5:h~ D5:e A5:e B5:e A5:e |
      A5:e G5:e F5:e D5:e B4:e G4:e F4:e D4:e | [1 C4:h~ C4:e r:q. :| [2 C4:w~ | C4:w | G3:w~ |
      G3:w~ | G3 r r:h
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          B3:w | C4:w |: C4:w | C4:w | B3:w | C4:w | C4:w | C4:w | B3:w | B3:w | A3:w | D3:w | G3:w | G3:w | F3:w | F3:w | E3:w | E3:w | D3:w | G2:w | C3:w | C3:w | F2:w | F#2:w | G2:w | Ab2:w | G2:w | G2:w | G2:w | G2:w | G2:w | G2:w | G2:w | G2:w | [1 C2:h C3:h :| [2 C2:w | C2:w | C2:w | C2:w~ | C2:e r:q. r:h
        `,
      },
    ],
  },
  {
    slug: "schubert-die-forelle",
    title: "Die Forelle (The Trout)",
    composer: "Franz Schubert, D 550",
    genre: "classical",
    key: "Db major",
    fifths: -5,
    time: [2, 4],
    bpm: 72,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/ftp/SchubertF/D550/forelle/forelle-lys/melody.ly",
    notes: `
      r:h | r:h | r r:e Ab4:e | Db5:e Db5:e F5:e F5:e | Db5 Ab4:e Ab4:e |
      Ab4:e. Ab4:s Eb5:s Db5:s C5:s Bb4:s | Ab4 r:e Ab4:e | Db5:e Db5:e F5:e F5:e | Db5 Ab4:e Db5:e |
      C5:e Bb4:s C5:s Db5:e G4:e | Ab4 r:e Ab4:e | C5:e C5:e Db5:s C5:s Bb4:s C5:s | Db5 Ab4:e Db5:e |
      C5:e C5:e C5:s Gb5:s Eb5:s C5:s | Db5:q. Db5:e | Bb4:e Bb4:e Bb4:e Db5:e | Db5 Ab4:e Ab4:e |
      Ab4:e. Ab4:s Eb5:e C5:e | Db5:q. Db5:e | C5:s Bb4:s Bb4:e Bb4:s Db5:s C5:s Eb5:s |
      Db5 Ab4:e Ab4:e | Ab4:e. Ab4:s Eb5:e C5:e | Db5 r | r:h | r:h | r:h | r r:e Ab4:e |
      Db5:e Db5:e F5:e F5:e | Db5 Ab4:e Ab4:e | Ab4:e. Ab4:s Eb5:s Db5:s C5:s Bb4:s | Ab4 r:e Ab4:e |
      Db5:e Db5:e F5:e F5:e | Db5 Ab4:e Db5:e | C5:e Bb4:s C5:s Db5:e G4:e | Ab4 r:e Ab4:e |
      C5:e C5:e Db5:s C5:s Bb4:s C5:s | Db5 Ab4:e Db5:e | C5:e C5:e C5:s Gb5:s Eb5:s C5:s |
      Db5:q. Db5:e | Bb4:e Bb4:e Bb4:e Db5:e | Db5 Ab4:e Ab4:e | Ab4:e. Ab4:s Eb5:e C5:e |
      Db5:q. Db5:e | C5:s Bb4:s Bb4:e Bb4:s Db5:s C5:s Eb5:s | Db5 Ab4:e Ab4:e |
      Ab4:e. Ab4:s Eb5:e C5:e | Db5 r | r:h | r:h | r:h | r r:e F4:e | F4:e F4:e F4:e C5:e |
      Db5 Bb4:e r:e | r:e F4:e F4:e. C5:s | Db5 r | r:e Db5:e Db5:e Db5:e | Db5:e Db5:e Db5:e Db5:e |
      Db5 Bb4:e r:s Bb4:s | Eb5~ Eb5:s Bb4:s G4:s Eb4:s | C5 r:e Ab4:e | Db5:e. Db5:s C5:e. C5:s |
      F5:e Bb4:e r:e Bb4:e | Eb5 Eb5:e E5:e | F5:e Db5:e C5:e Eb5:e | Db5 r:e Db5:e |
      Bb4:e Bb4:e Bb4:e Db5:e | Db5 Ab4:e Ab4:e | Ab4:e. Ab4:s Eb5:e C5:e | Db5:q. Db5:e |
      C5:s Bb4:s Bb4:e Bb4:s Db5:s C5:s Eb5:s | Db5 Ab4:e Ab4:e | Ab4:e. Ab4:s Eb5:e C5:e | Db5 r
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          Db2 Ab2 | Db2 Ab2 | Db2 Db2 | Db3 Db3 | Db3 Db3 | Ab2 Ab2 | Ab2 Ab2 | Db3 Db3 | Db3 Db3 | Eb2 Eb2 | Ab2 Ab2 | Ab2 Ab2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Gb2 Gb2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Gb2 Gb2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Db3 Ab3 | Db3 Ab3 | Db2 Ab2 | Db2 Ab2 | Db3 Db3 | Db3 Db3 | Ab2 Ab2 | Ab2 Ab2 | Db3 Db3 | Db3 Db3 | Eb2 Eb2 | Ab2 Ab2 | Ab2 Ab2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Gb2 Gb2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Gb2 Gb2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Db3 Ab3 | Db3 Ab3 | Db2 Ab2 | Db2 Ab2 | A2 A2 | Bb2 Bb2 | A2 A2 | Bb2 Bb2 | G2 G2 | G2 G2 | G2 G2 | G2 G2 | Gb2 Gb2 | F2 Eb3 | D3 Db3 | C3 C3 | F2 Ab2 | Db3 Db3 | Gb2 Gb2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3 | Gb2 Gb2 | Db3 Db3 | Ab2 Ab2 | Db3 Db3
        `,
      },
    ],
  },
  {
    slug: "schumann-traumerei",
    title: "Träumerei (Kinderszenen No. 7)",
    composer: "Robert Schumann, Op. 15 No. 7",
    genre: "classical",
    key: "F major",
    fifths: -1,
    time: [4, 4],
    bpm: 60,
    pickup: 1,
    level: "Intermediate",
    source: "https://www.mutopiaproject.org/ftp/SchumannR/O15/SchumannOp15No07/SchumannOp15No07.ly",
    notes: `
      C4 |: F4:h~ F4:e E4:e F4:e A4:e | C5:e F5:e F5:h E5:e D5:e |
      C5:e F5:e G4:e A4:e Bb4:e D5:e F4:e G4:e | A4:e C5:e G4:h C4 | F4:h~ F4:e E4:e F4:e A4:e |
      C5:e A5:e A5:q. G5:e F5:e E5:e | F5:e A5:e D5:e F5:e E5:q. Eb5:e | D5 E5 C5 r:e C4:e :|
      F4:h~ F4:e E4:e F4:e A4:e | C5:e Eb5:e Eb5:h D5:e C5:e | Bb4:e D5:e G4:e A4:e Bb4:q. A4:e |
      G4:q. D4:e~ D4 r:e F4:e | Bb4:h~ Bb4:e A4:e Bb4:e D5:e | F5:e Bb5:e Bb5:h A5:e G5:e |
      F5:e A5:e D5:e E5:e F5:q. E5:e | D5:q. A4:e~ A4 G4 | F4:h~ F4:e E4:e F4:e A4:e |
      C5:e F5:e F5:h E5:e D5:e | C5:e F5:e G4:e A4:e Bb4:e D5:e F4:e G4:e | A4:e C5:e G4:h C4 |
      F4:h~ F4:e E4:e F4:e A4:e | C5:e A5:e A5:q. G5:e F5:e D5:e |
      C5:e F5:e G4:e A4:e Bb4:e D5:e G4:e A4:e | Bb4:e D5:e D4:e E4:e F4:h
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: F2:w~ | F2 F3:h. | C3 C3:h A2:e C3:e | F3 C3:e D3:e C3:e Bb2:e G2:e A2:e | F2:w~ | F2 A3:h. | D3:q. F3:e G3:q. A3:e | G3:h C3:e D3:e Bb2:e G2:e :| F2:w | r:e C3:e D3:h~ D3:e F#3:e | G3:q. C3:e D3:q. Eb3:e | D3:q. D3 G3:e G2:e A2:e | Bb2 F3:h. | r:e G3:e A3:h~ A3:e C#4:e | D4:q. G3:e A3:q. Bb3:e | A3:h~ A3:e Bb3 C3:e | F2:w~ | F2 F3:h. | C3 C3:h A2:e C3:e | F3 C3:e D3:e C3:e Bb2:e G2:e A2:e | F2:w~ | F2 G2:h. | C3 C3:h Bb2:e D3:e | G3 C3:e C2:e F2:h
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-a-major-op3-no5-allegro",
    part: "Solo violin 1",
    title: "Concerto in A major for two violins, Op. 3 No. 5, 1st movement (Allegro), violin 1",
    composer: "Antonio Vivaldi, RV 519",
    genre: "classical",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 84,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/5/notes1.ily",
    notes: `
      A4 A4:e. A4:s A4:e A3:e r:e A4:e | A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e |
      A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e |
      E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e | E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e |
      A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s |
      A4 r:e C#4:e D4 E4 | A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s |
      B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s | C#6:s E5:s C#6:s E6:s C#6:s E5:s C#6:s E6:s C#6:s E5:s C#6:s E6:s C#6:s E5:s C#6:s E6:s |
      D6:s E5:s D6:s F#6:s D6:s E5:s D6:s F#6:s D6:s E5:s D6:s F#6:s D6:s E5:s D6:s F#6:s | E6:s D6:s E6:s F#6:s E6:s D6:s E6:s F#6:s E6:s D6:s E6:s F#6:s E6:s D6:s E6:s F#6:s |
      D6:s C#6:s D6:s E6:s D6:s C#6:s D6:s E6:s D6:s C#6:s D6:s E6:s D6:s C#6:s D6:s E6:s | C#6:h~ C#6 r:e A4:e |
      A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r |
      E5 E5:e. E5:s E5:e E4:e r:e E5:e | E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e |
      E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s |
      E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | A4 r:e C#4:e D4 E4 |
      A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s | B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s |
      C#6:s E5:s C#6:s E6:s C#6:s E5:s C#6:s E6:s C#6:s E5:s C#6:s E6:s C#6:s E5:s C#6:s E6:s | D6:s E5:s D6:s F#6:s D6:s E5:s D6:s F#6:s D6:s E5:s D6:s F#6:s D6:s E5:s D6:s F#6:s |
      E6:s D6:s E6:s F#6:s E6:s D6:s E6:s F#6:s E6:s D6:s E6:s F#6:s E6:s D6:s E6:s F#6:s | D6:s C#6:s D6:s E6:s D6:s C#6:s D6:s E6:s D6:s C#6:s D6:s E6:s D6:s C#6:s D6:s E6:s |
      C#6:h E5:s A5:s G#5:s A5:s E5:s A5:s G#5:s A5:s | F#5:s E5:s F#5:s G#5:s F#5:s G#5:s A5:s G#5:s F#5:s B5:s A5:s B5:s F#5:s B5:s A5:s B5:s |
      G#5:s F#5:s G#5:s A5:s G#5:s A5:s B5:s A5:s G#5:s C#6:s B5:s C#6:s G#5:s C#6:s B5:s C#6:s | A5:s G#5:s A5:s B5:s A5:s B5:s C#6:s B5:s A5:s D6:s C#6:s D6:s A5:s D6:s C#6:s D6:s |
      B5:s A5:s B5:s C#6:s B5:s C#6:s D6:s C#6:s B5:s E6:s D6:s E6:s B5:s E6:s D6:s E6:s | C#6:s E6:s C#6:s E6:s C#6:s E6:s C#6:s E6:s B5:s E6:s B5:s E6:s B5:s E6:s B5:s E6:s |
      C#6:s E6:s C#6:s E6:s C#6:s E6:s C#6:s E6:s B5:s E6:s B5:s E6:s B5:s E6:s B5:s E6:s | C#6:s E6:s C#6:s E6:s C#6:s E6:s C#6:s E6:s B5:s E6:s B5:s E6:s B5:s E6:s B5:s E6:s |
      C#6 r:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e B3:e A3:e A4:e G#4:e F#4:e E4:e D4:e |
      C#4:e B3:e A3:e E4:e D4:e C#4:e B3:e A3:e | E4 r:e E5:e A5:e A5:e A5:e G5:e |
      F#5 r:e F#5:e B5:e B5:e B5:e A5:e | G#5 r:e G#5:e C#6:e C#6:e C#6:e B5:e |
      A5 r:e A5:e A5:e r:e G#5:e r:e | F#5:e r:e F#5:e r:e E5:s G#5:s B5:s G#5:s E5:s G#5:s B5:s G#5:s |
      E5:s G#5:s B5:s G#5:s E5:s G#5:s F#5:s E5:s F#5:s B4:s D#5:s F#5:s B5:s B4:s D#5:s F#5:s | B5:s B4:s D#5:s F#5:s B5:s A5:s G#5:s F#5:s G#5:s E5:s G#5:s B5:s E5:s G#5:s B5:s G#5:s |
      E5:s G#5:s B5:s G#5:s E5:s G#5:s F#5:s E5:s F#5:s B4:s D#5:s F#5:s B5:s B4:s D#5:s F#5:s | B5:s B4:s D#5:s F#5:s B5:s A5:s G#5:s F#5:s G#5:s E5:s G#5:s B5:s E5:s G#5:s F#5:s E5:s |
      A5:s A4:s C#5:s E5:s A4:s C#5:s B4:s A4:s D5:s A4:s D5:s F#5:s A4:s D5:s F#5:s A4:s | G#4:s E4:s G#4:s B4:s E5:s B4:s C#5:s D5:s C#5:s A4:s C#5:s E5:s A5:s E5:s F#5:s G5:s |
      F#5:s D5:s F#5:s A5:s B5:s F#5:s G#5:s A5:s G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s |
      A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s G#5:s E5:s G#5:s B5:s E5:s G#5:s F#5:s E5:s | A5:s E5:s C#5:s E5:s A5:s E5:s C#5:s A5:s G#5:s E5:s G#5:s B5:s E5:s G#5:s F#5:s E5:s |
      A5:s E5:s C#5:s E5:s A5:s E5:s C#5:s A5:s G#5:s E5:s G#5:s B5:s E5:s G#5:s F#5:s E5:s | A5:s B5:s G#5:s A5:s F#5:s G#5:s E5:s F#5:s D#5:s F#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s |
      B4:s D5:s C#5:s D5:s B4:s C#5:s A4:s B4:s G#4:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s D5:e B4:s A4:s G#4:e F#4:s E4:s |
      C#5:s E5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:e E5:s D5:s C#5:e B4:s A4:s | A5:e E5:s D5:s C#5:e B4:s A4:s G5:e E5:s D5:s C#5:e B4:s A4:s |
      F#5:s A5:s G#5:s A5:s F#5:s G#5:s E5:s F#5:s D#5:e F#5:s E5:s D#5:e C#5:s B4:s | B5:e F#5:s E5:s D#5:e C#5:s B4:s A5:e F#5:s E5:s D#5:e C#5:s B4:s |
      G#5:s B5:s A5:s B5:s G#5:s A5:s F#5:s G#5:s E5:s G#5:s F#5:s G#5:s E5:s F#5:s D5:s E5:s | C#5:s B4:s C#5:s A5:s C#5:s B4:s C#5:s A5:s B4:s A4:s B4:s A5:s B4:s A4:s B4:s A5:s |
      B4:s A4:s B4:s G#5:s B4:s A4:s B4:s G#5:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s |
      G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s |
      A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s |
      A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s B4:s B4:s B4:s A5:s B4:s B4:s B4:s G#5:s B4:s B4:s B4:s G#5:s B4:s B4:s B4:s |
      A5 r A4 A4:e. A4:s | A4:e A3:e r:e A4:e A4:e A3:e A3:e A4:e |
      A4:e A3:e A3:e A4:e A4:e G#4:s F#4:s E4:e D4:e | C#4 r E5 E5:e. E5:s |
      E5:e E4:e r:e E5:e E5:e E4:e E4:e E5:e | E5:e E4:e E4:e E5:e E5:e D5:s C#5:s B4:e A4:e |
      G#4 r:e E4:e A4:e B4:e C#5:e D5:e | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s |
      E5:e B4:s A4:s G#4:e F#4:s E4:s A4 r:e C#4:e | D4 E4 A3:h
    `,
    accompaniment: [
      {
        name: "Solo violin 2",
        instrument: "violin",
        notes: `
          A4 A4:e. A4:s A4:e A3:e r:e A4:e | A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e |
          E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e | E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s |
          A4 r:e C#4:e D4 E4 | A3 r r:h | r:w | A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s |
          B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s | C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s D6:s | B5:s A5:s B5:s C#6:s B5:s A5:s B5:s C#6:s B5:s A5:s B5:s C#6:s B5:s A5:s B5:s C#6:s | A5:h~ A5 r:e A4:e |
          A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e | E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e |
          E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | A4 r:e C#4:e D4 E4 |
          A4 r r:h | r:w | A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s A5:s E5:s A5:s C#6:s | B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s B5:s E5:s B5:s D6:s |
          C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s D6:s C#6:s B5:s C#6:s D6:s | B5:s A5:s B5:s C#6:s B5:s A5:s B5:s C#6:s B5:s A5:s B5:s C#6:s B5:s A5:s B5:s C#6:s | A5:h E5:e E5:e E5:e E5:e | F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e |
          G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e | A5:e A5:e A5:e A5:e A5:e A5:e A5:e A5:e | B5:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e | A5:e A5:e A5:e A5:e G#5:e G#5:e G#5:e G#5:e |
          A5:e A5:e A5:e A5:e G#5:e G#5:e G#5:e G#5:e | A5:e A5:e A5:e A5:e G#5:e G#5:e G#5:e G#5:e | A5 r:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e B3:e A3:e A4:e G#4:e F#4:e E4:e D4:e |
          C#4:e B3:e A3:e E4:e D4:e C#4:e B3:e A3:e | E4 r:e E5:e E5:e E5:e E5:e C#5:e | D5 r:e D5:e F#5:e F#5:e F#5:e D#5:e | E5 r:e E5:e A5:e A5:e A5:e E5:e |
          C#5 r:e E5:e G5:e r:e E5:e r:e | E5:e r:e D#5:e r:e E5 r | r:h D#5 r | r:h E5 r |
          r:h D#5 r | r:h E5 r | r:w | r:w |
          r:h B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e B4 r | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h C#5:e C#5:e C#5:e C#5:e | B4:e B4:e B4:e B4:e C#5:e C#5:e C#5:e C#5:e |
          B4:e B4:e B4:e B4:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e E5:e E5:e E5:e E5:e | F#5:e F#5:e F#5:e F#5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e E5:e E5:e E5:e E5:e |
          F#5:e F#5:e F#5:e F#5:e C#5:e C#5:e C#5:e C#5:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | C#5 r A4 A4:e. A4:s | A4:e A3:e r:e A4:e A4:e A3:e A3:e A4:e |
          A4:e A3:e A3:e A4:e A4:e G#4:s F#4:s E4:e D4:e | C#4 r E5 E5:e. E5:s | E5:e E4:e r:e E5:e E5:e E4:e E4:e E5:e | E5:e E4:e E4:e E5:e E5:e D5:s C#5:s B4:e A4:e |
          G#4 r:e E4:e A4:e B4:e C#5:e D5:e | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s A4 r:e C#4:e | D4 E4 A3:h
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          A4 A4:e. A4:s A4:e A3:e r:e A4:e | A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e |
          E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e | E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s |
          A4 r:e C#4:e D4 E4 | A3 r r:h | r:w | r:w |
          r:w | r:w | r:w | A4 A4:e. A4:s A4:e A3:e r:e A4:e |
          A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e | E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e |
          E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | A4 r:e C#4:e D4 E4 |
          A3 r r:h | r:w | r:w | r:w |
          r:w | r:w | r:h A5:e A5:e A5:e A5:e | A5:e A5:e A5:e A5:e B5:e B5:e B5:e B5:e |
          B5:e B5:e B5:e B5:e C#6:e C#6:e C#6:e C#6:e | C#6:e C#6:e C#6:e C#6:e D6:e D6:e D6:e D6:e | D6:e D6:e D6:e D6:e D6:e D6:e D6:e D6:e | C#6:e C#6:e C#6:e C#6:e B5:e B5:e B5:e B5:e |
          C#6:e C#6:e C#6:e C#6:e B5:e B5:e B5:e B5:e | C#6:e C#6:e C#6:e C#6:e B5:e B5:e B5:e B5:e | C#6 r:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e B3:e A3:e A4:e G#4:e F#4:e E4:e D4:e |
          C#4:e B3:e A3:e E4:e D4:e C#4:e B3:e A3:e | E4 r:e E5:e A5:e A5:e A5:e G5:e | F#5 r:e F#5:e B5:e B5:e B5:e A5:e | G#5 r:e G#5:e C#6:e C#6:e C#6:e B5:e |
          A5 r:e A5:e A5:e r:e G#5:e r:e | F#5:e r:e F#5:e r:e E5 r | r:h F#5 r | r:h G#5 r |
          r:h F#5 r | r:h G#5 r | r:w | r:w |
          r:h G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s G#5 r | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s |
          G#5:s E5:s E5:s G#5:s G#5:s E5:s E5:s G#5:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s |
          A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s A5:s A4:s A4:s A4:s | A5:s B4:s B4:s B4:s A5:s B4:s B4:s B4:s G#5:s B4:s B4:s B4:s G#5:s B4:s B4:s B4:s | A5 r A4 A4:e. A4:s | A4:e A3:e r:e A4:e A4:e A3:e A3:e A4:e |
          A4:e A3:e A3:e A4:e A4:e G#4:s F#4:s E4:e D4:e | C#4 r E5 E5:e. E5:s | E5:e E4:e r:e E5:e E5:e E4:e E4:e E5:e | E5:e E4:e E4:e E5:e E5:e D5:s C#5:s B4:e A4:e |
          G#4 r:e E4:e A4:e B4:e C#5:e D5:e | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s A4 r:e C#4:e | D4 E4 A3:h
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          A4 A4:e. A4:s A4:e A3:e r:e A4:e | A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e |
          E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e | E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s |
          A4 r:e C#4:e D4 E4 | A3 r r:h | r:w | r:w |
          r:w | r:w | r:w | A4 A4:e. A4:s A4:e A3:e r:e A4:e |
          A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e | E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e |
          E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | A4 r:e C#4:e D4 E4 |
          A3 r r:h | r:w | r:w | r:w |
          r:w | r:w | r:h E5:e E5:e E5:e E5:e | F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e |
          G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e | A5:e A5:e A5:e A5:e A5:e A5:e A5:e A5:e | B5:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e | A5:e A5:e A5:e A5:e G#5:e G#5:e G#5:e G#5:e |
          A5:e A5:e A5:e A5:e G#5:e G#5:e G#5:e G#5:e | A5:e A5:e A5:e A5:e G#5:e G#5:e G#5:e G#5:e | A5 r:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e B3:e A3:e A4:e G#4:e F#4:e E4:e D4:e |
          C#4:e B3:e A3:e E4:e D4:e C#4:e B3:e A3:e | E4 r:e E5:e E5:e E5:e E5:e C#5:e | D5 r:e D5:e F#5:e F#5:e F#5:e D#5:e | E5 r:e E5:e A5:e A5:e A5:e E5:e |
          C#5 r:e E5:e G5:e r:e E5:e r:e | E5:e r:e D#5:e r:e E5 r | r:h D#5 r | r:h E5 r |
          r:h D#5 r | r:h E5 r | r:w | r:w |
          r:h B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e B4 r | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h C#5:e C#5:e C#5:e C#5:e | B4:e B4:e B4:e B4:e C#5:e C#5:e C#5:e C#5:e |
          B4:e B4:e B4:e B4:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e E5:e E5:e E5:e E5:e | F#5:e F#5:e F#5:e F#5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e E5:e E5:e E5:e E5:e |
          F#5:e F#5:e F#5:e F#5:e C#5:e C#5:e C#5:e C#5:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | C#5 r A4 A4:e. A4:s | A4:e A3:e r:e A4:e A4:e A3:e A3:e A4:e |
          A4:e A3:e A3:e A4:e A4:e G#4:s F#4:s E4:e D4:e | C#4 r E5 E5:e. E5:s | E5:e E4:e r:e E5:e E5:e E4:e E4:e E5:e | E5:e E4:e E4:e E5:e E5:e D5:s C#5:s B4:e A4:e |
          G#4 r:e E4:e A4:e B4:e C#5:e D5:e | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s A4 r:e C#4:e | D4 E4 A3:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          A4 A4:e. A4:s A4:e A3:e r:e A4:e | A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e |
          E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e | E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s |
          A4 r:e C#4:e D4 E4 | A3 r r:h | r:w | r:w |
          r:w | r:w | r:w | A4 A4:e. A4:s A4:e A3:e r:e A4:e |
          A4:e A3:e A3:e A4:e A4:e A3:e A3:e A4:e | A4:e G#4:s F#4:s E4:e D4:e C#4 r | E5 E5:e. E5:s E5:e E4:e r:e E5:e | E5:e E4:e E4:e E5:e E5:e E4:e E4:e E5:e |
          E5:e D5:s C#5:s B4:e A4:e G#4 r:e E4:e | A4:e B4:e C#5:e D5:e E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | A4 r:e C#4:e D4 E4 |
          A3 r r:h | r:w | r:w | r:w |
          r:w | r:w | r:h C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e D#5:e D#5:e D#5:e D#5:e |
          E5:e E4:e E4:e E4:e E#4:e E#4:e E#4:e E#4:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e | G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e | A4:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e |
          E5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e | E5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e | E5 r:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e B3:e A3:e A4:e G#4:e F#4:e E4:e D4:e |
          C#4:e B3:e A3:e E4:e D4:e C#4:e B3:e A3:e | E4 r:e C#5:e C#5:e C#5:e C#5:e A4:e | A4 r:e A4:e D#5:e D#5:e D#5:e B4:e | B4 r:e B4:e E5:e E5:e E5:e C#5:e |
          C#5 r:e C#5:e B4:e r:e B4:e r:e | C#5:e r:e B4:e r:e G#4 r | r:h B4 r | r:h B4 r |
          r:h B4 r | r:h B4 r | r:w | r:w |
          r:h E4:e E4:e E4:e E4:e | E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e | E4:e E4:e E4:e E4:e E4 r | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h E4:e E4:e E4:e E4:e | E4:e E4:e E4:e E4:e E4:e E4:e E4:e E4:e |
          E4:e E4:e B3:e B3:e A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e C#4:e C#4:e C#4:e C#4:e | D4:e D4:e D4:e D4:e A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e C#4:e C#4:e C#4:e C#4:e |
          D4:e D4:e D4:e D4:e E4:e E4:e E4:e E4:e | F#4:e F#4:e F#4:e F#4:e E4:e E4:e E4:e E4:e | E4 r A4 A4:e. A4:s | A4:e A3:e r:e A4:e A4:e A3:e A3:e A4:e |
          A4:e A3:e A3:e A4:e A4:e G#4:s F#4:s E4:e D4:e | C#4 r E5 E5:e. E5:s | E5:e E4:e r:e E5:e E5:e E4:e E4:e E5:e | E5:e E4:e E4:e E5:e E5:e D5:s C#5:s B4:e A4:e |
          G#4 r:e E4:e A4:e B4:e C#5:e D5:e | E5:e B4:s A4:s G#4:e F#4:s E4:s E5:e B4:s A4:s G#4:e F#4:s E4:s | E5:e B4:s A4:s G#4:e F#4:s E4:s A4 r:e C#4:e | D4 E4 A3:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          A3 A3:e. A3:s A3:e A2:e r:e A3:e | A3:e A2:e A2:e A3:e A3:e A2:e A2:e A3:e | A3:e G#3:s F#3:s E3:e D3:e C#3 r | E4 E4:e. E4:s E4:e E3:e r:e E4:e |
          E4:e E3:e E3:e E4:e E4:e E3:e E3:e E4:e | E4:e D4:s C#4:s B3:e A3:e G#3 r:e E3:e | A3:e B3:e C#4:e D4:e E4:e B3:s A3:s G#3:e F#3:s E3:s | E4:e B3:s A3:s G#3:e F#3:s E3:s E4:e B3:s A3:s G#3:e F#3:s E3:s |
          A3 r:e C#3:e D3 E3 | A2 r r:h | r:w | r:w |
          r:w | r:w | r:w | A3 A3:e. A3:s A3:e A2:e r:e A3:e |
          A3:e A2:e A2:e A3:e A3:e A2:e A2:e A3:e | A3:e G#3:s F#3:s E3:e D3:e C#3 r | E4 E4:e. E4:s E4:e E3:e r:e E4:e | E4:e E3:e E3:e E4:e E4:e E3:e E3:e E4:e |
          E4:e D4:s C#4:s B3:e A3:e G#3 r:e E3:e | A3:e B3:e C#4:e D4:e E4:e B3:s A3:s G#3:e F#3:s E3:s | E4:e B3:s A3:s G#3:e F#3:s E3:s E4:e B3:s A3:s G#3:e F#3:s E3:s | A3 r:e C#3:e D3 E3 |
          A2 r r:h | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | A2 r r:h |
          A2 r r:h | A2 r r:h | A2 r:e A3:e G#3:e F#3:e E3:e D3:e | C#3:e B2:e A2:e A3:e G#3:e F#3:e E3:e D3:e |
          C#3:e B2:e A2:e E3:e D3:e C#3:e B2:e A2:e | E3 r r r:e A3:e | D4:e D4:e D4:e C#4:e B3 r:e B3:e | E4:e E4:e E4:e D4:e C#4 r:e C#4:e |
          F#4:e F#4:e F#4:e C#4:e D#4:e r:e E4:e r:e | A2:e r:e B2:e r:e E3 r | r:h B2 r | r:h E3 r |
          r:h B2 r | r:h E3 D3 | C#3 r F#3 r | D3 F#3 G#3 C#3 |
          D3 D#3 E3:e E3:e E3:e E3:e | A2:e A2:e A2:e A2:e E3:e E3:e E3:e E3:e | A2:e A2:e A2:e A2:e E3 D3 | C#3 A2 E3 D3 |
          C#3 A2 E3 D3 | C#3:e E4:e D4:e C#4:e B3:e C#4:e B3:e A3:e | G#3:e A3:e G#3:e F#3:e E3 r | G#3 r E3 r |
          A3 r A2 r | C#3 r A2 r | D3 r B2 r | D#3 r B2 r |
          E3 r E2 r | A2:e B2:e C#3:e A2:e D3:e C#3:e D3:e B2:e | E3:e D3:e E3:e E2:e A2:e A2:e A2:e A2:e | E3:e E3:e E3:e E3:e A2:e A2:e A2:e A2:e |
          E3:e E3:e E3:e E3:e A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e C#4:e C#4:e C#4:e C#4:e | D4:e D4:e D4:e D4:e A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e C#4:e C#4:e C#4:e C#4:e |
          D4:e D4:e D4:e D4:e A3:e A3:e A3:e A3:e | D3:e D3:e D3:e D3:e E3:e E3:e E3:e E3:e | A2 r A3 A3:e. A3:s | A3:e A2:e r:e A3:e A3:e A2:e A2:e A3:e |
          A3:e A2:e A2:e A3:e A3:e G#3:s F#3:s E3:e D3:e | C#3 r E4 E4:e. E4:s | E4:e E3:e r:e E4:e E4:e E3:e E3:e E4:e | E4:e E3:e E3:e E4:e E4:e D4:s C#4:s B3:e A3:e |
          G#3 r:e E3:e A3:e B3:e C#4:e D4:e | E4:e B3:s A3:s G#3:e F#3:s E3:s E4:e B3:s A3:s G#3:e F#3:s E3:s | E4:e B3:s A3:s G#3:e F#3:s E3:s A3 r:e C#3:e | D3 E3 A2:h
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-a-major-op3-no5-allegro-3",
    part: "Solo violin 1",
    title: "Concerto in A major for two violins, Op. 3 No. 5, 3rd movement (Allegro), violin 1",
    composer: "Antonio Vivaldi, RV 519",
    genre: "classical",
    key: "A major",
    fifths: 3,
    time: [3, 4],
    bpm: 96,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/5/notes3.ily",
    notes: `
      r:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
      C#5 E5 E5 | E5 E5 E5 |
      E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
      C#5 E5 E5 | E5 E5 E5 |
      E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s | D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
      C#5:s D5:s C#5:s D5:s C#5:s D5:s C#5:s D5:s C#5:s D5:s C#5:s D5:s | B4:s C#5:s B4:s C#5:s B4:s C#5:s B4:s C#5:s B4:s C#5:s B4:s C#5:s |
      A4:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
      C#5 E5 E5 | E5 E5 E5 |
      E5:e E5:s D5:s C#5:e B4:e A4:e G#4:e | F#4:e F#5:s E5:s D5:e C#5:e B4:e A4:e |
      G#4:e G#5:s F#5:s E5:e D5:e C#5:e B4:e | A4:e A5:s G#5:s F#5:e E5:e D5:e C#5:e |
      B4:e B5:s A5:s G#5:e F#5:e E5:e D5:e | C#5:e A4:e A4:e A4:e A5:e A4:e |
      A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
      A5:e B4:e B4:e B4:e G#5:e B4:e | A4:e A4:s B4:s C#5:e C#5:s D5:s E5:e F#5:s G#5:s |
      A5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A5:e C#5:e | B4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D5:s E5:e B4:e |
      C#5 r r | r:h. |
      r:h. | r:e A4:e C#5:e E5:e A4:e C#5:e |
      B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 |
      E5 E5 E5 | E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s |
      D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s | C#5:e A5:e E5:e C#5:e A4:e C#6:e |
      B5:s C#6:s B5:s C#6:s B5:s C#6:s B5:s C#6:s B5:s C#6:s B5:s C#6:s | A5:s B5:s A5:s B5:s A5:s B5:s A5:s B5:s A5:s B5:s A5:s B5:s |
      G#5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e |
      G#5 B5 B5 | B5 B5 B5 |
      B5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e |
      G#5 B5 B5 | B5 B5 B5 |
      B5:s B5:s A5:s B5:s G#5:s A5:s F#5:s G#5:s E5:s F#5:s D5:s E5:s | C#5 r r |
      r:s A5:s G#5:s A5:s F#5:s G#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s | B4 r r |
      r:s G#5:s F#5:s G#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s B4:s C#5:s | A4 r r |
      r:s F#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s B4:s | G#4 r r |
      r:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
      C#5 E5 E5 | E5 E5 E5 |
      E5:e A4:e C#5:e E5:e A5:e E5:e | F#5 r:e A5:e A5:e A5:e |
      F#5:e B4:e D#5:e F#5:e B5:e F#5:e | G#5 r:e B5:e B5:e B5:e |
      G#5:e C#5:e E#5:e G#5:e C#6:e G#5:e | A5:e C#5:e C#5:e C#5:e A5:e C#5:e |
      G#5:e C#5:e C#5:e C#5:e G#5:e C#5:e | G#5:e B4:e B4:e B4:e G#5:e B4:e |
      A4 r F#5 | F#5 r E#5 |
      F#5:s G#5:s A5:s G#5:s F#5:s G#5:s A5:s G#5:s F#5:s G#5:s F#5:s E5:s | D#5:s F#5:s D#5:s F#5:s B4:s F#5:s D#5:s F#5:s B4:s F#5:s D#5:s F#5:s |
      G#5:s A5:s B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s F#5:s E5:s D5:s | C#5:s E5:s C#5:s E5:s A4:s E5:s C#5:s E5:s A4:s E5:s C#5:s E5:s |
      F#5:s G#5:s A5:s G#5:s F#5:s G#5:s A5:s G#5:s F#5:s E5:s D5:s C#5:s | D5:s E5:s F#5:s E5:s D5:s E5:s F#5:s E5:s D5:s C#5:s B4:s A4:s |
      B4:s C#5:s D5:s C#5:s B4:s C#5:s D5:s C#5:s B4:s A4:s G#4:s F#4:s | G#4:s F#4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D5:s B4:s C#5:s D5:s |
      C#5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
      C#5 E5 E5 | E5 E5 E5 |
      E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s | D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
      C#5:e E5:e A5:e E5:e C#5:e A5:e | F#5:e D5:e F#5:e A5:e B5:e F#5:e |
      G#5:e E5:e A5:e E5:e C#5:e A5:e | B4:e A5:e B4:e A5:e B4:e G#5:e |
      A4:s A5:s A5:s A5:s B4:s A5:s A5:s A5:s C#5:s A5:s A5:s A5:s | D5:s A5:s A5:s A5:s C#5:s A5:s A5:s A5:s B4:s A5:s A5:s A5:s |
      A4:s A5:s A5:s A5:s B4:s A5:s A5:s A5:s C#5:s A5:s A5:s A5:s | D5:s A5:s A5:s A5:s C#5:s A5:s A5:s A5:s B4:s A5:s A5:s A5:s |
      A4 r r | r:h. |
      A5 r r | r:h. |
      A5:s A4:s C#5:s E5:s A5:s A4:s C#5:s E5:s A5:s A4:s C#5:s E5:s | A5 r r |
      r:s A5:s G#5:s F#5:s E5:s A5:s G#5:s F#5:s E5:s D5:s C#5:s B4:s | A4 r r |
      A5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
      C#5 E5 E5 | E5 E5 E5 |
      E5:e E5:s D5:s C#5:e B4:e A4:e G#4:e | F#4:e F#5:s E5:s D5:e C#5:e B4:e A4:e |
      G#4:e G#5:s F#5:s E5:e D5:e C#5:e B4:e | A4:e A5:s G#5:s F#5:e E5:e D5:e C#5:e |
      B4:e B5:s A5:s G#5:e F#5:e E5:e D5:e | C#5:e A4:e A4:e A4:e A5:e A4:e |
      A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
      A5:e B4:e B4:e B4:e G#5:e B4:e | A4:e A4:e G#4:e F#4:e E4:e D4:e |
      C#4:e F#4:e E4:e D4:e C#4:e B3:e | A3 A5 A5 |
      A5 G#5 G#5 | A5:h.
    `,
    accompaniment: [
      {
        name: "Solo violin 2",
        instrument: "violin",
        notes: `
          r E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 r r | r:h. | E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s | D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
          C#5 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5:e D5:e C#5:e B4:e | A4 F#5:e E5:e D5:e C#5:e | B4 G#5:e F#5:e E5:e D5:e | C#5 A5:e G#5:e F#5:e E5:e |
          D5 B5:e A5:e G#5:e F#5:e | E5:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
          A5:e B4:e B4:e B4:e G#5:e B4:e | C#5 r r | r:h. | r:h. |
          A4:e A4:s B4:s C#5:e C#5:s D5:s E5:e F#5:s G#5:s | A5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A5:e C#5:e | B4:s E4:s F#4:s G#4:s A4:s B4:s C#5:s D5:s E5:e B4:e | C#5 E5 E5 |
          E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 r r |
          r:h. | E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s E5:s F#5:s | D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s | C#5:e A5:e E5:e C#5:e A4:e C#6:e |
          B5 B5 B5 | B5 B5 B5 | B5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e |
          G#8 B5 B5 | B5 B5 B5 | B5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e |
          G#7 r r | r:s E7:s D7:s E7:s C#7:s D7:s B6:s C#7:s A6:s B6:s G#6:s A6:s | F#6 r r | r:s D7:s C#7:s D7:s B6:s C#7:s A6:s B6:s G#6:s A6:s F#6:s G#6:s |
          E6 r r | r:s C#7:s B6:s C#7:s A6:s B6:s G#6:s A6:s F#6:s G#6:s E6:s F#6:s | D6 r r | r:s B6:s A6:s B6:s G#6:s A6:s F#6:s G#6:s E6:s F#6:s D6:s E6:s |
          C#6 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 r r | r:e D4:e F#4:e A4:e D5:e A4:e | B4 r:e D#5:e D#5:e D#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 r:e E#5:e E#5:e E#5:e | C#5:e C#5:e C#5:e C#5:e A5:e C#5:e | G#5:e C#5:e C#5:e C#5:e G#5:e C#5:e | G#5:e B4:e B4:e B4:e G#5:e B4:e |
          A4 r A4 | G#4 r G#4 | F#4 r r | r:h. |
          r:h. | r:h. | r:h. | r:h. |
          r:h. | r:h. | r E5 E5 | E5 E5 E5 |
          E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#7:s D7:s C#7:s D7:s C#7:s D7:s C#7:s D7:s C#7:s D7:s C#7:s D7:s | B6:s C#7:s B6:s C#7:s B6:s C#7:s B6:s C#7:s B6:s C#7:s B6:s C#7:s |
          A6:e E7:e A7:e E7:e C#7:e A7:e | F#7:e D7:e F#7:e A7:e B7:e F#7:e | G#7:e E7:e A7:e E7:e C#7:e A7:e | B6:e A7:e B6:e A7:e B6:e G#7:e |
          A7 r r | r:h. | E7 r r | r:h. |
          A6:s A7:s A7:s A7:s B6:s A7:s A7:s A7:s C#7:s A7:s A7:s A7:s | D7:s A7:s A7:s A7:s C#7:s A7:s A7:s A7:s B6:s A7:s A7:s A7:s | A6:s A7:s A7:s A7:s B6:s A7:s A7:s A7:s C#7:s A7:s A7:s A7:s | D7:s A7:s A7:s A7:s C#7:s A7:s A7:s A7:s B6:s A7:s A7:s A7:s |
          A6 r r | A7:s A6:s C#7:s E7:s A7:s A6:s C#7:s E7:s A7:s A6:s C#7:s E7:s | A6 r r | r:s A6:s G#6:s F#6:s E6:s A6:s G#6:s F#6:s E6:s D6:s C#6:s B5:s |
          A5 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5:e D5:e C#5:e B4:e | A4 F#5:e E5:e D5:e C#5:e | B4 G#5:e F#5:e E5:e D5:e | C#5 A5:e G#5:e F#5:e E5:e |
          D5 B5:e A5:e G#5:e F#5:e | E5:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
          A5:e B4:e B4:e B4:e G#5:e B4:e | A4:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e F#4:e E4:e D4:e C#4:e B3:e | A3 C#5 C#5 |
          B4 B4 B4 | C#5:h.
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          r:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 | E5 E5 E5 |
          E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 | E5 E5 E5 |
          E5 r r | r:h. | r:h. | r:h. |
          r:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 | E5 E5 E5 |
          E5:e E5:s D5:s C#5:e B4:e A4:e G#4:e | F#4:e F#5:s E5:s D5:e C#5:e B4:e A4:e | G#4:e G#5:s F#5:s E5:e D5:e C#5:e B4:e | A4:e A5:s G#5:s F#5:e E5:e D5:e C#5:e |
          B4:e B5:s A5:s G#5:e F#5:e E5:e D5:e | C#5:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
          A5:e B4:e B4:e B4:e G#5:e B4:e | A5 r r | r:h. | r:h. |
          r:h. | r:h. | r:h. | r:e A4:e C#5:e E5:e A4:e C#5:e |
          B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 | E5 E5 E5 | E5 r r |
          r:h. | r:h. | r:h. | r:h. |
          r:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e | G#5 B5 B5 | B5 B5 B5 |
          B5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e | G#5 B5 B5 | B5 B5 B5 |
          B5 r r | C#6 r r | C#6 r r | B5 r r |
          B5 r r | A5 r r | A5 r r | G#5 r r |
          A5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 | E5 E5 E5 |
          E5:e A4:e C#5:e E5:e A5:e E5:e | F#5 r:e A5:e A5:e A5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e | G#5 r:e B5:e B5:e B5:e |
          G#5:e C#5:e E#5:e G#5:e C#6:e G#5:e | A5:e C#5:e C#5:e C#5:e A5:e C#5:e | G#5:e C#5:e C#5:e C#5:e G#5:e C#5:e | G#5:e B4:e B4:e B4:e G#5:e B4:e |
          A4 r F#5 | F#5 r E#5 | F#5 r r | r:h. |
          r:h. | r:h. | r:h. | r:h. |
          r:h. | r:h. | r:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5 E5 | E5 E5 E5 | E5 r r | r:h. |
          r:e E5:e A5:e E5:e C#5:e A5:e | F#5:e D5:e F#5:e A5:e B5:e F#5:e | G#5:e E5:e A5:e E5:e C#5:e A5:e | B4:e A5:e B4:e A5:e B4:e G#5:e |
          A5 r r | r:h. | A5 r r | r:h. |
          A5 r r | r:h. | A5 r r | r:h. |
          A5 r r | A5 r r | A5 r r | A5 r r |
          A5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 E5 E5 | E5 E5 E5 |
          E5:e E5:s D5:s C#5:e B4:e A4:e G#4:e | F#4:e F#5:s E5:s D5:e C#5:e B4:e A4:e | G#4:e G#5:s F#5:s E5:e D5:e C#5:e B4:e | A4:e A5:s G#5:s F#5:e E5:e D5:e C#5:e |
          B4:e B5:s A5:s G#5:e F#5:e E5:e D5:e | C#5:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
          A5:e B4:e B4:e B4:e G#5:e B4:e | A4:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e F#4:e E4:e D4:e C#4:e B3:e | A3 A5 A5 |
          A5 G#5 G#5 | A5:h.
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          r E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 r r | r:h. | r:h. | r:h. |
          r E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5:e D5:e C#5:e B4:e | A4 F#5:e E5:e D5:e C#5:e | B4 G#5:e F#5:e E5:e D5:e | C#5 A5:e G#5:e F#5:e E5:e |
          D5 B5:e A5:e G#5:e F#5:e | E5:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
          A5:e B4:e B4:e B4:e G#5:e B4:e | C#5 r r | r:h. | r:h. |
          r:h. | r:h. | r:h. | r E5 E5 |
          E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#5 r r |
          r:h. | r:h. | r:h. | r:h. |
          r B5 B5 | B5 B5 B5 | B5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e |
          G#7 B5 B5 | B5 B5 B5 | B5:e E5:e G#5:e B5:e E5:e G#5:e | F#5:e B4:e D#5:e F#5:e B5:e F#5:e |
          G#7 r r | G#7 r r | F#7 r r | F#7 r r |
          E7 r r | E7 r r | D7 r r | D7 r r |
          C#7 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 r r | r:e D4:e F#4:e A4:e D5:e A4:e | B4 r:e D#5:e D#5:e D#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 r:e E#5:e E#5:e E#5:e | C#5:e C#5:e C#5:e C#5:e A5:e C#5:e | G#5:e C#5:e C#5:e C#5:e G#5:e C#5:e | G#5:e B4:e B4:e B4:e G#5:e B4:e |
          A4 r A4 | G#4 r G#4 | F#4 r r | r:h. |
          r:h. | r:h. | r:h. | r:h. |
          r:h. | r:h. | r E5 E5 | E5 E5 E5 |
          E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e | C#7 r r | r:h. |
          r:e E7:e A7:e E7:e C#7:e A7:e | F#7:e D7:e F#7:e A7:e B7:e F#7:e | G#7:e E7:e A7:e E7:e C#7:e A7:e | B6:e A7:e B6:e A7:e B6:e G#7:e |
          A7 r r | r:h. | E7 r r | r:h. |
          E7 r r | r:h. | E7 r r | r:h. |
          E7 r r | E7 r r | E7 r r | E7 r r |
          E7 E5 E5 | E5 E5 E5 | E5:e A4:e C#5:e E5:e A4:e C#5:e | B4:e E4:e G#4:e B4:e E5:e B4:e |
          C#5 E5:e D5:e C#5:e B4:e | A4 F#5:e E5:e D5:e C#5:e | B4 G#5:e F#5:e E5:e D5:e | C#5 A5:e G#5:e F#5:e E5:e |
          D5 B5:e A5:e G#5:e F#5:e | E5:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e | A4:e A4:e A4:e A4:e A5:e A4:e |
          A5:e B4:e B4:e B4:e G#5:e B4:e | A4:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e F#4:e E4:e D4:e C#4:e B3:e | A3 C#5 C#5 |
          B4 B4 B4 | C#5:h.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          E4 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e |
          E4 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e |
          E4 r r | r:h. | r:h. | r:h. |
          E4 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e |
          E4 r E4 | F#4 r F#4 | G#4 r G#4 | A4 r A4 |
          B4 r B4 | E4 C#5 B4 | A4 G#4 F#4 | E4 r C#4 |
          F#4 E4 E4 | E4 r r | r:h. | r:h. |
          r:h. | r:h. | r:h. | E4 r E4 |
          G#4 r:e G#4:e B4:e G#4:e | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r r |
          r:h. | r:h. | r:h. | r:h. |
          B3 r B3 | D#4 r:e D#4:e F#4:e D#4:e | B3 r B3 | D#4 r:e D#4:e F#4:e D#4:e |
          B3 r B3 | D#4 r:e D#4:e F#4:e D#4:e | B3 r B3 | D#4 r:e D#4:e F#4:e D#4:e |
          E4 r r | E4 r r | D4 r r | D4 r r |
          C#4 r r | C#4 r r | B3 r r | B3 r r |
          E4 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e |
          E4 r:e C#4:e E4:e C#4:e | A3 r:e F#4:e A4:e F#4:e | D#4 r:e D#4:e F#4:e B3:e | B3 r:e G#4:e B4:e G#4:e |
          E#4 r:e E#4:e G#4:e C#4:e | C#4 r:e C#4:e C#4:e C#4:e | E#4 r:e E#4:e E#4:e E#4:e | E#4 r:e E#4:e E#4:e E#4:e |
          C#4 r C#4 | D4 r C#4 | C#4 r r | r:h. |
          r:h. | r:h. | r:h. | r:h. |
          r:h. | r:h. | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e |
          E4 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r r | r:h. |
          C#5 r:e C#5:e C#5:e C#5:e | A4 r:e A4:e F#4:e F#4:e | B4 r:e E4:e E4:e E4:e | F#4 r:e E4:e E4:e E4:e |
          C#5 r r | r:h. | C#5 r r | r:h. |
          C#5 r r | r:h. | C#5 r r | r:h. |
          C#5 r r | C#5 r r | C#5 r r | C#5 r r |
          C#5 r E4 | G#4 r:e G#4:e B4:e G#4:e | E4 r E4 | G#4 r:e G#4:e B4:e G#4:e |
          E4 r E4 | F#4 r F#4 | G#4 r G#4 | A4 r A4 |
          B4 r B4 | E4 C#5 B4 | A4 G#4 F#4 | E4 r C#4 |
          F#4 E4 E4 | C#4:e A4:e G#4:e F#4:e E4:e D4:e | C#4:e F#4:e E4:e D4:e C#4:e B3:e | A3 E4 E4 |
          F#4 E4 E4 | C#4:h.
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          A2 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A2 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e |
          A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e |
          A3 r r | r:h. | r:h. | r:h. |
          A2 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A2 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e |
          A3 r C#3 | D3 r D3 | E3 r E3 | F#3 r F#3 |
          G#3 r G#3 | A3 A3 G#3 | F#3 E3 D3 | C#3 r A2 |
          D3 E3 E2 | A2 r:e A3:e C#4:e E4:e | A3 r:e A3:e C#4:e A3:e | G#3 r:e E3:e G#3:e E3:e |
          A2 r:e A3:e C#4:e E4:e | A3 r:e A3:e C#4:e A3:e | G#3 r:e E3:e G#3:e E3:e | A3 r:e A2:e C#3:e A2:e |
          E3 r:e E3:e G#3:e E3:e | A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A3 r r |
          r:h. | r:h. | r:h. | r:h. |
          E3 r:e E3:e G#3:e E3:e | B3 r:e B2:e D#3:e B2:e | E3 r:e E3:e G#3:e E3:e | B3 r:e B2:e D#3:e B2:e |
          E3 r:e E3:e G#3:e E3:e | B3 r:e B2:e D#3:e B2:e | E3 r:e E3:e G#3:e E3:e | B3 r:e B2:e D#3:e B2:e |
          E3 r:e E3:e G#3:e E3:e | A2 r:e A3:e C#4:e A3:e | D3 r:e D3:e F#3:e D3:e | G#2 r:e G#3:e B3:e G#3:e |
          C#3 r:e C#3:e E3:e C#3:e | F#2 r:e F#3:e A3:e F#3:e | B2 r:e B2:e D3:e B2:e | E2 r:e E3:e G#3:e E3:e |
          A2 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e |
          A2 r:e C#3:e C#3:e C#3:e | D3 r:e D3:e D3:e D3:e | D#3 r:e D#3:e D#3:e D#3:e | E3 r:e E3:e E3:e E3:e |
          E#3 r:e E#3:e E#3:e E#3:e | F#3 r:e F#3:e F#3:e F#3:e | C#3 r:e C#3:e C#3:e C#3:e | C#3 r:e C#3:e C#3:e C#3:e |
          F#3 r F#3 | B2 r C#3 | F#3 r:e F#3:e F#2:e F#3:e | B2 r:e B3:e B2:e B3:e |
          E3 r:e E3:e E2:e E3:e | A2 r:e A3:e A2:e A3:e | D3 r:e D4:e D3:e D4:e | D3 r:e D4:e D3:e D4:e |
          D3 r:e D4:e D3:e D4:e | E3 r:e E4:e E3:e E4:e | A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e |
          A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A2 r r | r:h. |
          A2 r:e A3:e A3:e A3:e | D4 r:e D3:e D3:e D3:e | D3 r:e C#3:e C#3:e C#3:e | D3 r:e E3:e E3:e E3:e |
          A2 r r | r:h. | A2 r r | r:h. |
          A2 r r | r:h. | A2 r r | r:h. |
          A2 r r | A2 r r | A2 r r | A2 r r |
          A2 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e | A3 r:e A2:e C#3:e A2:e | E3 r:e E3:e G#3:e E3:e |
          A3 r C#3 | D3 r D3 | E3 r E3 | F#3 r F#3 |
          G#3 r G#3 | A3 A3 G#3 | F#3 E3 D3 | C#3 r C#3 |
          D3 E3 E2 | A2:e A3:e G#3:e F#3:e E3:e D3:e | C#3:e F#3:e E3:e D3:e C#3:e B2:e | A2 A2 A2 |
          D3 E3 E2 | A2:h.
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-g-major-op3-no3-allegro",
    part: "Violin 1",
    title: "Concerto in G major, Op. 3 No. 3, 1st movement (Allegro)",
    composer: "Antonio Vivaldi, RV 310",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 84,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/3/notes1.ily",
    notes: `
      G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e | G5 A5 B5:e A5:s B5:s G5:e B5:e |
      A5:s D6:s A5:s D6:s A5:s D6:s A5:s D6:s B5:e D6:e r:e B5:e | A5:s D6:s A5:s D6:s A5:s D6:s A5:s D6:s B5:e D6:e r:e G5:e |
      F#5:s E5:s D5:s F#5:s G5:s F#5:s E5:s G5:s A5:s G5:s F#5:s A5:s B5:s A5:s G5:s B5:s | C#6:s B5:s A5:s C#6:s D6:e G5:e F#5 E5 |
      D5 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
      G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e |
      B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s |
      D5:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s | D5:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s C5:s G5:s F#5:s G5:s C5:s G5:s F#5:s G5:s |
      B4:s G5:s F#5:s G5:s B4:s G5:s F#5:s G5:s A4:s G5:s F#5:s G5:s A4:s F#5:s E5:s F#5:s | G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e |
      G5 A5 B5:e A5:s B5:s G5:e B5:e | A5:s D6:s A5:s D6:s A5:s D6:s A5:s D6:s B5:e D6:e r:e B5:e |
      A5:s D6:s A5:s D6:s A5:s D6:s A5:s D6:s B5:e D6:e r:e B5:e | A5:s G5:s A5:s B5:s G5:s F#5:s G5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s |
      E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s | E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:s A5:s G5:s A5:s F#5:s E5:s D5:s C#5:s |
      B4:s B5:s A5:s B5:s G5:s F#5:s E5:s D5:s C#5:s E5:s D5:s E5:s C#5:s D5:s B4:s C#5:s | A4:s C#5:s B4:s C#5:s A4:s C#5:s B4:s C#5:s A4:s D5:s C#5:s D5:s A4:s D5:s C#5:s D5:s |
      B4:s D5:s C#5:s D5:s B4:s D5:s C#5:s D5:s B4:s E5:s D5:s E5:s B4:s E5:s D5:s E5:s | C#5:s E5:s D5:s E5:s C#5:s E5:s D5:s E5:s C#5:s F#5:s E5:s F#5:s C#5:s F#5:s E5:s F#5:s |
      D5:s F#5:s E5:s F#5:s D5:s F#5:s E5:s F#5:s D5:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s | C#5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s A5:s D5:s E5:s F#5:s G5:s A5:s B5:s C#6:s |
      D6 r:s D5:s C#5:s D5:s F#4:s D5:s C#5:s D5:s E4:s C#5:s B4:s C#5:s | D5:e C#5:s B4:s A4:e G4:e F#4:e D4:e F#4:e A4:e |
      D5 E5 F#5:e E5:s F#5:s D5:e F#5:e | E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:e A5:e r:e F#5:e |
      E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:e A5:e r:e F#5:e | G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G#5:s F#5:s G#5:s E5:s G#5:s F#5:s G#5:s E5:s |
      A5:s G#5:s A5:s E5:s A5:s G#5:s A5:s E5:s A#5:s G#5:s A#5:s F#5:s A#5:s G#5:s A#5:s F#5:s | B5:e B4:e D5:e F#5:e B5:e A5:s G5:s F#5:e E5:e |
      D5 C#5 B4:s B5:s A5:s B5:s F#5:s B5:s A5:s B5:s | G5:s B5:s A5:s B5:s G5:s B5:s A5:s B5:s E5:s A5:s G5:s A5:s E5:s A5:s G5:s A5:s |
      F#5:s A5:s G5:s A5:s F#5:s A5:s G5:s A5:s D5:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s | E5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s C#5:s F#5:s E5:s F#5:s C#5:s F#5:s E5:s F#5:s |
      D5:s B4:s D5:s F#5:s B5:s B4:s D5:s F#5:s B5:s B4:s D5:s F#5:s B5:s B4:s D5:s F#5:s | B5:s B4:s A4:s B4:s D4:s B4:s A4:s B4:s E4:s B4:s A4:s B4:s E4:s B4:s A4:s B4:s |
      F#4:s B4:s A4:s B4:s F#4:s B4:s A4:s B4:s G4:s B4:s A4:s B4:s G4:s B4:s A4:s B4:s | D4:s B4:s A4:s B4:s D4:s B4:s A4:s B4:s E4:s B4:s A4:s B4:s E4:s B4:s A4:s B4:s |
      F#4:s B4:s A4:s B4:s F#4:e A#4:e B4:e A#4:s G4:s F#4:e E4:e | D4:e B3:e D4:e F#4:e B4 C#5 |
      D5:e C#5:s D5:s B4 D5:e C#5:s B4:s A4:e G4:e | F#4:e D4:e F#4:e A4:e D5 E5 |
      F#5:e E5:s F#5:s D5 G5:e F#5:s E5:s D5:e C5:e | B4:e G4:e B4:e D5:e G5 A5 |
      B5:e A5:s B5:s G5:e D5:e E5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s | D5:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s |
      D5:s G5:s F#5:s G5:s D5:s G5:s F#5:s G5:s C5:s G5:s F#5:s G5:s C5:s G5:s F#5:s G5:s | B4:s G5:s F#5:s G5:s B4:s G5:s F#5:s G5:s A4:s G5:s F#5:s G5:s A4:s F#5:s E5:s F#5:s |
      G5 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
      G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e |
      B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e G5:e A4:e F#5:e G5:e F#5:s E5:s D5:e C5:e |
      B4:e G4:e B4:e D5:e G5 A5 | B5:e A5:s B5:s G5 G5:e F#5:s E5:s D5:e C5:e |
      B4:e D5:e G5:e B4:e A4:e G5:e D4:e F#5:e | G5:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e | G5 F#5 G5 r:e G5:e | F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s G5:e B5:e r:e G5:e | F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s G5:e B5:e r:e G5:e |
          F#5:s E5:s D5:s F#5:s G5:s F#5:s E5:s G5:s A5:s G5:s F#5:s A5:s B5:s A5:s G5:s B5:s | C#6:s B5:s A5:s C#6:s D6:e G5:e F#5 E5 | D5 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
          G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e | B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e D5:e G5:e D5:e r:e E5:e G5:e E5:e |
          r:e D5:e G5:e D5:e r:e E5:e G5:e E5:e | r:e D5:e G5:e D5:e r:e C5:e G5:e C5:e | r:e B4:e G5:e B4:e r:e A4:e F#5:e A4:e | G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e |
          G5 F#5 G5 r:e G5:e | F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s G5:e B5:e r:e G5:e | F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s G5:e B5:e r:e G5:e | E5:e E5:e E5:e E5:e A4:s F#5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s |
          C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s | C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5 r | r:w | r:e A4:e C#5:e A4:e r:e A4:e D5:e A4:e |
          r:e B4:e D5:e B4:e r:e B4:e E5:e B4:e | r:e C#5:e E5:e C#5:e r:e C#5:e F#5:e C#5:e | r:e D5:e F#5:e D5:e r:e D5:e G5:e D5:e | E5:e A4:e G4:e G4:e F#4:e F#4:e E4:e E4:e |
          D4 r D4:e G4:e A4:e A3:e | D5:e C#5:s B4:s A4:e G4:e F#4:e D4:e F#4:e A4:e | D5 C#5 D5 r:e D5:e | C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:e F#5:e r:e D5:e |
          C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:e F#5:e r:e F#5:e | G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G#5:s F#5:s G#5:s E5:s G#5:s F#5:s G#5:s E5:s | A5:s G#5:s A5:s E5:s A5:s G#5:s A5:s E5:s A#5:s G#5:s A#5:s F#5:s A#5:s G#5:s A#5:s F#5:s | B5:e B4:e D5:e F#5:e B5:e A5:s G5:s F#5:e E5:e |
          D5 C#5 B4:e F#5:e B5:e F#5:e | r:e G5:e B5:e G5:e r:e E5:e A5:e E5:e | r:e F#5:e A5:e F#5:e r:e D5:e G5:e D5:e | r:e E5:e G5:e E5:e r:e C#5:e F#5:e C#5:e |
          D5:e F#5:e D5:e B4:e r:e F#5:e D5:e B4:e | r:e D4:e B4:e D4:e r:e E4:e B4:e E4:e | r:e F#4:e B4:e F#4:e r:e G4:e B4:e G4:e | r:e D4:e B4:e D4:e r:e E4:e B4:e E4:e |
          r:e F#4:e A#4:e F#4:e B4:e A#4:s G4:s F#4:e E4:e | D4:e B3:e D4:e F#4:e B4 C#5 | D5:e C#5:s D5:s B4 D5:e C#5:s B4:s A4:e G4:e | F#4:e D4:e F#4:e A4:e D5 E5 |
          F#5:e E5:s F#5:s D5 G5:e F#5:s E5:s D5:e C5:e | B4:e G4:e B4:e D5:e G5 A5 | B5:e A5:s B5:s G5 r:e E5:e G5:e E5:e | r:e D5:e G5:e D5:e r:e E5:e G5:e E5:e |
          r:e D5:e G5:e D5:e r:e C5:e G5:e C5:e | r:e B4:e G5:e B4:e r:e A4:e F#5:e A4:e | G4 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
          G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e | B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e G5:e A4:e F#5:e G5:e F#5:s E5:s D5:e C5:e |
          B4:e G4:e B4:e D5:e G5 F#5 | G5 r G5:e F#5:s E5:s D5:e C5:e | B4:e D5:e G5:e B4:e A4:e G5:e D4:e F#5:e | G5:w
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e | G5 A5 B5:e A5:s B5:s G5:e B5:e | A5:s D6:s A5:s D6:s A5:s D6:s A5:s D6:s B5:e D6:e r:e B5:e | A5:s D6:s A5:s D6:s A5:s D6:s A5:s D6:s B5:e D6:e r:e G5:e |
          F#5:s E5:s D5:s F#5:s G5:s F#5:s E5:s G5:s A5:s G5:s F#5:s A5:s B5:s A5:s G5:s B5:s | C#6:s B5:s A5:s C#6:s D6:e G5:e F#5 E5 | D5 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
          G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e | B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e |
          B3:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e | B3:e B3:e B3:e B3:e A3:e A3:e A3:e A3:e | G3:e G3:e G3:e G3:e C4:e C4:e D4:e D4:e | G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e |
          G5 A5 B5:e A5:s B5:s G5:e G4:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | C#4:e C#4:e C#4:e C#4:e D4:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s |
          E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s | E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e A3:e A3:e A3:e A3:e | A4:e A4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e |
          G4:e G4:e G4:e G4:e G#4:e G#4:e G#4:e G#4:e | A4:e A4:e A4:e A4:e A#4:e A#4:e A#4:e A#4:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | A4:e A4:e G4:e G4:e F#4:e F#4:e E4:e E4:e |
          D4 r D4:e G4:e A4:e A3:e | D5:e C#5:s B4:s A4:e G4:e F#4:e D4:e F#4:e A4:e | D5 E5 F#5:e E5:s F#5:s D5:e F#5:e | E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:e A5:e r:e F#5:e |
          E5:s A5:s E5:s A5:s E5:s A5:s E5:s A5:s F#5:e A5:e r:e F#5:e | G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G#5:s F#5:s G#5:s E5:s G#5:s F#5:s G#5:s E5:s | A5:s G#5:s A5:s E5:s A5:s G#5:s A5:s E5:s A#5:s G#5:s A#5:s F#5:s A#5:s G#5:s A#5:s F#5:s | B5:e B4:e D5:e F#5:e B5:e A5:s G5:s F#5:e E5:e |
          D5 C#5 B4:e D#5:e D#5:e D#5:e | E5:e E5:e E5:e E5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e A#4:e A#4:e A#4:e A#4:e |
          B4 r B3 r | B3 B3 C#4 C#4 | D4 D4 E4 E4 | B3 B3 C#4 C#4 |
          F#4 F#4 B4:e A#4:s G4:s F#4:e E4:e | D4:e B3:e D4:e F#4:e B4 A#4 | B4 r D5:e C#5:s B4:s A4:e G4:e | F#4:e D4:e F#4:e A4:e D5 C#5 |
          D5 r G5:e F#5:s E5:s D5:e C5:e | B4:e G4:e B4:e D5:e G5 F#5 | G5 r:e B4:e C5:e C5:e C5:e C5:e | B4:e B4:e B4:e B4:e C5:e C5:e C5:e C5:e |
          B4:e B4:e B4:e B4:e A4:e A4:e A4:e A4:e | G4:e G4:e G4:e G4:e C4:e C4:e D4:e D4:e | G3 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
          G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e | B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e G5:e A4:e F#5:e G5:e F#5:s E5:s D5:e C5:e |
          B4:e G4:e B4:e D5:e G5 A5 | B5:e A5:s B5:s G5 G5:e F#5:s E5:s D5:e C5:e | B4:e D5:e G5:e B4:e A4:e G5:e D4:e F#5:e | G5:w
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e | G5 F#5 G5 r:e G5:e | F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s G5:e B5:e r:e G5:e | F#5:s A5:s F#5:s A5:s F#5:s A5:s F#5:s A5:s G5:e B5:e r:e G5:e |
          F#5:s E5:s D5:s F#5:s G5:s F#5:s E5:s G5:s A5:s G5:s F#5:s A5:s B5:s A5:s G5:s B5:s | C#6:s B5:s A5:s C#6:s D6:e G5:e F#5 E5 | D5 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
          G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e | B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e |
          B3:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e | B3:e B3:e B3:e B3:e A3:e A3:e A3:e A3:e | G3:e G3:e G3:e G3:e C4:e C4:e D4:e D4:e | G5:e F#5:s E5:s D5:e C5:e B4:e G4:e B4:e D5:e |
          G5 F#5 G5 r:e G4:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | C#4:e C#4:e C#4:e C#4:e D4:s F#5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s |
          C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s D5:s F#5:s | C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e A3:e A3:e A3:e A3:e | A4:e A4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e |
          G4:e G4:e G4:e G4:e G#4:e G#4:e G#4:e G#4:e | A4:e A4:e A4:e A4:e A#4:e A#4:e A#4:e A#4:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | A4:e A4:e G4:e G4:e F#4:e F#4:e E4:e E4:e |
          D4 r D4:e G4:e A4:e A3:e | D5:e C#5:s B4:s A4:e B4:e F#4:e D4:e F#4:e A4:e | D5 C#5 D5 r:e D5:e | C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:e F#5:e r:e D5:e |
          C#5:s E5:s C#5:s E5:s C#5:s E5:s C#5:s E5:s D5:e F#5:e r:e F#5:e | G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s E5:s G#5:s F#5:s G#5:s E5:s G#5:s F#5:s G#5:s E5:s | A5:s G#5:s A5:s E5:s A5:s G#5:s A5:s E5:s A#5:s G#5:s A#5:s F#5:s A#5:s G#5:s A#5:s F#5:s | B5:e B4:e D5:e F#5:e B5:e A5:s G5:s F#5:e E5:e |
          D5 C#5 B4:e D#5:e D#5:e D#5:e | E5:e E5:e E5:e E5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e A#4:e A#4:e A#4:e A#4:e |
          B4 r B3 r | B3 B3 C#4 C#4 | D4 D4 E4 E4 | B3 B3 C#4 C#4 |
          F#4 F#4 B4:e A#4:s G4:s F#4:e E4:e | D4:e B3:e D4:e F#4:e B4 A#4 | B4 r D5:e C#5:s B4:s A4:e G4:e | F#4:e D4:e F#4:e A4:e D5 C#5 |
          D5 r G5:e F#5:s E5:s D5:e C5:e | B4:e G4:e B4:e D5:e G5 F#5 | G5 r:e B4:e C5:e C5:e C5:e C5:e | B4:e B4:e B4:e B4:e C5:e C5:e C5:e C5:e |
          B4:e B4:e B4:e B4:e A4:e A4:e A4:e A4:e | G4:e G4:e G4:e G4:e C4:e C4:e D4:e D4:e | G3 r:s D4:s E4:s F#4:s G4:s A4:s B4:s C5:s D5:e F4:e | F4:e E4:e r:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:e G4:e |
          G4:e F#4:e r:s F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:e A4:e | A4:e G4:e r:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:e B4:e | B4:e A4:e r:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:e C5:e | B4:e G5:e A4:e F#5:e G5:e F#5:s E5:s D5:e C5:e |
          B4:e G4:e B4:e D5:e G5 A5 | B5:e A5:s B5:s G5 G5:e F#5:s E5:s D5:e C5:e | B4:e D5:e G5:e B4:e A4:e G5:e D4:e F#5:e | G5:w
        `,
      },
      {
        name: "Viola 1",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:w | D4 D4 D4 r:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e B4:e |
          A4:e D5:e B4 A4 G4:e B4:e | A4:q. D5:e D5 C#5 | D5:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e E4:e E4:e E4:e E4:e |
          A3:e A3:e A3:e A3:e F#4:e F#4:e F#4:e F#4:e | B3:e B3:e B3:e B3:e G4:e G4:e G4:e G4:e | C4:e C4:e C4:e C4:e A3:e A3:e A3:e A3:e | D4:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e |
          B3:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e | B3:e B3:e B3:e B3:e A3:e A3:e A3:e A3:e | G3:e G3:e G3:e G3:e C4:e C4:e D4:e D4:e | D4 r D4 r |
          D4 D4 D4 r:e G4:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | C#4:e C#4:e C#4:e C#4:e D4:e A4:e A4:e A4:e |
          A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e A4:e A4:e A4:e A4:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e A3:e A3:e A3:e A3:e | A4:e A4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e |
          G4:e G4:e G4:e G4:e G#4:e G#4:e G#4:e G#4:e | A4:e A4:e A4:e A4:e A#4:e A#4:e A#4:e A#4:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | A4:e A4:e G4:e G4:e F#4:e F#4:e E4:e E4:e |
          D4 r D4:e G4:e A4:e A3:e | A3 r A3 r | A4 A4 A4 r:e A4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | B3:e B3:e B4:e B4:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e | B4 r F#4:q. B4:e |
          B4 A#4 B4:e D#5:e D#5:e D#5:e | E5:e E5:e E5:e E5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e A#4:e A#4:e A#4:e A#4:e |
          B4 r B3 r | B3 B3 C#4 C#4 | D4 D4 E4 E4 | B3 B3 C#4 C#4 |
          F#4 F#4 F#4 r | F#4 r F#4 F#4 | F#4 r D4 r | F#4 r A4 A4 |
          A4 r G4 r | D4 r D4 D4 | D4 r:e B4:e C5:e C5:e C5:e C5:e | B4:e B4:e B4:e B4:e C5:e C5:e C5:e C5:e |
          B4:e B4:e B4:e B4:e A4:e A4:e A4:e A4:e | G4:e G4:e G4:e G4:e C4:e C4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e E4:e E4:e E4:e E4:e |
          A3:e A3:e A3:e A3:e F#4:e F#4:e F#4:e F#4:e | B3:e B3:e B3:e B3:e G4:e G4:e G4:e G4:e | C4:e C4:e C4:e C4:e A3:e A3:e A3:e A3:e | D4 A4 B4 r |
          D4 r D4 D4 | D4 r D4 r | D4 r:e G4:e A4 A4 | B4:w
        `,
      },
      {
        name: "Viola 2",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:w | D4 D4 D4 r:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e B4:e |
          A4:e D5:e B4 A4 G4:e B4:e | A4:q. D5:e D5 C#5 | D5:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e E4:e E4:e E4:e E4:e |
          A3:e A3:e A3:e A3:e F#4:e F#4:e F#4:e F#4:e | B3:e B3:e B3:e B3:e G4:e G4:e G4:e G4:e | C4:e C4:e C4:e C4:e A3:e A3:e A3:e A3:e | D4:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e |
          B3:e B3:e B3:e B3:e C4:e C4:e C4:e C4:e | B3:e B3:e B3:e B3:e A3:e A3:e A3:e A3:e | G3:e G3:e G3:e G3:e C4:e C4:e D4:e D4:e | B3 r D4 r |
          D4 D4 D4 r:e G4:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | D5:e D5:e D5:e D4:e G4:e G4:e G4:e G3:e | C#4:e C#4:e C#4:e C#4:e D4:e A4:e A4:e A4:e |
          A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e A4:e A4:e A4:e A4:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e A3:e A3:e A3:e A3:e | A4:e A4:e G4:e G4:e F#4:e F#4:e F#4:e F#4:e |
          G4:e G4:e G4:e G4:e G#4:e G#4:e G#4:e G#4:e | A4:e A4:e A4:e A4:e A#4:e A#4:e A#4:e A#4:e | B4:e B4:e B4:e B4:e B4:e B4:e B4:e B4:e | A4:e A4:e G4:e G4:e F#4:e F#4:e E4:e E4:e |
          D4 r D4:e G4:e A4:e A3:e | F#3 r A3 r | A4 A4 A4 r:e A4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | B3:e B3:e B4:e B4:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e | B4 r F#4:q. B4:e |
          B4 A#4 B4:e D#5:e D#5:e D#5:e | E5:e E5:e E5:e E5:e C#5:e C#5:e C#5:e C#5:e | D5:e D5:e D5:e D5:e B4:e B4:e B4:e B4:e | C#5:e C#5:e C#5:e C#5:e A#4:e A#4:e A#4:e A#4:e |
          B4 r B3 r | B3 B3 C#4 C#4 | D4 D4 E4 E4 | B3 B3 C#4 C#4 |
          F#4 F#4 F#4 r | F#4 r F#4 F#4 | F#4 r D4 r | F#4 r A4 A4 |
          A4 r G4 r | D4 r D4 D4 | D4 r:e B4:e C5:e C5:e C5:e C5:e | B4:e B4:e B4:e B4:e C5:e C5:e C5:e C5:e |
          B4:e B4:e B4:e B4:e A4:e A4:e A4:e A4:e | G4:e G4:e G4:e G4:e C4:e C4:e D4:e D4:e | D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e | G3:e G3:e G3:e G3:e E4:e E4:e E4:e E4:e |
          A3:e A3:e A3:e A3:e F#4:e F#4:e F#4:e F#4:e | B3:e B3:e B3:e B3:e G4:e G4:e G4:e G4:e | C4:e C4:e C4:e C4:e A3:e A3:e A3:e A3:e | D3 D3 D3 r |
          D3 r D3 D3 | D3 r B2 r | D3 r:e D3:e E3 D3 | D3:w
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r:w | G3 D3 G3 r:e G3:e | D4:e D4:e D4:e D3:e G3:e G3:e G3:e G2:e | D4:e D4:e D4:e D3:e G3:e G3:e G3:e G2:e |
          D3 E3 F#3 G3~ | G3 F#3:e G3:e A3 A2 | D3:e D3:e C3:e C3:e B2:e B2:e B2:e B2:e | C3:e C3:e C3:e C3:e C#3:e C#3:e C#3:e C#3:e |
          D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | E3:e E3:e E3:e E3:e E3:e E3:e E3:e E3:e | F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e | G3 r r:h |
          r:w | r:w | r:w | G2 r G2 r |
          G3 D3 G3 G2 | r:w | r:w | r:h D4:e D4:e D4:e D3:e |
          A3:e A3:e A3:e A2:e D4:e D4:e D4:e D3:e | A3:e A3:e A3:e A2:e D3 r | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | D3 r D3 r | D3 A2 D3 r:e D3:e | A3:e A3:e A3:e A2:e D3:e D3:e D3:e D2:e |
          A3:e A3:e A3:e A2:e D3:e D3:e D3:e D2:e | E3:e E3:e E3:e E3:e D3:e D3:e D3:e D3:e | C#3:e C#3:e C#3:e C#3:e F#3:e F#3:e E3:e E3:e | D3 r B2:e C#3:e D3:e E3:e |
          F#3 F#2 B2 r | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:h B2 r | B2 r B2 F#2 | B2:e A2:e G2 F#2 r | D2 r D3 A2 |
          D3:q. C3:e B2 r | G3 r G3 D3 | G3 G2 r:h | r:w |
          r:w | r:w | G2:e G2:e G2:e G2:e B2:e B2:e B2:e B2:e | C3:e C3:e C3:e C3:e C#3:e C#3:e C#3:e C#3:e |
          D3:e D3:e D3:e D3:e D3:e D3:e D3:e D3:e | E3:e E3:e E3:e E3:e E3:e E3:e E3:e E3:e | F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e F#3:e | G3:e B2:s C3:s D3:e D2:e G2 r |
          G2 r G3 D3 | G3 r G3 r | G3 r:e B2:e C3 D3 | G2:w
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-g-major-op3-no3-allegro-3",
    part: "Violin 1",
    title: "Concerto in G major, Op. 3 No. 3, 3rd movement (Allegro)",
    composer: "Antonio Vivaldi, RV 310",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [3, 8],
    bpm: 60,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/3/notes3.ily",
    notes: `
      |: G5:e D5:e G5:e | A5:e D5:e A5:e | B5:e D5:e B5:e | A5:s G5:s A5:e r:e |
      G5:e D5:e G5:e | A5:e D5:e A5:e | B5:e D5:e B5:e | C#5:e A4:e A5:e~ |
      A5:e G5~ | G5:e F#5~ | F#5:e E5~ | E5:e D5~ |
      D5:e C#5 | D5:q. :|: r:s G5:s F#5:s E5:s D5:s C5:s | B4:s A4:s G4:s A4:s B4:s C5:s |
      D5:s C5:s B4:s C5:s D5:s E5:s | F5:s E5:s D5:s E5:s F5:s G5:s | E5:e C5:e C4:e | r:s A5:s G5:s F#5:s E5:s D5:s |
      C#5:s B4:s A4:s B4:s C#5:s D5:s | E5:s D5:s C#5:s D5:s E5:s F#5:s | G5:s F#5:s E5:s F#5:s G5:s A5:s | F#5:e A4:e D4:e |
      r:s B5:s A5:s G5:s F#5:s E5:s | D#5:s C#5:s B4:s C#5:s D#5:s E5:s | F#5:s E5:s D#5:s E5:s F#5:s G5:s | A5:s G5:s F#5:s G5:s A5:s B5:s |
      G5:e. F#5:s E5:e | B4:s E5:s B4:s E5:s B4:s E5:s | C#5:s E5:s C#5:s E5:s C#5:s E5:s | C#5:s F#5:s C#5:s F#5:s C#5:s F#5:s |
      D#5:s F#5:s D#5:s F#5:s D#5:s F#5:s | D#5:s G5:s D#5:s G5:s D#5:s G5:s | E5:s G5:s E5:s G5:s E5:s G5:s | E5:s A5:s E5:s A5:s E5:s A5:s |
      D#5:s C#5:s B4:s C#5:s D#5:s E5:s | F#5:s E5:s D#5:s E5:s F#5:s G5:s | A5:s G5:s F#5:s G5:s A5:s B5:s | A5:s G5:s F#5:s G5:s A5:s B5:s |
      G5:e. F#5:s E5:e | F#5:e B4:e D#5:e | E5:e B4:e E5:e | F#5:e B4:e F#5:e |
      G5:e B4:e G5:e | F#5:s E5:s F#5:e r:e | E5:e B4:e E5:e | F#5:e B4:e F#5:e |
      G5:e B4:e G5:e | A#4:e F#4:e F#5:e~ | F#5:e E5~ | E5:e D5~ |
      D5:e C#5~ | C#5:e B4~ | B4:e A#4 | B4:s B5:s B5:s B5:s B5:s B5:s |
      B4:s B5:s B5:s B5:s B5:s B5:s | B4:s A5:s A5:s A5:s A5:s A5:s | B4:s A5:s A5:s A5:s A5:s A5:s | G#5:s E5:s E5:s E5:s E5:s E5:s |
      E4:s E5:s E5:s E5:s E5:s E5:s | E4:s D5:s D5:s D5:s D5:s D5:s | E4:s D5:s D5:s D5:s D5:s D5:s | C#5:s A5:s A5:s A5:s A5:s A5:s |
      A4:s A5:s A5:s A5:s A5:s A5:s | A4:s G5:s G5:s G5:s G5:s G5:s | A4:s G5:s G5:s G5:s G5:s G5:s | F#5:s D5:s D5:s D5:s D5:s D5:s |
      D4:s D5:s D5:s D5:s D5:s D5:s | D4:s C5:s C5:s C5:s C5:s C5:s | D4:s C5:s C5:s C5:s C5:s C5:s | B4:s G5:s G5:s F5:s F5:s E5:s |
      E5:s A5:s A5:s G5:s G5:s F#5:s | F#5:s B5:s B5:s A5:s A5:s G5:s | G5:s C6:s C6:s B5:s B5:s A#5:s | A#5:s B5:s C#6:s B5:s C#6:s A#5:s |
      B5:s C#6:s D6:s C#6:s D6:s B5:s | C6:s B5:s C6:s D6:s C6:s B5:s | A#5:s D6:s C#6:s B5:s C#6:s A#5:s | B5:s C#6:s D6:s C#6:s D6:s B5:s |
      C6:s B5:s C6:s D6:s C6:s B5:s | A#5:s G#5:s F#5:e B5:e | G5:s F#5:s E5:s G5:s F#5:s E5:s | D5:s C#5:s B4:e B5:e |
      G5:s F#5:s E5:s G5:s F#5:s E5:s | D5:s C#5:s B4:e B5:e | D5:e C#5 | B4:e F#4:e B4:e |
      C#5:e F#4:e C#5:e | D5:e F#4:e D5:e | C#5:s B4:s C#5:e r:e | B4:e F#4:e B4:e |
      C#5:e F#4:e C#5:e | D5:e F#4:e D5:e | C#5:s B4:s C#5:e r:e | D5:e A4:e D5:e |
      E5:e A4:e E5:e | F#5:e A4:e F#5:e | E5:s D5:s E5:e r:e | D5:e A4:e D5:e |
      E5:e A4:e E5:e | F#5:e A4:e F#5:e | E5:e A4:e A5:e~ | A5:e G5~ |
      G5:e F#5~ | F#5:e E5~ | E5:e D5~ | D5:e C5 |
      C5:s B4:s C5:s F#5:s G5:s A5:s | C5:s B4:s C5:s F#5:s G5:s A5:s | C5:s B4:s C5:s F#5:s G5:s A5:s | B4:e D5:e G5:e |
      G5:e E5:e G5:e | B4:e D5:e G5:e | G5:e E5:e G5:e | B4:e D5:e G5:e |
      A4:e D5:e G5:e | A4:e D5:e F#5:e | B5:s C6:s D6:s C6:s D6:s B5:s | A5:s B5:s C6:s B5:s C6:s A5:s |
      B5:s C6:s D6:s C6:s D6:s B5:s | A5:e D5:e r:e | B5:s C6:s D6:s C6:s D6:s B5:s | A5:s B5:s C6:s B5:s C6:s A5:s |
      B5:s C6:s D6:s C6:s D6:s B5:s | A5:e D5:e r:e | r:s G5:s F#5:s G5:s D5:s G5:s | E5:s G5:s F#5:s E5:s A5:e |
      r:s A5:s G5:s A5:s E5:s A5:s | F#5:s A5:s G5:s F#5:s B5:e | r:s B5:s A5:s B5:s F#5:s B5:s | G5:s B5:s A5:s G5:s C6:e |
      r:s C6:s B5:s C6:s G5:s C6:s | A5:s C6:s B5:s A5:s D6:e | r:s D6:s C6:s D6:s A5:s D6:s | B5 r:e |
      G5:e F#5:e r:e | F#5:e E5:e r:e | E5:e D5:e r:e | D5:e C5:e r:e |
      C5:e B4:e G5:e | r:e A4:e F#5:e | G5 r:e | G5:e F#5:e r:e |
      F#5:e E5:e r:e | E5:e D5:e r:e | D5:e C5:e r:e | C5:e B4:e G5:e |
      r:e A4:e F#5:e | G5:e r:e G5:e | G5:e F#5:e F#5:e | G5:q. :|
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          |: G5:e D5:e G5:e | F#5:e D5:e F#5:e | G5:e D5:e G5:e | F#5:s E5:s F#5:e r:e |
          G5:e D5:e G5:e | F#5:e D5:e F#5:e | G5:e D5:e G5:e | E5:e r:e E5:e |
          D5:e B5:e D5:e | C#5:e A5:e C#5:e | B4:e G5:e B4:e | A4:e F#5:e A4:e |
          G4:e E5:e G4:e | F#4:q. :|: B4:e B3:e B4:e | B4:e B3:e B4:e |
          B4:e B3:e B4:e | B4:e B3:e B4:e | G4 r:e | C#5:e C#4:e C#5:e |
          C#5:e C#4:e C#5:e | C#5:e C#4:e C#5:e | C#5:e C#4:e C#5:e | A4 r:e |
          D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e |
          B4 r:e | B4:e B4:e B4:e | C#5:e C#5:e C#5:e | C#5:e C#5:e C#5:e |
          D#5:e D#5:e D#5:e | D#5:e D#5:e D#5:e | E5:e E5:e E5:e | E5:e E5:e E4:e |
          F#4 r:e | F#4 r:e | F#4 r:e | F#4 r:e |
          E4:e. F#4:s G4:e | A4:e B4:e B3:e | E5:e B4:e E5:e | D#5:e B4:e D#5:e |
          E5:e B4:e E5:e | D#5:s C#5:s D#5:e r:e | E5:e B4:e E5:e | D#5:e B4:e D#5:e |
          E5:e B4:e E5:e | C#5:e r:e C#5:e | B4:e G5:e B4:e | A4:e F#5:e A4:e |
          G4:e E5:e G4:e | F#4:e D5:e F#4:e | E4:e C#5:e E4:e | D4 r:e |
          B5 r:e | A5 r:e | A5 r:e | G#5 r:e |
          E5 r:e | D5 r:e | D5 r:e | C#5 r:e |
          A5 r:e | G5 r:e | G5 r:e | F#5 r:e |
          D5 r:e | C5 r:e | C5 r:e | B4 r:e |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | B4:e F#4:e B4:e |
          A#4:e F#4:e A#4:e | B4:e F#4:e B4:e | A#4 r:e | B4:e F#4:e B4:e |
          A#4:e F#4:e A#4:e | B4:e F#4:e B4:e | A#4 r:e | D5:e A4:e D5:e |
          C#5:e A4:e C#5:e | D5:e A4:e D5:e | C#5:s B4:s C#5:e r:e | D5:e A4:e D5:e |
          C#5:e A4:e C#5:e | D5:e A4:e D5:e | C#5:e r:e E5:e | D5:e B5:e D5:e |
          C#5:e A5:e C#5:e | B4:e G5:e B4:e | A4:e F#5:e A4:e | G4:e E5:e G4:e |
          A4:e r:e r:e | A4:e r:e r:e | A4:e r:e r:e | B4:e r:e r:e |
          G5:e r:e r:e | G5:e r:e r:e | G5:e r:e r:e | G5:e r:e r:e |
          G5:e r:e r:e | F#5:e r:e r:e | G5:s A5:s B5:s A5:s B5:s G5:s | F#5:s G5:s A5:s G5:s A5:s F#5:s |
          G5:s A5:s B5:s A5:s B5:s G5:s | F#5 r:e | G5:s A5:s B5:s A5:s B5:s G5:s | F#5:s G5:s A5:s G5:s A5:s F#5:s |
          G5:s A5:s B5:s A5:s B5:s G5:s | F#5 r:e | G5 r:e | G5 r:e |
          A5 r:e | A5 r:e | B5 r:e | B5 r:e |
          C6 r:e | C6 r:e | D6 r:e | D6 r:e |
          D5:e D5:e r:e | D5:e C5:e r:e | C5:e B4:e r:e | B4:e A4:e r:e |
          A4:e G4:e G5:e | r:e A4:e D5:e | B4 r:e | D5:e D5:e r:e |
          D5:e C5:e r:e | C5:e B4:e r:e | B4:e A4:e r:e | A4:e G4:e G5:e |
          r:e A4:e D5:e | B4:e r:e B4:e | A4:e A4:e A4:e | B4:q. :|
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          |: G5:e D5:e G5:e | A5:e D5:e A5:e | B5:e D5:e B5:e | A5:s G5:s A5:e r:e |
          G5:e D5:e G5:e | A5:e D5:e A5:e | B5:e D5:e B5:e | C#5:e A4:e A5:e~ |
          A5:e G5~ | G5:e F#5~ | F#5:e E5~ | E5:e D5~ |
          D5:e C#5 | D5:q. :|: B4:e B3:e B4:e | B4:e B3:e B4:e |
          B4:e B3:e B4:e | B4:e B3:e B4:e | G4 r:e | C#5:e C#4:e C#5:e |
          C#5:e C#4:e C#5:e | C#5:e C#4:e C#5:e | C#5:e C#4:e C#5:e | A4 r:e |
          D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e |
          B4 r:e | B4:e B4:e B4:e | C#5:e C#5:e C#5:e | C#5:e C#5:e C#5:e |
          D#5:e D#5:e D#5:e | D#5:e D#5:e D#5:e | E5:e E5:e E5:e | E5:e E5:e E4:e |
          D#4 r:e | D#4 r:e | D#4 r:e | D#4 r:e |
          E4:e. F#4:s G4:e | A4:e B4:e B3:e | E5:e B4:e E5:e | F#5:e B4:e F#5:e |
          G5:e B4:e G5:e | F#5:s E5:s F#5:e r:e | E5:e B4:e E5:e | F#5:e B4:e F#5:e |
          G5:e B4:e G5:e | A#4:e F#4:e F#5:e~ | F#5:e E5~ | E5:e D5~ |
          D5:e C#5~ | C#5:e B4~ | B4:e A#4 | A#4 r:e |
          F#5 r:e | F#5 r:e | F#5 r:e | E5 r:e |
          B4 r:e | B4 r:e | B4 r:e | A4 r:e |
          E5 r:e | E5 r:e | E5 r:e | D5 r:e |
          A4 r:e | A4 r:e | A4 r:e | G4 r:e |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | B4:e F#4:e B4:e |
          C#5:e F#4:e C#5:e | D5:e F#4:e D5:e | C#5:s B4:s C#5:e r:e | B4:e F#4:e B4:e |
          C#5:e F#4:e C#5:e | D5:e F#4:e D5:e | C#5:s B4:s C#5:e r:e | D5:e A4:e D5:e |
          E5:e A4:e E5:e | F#5:e A4:e F#5:e | E5:s D5:s E5:e r:e | D5:e A4:e D5:e |
          E5:e A4:e E5:e | F#5:e A4:e F#5:e | E5:e A4:e A5:e~ | A5:e G5~ |
          G5:e F#5~ | F#5:e E5~ | E5:e D5~ | D5:e C5 |
          C5:e r:e r:e | C5:e r:e r:e | C5:e r:e r:e | B4:e r:e r:e |
          G5:e r:e r:e | G5:e r:e r:e | G5:e r:e r:e | G5:e r:e r:e |
          A5:e r:e r:e | A5:e r:e r:e | B5:s C6:s D6:s C6:s D6:s B5:s | A5:s B5:s C6:s B5:s C6:s A5:s |
          B5:s C6:s D6:s C6:s D6:s B5:s | A5:e D5:e r:e | B5:s C6:s D6:s C6:s D6:s B5:s | A5:s B5:s C6:s B5:s C6:s A5:s |
          B5:s C6:s D6:s C6:s D6:s B5:s | A5:e D5:e r:e | D5 r:e | E5 r:e |
          E5 r:e | F#5 r:e | F#5 r:e | G5 r:e |
          G5 r:e | A5 r:e | A5 r:e | B5 r:e |
          G5:e F#5:e r:e | F#5:e E5:e r:e | E5:e D5:e r:e | D5:e C5:e r:e |
          C5:e B4:e G5:e | r:e A4:e F#5:e | G5 r:e | G5:e F#5:e r:e |
          F#5:e E5:e r:e | E5:e D5:e r:e | D5:e C5:e r:e | C5:e B4:e G5:e |
          r:e A4:e F#5:e | G5:e r:e G5:e | G5:e F#5:e F#5:e | G5:q. :|
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          |: G5:e D5:e G5:e | F#5:e D5:e F#5:e | G5:e D5:e G5:e | F#5:s E5:s F#5:e r:e |
          G5:e D5:e G5:e | F#5:e D5:e F#5:e | G5:e D5:e G5:e | E5:e r:e E5:e |
          D5:e B5:e D5:e | C#5:e A5:e C#5:e | B4:e G5:e B4:e | A4:e F#5:e A4:e |
          G4:e E5:e G4:e | F#4:q. :|: B4:e B3:e B4:e | B4:e B3:e B4:e |
          B4:e B3:e B4:e | B4:e B3:e B4:e | G4 r:e | C#5:e C#4:e C#5:e |
          C#5:e C#4:e C#5:e | C#5:e C#4:e C#5:e | C#5:e C#4:e C#5:e | A4 r:e |
          D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e | D#5:e D#4:e D#5:e |
          B4 r:e | B4:e B4:e B4:e | C#5:e C#5:e C#5:e | C#5:e C#5:e C#5:e |
          D#5:e D#5:e D#5:e | D#5:e D#5:e D#5:e | E5:e E5:e E5:e | E5:e E5:e E4:e |
          D#4 r:e | D#4 r:e | D#4 r:e | D#4 r:e |
          E4:e. F#4:s G4:e | A4:e B4:e B3:e | E5:e B4:e E5:e | D#5:e B4:e D#5:e |
          E5:e B4:e E5:e | D#5:s C#5:s D#5:e r:e | E5:e B4:e E5:e | D#5:e B4:e D#5:e |
          E5:e B4:e E5:e | C#5:e r:e C#5:e | B4:e G5:e B4:e | A4:e F#5:e A4:e |
          G4:e E5:e G4:e | F#4:e D5:e F#4:e | E4:e C#5:e E4:e | D4 r:e |
          F#5 r:e | F#5 r:e | F#5 r:e | E5 r:e |
          B4 r:e | B4 r:e | B4 r:e | A4 r:e |
          E5 r:e | E5 r:e | E5 r:e | D5 r:e |
          A4 r:e | A4 r:e | A4 r:e | G4 r:e |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | B4:e F#4:e B4:e |
          A#4:e F#4:e A#4:e | B4:e F#4:e B4:e | A#4 r:e | B4:e F#4:e B4:e |
          A#4:e F#4:e A#4:e | B4:e F#4:e B4:e | A#4 r:e | D5:e A4:e D5:e |
          C#5:e A4:e C#5:e | D5:e A4:e D5:e | C#5:s B4:s C#5:e r:e | D5:e A4:e D5:e |
          C#5:e A4:e C#5:e | D5:e A4:e D5:e | C#5:e r:e E5:e | D5:e B5:e D5:e |
          C#5:e A5:e C#5:e | B4:e G5:e B4:e | A4:e F#5:e A4:e | G4:e E5:e G4:e |
          F#4:e r:e r:e | F#4:e r:e r:e | F#4:e r:e r:e | G4:e r:e r:e |
          G5:e r:e r:e | G5:e r:e r:e | G5:e r:e r:e | G5:e r:e r:e |
          A5:e r:e r:e | A5:e r:e r:e | G5:s A5:s B5:s A5:s B5:s G5:s | F#5:s G5:s A5:s G5:s A5:s F#5:s |
          G5:s A5:s B5:s A5:s B5:s G5:s | F#5 r:e | G5:s A5:s B5:s A5:s B5:s G5:s | F#5:s G5:s A5:s G5:s A5:s F#5:s |
          G5:s A5:s B5:s A5:s B5:s G5:s | F#5 r:e | D5 r:e | E5 r:e |
          E5 r:e | F#5 r:e | F#5 r:e | G5 r:e |
          G5 r:e | A5 r:e | A5 r:e | B5 r:e |
          D5:e D5:e r:e | D5:e C5:e r:e | C5:e B4:e r:e | B4:e A4:e r:e |
          A4:e G4:e G5:e | r:e A4:e D5:e | B4 r:e | D5:e D5:e r:e |
          D5:e C5:e r:e | C5:e B4:e r:e | B4:e A4:e r:e | A4:e G4:e G5:e |
          r:e A4:e D5:e | B4:e r:e B4:e | A4:e A4:e A4:e | B4:q. :|
        `,
      },
      {
        name: "Viola 1",
        instrument: "cello",
        clef: "alto",
        notes: `
          |: B4:e r:e B4:e | A4:e r:e A4:e | G4:e r:e G4:e | A4 r:e |
          B4:e r:e B4:e | A4:e r:e A4:e | G4:e r:e D4:e | A4:e r:e r:e |
          B4:e D5:e B4:e | A4:e C#5:e A4:e | G4:e B4:e G4:e | F#4:e A4:e F#4:e |
          E4:e G4:e E4:e | D4:q. :|: G4:e G3:e G4:e | G4:e G3:e G4:e |
          G4:e G3:e G4:e | G4:e G3:e G4:e | B3 r:e | A4:e A3:e A4:e |
          A4:e A3:e A4:e | A4:e A3:e A4:e | A4:e A3:e A4:e | D4 r:e |
          B4:e B3:e B4:e | B4:e B3:e B4:e | B4:e B3:e B4:e | B4:e B3:e B4:e |
          E4 r:e | G4:e G4:e G4:e | A4:e A4:e A4:e | A#4:e A#4:e A#4:e |
          B4:e B4:e B4:e | B4:e B4:e B4:e | C5:e C5:e C5:e | C5:e C5:e C4:e |
          B3 r:e | B3 r:e | B3 r:e | B3 r:e |
          E4:e. F#4:s G4:e | A4:e B4:e B3:e | G4:e r:e G4:e | F#4:e r:e F#4:e |
          E4:e r:e E4:e | F#4 r:e | G4:e r:e G4:e | F#4:e r:e F#4:e |
          E4:e r:e B3:e | F#4:e r:e r:e | G4:e B4:e G4:e | F#4:e A4:e F#4:e |
          E4:e G4:e E4:e | D4:e F#4:e D4:e | C#4:e E4:e C#4:e | B3 r:e |
          D#5 r:e | D#5 r:e | D#5 r:e | B4 r:e |
          G#4 r:e | G#4 r:e | G#4 r:e | E4 r:e |
          C#5 r:e | C#5 r:e | C#5 r:e | A4 r:e |
          F#4 r:e | F#4 r:e | F#4 r:e | D4 r:e |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | F#4:e r:e F#4:e |
          F#4:e r:e F#4:e | F#4:e r:e F#4:e | F#4 r:e | F#4:e r:e F#4:e |
          F#4:e r:e F#4:e | F#4:e r:e F#4:e | F#4 r:e | A4:e r:e A4:e |
          A4:e r:e A4:e | A4:e r:e A4:e | A4 r:e | A4:e r:e A4:e |
          A4:e r:e A4:e | A4:e r:e A4:e | A4:e r:e r:e | B4:e D5:e B4:e |
          A4:e C#5:e A4:e | G4:e B4:e G4:e | F#4:e A4:e F#4:e | E4:e G4:e E4:e |
          D4:e r:e r:e | D4:e r:e r:e | D4:e r:e r:e | D4:e r:e r:e |
          E4:e r:e r:e | D4:e r:e r:e | E4:e r:e r:e | D4:e r:e r:e |
          D4:e r:e r:e | D4:e r:e r:e | D4:e r:e G4:e | A4:e r:e r:e |
          G4:e r:e r:e | A4 r:e | G4:e r:e r:e | A4:e r:e r:e |
          G4:e r:e r:e | A4 r:e | B4 r:e | G4 r:e |
          C#5 r:e | A4 r:e | D#5 r:e | B4 r:e |
          E5 r:e | C5 r:e | A4 r:e | G4 r:e |
          B4:e A4:e r:e | B4:e G4:e r:e | A4:e F#4:e r:e | G4:e E4:e r:e |
          F#4:e D4:e D4:e | E4:e D4 | D4 r:e | B4:e A4:e r:e |
          B4:e G4:e r:e | A4:e F#4:e r:e | G4:e E4:e r:e | F#4:e D4:e D4:e |
          E4:e D4 | D4:e r:e D4:e | E4:e D4:e D4:e | D4:q. :|
        `,
      },
      {
        name: "Viola 2",
        instrument: "cello",
        clef: "alto",
        notes: `
          |: D4:e r:e D4:e | D4:e r:e D4:e | D4:e r:e D4:e | D4 r:e |
          D4:e r:e D4:e | D4:e r:e D4:e | D4:e r:e D4:e | C#4:e r:e A4:e |
          F#4:e D4:e r:e | E4:e C#4:e r:e | D4:e B3:e r:e | C#4:e A3:e r:e |
          B3:e r:e A3:e | A3:q. :|: G4:e G3:e G4:e | G4:e G3:e G4:e |
          G4:e G3:e G4:e | G4:e G3:e G4:e | C4 r:e | A4:e A3:e A4:e |
          A4:e A3:e A4:e | A4:e A3:e A4:e | A4:e A3:e A4:e | D4 r:e |
          B4:e B3:e B4:e | B4:e B3:e B4:e | B4:e B3:e B4:e | B4:e B3:e B4:e |
          E4 r:e | G4:e G4:e G4:e | A4:e A4:e A4:e | A#4:e A#4:e A#4:e |
          B4:e B4:e B4:e | B4:e B4:e B4:e | C5:e C5:e C5:e | C5:e C5:e C4:e |
          B3 r:e | B3 r:e | B3 r:e | B3 r:e |
          E4:e. F#4:s G4:e | A4:e B4:e B3:e | B3:e r:e B3:e | B3:e r:e B3:e |
          B3:e r:e B3:e | B3 r:e | B3:e r:e B3:e | B3:e r:e B3:e |
          B3:e r:e B3:e | G#3:e r:e F#4:e | D4:e B3:e r:e | C#4:e A3:e r:e |
          B3:e G3:e r:e | A3:e F#3:e r:e | G3:e r:e F#3:e | F#3 r:e |
          B4 r:e | B4 r:e | B4 r:e | B4 r:e |
          E4 r:e | E4 r:e | E4 r:e | E4 r:e |
          A4 r:e | A4 r:e | A4 r:e | A4 r:e |
          D4 r:e | D4 r:e | D4 r:e | D4 r:e |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | D4:e r:e D4:e |
          C#4:e r:e C#4:e | B3:e r:e B3:e | C#4 r:e | D4:e r:e D4:e |
          C#4:e r:e C#4:e | B3:e r:e B3:e | C#4 r:e | F#4:e r:e F#4:e |
          E4:e r:e E4:e | D4:e r:e D4:e | E4 r:e | F#4:e r:e F#4:e |
          E4:e r:e E4:e | D4:e r:e D4:e | E4:e r:e A4:e | F#4:e D4:e r:e |
          E4:e C#4:e r:e | D4:e B3:e r:e | C#4:e A3:e r:e | B3:e G3:e r:e |
          A3:e r:e r:e | A3:e r:e r:e | D4:e r:e r:e | D4:e r:e r:e |
          C4:e r:e r:e | B3:e r:e r:e | C4:e r:e r:e | B3:e r:e r:e |
          A3:e r:e r:e | D4:e r:e r:e | B3:e r:e D4:e | D4:e r:e r:e |
          D4:e r:e r:e | D4 r:e | D4:e r:e r:e | D4:e r:e r:e |
          D4:e r:e r:e | D4 r:e | G4 r:e | C4 r:e |
          A4 r:e | D4 r:e | B4 r:e | E4 r:e |
          C5 r:e | F#4 r:e | F#4 r:e | D4 r:e |
          D4:e F#4:e r:e | G4:e G4:e r:e | F#4:e F#4:e r:e | E4:e E4:e r:e |
          D4:e D4:e B3:e | A3 A3:e | G3 r:e | D4:e F#4:e r:e |
          G4:e G4:e r:e | F#4:e F#4:e r:e | E4:e E4:e r:e | D4:e D4:e B3:e |
          A3 A3:e | G3:e r:e B3:e | C4:e A3:e D4:e | B3:q. :|
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          |: G3:s A3:s B3:s A3:s B3:s G3:s | D3:s E3:s F#3:s E3:s F#3:s D3:s | G3:s A3:s B3:s A3:s B3:s G3:s | D4:e D3:e r:e |
          G3:s A3:s B3:s A3:s B3:s G3:s | D3:s E3:s F#3:s E3:s F#3:s D3:s | G3:s A3:s B3:s A3:s B3:s G3:s | A3:s B3:s C#4:s B3:s C#4:s A3:s |
          B3:s A3:s B3:s C#4:s D4:s E4:s | A3:s G3:s A3:s B3:s C#4:s D4:s | G3:s F#3:s G3:s A3:s B3:s C#4:s | F#3:s E3:s F#3:s G3:s A3:s B3:s |
          E3:s D3:s E3:s F#3:s G3:s A3:s | D3:q. :|: r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | r:q. | r:q. |
          r:q. | r:q. | E3:s F#3:s G3:s F#3:s G3:s E3:s | B2:s C#3:s D#3:s C#3:s D#3:s B2:s |
          E3:s F#3:s G3:s F#3:s G3:s E3:s | B3:e B2:e r:e | E3:s F#3:s G3:s F#3:s G3:s E3:s | B2:s C#3:s D#3:s C#3:s D#3:s B2:s |
          E3:s F#3:s G3:s F#3:s G3:s E3:s | F#3:s G#3:s A#3:s G#3:s A#3:s F#3:s | G3:s F#3:s G3:s A3:s B3:s C#4:s | F#3:s E3:s F#3:s G3:s A3:s B3:s |
          E3:s D3:s E3:s F#3:s G3:s A3:s | D3:s C#3:s D3:s E3:s F#3:s G3:s | C#3:s B2:s C#3:s D3:s E3:s F#3:s | B2 r:e |
          B2 r:e | B2 r:e | B2 r:e | E3 r:e |
          E3 r:e | E3 r:e | E3 r:e | A2 r:e |
          A2 r:e | A2 r:e | A2 r:e | D3 r:e |
          D3 r:e | D3 r:e | D3 r:e | G3:e r:e B3:e |
          C4:e r:e C#4:e | D4:e r:e D#4:e | E4:e r:e E3:e | F#3 E3:e |
          C3:e A2:e C3:e | E3:q. | F#3 E3:e | C3:e A2:e C3:e |
          E3:q. | F#3:e. E3:s D3:e | E3:e A#2 | B2:e. C#3:s D3:s G3:s |
          E3:e A#2 | B2:e. C#3:s D3:s B2:s | E3:e F#3:e F#2:e | B2:s C#3:s D3:s C#3:s D3:s B2:s |
          F#3:s G#3:s A#3:s G#3:s A#3:s F#3:s | B2:s C#3:s D3:s C#3:s D3:s B2:s | F#3:e F#2:e r:e | B2:s C#3:s D3:s C#3:s D3:s B2:s |
          F#3:s G#3:s A#3:s G#3:s A#3:s F#3:s | B2:s C#3:s D3:s C#3:s D3:s B2:s | F#3:e F#2:e r:e | D3:s E3:s F#3:s E3:s F#3:s D3:s |
          A2:s B2:s C#3:s B2:s C#3:s A2:s | D3:s E3:s F#3:s E3:s F#3:s D3:s | A2 r:e | D3:s E3:s F#3:s E3:s F#3:s D3:s |
          A2:s B2:s C#3:s B2:s C#3:s A2:s | D3:s E3:s F#3:s E3:s F#3:s D3:s | A3:s B3:s C#4:s B3:s C#4:s A3:s | B3:s A3:s B3:s C#4:s D4:s E4:s |
          A3:s G3:s A3:s B3:s C#4:s D4:s | G3:s F#3:s G3:s A3:s B3:s C#4:s | F#3:s E3:s F#3:s G3:s A3:s B3:s | E3:s D3:s E3:s F#3:s G3:s A3:s |
          D3:e r:e r:e | D3:e r:e r:e | D3:e r:e r:e | G3:e r:e r:e |
          C3:e r:e r:e | G3:e r:e r:e | C3:e r:e r:e | G2:e r:e r:e |
          D3:e r:e r:e | D2:e r:e r:e | G3:e G2:e G3:e | D4:e D3:e D4:e |
          G3:e G2:e G3:e | D4:e D3:e r:e | G3:e G2:e G3:e | D4:e D3:e D4:e |
          G3:e G2:e G3:e | D4:e D3:e r:e | B3 r:e | C4 r:e |
          C#4 r:e | D4 r:e | D#4 r:e | E4 r:e |
          E3 r:e | F#3 r:e | F#3 r:e | G3 r:e |
          G3:e D4:e r:e | G3:e C4:e r:e | F#3:e B3:e r:e | E3:e A3:e r:e |
          D3:e G3:e B2:e | C3:e D3:e D2:e | G2 r:e | G3:e D4:e r:e |
          G3:e C4:e r:e | F#3:e B3:e r:e | E3:e A3:e r:e | D3:e G3:e B2:e |
          C3:e D3:e D2:e | G2:e r:e G2:e | C3:e D3:e D2:e | G2:q. :|
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-g-major-op3-no3-largo",
    part: "Violin 1",
    title: "Concerto in G major, Op. 3 No. 3, 2nd movement (Largo)",
    composer: "Antonio Vivaldi, RV 310",
    genre: "classical",
    key: "E minor",
    fifths: 1,
    time: [3, 4],
    bpm: 46,
    level: "Intermediate",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/3/notes2.ily",
    notes: `
      E5 E5 E5 | E5:s B4:s A4:s B4:s G5:s E5:s D#5:s E5:s B5:s G5:s F#5:s E5:s |
      D#5 D#5 D#5 | D#5:s B4:s A4:s B4:s F#5:s B4:s A4:s B4:s A5:s B4:s A4:s B4:s |
      E5 E5 E5 | E5:s G5:s F#5:s E5:s B5:s G5:s F#5:s E5:s B5:s G#5:s F#5:s E5:s |
      D5 D5 D5 | D5:s C#5:s D5:s B5:s G#5:s D5:s C#5:s D5:s B5:s D5:s C5:s B4:s |
      C5 C5 C5 | C5:s E5:s C5:s B4:s A4:s E4:s A4:s C5:s E5:s A4:s C5:s E5:s |
      A#5 A#5 A#5 | B5:s F#5:s D5:s C#5:s B4:s D5:s C#5:s B4:s F#5:s D5:s C#5:s B4:s |
      B5:s G5:s F#5:s E5:s B5:s G5:s F#5:s E5:s B5:s G5:s F#5:s E5:s | A#5:s F#5:s E5:s C#5:s A#4:s F#4:s E4:s F#4:s A#4:s C#5:s E5:s A#5:s |
      B5 B5 B5 | A5 A5 A5 |
      G#5:s D5:s D5:s B5:s B5:s D5:s D5:s G#5:s G#5:s B5:s A5:s G#5:s | A5 A5 A5 |
      G5 G5 G5 | F#5:s D5:s D5:s A5:s A5:s D5:s D5:s F#5:s F#5:s A5:s G5:s F#5:s |
      B5:s D#5:s D#5:s F#5:s F#5:s B4:s B4:s F#5:s F#5:s A5:s A5:s F#5:s | G5:s E5:s E5:s F5:s F5:s G#5:s G#5:s A5:s A5:s A#5:s A#5:s B5:s |
      B5~ B5:s B4:s A4:s B4:s A5:s B4:s A4:s B4:s | G5:e F#5:s E5:s D#5:q. E5:e |
      E5 E5 E5 | G#5:e B5:e B5:s A5:s G#5:s F#5:s E5:s D5:s C5:s B4:s |
      C5:e E5:e E5:s D5:s C5:s B4:s A4:s G4:s F#4:s E4:s | D#5:s B4:s A4:s B4:s F#5:s B4:s A4:s B4:s A5:s B4:s A4:s B4:s |
      G5:e F#5:s E5:s D#5:q. E5:e | E5 G5 G5 |
      F#5 F#5 F#5 | E5:h.
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          G5 G5 G5 | G5 r r | F#5 F#5 F#5 | A5 r r |
          G5 G5 G5 | G5 r r | E5 E5 E5 | E5 r r |
          E5 E5 E5 | E5 r r | E5 E5 E5 | D5 r r |
          C#5 r r | C#5 r r | D5 D5 D5 | D#5 D#5 D#5 |
          D5 r r | C5 C5 C5 | C#5 C#5 C#5 | D5 r r |
          r:h. | r:h. | r:h. | r:h. |
          E5 E5 E5 | D5 r r | r:h. | r:h. |
          r:h. | r E5 E5 | E5 D#5 D#5 | E5:h.
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          G5 G5 G5 | G5 r r | F#5 F#5 F#5 | A5 r r |
          G5 G5 G5 | G5 r r | E5 E5 E5 | E5 r r |
          E5 E5 E5 | E5 r r | E5 E5 E5 | D5 r r |
          C#5 r r | C#5 r r | D5 D5 D5 | D#5 D#5 D#5 |
          D5 r r | C5 C5 C5 | C#5 C#5 C#5 | D5 r r |
          r:h. | r:h. | r:h. | r:h. |
          G5 G5 G5 | G#5 r r | r:h. | r:h. |
          r:h. | r G5 G5 | F#5 F#5 F#5 | E5:h.
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          E5 E5 E5 | E5 r r | D#5 D#5 D#5 | D#5 r r |
          E5 E5 E5 | E5 r r | D5 D5 D5 | D5 r r |
          C5 C5 C5 | C5 r r | A#5 A#5 A#5 | B5 r r |
          B5 r r | A#5 r r | B5 B5 B5 | A5 A5 A5 |
          G#5 r r | A5 A5 A5 | G5 G5 G5 | F#5 r r |
          r:h. | r:h. | r:h. | r:h. |
          G5 G5 G5 | D5 r r | r:h. | r:h. |
          r:h. | r E5 E5 | E5 D#5 D#5 | E5:h.
        `,
      },
      {
        name: "Viola 1",
        instrument: "cello",
        clef: "alto",
        notes: `
          B4 B4 B4 | B4 r r | B4 B4 B4 | B4 r r |
          B4 B4 B4 | B4 r r | B4 B4 B4 | B4 r r |
          A4 A4 A4 | A4 r r | C#5 C#5 C#5 | B4 r r |
          G4 r r | F#4 r r | F#4 F#4 F#4 | F#4 F#4 F#4 |
          E4 r r | E4 E4 E4 | E4 E4 E4 | D4 r r |
          r:h. | r:h. | r:h. | r:h. |
          B4 B4 B4 | B4 r r | r:h. | r:h. |
          r:h. | r B4 B4 | C5 B4 B4 | B4:h.
        `,
      },
      {
        name: "Viola 2",
        instrument: "cello",
        clef: "alto",
        notes: `
          B4 B4 B4 | B4 r r | B4 B4 B4 | F#4 r r |
          G4 B3 B3 | B3 r r | G#4 G#4 G#4 | G#4 r r |
          E4 E4 E4 | E4 r r | F#4 F#4 F#4 | F#4 r r |
          G4 r r | F#4 r r | F#4 F#4 F#4 | B3 B3 B3 |
          B3 r r | A3 A3 A3 | A3 A3 A3 | A3 r r |
          r:h. | r:h. | r:h. | r:h. |
          B4 B4 B4 | E4 r r | r:h. | r:h. |
          r:h. | r G4 G4 | A4 F#4 B4 | G4:h.
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          E3 E3 E3 | E3 r r | B2 B2 B2 | B2 r r |
          E3 E3 E3 | E3 r r | G#3 G#3 G#3 | G#3 r r |
          A3 A3 A3 | A3 r r | F#3 F#3 F#3 | B2 r r |
          E3 r r | F#3 r r | B2 B2 B2 | B2 B2 B2 |
          E3 r r | A2 A2 A2 | A2 A2 A2 | D3 D3 D3 |
          D#3 D#3 D#3 | E3 r r | D#3 D#3 D#3 | E3:e A3:e B3 B2 |
          E3 E3 E3 | E3:h. | A2:h. | B2 B2 B2 |
          E3:e A3:e B3 B2 | E3 E3 E3 | A3 B3 B2 | E3:h.
        `,
      },
    ],
  },
  {
    slug: "bach-cello-suite-1-prelude",
    title: "Prelude from Cello Suite No. 1 (in violin range)",
    composer: "Johann Sebastian Bach, Cello Suite No. 1, BWV 1007 (transposed up two octaves)",
    genre: "classical",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 66,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1007/bwv1007/bwv1007-lys/bwv1007_prelude.ly",
    notes: `
      G4:s D5:s B5:s A5:s B5:s D5:s B5:s D5:s G4:s D5:s B5:s A5:s B5:s D5:s B5:s D5:s | G4:s E5:s C6:s B5:s C6:s E5:s C6:s E5:s G4:s E5:s C6:s B5:s C6:s E5:s C6:s E5:s |
      G4:s F#5:s C6:s B5:s C6:s F#5:s C6:s F#5:s G4:s F#5:s C6:s B5:s C6:s F#5:s C6:s F#5:s | G4:s G5:s B5:s A5:s B5:s G5:s B5:s G5:s G4:s G5:s B5:s A5:s B5:s G5:s B5:s F#5:s |
      G4:s E5:s B5:s A5:s B5:s G5:s F#5:s G5:s E5:s G5:s F#5:s G5:s B4:s D5:s C#5:s B4:s | C#5:s G5:s A5:s G5:s A5:s G5:s A5:s G5:s C#5:s G5:s A5:s G5:s A5:s G5:s A5:s G5:s |
      F#5:s A5:s D6:s C#6:s D6:s A5:s G5:s A5:s F#5:s A5:s G5:s A5:s D5:s F#5:s E5:s D5:s | E4:s B4:s G5:s F#5:s G5:s B4:s G5:s B4:s E4:s B4:s G5:s F#5:s G5:s B4:s G5:s B4:s |
      E4:s C#5:s D5:s E5:s D5:s C#5:s B4:s A4:s G5:s F#5:s E5:s D6:s C#6:s B5:s A5:s G5:s | F#5:s E5:s D5:s D6:s A5:s D6:s F#5:s A5:s D5:s E5:s F#5:s A5:s G5:s F#5:s E5:s D5:s |
      G#5:s D5:s F5:s E5:s F5:s D5:s G#5:s D5:s B5:s D5:s F5:s E5:s F5:s D5:s G#5:s D5:s | C5:s E5:s A5:s B5:s C6:s A5:s E5:s D5:s C5:s E5:s A5:s B5:s C6:s A5:s F#5:s E5:s |
      D#5:s F#5:s D#5:s F#5:s A5:s F#5:s A5:s F#5:s D#5:s F#5:s D#5:s F#5:s A5:s F#5:s A5:s F#5:s | G5:s F#5:s E5:s G5:s F#5:s G5:s A5:s F#5:s G5:s F#5:s E5:s D5:s C5:s B4:s A4:s G4:s |
      F#4:s C5:s D5:s C5:s D5:s C5:s D5:s C5:s F#4:s C5:s D5:s C5:s D5:s C5:s D5:s C5:s | G4:s B4:s F5:s E5:s F5:s B4:s F5:s B4:s G4:s B4:s F5:s E5:s F5:s B4:s F5:s B4:s |
      G4:s C5:s E5:s D5:s E5:s C5:s E5:s C5:s G4:s C5:s E5:s D5:s E5:s C5:s E5:s C5:s | G4:s F#5:s C6:s B5:s C6:s F#5:s C6:s F#5:s G4:s F#5:s C6:s B5:s C6:s F#5:s C6:s F#5:s |
      G4:s D5:s B5:s A5:s B5:s G5:s F#5:s E5:s D5:s C5:s B4:s A4:s G4:s F#4:s E4:s D4:s | C#4:s A4:s E5:s F#5:s G5:s E5:s F#5:s G5:s C#4:s A4:s E5:s F#5:s G5:s E5:s F#5:s G5:s |
      C4:s A4:s D5:s E5:s F#5:s D5:s E5:s F#5:s C4:s A4:s D5:s E5:s F#5:s D5:s E5:s F#5:s | C4:s A4:s D5:s F#5:s A5:s C#6:s D6:e~ D6:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s |
      A5:s F#5:s D5:s E5:s F#5:s G5:s A5:s B5:s C6:s A5:s F#5:s G5:s A5:s B5:s C6:s D6:s | Eb6:s D6:s C#6:s D6:s D6:s C6:s B5:s C6:s C6:s A5:s F#5:s E5:s D5:s A4:s B4:s C5:s |
      D4:s A4:s D5:s F#5:s A5:s B5:s C6:s A5:s B5:s G5:s D5:s C5:s B4:s G4:s A4:s B4:s | D4:s G4:s B4:s D5:s G5:s A5:s B5:s G5:s C#6:s Bb5:s A5:s Bb5:s Bb5:s A5:s G#5:s A5:s |
      A5:s G5:s F#5:s G5:s G5:s E5:s C#5:s B4:s A4:s C#5:s E5:s G5:s A5:s C#6:s D6:s C#6:s | D6:s A5:s F#5:s E5:s F#5:s A5:s D5:s F#5:s A4:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s |
      D4:e C6:s B5:s A5:s G5:s F#5:s E5:s D5:s C6:s B5:s A5:s G5:s F#5:s E5:s D5:s | C5:s B5:s A5:s G5:s F#5:s E5:s D5:s C5:s B4:s A5:s G5:s F#5:s E5:s D5:s C5:s B4:s |
      A4:s G5:s F#5:s E5:s F#5:s A5:s D5:s A5:s E5:s A5:s F#5:s A5:s G5:s A5:s E5:s A5:s | F#5:s A5:s D5:s A5:s G5:s A5:s E5:s A5:s F#5:s A5:s D5:s A5:s G5:s A5:s E5:s A5:s |
      F#5:s A5:s D5:s A5:s E5:s A5:s F#5:s A5:s G5:s A5:s A5:s A5:s B5:s A5:s D5:s A5:s | A5:s A5:s B5:s A5:s C6:s A5:s D5:s A5:s B5:s A5:s C6:s A5:s D6:s A5:s B5:s A5:s |
      C6:s A5:s B5:s A5:s C6:s A5:s A5:s A5:s B5:s A5:s A5:s A5:s B5:s A5:s G5:s A5:s | A5:s A5:s G5:s A5:s A5:s A5:s F#5:s A5:s G5:s A5:s F#5:s A5:s G5:s A5:s E5:s A5:s |
      F#5:s A5:s D5:s E5:s F5:s D5:s F#5:s D5:s G5:s D5:s G#5:s D5:s A5:s D5:s Bb5:s D5:s | B5:s D5:s C6:s D5:s C#6:s D5:s D6:s D5:s Eb6:s D5:s E6:s D5:s F6:s D5:s F#6:s D5:s |
      G6:s B5:s D5:s B5:s G6:s B5:s G6:s B5:s G6:s B5:s D5:s B5:s G6:s B5:s G6:s B5:s | G6:s A5:s D5:s A5:s G6:s A5:s G6:s A5:s G6:s A5:s D5:s A5:s G6:s A5:s G6:s A5:s |
      F#6:s C6:s D5:s C6:s F#6:s C6:s F#6:s C6:s F#6:s C6:s D5:s C6:s F#6:s C6:s F#6:s C6:s | G6:w
    `,
  },
  {
    slug: "bach-double-concerto-allegro",
    part: "Solo violin 1",
    title: "Concerto for Two Violins in D minor, 3rd movement (Allegro), Violin 1",
    composer: "Johann Sebastian Bach, BWV 1043",
    genre: "classical",
    key: "D minor",
    fifths: -1,
    time: [3, 4],
    bpm: 76,
    pickup: 0.5,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1043/concerto-in-d-minor/concerto-in-d-minor-lys/solo_violin1_3.ly",
    notes: `
      D5:s C#5:s | D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s |
      D4:e Bb4:e Bb4:e A4:e~ A4:s B4:s C#5:s A4:s | D5:s C#5:s D5:e~ D5:s E5:s F5:s E5:s G5:s F5:s E5:s D5:s |
      G#5:s A5:s A4:e r r:e A4:s Bb4:s | C5:e Eb5:e~ Eb5:e D5:e F#4:e G4:e |
      C5:s A4:s Bb4:e r r:e B4:s C5:s | D5:e F5:e~ F5:e E5:e G#4:e A4:e |
      D5:s B4:s C#5:e r r:e A5:s G#5:s | A5:s E5:s F5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s C#5:s E5:s |
      G5:s E5:s F5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s C#5:s E5:s | F5:s3 Eb5:s3 D5:s3 Eb5:e~ Eb5:s3 D5:s3 C#5:s3 D5:e~ D5:s Bb5:s C#5:s D5:s |
      C#5:s A4:s E4:s C#4:s A3:e E4:s3 F4:s3 G4:s3 G4:s3 A4:s3 B4:s3 B4:s3 C#5:s3 D5:s3 | D5:s A4:s F4:s D4:s A3:e F4:s3 G4:s3 A4:s3 A4:s3 B4:s3 C#5:s3 C#5:s3 D5:s3 E5:s3 |
      E5:s C#5:s G4:s E4:s A3:e A4:s3 B4:s3 C#5:s3 C#5:s3 D5:s3 E5:s3 E5:s3 F5:s3 G5:s3 | F5:s D5:s C#5:s D5:s Eb5:s D5:s C#5:s D5:s Bb4:s3 C#5:s3 D5:s3 G4:s3 C#5:s3 D5:s3 |
      A4:s D5:s C#5:s D5:s F5:s D5:s C#5:s D5:s A4:s3 C#5:s3 D5:s3 F4:s3 C#5:s3 D5:s3 | G4:s D5:s C#5:s D5:s Bb5:s D5:s C#5:s D5:s G4:s3 C#5:s3 D5:s3 E4:s3 C#5:s3 D5:s3 |
      F4:e A4:e D5:e F5:e G#5:e. F#5:t G#5:t | A5:e E5:e F5:e D5:e A4:e C#5:e |
      D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s | D4:e A4:s G4:s A4:e F5:e C#5:e D5:e |
      r:e G4:s F4:s G4:e E5:e~ E5:s D5:s C#5:s D5:s | E5:s D5:s C#5:s B4:s A4:s G4:s Bb4:e~ Bb4:e A4:e~ |
      A4:s G4:s F4:s E4:s F4:s D4:s E4:s C#4:s D4:s A3:s D4:s C#4:s | D4:s A3:s F4:s E4:s F4:s D4:s A4:s F4:s G4:s E4:s F4:s D4:s |
      C#4:s A4:s E5:s D5:s E5:s A4:s G5:s F5:s G5:s E5:s A5:s F5:s | G5:e A4:e~ A4:s B4:s C#5:s D5:s E5:s F5:s G5:s E5:s |
      F5:s Bb5:s A5:s G5:s A5:s F5:s G5:s E5:s F5:s A5:s F5:s E5:s | F5:s A5:s D5:s C#5:s D5:s A5:s C5:s Bb4:s C5:s A5:s Bb4:s A4:s |
      G4:s D4:s Bb4:s A4:s B4:s G4:s D5:s C5:s D5:s G4:s C5:s D5:s | E5:s G5:s C5:s B4:s C5:s G5:s Bb4:s A4:s Bb4:s G5:s A4:s G4:s |
      F4:s C4:s A4:s G4:s A4:s F4:s C5:s Bb4:s C5:s F4:s Bb4:s C5:s | D5:s F4:s Bb4:s D5:s G4:e G5:e~ G5:s E5:s F5:s D5:s |
      E5:s G4:s C5:s E5:s A4:e A5:e~ A5:s F5:s G5:s E5:s | F5:s A4:s D5:s F5:s Bb4:e Bb5:e~ Bb5:s G5:s A5:s F5:s |
      G5:s C5:s E5:s G5:s C5:e C6:e~ C6:s A5:s Bb5:s G5:s | A5:s C5:s D5:s Bb4:s C5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s |
      F4:e D5:e D5:e C5:e~ C5:s D5:s E5:s C5:s | F5:s E5:s F5:e~ F5:s G5:s A5:s G5:s Bb5:s A5:s G5:s F5:s |
      B5:s C6:s C5:e r r | C#6:e C#6:e C#6:e C#6:e C#6:e C#6:e |
      D6:e D6:e D6:e D6:e D6:e D6:e | D6:e D6:e D6:e D6:e D6:e D6:e |
      C6:e C6:e C6:e C6:e C6:e C6:e | C6:e C6:e B5:e B5:e B5:e B5:e |
      B5:e B5:e A5:e A5:e A5:e A5:e | A5:e A5:e G#5:e G#5:e G#5:e G#5:e |
      A5:e E5:s D5:s E5:e C6:e G#5:e A5:e | r:e D5:s C5:s D5:e B5:e~ B5:s A5:s G#5:s A5:s |
      B5:s A5:s G#5:s F#5:s E5:s D5:s F5:e~ F5:e E5:e~ | E5:s D5:s C5:s B4:s C5:s A4:s B4:s G#4:s A4:s E4:s A4:s G#4:s |
      A4:s E4:s C5:s B4:s C5:s A4:s E5:s C5:s D5:s B4:s C5:s A4:s | G#4:s E5:s B5:s A5:s B5:s E5:s D6:s C6:s D6:s B5:s E6:s C6:s |
      D6:e E5:e~ E5:s F#5:s G#5:s A5:s B5:s C6:s D6:s B5:s | C6:s F5:s E5:s D5:s E5:s C5:s D5:s B4:s C5:s E5:s C5:s B4:s |
      C5:s E5:s A4:s G#4:s A4:s E5:s G4:s F4:s G4:s E5:s F4:s E4:s | D4:s A3:s F4:s E4:s F#4:s D4:s A4:s G4:s A4:s D4:s G4:s A4:s |
      B4:s D5:s G4:s F#4:s G4:s D5:s F4:s E4:s F4:s D5:s E4:s D4:s | C4:s G3:s E4:s D4:s E4:s C4:s G4:s F4:s G4:s C4:s F4:s G4:s |
      A4:s C4:s D4:s E4:s F4:s G4:s A4:s Bb4:s C5:s D5:s E5:s F5:s | G5:e Bb5:e~ Bb5:e A5:e C#5:e D5:e |
      G5:s E5:s F5:e r r:e F#5:s G5:s | A5:e C6:e~ C6:e B5:e D#5:e E5:e |
      A5:s F#5:s G#5:e r:e B4:s3 C5:s3 D5:s3 D5:s3 E5:s3 F#5:s3 F#5:s3 G#5:s3 A5:s3 | A5:s E5:s C5:s A4:s E4:e C5:s3 D5:s3 E5:s3 E5:s3 F#5:s3 G#5:s3 G#5:s3 A5:s3 B5:s3 |
      B5:s G#5:s D5:s B4:s E4:e E5:s3 F#5:s3 G#5:s3 G#5:s3 A5:s3 B5:s3 B5:s3 C6:s3 D6:s3 | C6:s A5:s G#5:s A5:s Bb5:s A5:s G#5:s A5:s F5:s3 G#5:s3 A5:s3 D5:s3 G#5:s3 A5:s3 |
      E5:s A5:s G#5:s A5:s C6:s A5:s G#5:s A5:s E5:s3 G#5:s3 A5:s3 C5:s3 G#5:s3 A5:s3 | D5:s A5:s G#5:s A5:s F5:s A5:s G#5:s A5:s D5:s3 G#5:s3 A5:s3 B4:s3 G#5:s3 A5:s3 |
      C5:e E5:e A5:e C6:e D#5:e. C#5:t D#5:t | E5:e B4:e C5:e A4:e E4:e G#4:e |
      A4:s E5:s A5:s B5:s C6:s A5:s E5:s A5:s C5:s E5:s A4:s E5:s | G4:s E5:s A5:s B5:s C#6:s A5:s E5:s A5:s C#5:s E5:s G4:s E5:s |
      F4:s D5:s A5:s C6:s D6:s Bb5:s G5:s Bb5:s D5:s G5:s Bb4:s D5:s | F#4:s D5:s A5:s Bb5:s C6:s A5:s F#5:s A5:s C5:s F#5:s A4:s C5:s |
      Bb4 r:h | r:e B4:e D5:e F5:e Ab5:e G5:e |
      C5:h.~ | C5:e Bb4:e E4:e G4:e Db4:e C4:e~ |
      C4:e G5:e F5:e E5:e D5~ | D5:e Bb5:e C#5:e E5:e G5:e F5:s E5:s |
      F5:e G5:e F5:e E5:e D5:e Eb5:s F5:s | G5:q. Eb5:e C5 |
      Bb4:e C6:e Bb5:e A5:e G5~ | G5:e Eb6:e F#5:e A5:e C6:e Bb5:s A5:s |
      Bb5:s D5:s Eb5:s C5:s D5:s Bb4:s C5:s A4:s Bb4:s G4:s A4:s F#4:s | G4:e Eb5:e Eb5:e D5:e~ D5:s E5:s F#5:s D5:s |
      G5:s F#5:s G5:e~ G5:s A5:s Bb5:s A5:s C6:s Bb5:s A5:s G5:s | C#6:s D6:s D5:e r r:e D5:s Eb5:s |
      F5:e Ab5:e~ Ab5:e G5:e B4:e C5:e | F5:s D5:s Eb5:e r r:e E5:s F5:s |
      G5:e Bb5:e~ Bb5:e A5:e C#5:e D5:e | G5:s E5:s F#5:e r r:e D6:s C#6:s |
      D6:s A5:s Bb5:s G5:s A5:s F#5:s G5:s E5:s F#5:s D5:s F#5:s A5:s | C6:s A5:s Bb5:s G5:s A5:s F#5:s G5:s E5:s F#5:s D5:s F#5:s A5:s |
      Bb5:e r:e r:h | r:h. |
      r:h. | r:h. |
      r:e D5:s C5:s D5:e Bb5:e F#5:e G5:e | r:e C5:s Bb4:s C5:e A5:e~ A5:s G5:s F#5:s G5:s |
      A5:s G5:s F#5:s E5:s D5:s C5:s Eb5:e~ Eb5:e D5:e~ | D5:s C5:s Bb4:s A4:s Bb4:s G4:s A4:s F#4:s G4:s D4:s G4:s F#4:s |
      G4:s D4:s Bb4:s A4:s B4:s G4:s D5:s C5:s D5:s G4:s C5:s D5:s | Eb5:s G5:s C5:s B4:s C5:s G5:s Bb4:s A4:s Bb4:s G5:s A4:s G4:s |
      A4:s E4:s C#5:s B4:s C#5:s A4:s E5:s D5:s E5:s A4:s D5:s E5:s | F5:s A5:s D5:s C#5:s D5:s G#5:s D5:s C#5:s D5:s B5:s C5:s B4:s |
      A4:s C5:s E5:s A5:s C6:s A5:s Bb5:s G5:s A5:e C6:e~ | C6:s D5:s F5:s Bb5:s D6:s Bb5:s C6:s A5:s B5:e D6:e~ |
      D6:s E5:s G5:s C6:s E6:s C#6:s D6:s B5:s C#6:e E6:e~ | E6:s A4:s D5:s E5:s F5:s D5:s A4:s D5:s F4:s A4:s D4:s A4:s |
      C4:s A4:s D5:s E5:s F#5:s D5:s A4:s D5:s F#4:s A4:s C4:s A4:s | Bb3:s G4:s D5:s F#5:s G5:s Eb5:s C5:s Eb5:s G4:s C5:s Eb4:s G4:s |
      B3:s G4:s D5:s Eb5:s F5:s D5:s B4:s D5:s F4:s B4:s D4:s F4:s | Eb4 r:h |
      r:e E5:e G5:e Bb5:e Db6:e C6:e | F5:h.~ |
      F5:e Eb5:e A4:e C5:e Gb4:e F4:e~ | F4:e C5:e Bb4:e A4:e G4~ |
      G4:e Eb5:e F#4:e A4:e C5:e Bb4:s A4:s | Bb4:e Bb5:e A5:e G5:e F5:e G5:s A5:s |
      Bb5:q. G5:e E5:e D5:s C#5:s | D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s |
      D4:e Bb4:e Bb4:e A4:e~ A4:s B4:s C#5:s A4:s | D5:s C#5:s D5:e~ D5:s E5:s F5:s E5:s G5:s F5:s E5:s D5:s |
      G#5:s A5:s A4:e r r:e A5:s Bb5:s | C6:e C6:e C6:e C6:e C6:e C6:e |
      Bb5:e Bb5:e Bb5:e Bb5:e Bb5:e Bb5:e | C#6:e C#6:e C#6:e C#6:e C#6:e C#6:e |
      D6:e D6:e D6:e D6:e D6:e D6:e | Bb5:e Bb5:e Bb5:e Bb5:e Bb5:e Bb5:e |
      A5:e A5:e A5:e A5:e A5:e A5:e | G5:e G5:e G5:e G5:e G5:e G5:e |
      F5:e Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s | D4:e Bb4:e Bb4:e A4:e~ A4:s B4:s C#5:s A4:s |
      D5:s C#5:s D5:e~ D5:s E5:s F5:s E5:s G5:s F5:s E5:s D5:s | G#5:s A5:s A4:e r r:e A4:s Bb4:s |
      C5:e Eb5:e~ Eb5:e D5:e F#4:e G4:e | C5:s A4:s Bb4:e r r:e B4:s C5:s |
      D5:e F5:e~ F5:e E5:e G#4:e A4:e | D5:s B4:s C#5:e r r:e A5:s G#5:s |
      A5:s E5:s F5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s C#5:s E5:s | G5:s E5:s F5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s C#5:s E5:s |
      F5:s3 Eb5:s3 D5:s3 Eb5:e~ Eb5:s3 D5:s3 C#5:s3 D5:e~ D5:s Bb5:s C#5:s D5:s | C#5:s A4:s E4:s C#4:s A3:e E4:s3 F4:s3 G4:s3 G4:s3 A4:s3 B4:s3 B4:s3 C#5:s3 D5:s3 |
      D5:s A4:s F4:s D4:s A3:e F4:s3 G4:s3 A4:s3 A4:s3 B4:s3 C#5:s3 C#5:s3 D5:s3 E5:s3 | E5:s C#5:s G4:s E4:s A3:e A4:s3 B4:s3 C#5:s3 C#5:s3 D5:s3 E5:s3 E5:s3 F5:s3 G5:s3 |
      F5:s D5:s C#5:s D5:s Eb5:s D5:s C#5:s D5:s Bb4:s3 C#5:s3 D5:s3 G4:s3 C#5:s3 D5:s3 | A4:s D5:s C#5:s D5:s F5:s D5:s C#5:s D5:s A4:s3 C#5:s3 D5:s3 F4:s3 C#5:s3 D5:s3 |
      G4:s D5:s C#5:s D5:s Bb5:s D5:s C#5:s D5:s G4:s3 C#5:s3 D5:s3 E4:s3 C#5:s3 D5:s3 | F4:e A4:e D5:e F5:e G#5:e. F#5:t G#5:t |
      A5:e E5:e F5:e D5:e A4:e C#5:e | D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s |
      D4 r:h
    `,
    accompaniment: [
      {
        name: "Solo violin 2",
        instrument: "violin",
        notes: `
          r:e | r:e D5:s C#5:s D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s |
          F4:s D4:s E4:s C#4:s D4:s F4:s E4:s G4:s F4:e G4:e | A4:e B4:s C#5:s D5:s C#5:s D5:s C#5:s D5:e D5:e~ |
          D5:e C#5:e r:h | r:e A4:s Bb4:s C5:e Bb4:e Eb5:e D5:e |
          F#4:e G4:e C5:s A4:s Bb4:e r | r:e B4:s C5:s D5:e C5:e F5:e E5:e |
          G#4:e A4:e D5:s B4:s C#5:e r | r:e A5:s G#5:s A5:s E5:s F5:s D5:s E5:s C#5:s A4:e |
          r:e A5:s F5:s G5:s E5:s F5:s D5:s E5:s C#5:s A4:e | r:e Bb4:s3 A4:s3 G4:s3 A4:e~ A4:s3 G4:s3 F4:s3 G4:s F4:s G4:s F4:s |
          G4:e r:e r:e C#5:s3 D5:s3 E5:s3 E5:s3 F5:s3 G5:s3 G5:s3 F5:s3 E5:s3 | F5:e r:e r:e D5:s3 E5:s3 F5:s3 F5:s3 G5:s3 A5:s3 A5:s3 G5:s3 F5:s3 |
          G5:e r:e r:e C#4:s3 D4:s3 E4:s3 E4:s3 F4:s3 G4:s3 G4:s3 F4:s3 E4:s3 | D4:s F4:s E4:s F4:s G4:s F4:s E4:s F4:s Bb4:e G4:e |
          A4:s F4:s E4:s F4:s D4:s F4:s E4:s F4:s A4:e F4:e | G4:s Bb4:s A4:s Bb4:s G4:s Bb4:s A4:s Bb4:s G4:e E4:e |
          F4:e A4:e D5:e F5:e G#5:e. F#5:t G#5:t | A5:e E5:e F5:e D5:e A4:e C#5:e |
          D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s | D4 r:h |
          r:h. | r:h. |
          r:h. | r:e A4:s G4:s A4:e F5:e C#5:e D5:e |
          r:e G4:s F4:s G4:e E5:e~ E5:s D5:s C#5:s D5:s | E5:s D5:s C#5:s B4:s A4:s G4:s Bb4:e~ Bb4:e A4:e~ |
          A4:s G4:s F4:s E4:s F4:s D4:s E4:s C#4:s D4:s A3:s D4:s C#4:s | D4:s A3:s F4:s E4:s F#4:s D4:s A4:s G4:s A4:s D4:s G4:s A4:s |
          Bb4:s D5:s G4:s F#4:s G4:s D5:s F4:s E4:s F4:s D5:s E4:s D4:s | C4:s G3:s E4:s D4:s E4:s C4:s G4:s F4:s G4:s C4:s F4:s G4:s |
          A4:s C5:s F4:s E4:s F4:s C5:s Eb4:s D4:s Eb4:s C5:s D4:s C4:s | Bb3:s D4:s F4:s Bb4:s D5:s Bb4:s C5:s A4:s Bb4:e D5:e~ |
          D5:s E4:s G4:s C5:s E5:s C5:s D5:s B4:s C5:e E5:e~ | E5:s F4:s A4:s D5:s F5:s D5:s Eb5:s C5:s D5:e F5:e~ |
          F5:s G4:s C5:s E5:s G5:s E5:s F5:s D5:s E5:e r:e | r:e F5:s E5:s F5:s C5:s D5:s Bb4:s C5:s A4:s Bb4:s G4:s |
          A4:s F4:s G4:s E4:s F4:s A4:s G4:s Bb4:s A4:e Bb4:e | C5:e D5:s E5:s F5:s E5:s F5:s E5:s F5:e F5:e~ |
          F5:e E5:e r:h | G5:e G5:e G5:e G5:e G5:e G5:e |
          F5:e F5:e F5:e F5:e F5:e F5:e | G#5:e G#5:e G#5:e G#5:e G#5:e G#5:e |
          A5:e A5:e A5:e A5:e A5:e A5:e | F5:e F5:e F5:e F5:e F5:e F5:e |
          E5:e E5:e E5:e E5:e E5:e E5:e | D5:e D5:e D5:e D5:e D5:e D5:e |
          C5:e r:e r:h | r:h. |
          r:h. | r:h. |
          r:e E5:s D5:s E5:e C6:e G#5:e A5:e | r:e D5:s C5:s D5:e B5:e~ B5:s A5:s G#5:s A5:s |
          B5:s A5:s G#5:s F#5:s E5:s D5:s F5:e~ F5:e E5:e~ | E5:s D5:s C5:s B4:s C5:s A4:s B4:s G#4:s A4:s E4:s A4:s G#4:s |
          A4:s E4:s C5:s B4:s C#5:s A4:s E5:s D5:s E5:s A4:s D5:s E5:s | F5:s A5:s D5:s C#5:s D5:s A5:s C5:s B4:s C5:s A5:s B4:s A4:s |
          G4:s D4:s B4:s A4:s B4:s G4:s D5:s C5:s D5:s G4:s C5:s D5:s | E5:s G5:s C5:s B4:s C5:s G5:s Bb4:s A4:s Bb4:s G5:s A4:s G4:s |
          F4:e. C4:s D4:s E4:s F4:s G4:s A4:s B4:s C#5:s D5:s | E5:s D5:s E5:s F5:s G5:e F5:e Bb5:e A5:e |
          C#5:e D5:e G5:s E5:s F5:e r | r:e F#5:s G5:s A5:e G5:e C6:e B5:e |
          D#5:e E5:e A5:s F#5:s G#5:s3 A5:s3 B5:s3 B4:s3 C5:s3 D5:s3 D5:s3 C5:s3 B4:s3 | C5:e r:e r:e A5:s3 B5:s3 C6:s3 C4:s3 D4:s3 E4:s3 E4:s3 D4:s3 C4:s3 |
          D4:e r:e r:e G#5:s3 A5:s3 B5:s3 B3:s3 C4:s3 D4:s3 D4:s3 C4:s3 B3:s3 | A3:s C5:s B4:s C5:s D5:s C5:s B4:s C5:s F5:e D5:e |
          E5:s C5:s B4:s C5:s A4:s C5:s B4:s C5:s E5:e C5:e | D5:s F5:s E5:s F5:s D5:s F5:s E5:s F5:s D5:e B4:e |
          C5:e E5:e A5:e C6:e D#5:e. C#5:t D#5:t | E5:e B4:e C5:e A4:e E4:e G#4:e |
          A4 r:h | r:e C#5:e E5:e G5:e Bb5:e A5:e |
          D5:h.~ | D5:e C5:e F#4:e A4:e Eb4:e D4:e~ |
          D4:s D5:s G5:s A5:s Bb5:s G5:s D5:s G5:s Bb4:s D5:s G4:s D5:s | F4:s D5:s G5:s A5:s B5:s G5:s D5:s G5:s B4:s D5:s F4:s D5:s |
          E4:s C5:s G5:s B5:s C6:s A5:s F5:s A5:s C5:s F5:s A4:s C5:s | E4:s C5:s G5:s A5:s Bb5:s G5:s E5:s G5:s Bb4:s E5:s G4:s Bb4:s |
          A4:e Bb4:e A4:e G4:e F4:e G4:s A4:s | Bb4:q. G4:e E4 |
          D4:e D5:e~ D5:e C5:e Bb4~ | Bb4:e G5:e A4:e C5:e Eb5:e D5:s C5:s |
          D5:e Eb5:e D5:e C5:e Bb4:e C5:s D5:s | Eb5:q. C5:e A4 |
          G4:e G5:s F#5:s G5:s D5:s Eb5:s C5:s D5:s Bb4:s C5:s A4:s | Bb4:s G4:s A4:s F#4:s G4:s Bb4:s A4:s C5:s Bb4:e C5:e |
          D5:e E5:s F#5:s G5:s F#5:s G5:s F#5:s G5:e G5:e~ | G5:e F#5:e r:h |
          r:e D5:s Eb5:s F5:e Eb5:e Ab5:e G5:e | B4:e C5:e F5:s D5:s Eb5:e r |
          r:e E5:s F5:s G5:e F5:e Bb5:e A5:e | C#5:e D5:e G5:s E5:s F#5:e r |
          r:e D6:s C#6:s D6:s A5:s Bb5:s G5:s A5:s F#5:s D5:e | r:e D6:s Bb5:s C6:s A5:s Bb5:s G5:s A5:s F#5:s D5:e |
          r:e D5:s C5:s D5:e Bb5:e F#5:e G5:e | r:e C5:s Bb4:s C5:e A5:e~ A5:s G5:s F#5:s G5:s |
          A5:s G5:s F#5:s E5:s D5:s C5:s Eb5:e~ Eb5:e D5:e~ | D5:s C5:s Bb4:s A4:s Bb4:s G4:s A4:s F#4:s G4:s D4:s G4:s F#4:s |
          G4:s D4:s Bb4:s A4:s Bb4:s G4:s D5:s Bb4:s C5:s A4:s Bb4:s G4:s | F#4:s D5:s A5:s G5:s A5:s D5:s C6:s Bb5:s C6:s A5:s D6:s Bb5:s |
          C6:e D4:e~ D4:s E4:s F#4:s G4:s A4:s Bb4:s C5:s A4:s | Bb4:s Eb5:s D5:s C5:s D5:s Bb4:s C5:s A4:s Bb4:s D5:s Bb4:s A4:s |
          Bb4:s D5:s G4:s F#4:s G4:s D5:s F4:s Eb4:s F4:s D5:s Eb4:s D4:s | C4:s G3:s Eb4:s D4:s E4:s C4:s G4:s F4:s G4:s E4:s A4:s B4:s |
          C#5:s E5:s A4:s G#4:s A4:s E5:s G4:s F4:s G4:s E5:s F4:s E4:s | D4:s A3:s F4:s E4:s F4:s D4:s B4:s A4:s B4:s E4:s A4:s B4:s |
          C5:s E4:s A4:s C5:s F4:e F5:e~ F5:s D5:s E5:s C#5:s | D5:s F4:s Bb4:s D5:s G4:e G5:e~ G5:s E5:s F5:s D5:s |
          E5:s G4:s C5:s E5:s A4:e A5:e~ A5:s F5:s G5:s E5:s | F5 r:h |
          r:e F#5:e A5:e C6:e Eb6:e D6:e | G5:h.~ |
          G5:e F5:e B4:e D5:e Ab4:e G4:e~ | G4:s G4:s C5:s D5:s Eb5:s C5:s G4:s C5:s Eb4:s G4:s C4:s G4:s |
          Bb3:s G4:s C5:s D5:s E5:s C5:s G4:s C5:s E4:s G4:s Bb3:s G4:s | A3:s F4:s C5:s E5:s F5:s D5:s Bb4:s D5:s F4:s Bb4:s D4:s F4:s |
          A3:s F4:s C5:s D5:s Eb5:s C5:s A4:s C5:s Eb4:s A4:s C4:s Eb4:s | D4:e Eb5:e D5:e C5:e Bb4:e C5:s D5:s |
          Eb5:q. C5:e A4 | G4:e G5:e F5:e E5:e D5~ |
          D5:e Bb5:e C#5:e E5:e G5:e F5:s E5:s | F5:s E5:s D5:s C#5:s D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s |
          F4:s D4:s E4:s C#4:s D4:s F4:s E4:s G4:s F4:e G4:e | A4:e B4:s C#5:s D5:s C#5:s D5:s C#5:s D5:e D5:e~ |
          D5:e C#5:e r:h | r:e F#5:e F#5:e F#5:e F#5:e F#5:e |
          G5:e G5:e G5:e G5:e G5:e G5:e | G5:e G5:e G5:e G5:e G5:e G5:e |
          F5:e F5:e F5:e F5:e F5:e F5:e | F5:e F5:e E5:e E5:e E5:e E5:e |
          E5:e E5:e D5:e D5:e D5:e D5:e | D5:e D5:e C#5:e C#5:e C#5:e E5:e |
          F5:e D5:s C#5:s D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s | F4:s D4:s E4:s C#4:s D4:s F4:s E4:s G4:s F4:e G4:e |
          A4:e B4:s C#5:s D5:s C#5:s D5:s C#5:s D5:e D5:e~ | D5:e C#5:e r:h |
          r:e A4:s Bb4:s C5:e Bb4:e Eb5:e D5:e | F#4:e G4:e C5:s A4:s Bb4:e r |
          r:e B4:s C5:s D5:e C5:e F5:e E5:e | G#4:e A4:e D5:s B4:s C#5:e r |
          r:e A5:s G#5:s A5:s E5:s F5:s D5:s E5:s C#5:s A4:e | r:e A5:s F5:s G5:s E5:s F5:s D5:s E5:s C#5:s A4:e |
          r:e Bb4:s3 A4:s3 G4:s3 A4:e~ A4:s3 G4:s3 F4:s3 G4:s F4:s G4:s F4:s | G4:e r:e r:e C#5:s3 D5:s3 E5:s3 E5:s3 F5:s3 G5:s3 G5:s3 F5:s3 E5:s3 |
          F5:e r:e r:e D5:s3 E5:s3 F5:s3 F5:s3 G5:s3 A5:s3 A5:s3 G5:s3 F5:s3 | G5:e r:e r:e C#4:s3 D4:s3 E4:s3 E4:s3 F4:s3 G4:s3 G4:s3 F4:s3 E4:s3 |
          D4:s F4:s E4:s F4:s G4:s F4:s E4:s F4:s Bb4:e G4:e | A4:s F4:s E4:s F4:s D4:s F4:s E4:s F4:s A4:e F4:e |
          G4:s Bb4:s A4:s Bb4:s G4:s Bb4:s A4:s Bb4:s G4:e E4:e | F4:e A4:e D5:e F5:e G#5:e. F#5:t G#5:t |
          A5:e E5:e F5:e D5:e A4:e C#5:e | D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s |
          D4 r:h
        `,
      },
      {
        name: "Orchestra violin 1",
        instrument: "violin",
        notes: `
          D5:s C#5:s | D5:e r:e r:e D5:s C#5:s D5:e r:e |
          r:e Bb4:s A4:s Bb4:e r:e r:e C#5:s A4:s | D5:e r:e r:e F5:s E5:s G5:e r:e |
          r:e A5:s G#5:s A5:s E5:s C#5:s E5:s A4:e r:e | r:h. |
          r r:e Bb4:s A4:s Bb4:e r:e | r:h. |
          r r:e C#5:s B4:s C#5:e A5:s G#5:s | A5:e r:e r:e A5:s G#5:s A5:e r:e |
          r:e A5:s G#5:s A5:e r:e r:e G5:e | F5:e Eb5:e r:e D5:e r:e Bb5:e |
          C#5:e r:e r r | D5:e r:e r r |
          E5:e r:e r r | F5:s A4:s G4:s A4:s Bb4:s A4:s G4:s A4:s Bb4:e G4:e |
          D5:s A4:s G4:s A4:s F4:s A4:s G4:s A4:s A4:e F4:e | G4:s F4:s E4:s F4:s G4:s F4:s E4:s F4:s G4:e E4:e |
          F4:e A4:e D5:e F5:e G#5:e. F#5:t G#5:t | A5:e E5:e F5:e D5:e A4:e C#5:e |
          D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s | D4 r r |
          r:h. | r:h. |
          r:e D5:s E5:s D5:e r:e r:e F5:s G5:s | F5:e r:e r r |
          r:h. | r:h. |
          r:e A4:s Bb4:s A4:e r:e r:e D5:s E5:s | D5:e r:e A5:e r:e r |
          G5:e r:e F5:e r:e r | E5:e r:e G5:e r:e r |
          F5:e r:e Eb5:e r:e r | D5:e r:e G5:e r:e r |
          E5:e r:e A5:e r:e r | F5:e r:e Bb5:e r:e r |
          G5:e r:e C6:e r:e r:e F5:s E5:s | F5:e r:e r:e F5:s E5:s F5:e r:e |
          r:e D5:s C5:s D5:e r:e r:e E5:s C5:s | F5:e r:e r:e A5:s G5:s Bb5:e r:e |
          r:e C6:s B5:s C6:s G5:s E5:s G5:s C5:e r:e | r:e A4:s G4:s A4:s E4:s C#4:s E4:s A3:e r:e |
          r:e D5:s C#5:s D5:s A4:s F4:s A4:s D4:e r:e | r:e E5:s D5:s E5:s B4:s G#4:s B4:s E4:e r:e |
          r:e A4:s G#4:s A4:s E4:s C4:s E4:s A3:e r:e | r:s D4:s G4:s F4:s G4:s D4:s B4:s A4:s B4:s G4:s B4:s D5:s |
          E5:s C4:s F4:s E4:s F4:s C4:s A4:s G4:s A4:s F4:s A4:s C5:s | D5:s B3:s E4:s D4:s E4:s B3:s G#4:s F#4:s G#4:s E4:s G#4:s B4:s |
          C5:e r:e r r | r:h. |
          r:h. | r:e A4:s B4:s A4:e r:e r:e C5:s D5:s |
          C5:e r:e r r | r:h. |
          r:h. | r:e E4:s F4:s E4:e r:e r:e A4:s B4:s |
          A4:e r:e E5:e r:e r | D5:e r:e C5:e r:e r |
          B4:e r:e D5:e r:e r | C5:e r:e Bb4:e r:e r |
          A4:e r:e r r | r:h. |
          r r:e F5:s E5:s F5:e r:e | r:h. |
          r r:e B4:s A4:s B4:e r:e | A4:e r:e r r |
          B4:e r:e r r | C5:s E4:s D4:s E4:s F4:s E4:s D4:s E4:s F5:e D5:e |
          A5:s E4:s D4:s E4:s C4:s E4:s D4:s E4:s E5:e C5:e | D5:s C4:s B3:s C4:s D4:s C4:s B3:s C4:s D5:e B4:e |
          C5:e E5:e A5:e C6:e D#5:e. C#5:t D#5:t | E5:e B4:e C5:e A4:e E4:e G#4:e |
          A4:e A5:s G#5:s A5:e r:e r | r:h. |
          r:e F5:s E5:s D5:e r:e r | r:h. |
          r:e G5:s F#5:s G5:e r:e r | r:h. |
          r:e E5:s D5:s C5:e r:e r | r r r:e F5:s E5:s |
          F5:s C5:s D5:s Bb4:s C5:s A4:s Bb4:s G4:s A4:s D5:s E5:s F5:s | G5:s E5:s F5:s D5:s E5:s C#5:s D5:s B4:s C#5:s A4:s D5:s C#5:s |
          D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s Bb4:s C5:s D5:s | Eb5:s C5:s D5:s Bb4:s C5:s A4:s Bb4:s G4:s A4:s F4:s Bb4:s A4:s |
          Bb4:s F4:s G4:s Eb4:s F4:s D4:s Eb4:s C4:s D4:s G4:s A4:s Bb4:s | C5:s A4:s Bb4:s G4:s A4:s F#4:s G4:s E4:s F#4:s D4:s G5:s F#5:s |
          G5:e r:e r:e G5:s F#5:s G5:e r:e | r:e Eb5:s D5:s Eb5:e r:e r:e F#5:s D5:s |
          G5:e r:e r:e Bb5:s A5:s C6:e r:e | r:e D6:s C#6:s D6:s A5:s F#5:s A5:s D5:e r:e |
          r:h. | r r:e Eb5:s D5:s Eb5:e r:e |
          r:h. | r r:e F#5:s E5:s F#5:e D6:s C#6:s |
          D6:e r:e r:e D6:s C#6:s D6:e r:e | r:e D5:s C#5:s D5:e r:e r:e C5:e |
          Bb4:e r:e r r | r:h. |
          r:h. | r:e G4:s A4:s G4:e r:e r:e Bb4:s C5:s |
          Bb4:e r:e r r | r:h. |
          r:h. | r:e D5:s Eb5:s D5:e r:e r:e G5:s A5:s |
          G5:e r:e D6:e r:e r | C6:e r:e Bb5:e r:e r |
          A5:e r:e G5:e r:e r | F5:e r:e D5:e r:e r |
          C5:e r:e F5:e r:e r | D5:e r:e G5:e r:e r |
          E5:e r:e A5:e r:e r | F5:e D5:s C#5:s D5:e r:e r |
          r:h. | r:e Bb4:s A4:s G4:e r:e r |
          r:h. | r:e C5:s B4:s C5:e r:e r |
          r:h. | r:e A4:s G4:s F4:e r:e r |
          r r r:e Bb4:s A4:s | Bb4:s F4:s G4:s Eb4:s F4:s D4:s Eb4:s C4:s D4:s G4:s A4:s Bb4:s |
          C5:s A4:s Bb4:s G4:s A4:s F#4:s G4:s E4:s F#4:s D4:s G4:s F#4:s | G4:s D4:s G4:s A4:s B4:s D5:s C#5:s E5:s D5:s D4:s E4:s F4:s |
          G4:s E4:s F4:s D4:s E4:s C#4:s D4:s B3:s C#4:s A3:s D5:s C#5:s | D5:e r:e r:e D5:s C#5:s D5:e r:e |
          r:e Bb4:s A4:s Bb4:e r:e r:e C#5:s A4:s | D5:e r:e r:e F5:s E5:s G5:e r:e |
          r:e A5:s G#5:s A5:s E5:s C#5:s E5:s A4:e r:e | r:e D5:s C5:s D5:s A4:s F#4:s A4:s D4:e r:e |
          r:e G4:s F#4:s G4:s D4:s Bb3:s D4:s G3:e r:e | r:e A4:s G4:s A4:s E4:s C#4:s E4:s A3:e r:e |
          r:e D5:s C#5:s D5:s A4:s F4:s A4:s D4:e r:e | r:s G4:s C5:s Bb4:s C5:s G4:s E5:s D5:s E5:s C5:s E5:s G5:s |
          A5:s F4:s Bb4:s A4:s Bb4:s F4:s D5:s C5:s D5:s Bb4:s D5:s F5:s | G5:s E4:s A4:s G4:s A4:s E4:s C#5:s B4:s C#5:s A4:s D5:s C#5:s |
          D5:e r:e r:e D5:s C#5:s D5:e r:e | r:e Bb4:s A4:s Bb4:e r:e r:e C#5:s A4:s |
          D5:e r:e r:e F5:s E5:s G5:e r:e | r:e A5:s G#5:s A5:s E5:s C#5:s E5:s A4:e r:e |
          r:h. | r r:e Bb4:s A4:s Bb4:e r:e |
          r:h. | r r:e C#5:s B4:s C#5:e A5:s G#5:s |
          A5:e r:e r:e A5:s G#5:s A5:e r:e | r:e A5:s G#5:s A5:e r:e r:e G5:e |
          F5:e Eb5:e r:e D5:e r:e Bb5:e | C#5:e r:e r r |
          D5:e r:e r r | E5:e r:e r r |
          F5:s A4:s G4:s A4:s Bb4:s A4:s G4:s A4:s Bb4:e G4:e | D5:s A4:s G4:s A4:s F4:s A4:s G4:s A4:s A4:e F4:e |
          G4:s F4:s E4:s F4:s G4:s F4:s E4:s F4:s G4:e E4:e | F4:e A4:e D5:e F5:e G#5:e. F#5:t G#5:t |
          A5:e E5:e F5:e D5:e A4:e C#5:e | D5:s A4:s Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s |
          D4 r r
        `,
      },
      {
        name: "Orchestra violin 2",
        instrument: "violin",
        notes: `
          A4:s G4:s | A4:e r:e r:e Bb4:s G4:s A4:e r:e |
          r:e G4:s E4:s F4:e r:e r:e G4:s E4:s | A4:e r:e r:e D5:s C#5:s D5:e r:e |
          r:e E5:s D5:s E5:s C#5:s A4:s C#5:s E4:e r:e | r:h. |
          r r:e G4:s F#4:s G4:e r:e | r:h. |
          r r:e A4:s G#4:s A4:e E5:e | D5:e r:e r:e F5:s D5:s E5:e r:e |
          r:e F5:s D5:s E5:e r:e r:e C#5:e | D5:e Bb4:e r:e A4:e r:e G4:e |
          G4:e r:e r r | F4:e r:e r r |
          C#5:e r:e r r | D5 r:e D4:e D4:e D4:e |
          D4 r:e D4:e D4:e D4:e | D4 r:e E4:e C#4:e E4:e |
          D4:e F4:e A4:e D5:e E5:e B4:e | E5:e C#5:e A4:e A4:e F4:e E4:e |
          F4:e G4:s E4:s F4:s D4:s E4:s C#4:s D4:s A3:s Bb3:s G3:s | A3 r r |
          r:h. | r:h. |
          r:e A4:s Bb4:s A4:e r:e r:e D5:s E5:s | D5:e r:e r r |
          r:h. | r:h. |
          r:e F4:s G4:s F4:e r:e r:e A4:s Bb4:s | A4:e r:e C5:e r:e r |
          Bb4:e r:e D5:e r:e r | C5:e r:e Bb4:e r:e r |
          A4:e r:e C5:e r:e r | Bb4:e r:e D5:e r:e r |
          C5:e r:e E5:e r:e r | D5:e r:e F5:e r:e r |
          C5:e r:e E5:e r:e r:e C5:s Bb4:s | A4:e r:e r:e D5:s Bb4:s C5:e r:e |
          r:e Bb4:s G4:s A4:e r:e r:e Bb4:s G4:s | C5:e r:e r:e F5:s E5:s F5:e r:e |
          r:e G5:s F5:s G5:s E5:s C5:s E5:s G4:e r:e | r:e A4:s G4:s A4:s E4:s C#4:s E4:s A3:e r:e |
          r:e D5:s C#5:s D5:s A4:s F4:s A4:s D4:e r:e | r:e E5:s D5:s E5:s B4:s G#4:s B4:s E4:e r:e |
          r:e A4:s G#4:s A4:s E4:s C4:s E4:s A3:e r:e | r r:s D4:s G4:s F4:s G4:s D4:s G4:s B4:s |
          C5:e r:e r:s C4:s F4:s E4:s F4:s C4:s F4:s A4:s | B4:e r:e r:s B3:s E4:s D4:s E4:s B3:s E4:s G#4:s |
          A4:e r:e r r | r:h. |
          r:h. | r:e E4:s F4:s E4:e r:e r:e A4:s B4:s |
          A4:e r:e r r | r:h. |
          r:h. | r:e C4:s D4:s C4:e r:e r:e E4:s F4:s |
          E4:e r:e G4:e r:e r | F4:e r:e A4:e r:e r |
          G4:e r:e F4:e r:e r | E4:e r:e G4:e r:e r |
          F4:e r:e r r | r:h. |
          r r:e D5:s C#5:s D5:e r:e | r:h. |
          r r:e G#4:s F#4:s E4:e r:e | C4:e r:e r r |
          G#4:e r:e r r | A4 r:e A3:e A3:e A3:e |
          A3 r:e A3:e A3:e A3:e | A3 r:e B4:e G#4:e B4:e |
          E4:e A4:e C5:e E5:e F#5:e B4:e | B4:e G#4:e A4:e E4:e C4:e B3:e |
          C4:e r:e r:e E5:s D5:s E5:e r:e | r:h. |
          r r:e B4:s A4:s G4:e r:e | r:h. |
          r r:e D5:s C5:s D5:e r:e | r:h. |
          r r:e A4:s G4:s F4:e r:e | r:h. |
          r:e F4:e F4:e F4:e F4:e F4:e | r:e E4:e E4:e E4:e E4:e E4:e |
          r:e D4:e D4:e D4:e D4:e D4:e | r:e C4:e C4:e C4:e C4:e C4:e |
          r:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e | r:e A3:e A3:e A3:e A3:e D5:s C5:s |
          Bb4:e r:e r:e Eb5:s C5:s D5:e r:e | r:e C5:s A4:s Bb4:e r:e r:e C5:s A4:s |
          D5:e r:e r:e G5:s F#5:s G5:e r:e | r:e A5:s G5:s A5:s F#5:s D5:s F#5:s A4:e r:e |
          r:h. | r r:e C5:s B4:s C5:e r:e |
          r:h. | r r:e D5:s C#5:s D5:e A5:e |
          G5:e r:e r:e Bb5:s G5:s A5:e r:e | r:e D5:s E5:s F#5:e r:e r:e F#5:e |
          G5:e r:e r r | r:h. |
          r:h. | r:e D4:s Eb4:s D4:e r:e r:e G4:s A4:s |
          G4:e r:e r r | r:h. |
          r:h. | r:e Bb4:s C5:s Bb4:e r:e r:e D5:s Eb5:s |
          D5:e r:e F5:e r:e r | Eb5:e r:e G5:e r:e r |
          C#5:e r:e E5:e r:e r | D5:e r:e G#4:e r:e r |
          E4:e r:e C5:e r:e r | Bb4:e r:e D5:e r:e r |
          C5:e r:e E5:e r:e r | D5:e r:e r:e A4:s G4:s A4:e r:e |
          r:h. | r r:e Eb4:s D4:s C4:e r:e |
          r:h. | r r:e G4:s F4:s G4:e r:e |
          r:h. | r r:e D4:s C4:s Bb3:e r:e |
          r:h. | r:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e |
          r:e A3:e A3:e A3:e A3:e A3:e | G3 r r |
          r r r:e A4:s G4:s | A4:e r:e r:e Bb4:s G4:s A4:e r:e |
          r:e G4:s E4:s F4:e r:e r:e G4:s E4:s | A4:e r:e r:e D5:s C#5:s D5:e r:e |
          r:e E5:s D5:s E5:s C#5:s A4:s C#5:s E4:e r:e | r:e D5:s C5:s D5:s A4:s F#4:s A4:s D4:e r:e |
          r:e G4:s F#4:s G4:s D4:s Bb3:s D4:s G3:e r:e | r:e A4:s G4:s A4:s E4:s C#4:s E4:s A3:e r:e |
          r:e D5:s C#5:s D5:s A4:s F4:s A4:s D4:e r:e | r r:s G4:s C5:s Bb4:s C5:s G4:s C5:s E5:s |
          F5:e r:e r:s F4:s Bb4:s A4:s Bb4:s F4:s Bb4:s D5:s | E5:e r:e r:s E4:s A4:s G4:s A4:s E4:s A4:s G4:s |
          F4:e r:e r:e Bb4:s G4:s A4:e r:e | r:e G4:s E4:s F4:e r:e r:e G4:s E4:s |
          A4:e r:e r:e D5:s C#5:s D5:e r:e | r:e E5:s D5:s E5:s C#5:s A4:s C#5:s E4:e r:e |
          r:h. | r r:e G4:s F#4:s G4:e r:e |
          r:h. | r r:e A4:s G#4:s A4:e E5:e |
          D5:e r:e r:e F5:s D5:s E5:e r:e | r:e F5:s D5:s E5:e r:e r:e C#5:e |
          D5:e Bb4:e r:e A4:e r:e G4:e | G4:e r:e r r |
          F4:e r:e r r | C#5:e r:e r r |
          D5 r:e D4:e D4:e D4:e | D4 r:e D4:e D4:e D4:e |
          D4 r:e E4:e C#4:e E4:e | D4:e F4:e A4:e D5:e E5:e B4:e |
          E5:e C#5:e A4:e A4:e F4:e E4:e | F4:e Bb4:s G4:s A4:s F4:s G4:s E4:s F4:s D4:s E4:s C#4:s |
          D4 r r
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          F4:s E4:s | F4:e r:e r:e G4:s E4:s F4:e r:e |
          r:e E4:s C#4:s D4:e r:e r:e E4:s C#4:s | A3:e r:e r:e A4:s Bb4:s G4:e r:e |
          r:e C#5:s B4:s A4:s G4:s E4:s G4:s C#4:e r:e | r:h. |
          r r:e D4:s C4:s D4:e r:e | r:h. |
          r r:e E4:s D4:s E4:e C#4:e | A3:e r:e r:e D5:s B4:s C#5:e r:e |
          r:e D5:e A4:e r:e r:e A4:e | A4:e G4:e r:e D4:e r:e E4:e |
          E4:e r:e r r | A4:e r:e r r |
          A4:e r:e r r | A4 r:e D4:e D4:e D4:e |
          D4 r:e D4:e D4:e D4:e | D4 r:e B3:e E3:e A3:e |
          A3:e D4:e F4:e A4:e B4:e E4:e | E4:e A4:e D4:e D4:e D4:e A3:e |
          A3 r:s A3:s Bb3:s G3:s A3:s F3:s G3:s E3:s | F3 r r |
          r:h. | r:h. |
          r:e F4:s E4:s F4:e r:e r:e A4:s Bb4:s | A4:e r:e r r |
          r:h. | r:h. |
          r:e D5:s C#5:s D5:e r:e r:e F4:s G4:s | F4:e r:e F#4:e r:e r |
          D4:e r:e B4:e r:e r | G4:e r:e E4:e r:e r |
          C4:e r:e A4:e r:e r | F4:e r:e Bb4:e r:e r |
          G4:e r:e C5:e r:e r | A4:e r:e D5:e r:e r |
          G4:e r:e G4:e r:e r:e G4:e | F4:e r:e r:e Bb4:s D5:s A4:e r:e |
          r:e G4:s E4:s F4:e r:e r:e G4:s E4:s | C4:e r:e r:e C5:s D5:s Bb4:e r:e |
          r:e E5:s D5:s E5:s C5:s G4:s C5:s E4:e r:e | r:e A4:s G4:s A4:s E4:s C#4:s E4:s A3:e r:e |
          r:e D5:s C#5:s D5:s A4:s F4:s A4:s D4:e r:e | r:e E5:s D5:s E5:s B4:s G#4:s B4:s E4:e r:e |
          r:e A4:s G#4:s A4:s E4:s C4:s E4:s A3:e r:e | r r r:s B3:s D4:s G4:s |
          G4:e r:e r r:s A3:s C4:s F4:s | F4:e r:e r r:s G#3:s B3:s E4:s |
          E4:e r:e r r | r:h. |
          r:h. | r:e C4:s D4:s C4:e r:e r:e E4:s F4:s |
          E4:e r:e r r | r:h. |
          r:h. | r:e A4:s G#4:s A4:e r:e r:e C4:s D4:s |
          C4:e r:e C#4:e r:e r | A3:e r:e F#4:e r:e r |
          D4:e r:e B3:e r:e r | G3:e r:e E4:e r:e r |
          C4:e r:e r r | r:h. |
          r r:e A4:s G4:s A4:e r:e | r:h. |
          r r:e D4:s C4:s B3:e r:e | E4:e r:e r r |
          E4:e r:e r r | E4 r:e A3:e A3:e A3:e |
          A3 r:e A3:e A3:e A3:e | A3 r:e F4:e B3:e E4:e |
          E4:e C4:e E4:e A4:e C5:e F#4:e | E4:e E4:e E4:e E4:e E4:e E4:e |
          E4:e r:e r r:e C5:s B4:s | C#5:e r:e r r |
          r r r:e Eb4:s D4:s | C4:e r:e r r |
          r r r:e Bb4:s A4:s | B4:e r:e r r |
          r r r:e D4:s C4:s | Bb3:e r:e r r |
          r:e F4:e F4:e F4:e F4:e F4:e | r:e E4:e E4:e E4:e E4:e E4:e |
          r:e D4:e D4:e D4:e D4:e D4:e | r:e C4:e C4:e C4:e C4:e C4:e |
          r:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e | r:e A3:e A3:e A3:e A3:e Bb3:s C4:s |
          D4:e r:e r:e C5:s A4:s Bb4:e r:e | r:e A4:s F#4:s G4:e r:e r:e A4:s F#4:s |
          D4:e r:e r:e D5:s Eb5:s C5:e r:e | r:e F#4:s E4:s F#4:s D4:s A3:s D4:s F#4:e r:e |
          r:h. | r r:e G4:s F4:s G4:e r:e |
          r:h. | r r:e A4:s G4:s A4:e F#4:e |
          D4:e r:e r:e G4:e D4:e r:e | r:e G4:e D4:e r:e r:e D4:e |
          D4:e r:e r r | r:h. |
          r:h. | r:e Bb3:s C4:s Bb3:e r:e r:e D4:s Eb4:s |
          D4:e r:e r r | r:h. |
          r:h. | r:e G4:e G4:e r:e r:e Bb4:s C5:s |
          Bb4:e r:e B4:e r:e r | G4:e r:e E5:e r:e r |
          E4:e r:e A4:e r:e r | A4:e r:e B4:e r:e r |
          A4:e r:e A4:e r:e r | F4:e r:e Bb4:e r:e r |
          G4:e r:e C#4:e r:e r | A4:e r:e r r:e F4:s E4:s |
          F#4:e r:e r r | r r r:e Ab3:s G3:s |
          F3:e r:e r r | r r r:e Eb4:s D4:s |
          E4:e r:e r r | r r r:e G3:s F3:s |
          Eb3:e r:e r r | r:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e |
          r:e A3:e A3:e A3:e A3:e A3:e | G3 r r |
          r r r:e F4:s G4:s | F4:e r:e r:e G4:s E4:s F4:e r:e |
          r:e E4:s C#4:s D4:e r:e r:e E4:s C#4:s | A3:e r:e r:e A4:s Bb4:s G4:e r:e |
          r:e C#5:s B4:s C#5:s A4:s E4:s A4:s C#4:e r:e | r:e D5:s C5:s D5:s A4:s F#4:s A4:s D4:e r:e |
          r:e G4:s F#4:s G4:s D4:s Bb3:s D4:s G3:e r:e | r:e A4:s G4:s A4:s E4:s C#4:s E4:s A3:e r:e |
          r:e D5:s C#5:s D5:s A4:s F4:s A4:s D4:e r:e | r r r:s E4:s G4:s C5:s |
          C5:e r:e r r:s D4:s F4:s Bb4:s | Bb4:e r:e r r:s G4:s F4:s E4:s |
          D4:e r:e r:e G4:s E4:s F4:e r:e | r:e E4:s C#4:s D4:e r:e r:e E4:s C#4:s |
          A3:e r:e r:e A4:s Bb4:s G4:e r:e | r:e C#5:s B4:s A4:s G4:s E4:s G4:s C#4:e r:e |
          r:h. | r r:e D4:s C4:s D4:e r:e |
          r:h. | r r:e E4:s D4:s E4:e C#4:e |
          A3:e r:e r:e D5:s B4:s C#5:e r:e | r:e D5:e A4:e r:e r:e A4:e |
          A4:e G4:e r:e D4:e r:e E4:e | E4:e r:e r r |
          A4:e r:e r r | A4:e r:e r r |
          A4 r:e D4:e D4:e D4:e | D4 r:e D4:e D4:e D4:e |
          D4 r:e Bb3:e E3:e A3:e | A3:e D4:e F4:e A4:e B4:e E4:e |
          E4:e A4:e D4:e D4:e D4:e A3:e | A3 r:s A3:s Bb3:s G3:s A3:s F3:s G3:s E3:s |
          F3 r r
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          r:e | r:e D3:s E3:s F3:e r:e r:e A3:e |
          D3:e r:e r:e C#3:e D3:e E3:e | F3:e E3:e F3:e D3:e Bb2:e Bb3:e |
          A3:e A2:e C#3:e E3:e A3:e G3:e | F#3:e F#3:e F#3:e G3:e C3:e Bb2:e |
          A2:e G2:e F#2:e G2:e G3:e F3:e | E3:e G#2:e G#2:e A2:e D3:e C3:e |
          B2:e A2:e G#2:e A2:e A3:e G3:e | F3:e D3:e r:e D3:e G3:e F3:e |
          E3:e D3:e C#3:e A2:e A3:e A2:e | D3:e G3:e F3:e F2:e E2:e E3:e |
          A2:e r:e r r | A2:e r:e r r |
          A2:e r:e r r | D3 r:e D3:e G3:e E3:e |
          F3 r:e D3:e F3:e D3:e | E3 r:e G3:e A2:e C#3:e |
          D3:s D4:s C4:s Bb3:s A3:s G3:s F3:s E3:s D3:s F3:s E3:s D3:s | C#3:s A2:s B2:s C#3:s D3:s E3:s F3:s G3:s A3:e A2:e |
          D3:e D2:e D2:e D2:e D2:e D2:e | D2 r:e D3:e E3:e F3:e |
          G3:s A3:s Bb3:e r:e G3:e A3:e Bb3:e | C#3:s D3:s E3:e r:e C#3:e D3:e E3:e |
          F3:s G3:s A3:e D3:e A2:e F2:e A2:e | D2 r:e D2:e A2:e D3:e |
          A2 r:e A2:e C#3:e E3:e | A3 r:e E3:e C#3:e A2:e |
          D3 r:e A2:e F2:e A2:e | D2 r:e D3:e F#3:e D3:e |
          G3 r:e G3:e B2:e G2:e | C3 r:e C3:e E3:e C3:e |
          F3 r:e F3:e A2:e F2:e | Bb2 r:e D3:e G2:e Bb2:e |
          C3 r:e E3:e A2:e C3:e | D3 r:e F3:e Bb2:e D3:e |
          E3 r:e G3:e C4:e C3:e | F3:e F2:s G2:s A2:e r:e r:e C3:e |
          F2:e r:e r:e E2:e F2:e G2:e | A2:e G2:e A2:e F2:e D2:e D3:e |
          C3:e C2:e E2:e G2:e C3:s C4:s Bb3:s C4:s | A3:e r:e r r:s A3:s G3:s A3:s |
          D3:e r:e r r:s D3:s E3:s F3:s | E3:e r:e r r:s E3:s D3:s E3:s |
          A2:e r:e r r:s A2:s G#2:s A2:s | D2 r:e D3:e B2:e G2:e |
          C3 r:e C3:e A2:e F2:e | B2 r:e B2:e E3:e E2:e |
          A2 r:e A2:e B2:e C3:e | D3:s E3:s F3:e r:e D3:e E3:e F3:e |
          G#2:s A2:s B2:e r:e G#2:e A2:e B2:e | C3:s D3:s E3:e A3:e E3:e C3:e E3:e |
          A2 r:e A3:e E3:e A2:e | E3 r:e E3:e G#3:e B3:e |
          E4 r:e B3:e G#3:e E3:e | A3 r:e E3:e C3:e E3:e |
          A2 r:e A3:e C#4:e A3:e | D4 r:e D3:e F#2:e D2:e |
          G2 r:e G3:e B3:e G3:e | C4 r:e C3:e E2:e C2:e |
          F2 r:e F3:e E3:e D3:e | C#3:e C#3:e C#3:e D3:e G3:e F3:e |
          E3:e D3:e C#3:e D3:e D4:e C4:e | B3:e D#3:e D#3:e E3:e A3:e G3:e |
          F#3:e E3:e D#3:e E3:e G#2:e B2:e | E2:e r:e r r |
          E2:e r:e r r | A2 r:e A2:e D3:e B2:e |
          C3 r:e A2:e C3:e A2:e | B2 r:e D3:e E2:e G#2:e |
          A2:s A3:s G3:s F3:s E3:s D3:s C3:s B2:s A2:s C3:s B2:s A2:s | G#2:s E2:s F#2:s G#2:s A2:s B2:s C3:s D3:s E3:e E2:e |
          A2 r r | A2 r r |
          Bb2 r r | A2 r r |
          G2 r r | G2 r r |
          A2 r r | G2 r r |
          F2 r r | E2 r A2 |
          D2 r r | C2 r F2 |
          Bb2 r r | A2 r D3 |
          G2:e G3:s A3:s Bb3:e r:e r:e D4:e | G3:e r:e r:e F#3:e G3:e A3:e |
          Bb3:e A3:e Bb3:e G3:e Eb3:e Eb2:e | D2:e D3:e F#3:e A3:e D4:e C4:e |
          B3:e B3:e B3:e C4:e F3:e Eb3:e | D3:e C3:e B2:e C3:e C4:e Bb3:e |
          A3:e C#3:e C#3:e D3:e G3:e F3:e | E3:e D3:e C#3:e D3:e D4:e C4:e |
          Bb3:e G3:e r:e G3:e C4:e Bb3:e | A3:e G3:e r:e D3:e D4:s C4:s Bb3:s A3:s |
          G3 r:e G2:e A2:e Bb2:e | C3:s D3:s Eb3:e r:e C3:e D3:e Eb3:e |
          F#2:s G2:s A2:e r:e F#2:e G2:e A2:e | Bb2:s C3:s D3:e G3:e D3:e Bb2:e D3:e |
          G2 r:e G2:e D3:e G3:e | D3 r:e D3:e F#3:e A3:e |
          D4 r:e A3:e F#3:e D3:e | G3 r:e D3:e Bb2:e D3:e |
          G2 r:e G3:e B3:e G3:e | C4 r:e C3:e E3:e C3:e |
          A2 r:e A3:e C#4:e A3:e | D4 r:e B3:e G#3:e E3:e |
          A2 r:e C3:e F2:e A2:e | Bb2 r:e D3:e G2:e B2:e |
          C3 r:e E3:e A2:e C#3:e | D3 r r |
          D3 r r | Eb3 r r |
          D3 r r | C3 r r |
          C3 r r | D3 r r |
          C3 r r | Bb2 r r |
          A2 r D3 | G2 r:e A2:e Bb2:e G2:e |
          E2 r A2 | D2:e D3:s E3:s F3:e r:e r:e A3:e |
          D3:e r:e r:e C#3:e D3:e E3:e | F3:e E3:e F3:e D3:e Bb2:e Bb3:e |
          A3:e A2:e C#3:e E3:e A3:s Bb3:s A3:s G3:s | F#3:e D3:e r r:s D3:s C3:s D3:s |
          G2:e G3:e r r:s G3:s A3:s Bb3:s | A3:e A2:e r r:s A2:s G2:s A2:s |
          D2:e D3:e r r:s D3:s C#3:s D3:s | G2 r:e G3:e E3:e C3:e |
          F3 r:e F3:e D3:e Bb2:e | E3 r:e E3:e A3:e A2:e |
          D3:s C#3:s D3:s E3:s F3:e r:e r:e A3:e | D3:e r:e r:e C#3:e D3:e E3:e |
          F3:e E3:e F3:e D3:e Bb2:e Bb3:e | A3:e A2:e C#3:e E3:e A3:e G3:e |
          F#3:e F#3:e F#3:e G3:e C3:e Bb2:e | A2:e G2:e F#2:e G2:e G3:e F3:e |
          E3:e G#2:e G#2:e A2:e D3:e C3:e | B2:e A2:e G#2:e A2:e A3:e G3:e |
          F3:e D3:e r:e D3:e G3:e F3:e | E3:e D3:e C#3:e A2:e A3:e A2:e |
          D3:e G3:e F3:e F2:e E2:e E3:e | A2:e r:e r r |
          A2:e r:e r r | A2:e r:e r r |
          D3 r:e D3:e G3:e E3:e | F3 r:e D3:e F3:e D3:e |
          E3 r:e G3:e A2:e C#3:e | D3:s D4:s C4:s Bb3:s A3:s G3:s F3:s E3:s D3:s F3:s E3:s D3:s |
          C#3:s A2:s B2:s C#3:s D3:s E3:s F3:s G3:s A3:e A2:e | D3:e D2:e D2:e D2:e D2:e D2:e |
          D2 r r
        `,
      },
    ],
  },
  {
    slug: "bach-partita-1-allemanda-double",
    title: "Double of the Allemanda from Partita No. 1",
    composer: "Johann Sebastian Bach, Partita No. 1 for solo violin, BWV 1002",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [4, 4],
    bpm: 56,
    pickup: 0.25,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1002/partita-1/partita-1-lys/2.ly",
    notes: `
      F#5:s | B4:s D5:s F#5:s B5:s G5:s E5:s C#5:s E5:s A#4:s G5:s F#5:s E5:s D5:s B4:s F#4:s A4:s |
      G4:s F#5:s E5:s D5:s C#5:s E5:s G5:s B4:s A#4:s C#5:s F#4:s E4:s D4:s B4:s C#4:s C#5:s | D5:s F#4:s B3:s C#4:s D4:s E4:s F#4:s G4:s A4:s D4:s F#4:s A4:s D5:s E5:s F#5:s A4:s |
      B4:s G4:s B4:s D5:s G5:s B4:s G4:s E4:s C#4:s E4:s A4:s G5:s F#5:s D4:s G4:s E5:s | C#5:s A4:s C#5:s E5:s A5:s C5:s A4:s F#4:s D#4:s F#4:s B4:s F#5:s A5:s C6:s B5:s A5:s |
      G5:s B5:s G5:s E5:s B4:s D5:s C#5:s B4:s A#4:s G5:s F#5:s E4:s D4:s F#4:s B4:s D5:s | G#4:s F#5:s E5:s D4:s C#4:s E4:s G4:s B3:s A#3:s F#4:s C#5:s E5:s D5:s F#4:s B3:s D5:s |
      C#5:s F#5:s C#5:s A#4:s F#4:s A#4:s C#5:s E4:s D4:s F#5:s D5:s B4:s G#4:s B4:s E5:s A#4:s | B4:s E5:s F#5:s C#5:s D5:s B4:s G#5:s B4:s E#4:s C#5:s B5:s G#5:s A5:s C#5:s F#4:s A5:s |
      G#5:s C#5:s E#5:s G#5:s C#6:s E5:s A#4:s E5:s B3:s F#4:s E5:s C#5:s D5:s F#5:s B5:s C#6:s | D6:s E#5:s G#4:s E#5:s C#4:s D6:s E#5:s C#6:s B5:s A5:s G#5:s F#5:s C#5:s F#5:s G#5:s E#5:s |
      F#5:s C#5:s A#4:s E5:s D5:s E#4:s G#4:s B4:s A#4:s F#4:s A#4:s C#5:s F#5:e. :|: C#5:s | C#5:s G5:s E5:s C#5:s A#4:s F#4:s C#5:s E4:s D4:s F#4:s B4:s D4:s C#4:s B3:s A#3:s E4:s |
      D4:s B3:s D4:s F#4:s B4:s G4:s F#4:s E4:s D#4:s F#4:s A4:s C5:s B4:s A4:s F#5:s A4:s | G4:s B4:s E5:s G5:s F#5:s A5:s D#5:s E5:s B4:s E5:s D#5:s F#5:s B5:s F#5:s D#5:s A4:s |
      G#4:s B4:s E5:s G#5:s B5:s D6:s C6:s B5:s C6:s A5:s E5:s C5:s A4:s G5:s F#5:s E5:s | D#5:s F#5:s A5:s C6:s B5:s A5:s D#5:s A5:s G5:s B5:s G5:s E5:s B4:s G5:s D6:s F5:s |
      E5:s B4:s C5:s E5:s A#4:s B4:s D#4:s E4:s G3:s E4:s B4:s G5:s F#5:s E5:s B4:s D#5:s | E4:s G4:s B4:s E5:s B4:s G4:s E4:s G4:s C#4:s A4:s E5:s G4:s F#4:s A5:s E4:s G5:s |
      D4:s G5:s F#5:s E5:s D5:s F#5:s A#5:s B5:s E5:s C#5:s A#4:s C#5:s D4:s F#5:s C#4:s E5:s | B3:s E5:s D5:s C#5:s B4:s D5:s F#5:s G5:s C5:s A4:s F#4:s A4:s D4:s F#4:s A4:s C5:s |
      F#5:s B4:s D#4:s F#4:s B4:s D#5:s F#5:s A5:s G5:s E5:s B4:s D5:s C5:s E5:s G5:s B4:s | A#4:s G5:s F#5:s E4:s D4:s B5:s A#5:s B5:s E#5:s F#5:s A#4:s B4:s F#4:s D5:s C#5:s A#4:s |
      B4:s B3:s D4:s F#4:s B4:s D5:s F#5:s A#5:s B5:s F#5:s D5:s B4:s B3:e. :|
    `,
  },
  {
    slug: "bach-partita-1-corrente-double",
    title: "Double of the Corrente from Partita No. 1",
    composer: "Johann Sebastian Bach, Partita No. 1 for solo violin, BWV 1002",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [3, 4],
    bpm: 72,
    pickup: 0.25,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1002/partita-1/partita-1-lys/4.ly",
    notes: `
      B4:s | B4:e A4:s G4:s F#4:s E4:s D4:s C#4:s B3:s D4:s C#4:s B3:s | A#3:s C#4:s D4:s E4:s F#4:s G#4:s A#4:s B4:s C#5:s D5:s E5:s C#5:s | D5:s B4:s A4:s G4:s F#4:s E4:s D4:s C#4:s B3:s D4:s C#4:s B3:s |
      C#4:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s E5:s | F#5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s D4:s F#4:s E4:s D4:s | E4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s E5:s F#5:s G5:s | A#4:s C#5:s D5:s E5:s F#5:s G4:s F#4:s E4:s D#4:s C5:s B4:s A4:s |
      G#4:s B4:s C#5:s D5:s E5:s F#4:s E4:s D4:s C#4:s D5:s C#5:s B4:s | A#4:s G5:s F#5:s E5:s D5:s F#5:s G#5:s A#5:s B5:s D5:s C#5:s B4:s | F#4:s C#5:s D5:s E5:s F#5:s G#5:s A#5:s B5:s C#6:s D6:s E6:s C#6:s | D6:s B5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G#4:s F#4:s |
      E4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A5:s B5:s C#6:s D6:s B5:s | C#6:s A5:s G#5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s | D4:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s A5:s B5:s C6:s A5:s | B5:s G5:s F#5:s E5:s D5:s C5:s B4:s A4:s G4:s F#4:s E4:s D4:s |
      C#4:s E4:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s E5:s | F#5:s A5:s B5:s C#6:s D6:s F#5:s E5:s D5:s A4:s E5:s D6:s C#6:s | D6:s A5:s F#5:s D6:s A5:s F#5:s D5:s A5:s F#5:s D5:s C#5:s B4:s | A#4:s G5:s F#5:s E5:s C#6:s B5:s A#5:s G#5:s F#5:s E5:s D5:s C#5:s |
      D5:s B4:s D5:s F#5:s B5:s C#6:s D6:s C#6:s B5:s A5:s G#5:s F#5:s | E#5:s C#6:s G#5:s E#5:s C#5:s G#5:s E#5:s C#5:s B4:s D5:s C#5:s B4:s | A4:s C#5:s F#5:s G#5:s A5:s B5:s C#6:s B5:s A5:s G#5:s F#5:s E5:s | D#5:s B5:s F#5:s D#5:s B4:s F#5:s D#5:s B4:s A4:s C#5:s B4:s A4:s |
      G#4:s F#5:s D5:s B4:s G#4:s D5:s B4:s G#4:s F#4:s A4:s G#4:s F#4:s | E#4:s G#4:s A4:s B4:s C#5:s D#5:s E#5:s F#5:s G#5:s A5:s B5:s G#5:s | A5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G#4:s F#4:s E4:s D4:s C#4:s | B3:s F#4:s G4:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s A5:s F#5:s |
      G5:s B5:s G5:s D5:s B4:s G5:s D5:s B4:s G4:s D5:s B4:s G4:s | E#4:s B4:s G#4:s E#4:s C#4:s D#4:s E#4:s F#4:s G#4:s A4:s B4:s G#4:s | A4:s F#4:s A4:s C#5:s F#5:s A4:s G#4:s F#4:s C#4:s G#4:s F#5:s E#5:s | F#5:s F#4:s A#4:s C#5:s E5:s F#4:s A#4:s C#5:s D5:s F#4:s B4:s D5:s |
      C#5:s B4:s A#4:s G#4:s F#4:s A#4:s C#5:s E#5:s F#5:e. :|: C#5:s | C#5:s F#4:s G#4:s A#4:s B4:s C#5:s D5:s E5:s F#5:s G#5:s A#5:s F#5:s | B5:s F#5:s E5:s D5:s C#5:s B4:s A#4:s G#4:s F#4:s E4:s D4:s C#4:s |
      D4:s B3:s D4:s F#4:s B4:s D4:s F#4:s B4:s D5:s B4:s D5:s F#5:s | E5:s D5:s C#5:s B4:s A4:s G4:s F#4:s E4:s D#4:s C5:s B4:s A4:s | G4:s E4:s G4:s B4:s E5:s G4:s B4:s E5:s G5:s E5:s G5:s B5:s | A5:s G5:s F#5:s E5:s D5:s C5:s B4:s A4:s G#4:s F5:s E5:s D5:s |
      C5:s A4:s C5:s E5:s A5:s B5:s C6:s B5:s A5:s G5:s F#5:s E5:s | D#5:s B4:s D#5:s F#5:s A5:s G5:s F#5:s E5:s D#5:s C#5:s B4:s A4:s | G4:s B4:s E5:s G4:s F#4:s A4:s D5:s F#4:s E4:s G4:s C5:s E4:s | D#4:s F#4:s A4:s C5:s B4:s C#5:s D#5:s E5:s F#5:s G5:s A5:s F#5:s |
      G5:s B4:s E4:s B4:s F#5:s B4:s D4:s B4:s E5:s A4:s C4:s A4:s | D5:s G#4:s B3:s C4:s D4:s E4:s F#4:s G#4:s A4:s B4:s C5:s D5:s | E5:s C5:s A4:s B4:s C5:s D5:s E5:s F#5:s G5:s A5:s B5:s C6:s | D#5:s B5:s F#5:s D#5:s B4:s F#5:s D#5:s B4:s A4:s C5:s B4:s A4:s |
      G4:s B4:s C#5:s D#5:s E5:s G4:s F#4:s E4:s B3:s F#4:s E5:s D#5:s | E5:s E4:s F#4:s G4:s A4:s B4:s C#5:s D#5:s E5:s F#5:s G5:s A5:s | B5:s C#6:s D6:s C#6:s B5:s A5:s G#5:s F#5:s E5:s D5:s C#5:s B4:s | C#5:s D5:s E5:s D5:s C#5:s B4:s A4:s G#4:s F#4:s E4:s D4:s C#4:s |
      D4:s E4:s F#4:s E4:s D4:s C#4:s B3:s A4:s G#4:s F#4:s E4:s D5:s | C#5:s A4:s C#5:s E5:s G5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G4:s | F#4:s A4:s D5:s F#4:s E4:s G4:s C#5:s E4:s D4:s F#4:s B4:s D4:s | C#4:s E4:s G4:s B4:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s E5:s |
      F#5:s A4:s D4:s A4:s E5:s A4:s C#4:s A4:s D5:s G4:s B3:s G4:s | C#5:s G4:s A3:s B3:s C#4:s D4:s E4:s F#4:s G4:s B4:s A4:s G4:s | F#4:s D4:s F#4:s A4:s C5:s A4:s C5:s F#5:s A5:s D5:s F#5:s A5:s | B5:s C6:s B5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G4:s |
      F#4:s A4:s B4:s C#5:s D5:s F#4:s E4:s D4:s A3:s E4:s D5:s C#5:s | D5:s A4:s F#4:s D5:s A4:s F#4:s D4:s A4:s F#4:s D4:s C#4:s B3:s | A#3:s G4:s F#4:s E4:s C#5:s B4:s A#4:s G#4:s F#4:s E4:s D4:s C#4:s | D4:s B3:s D4:s F#4:s B4:s C#5:s D5:s C#5:s B4:s A4:s G#4:s F#4:s |
      E#4:s C#4:s E#4:s G#4:s C#5:s G#4:s C#5:s E#5:s G#5:s D5:s C#5:s B4:s | A#4:s F#5:s C#5:s A#4:s F#4:s C#5:s A#4:s F#4:s E4:s G4:s F#4:s E4:s | D#4:s F#5:s G#5:s A5:s B5:s C#5:s B4:s A4:s G#4:s F#4:s E4:s D4:s | C#4:s E5:s F#5:s G5:s A5:s B4:s A4:s G4:s F#4:s E4:s D4:s C4:s |
      B3:s D5:s E5:s F#5:s G5:s A4:s G4:s F#4:s E4:s D4:s C#4:s B3:s | A#3:s C#5:s D5:s E5:s F#5:s G4:s F#4:s E4:s D#4:s C#4:s B3:s A3:s | G#3:s B3:s C#4:s D4:s E4:s F#4:s G#4:s A#4:s B4:s C#5:s D5:s B4:s | C#5:s F#5:s E5:s D5:s C#5:s B4:s A#4:s G#4:s F#4:s E4:s D4:s C#4:s |
      D4:s B3:s D4:s F#4:s B4:s D5:s F#5:s B4:s F#4:s B4:s C#5:s A#4:s | B4:s G4:s B4:s D5:s F#5:s E5:s D5:s C#5:s B4:s A4:s G#4:s F#4:s | E4:s F#4:s E4:s D5:s B5:s A5:s B5:s D5:s E4:s F#4:s E4:s D5:s | C#5:s A4:s C#5:s E5:s G5:s F#5:s E5:s D5:s C#5:s B4:s A#4:s G#4:s |
      F#4:s G4:s F#4:s E5:s C#6:s B5:s C#6:s E5:s F#4:s G4:s F#4:s E5:s | D#5:s B4:s D#5:s F#5:s A5:s G5:s F#5:s E5:s D#5:s C6:s B5:s A5:s | G5:s F#5:s E#5:s F#5:s C#5:s D5:s A#4:s B4:s E#4:s F#4:s A#4:s B4:s | E5:s A#5:s C#6:s E5:s D5:s B5:s C#5:s B4:s F#4:s C#5:s B5:s A#5:s |
      B5:s D6:s B5:s F#5:s B5:s F#5:s D5:s F#5:s D5:s B4:s F#5:s D5:s | B4:s D5:s B4:s F#4:s B4:s F#4:s D4:s F#4:s B3:e. :|
    `,
  },
  {
    slug: "bach-partita-1-sarabande-double",
    title: "Double of the Sarabande from Partita No. 1",
    composer: "Johann Sebastian Bach, Partita No. 1 for solo violin, BWV 1002",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [9, 8],
    bpm: 132,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1002/partita-1/partita-1-lys/6.ly",
    notes: `
      |: B4:e D5:e F#5:e G5:e E5:e D5:e C#5:e A5:e G5:e |
      F#5:e D5:e C#5:e D5:e A4:e F#4:e D4:e D5:e C#5:e | B4:e G4:e F#4:e E4:e E5:e D5:e E#4:e C#5:e B4:e |
      A#4:e F#5:e C#5:e A#4:e G4:e F#4:e E4:e D4:e C#4:e | D4:e F#4:e B4:e C#4:e B4:e A4:e B3:e A4:e G4:e |
      A3:e C#4:e E4:e G4:e C#5:e E5:e A#4:e F#5:e E5:e | D5:e B4:e A4:e G4:e E5:e D5:e C#5:e A#4:e B4:e |
      [1 F#4:e A#4:e C#5:e F#5:e G5:e F#5:e E5:e D5:e C#5:e :| [2 F#5:e C#5:e A#4:e F#4:h. |:
      F#4:e C#5:e A#5:e A#5:e C#5:e F#4:e E4:e D4:e C#4:e | D4:e F#4:e B4:e D5:e F#5:e B5:e A5:e G#5:e F#5:e |
      E5:e G#4:e D5:e C#5:e A4:e F#5:e D5:e B4:e G#5:e | A5:e E5:e C#5:e A4:e C#5:e E5:e G5:e F#5:e E5:e |
      D#5:e A4:e C6:e B5:e E5:e G4:e F#4:e D#5:e A5:e | C5:e A4:e E4:e D#4:e B4:e A5:e G5:e D#5:e E5:e |
      A4:e G5:e F#5:e B4:e G4:e E5:e F#4:e A4:e D#5:e | E5:e B4:e G4:e E4:e G4:e B4:e E5:e F#5:e G5:e |
      A5:e E5:e D5:e C#5:e B4:e A4:e G4:e F#4:e E4:e | F#4:e A4:e C#5:e D5:e F#5:e E5:e F#5:e A4:e D4:e |
      G3:e D4:e B4:e C#5:e B5:e A5:e G5:e E5:e F#5:e | E5:e C#5:e B4:e C#5:e A4:e G#4:e A4:e E4:e G4:e |
      A#4:e C#5:e E5:e G5:e F#5:e E5:e D5:e E5:e C#5:e | D5:e B4:e C#5:e D5:e F#5:e E5:e F#5:e A4:e F#4:e |
      G4:e B4:e F#5:e E5:e C#5:e D5:e C#5:e A#4:e B4:e | A#4:e C#5:e B4:e A#4:e G#4:e F#4:e E4:e D4:e C#4:e |
      D4:e F#4:e B4:e B4:e A#4:e C#5:e C#5:e B4:e D5:e | D5:e B4:e G#4:e E4:e G#4:e B4:e D5:e G#5:e B5:e |
      E4:e G4:e C#5:e C#5:e B4:e D5:e D5:e C#5:e E5:e | E5:e C#5:e A#4:e F#4:e A#4:e C#5:e E5:e A#5:e C#6:e |
      D5:e B5:e F#4:e C#5:e A5:e E4:e B4:e G5:e D4:e | C#4:e E4:e G4:e A#4:e C#5:e E5:e G5:e F#5:e E5:e |
      A#5:e B5:e E#5:e F#5:e C#5:e D5:e F#4:e B4:e A#4:e | [1 B4:e F#4:e D4:e B3:e D4:e F#4:e B4:e C#5:e D5:e :|
      [2 B3:e D4:e F#4:e B4:e D5:e F#5:e B5:q.
    `,
  },
  {
    slug: "bach-violin-concerto-e-major-adagio",
    title: "Violin Concerto in E major, 2nd movement (Adagio)",
    composer: "Johann Sebastian Bach, BWV 1042",
    genre: "classical",
    key: "C# minor",
    fifths: 4,
    time: [3, 4],
    bpm: 44,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1042/concerto-in-e-major/concerto-in-e-major-lys/solo_violin_2.ly",
    notes: `
      G#5:h.~ | G#5:h.~ |
      G#5:s C#5:t B#4:t C#5:s D#5:s E5:s C#5:t B#4:t C#5:s D#5:s E5:s G#4:s F#4:s G#4:s | B#3:s D#4:s F#4:s G#4:s B#4:s D#5:s F#5:s A5:s G#5:s. F#5:t E5:s F#5:t D#5:t |
      E5:e C#5:e r:s E5:t D#5:t E5:s G#5:s E5:s C#5:s B#4:s C#5:s | F#4:s C#5:s A5:e~ A5:s D#5:t C#5:t D#5:s F#5:s D#5:s B4:s A#4:s B4:s |
      E4:s B4:s G#5:e~ G#5:s G#5:t F#5:t G#5:s B5:s G#5:s E5:t F#5:t G#5:t B5:t A5:s | A5:s F#5:s F#5:s A5:s D#5:s F#5:s B4:s G#5:s E5:e. F#5:t D#5:t |
      E5:s B4:t A4:t B4:s E5:s E5:s G#4:t F#4:t G#4:s B4:s B4:s E4:t D#4:t E4:s G#4:s | B#4~ B#4:s D#5:t C#5:t D#5:s F#5:s F#5:s D#5:s C#5:s B#4:s |
      C#5:s E5:t D#5:t E5:s G#5:s G#5:s C#6:t B#5:t C#6:s G#5:s G#5:s E5:s D#5:s C#5:s | E#5~ E#5:s G#5:t F#5:t G#5:s B5:s B5:s D6:s C#6:s D6:t B5:t |
      C#6:s A5:s G#5:s F#5:s F#5:s A5:t F#5:t E5:s D5:s D5:s F#5:t D5:t C#5:s B#4:s | A5:e G#5:e r:e F#5:e E5:s. D#5:t C#5:s D#5:t B#4:t |
      C#5:s E5:t D#5:t E5:s C#5:s A4:s C#5:t B#4:t C#5:s A4:s F#4:s E5:s D#5:s E5:t C#5:t | B#4:h r |
      E5:s D#5:s G#5:s F#5:s E5:s D#5:s C#5:s B#4:s E5:s D#5:s C#5:s B4:s | A4:s G#4:s C#5:s B4:s A4:s G#4:s F##4:s G#4:s C#5:s B#4:s E5:s D#5:s |
      D#5~ D#5:s F##5:s F##5:s G#5:s G#5~ | G#5:s E5:s E5:s C#5:s F##4:s E5:s D#5:s E5:t C#5:t B4:e A#4:s G#4:s |
      G#4:s B4:t A#4:t B4:s D#5:s B4:s G#4:t F##4:t G#4:s D#4:s G#3 | B4~ B4:s C#5:t D#5:t E5:s F#5:s G#5:s A5:t B5:t A5:s G#5:s |
      B4~ B4:s B4:t C#5:t D#5:s E5:s F#5:s G#5:t A5:t G#5:s F#5:s | B4:e A#4:e~ A#4:s A#4:t B4:t C#5:s D#5:s E5:s F#5:t G#5:t F#5:s E5:s |
      D#5:s E5:t F#5:t D#5:s C#5:s B4:s D#5:t C#5:t B4:s F#4:s D#4:s F#4:t E4:t D#4:t C#4:t B3:s | B4:h. |
      B4:s C#5:t B4:t A4:s B4:t G#4:t A4:s F#4:t G#4:t A4:s C#5:s F#5:s A5:t G#5:t F#5:s D#5:s | B#4:s D#5:s F#5:e~ F#5:s A5:t G#5:t A5:s F#5:t D#5:t B#5:e. B#5:s |
      C#6:s E6:t D#6:t E6:s C#6:s B#5:s C#6:s F##5:s G#5:s D#5:s E5:s B#4:s C#5:s | C#4:s C#5:t D#5:t E5:s F#5:s G#5:s E5:t F#5:t G#5:s A5:s B5:s E5:s D6:e~ |
      D6:s C#6:t B5:t C#6:s A5:s F#5:s A5:t G#5:t A5:s C#5:s E4:s B4:s A5:s G#5:s | A3:s C#4:s E4:s G#4:s A4:s C#5:s E5:s G#5:s A5~ |
      A5:s F#5:t G#5:t A5:s F#5:s D#5:s B4:t C#5:t D#5:s B4:s F#4:s A4:s B4:s D#5:s | G#5:s E5:t F#5:t G#5:s E5:s C#5:s A4:t B4:t C#5:s A4:s E4:s G#4:s A4:s C#5:s |
      F#5:s A5:t G#5:t F#5:s E5:s D#5:s F#5:t E5:t D#5:s C#5:s B#4:s A5:s G#5:s A5:t F#5:t | E5:e D#5:s C#5:s r:s E5:t D#5:t E5:s G#5:s E5:s C#5:s A4:s G#4:s |
      F#4:s B#4:s A5:e r:s D#5:t C#5:t D#5:s F#5:s D#5:s B#4:s C#5:s D#5:s | E4:s C#5:s G#5:e r:s C#5:t B#4:t C#5:s E5:s C#5:s B4:s A4:s G#4:s |
      F#4:s A4:t B4:t C#5:s D#5:s E5:s F#5:s G#5:s A5:s D#5:s A4:s G#4:s F#4:s | E4:s G#4:t A4:t B4:s C#5:s D#5:s E5:s F#5:s G#5:s C#5:s G#4:s F#4:s E4:s |
      D#4:s A4:t G#4:t F#4:s C#5:s B#4:s D#5:t E5:t F#5:s A5:s G#5:s F#5:s E5:s F#5:t D#5:t | G#5:s E5:s C#5:e~ C#5:s B4:s D5:s C#5:s F#5:s E#5:s G#5:s F#5:s |
      F#5~ F#5:s E#5:s A5:s G#5:s B5:s A#5:s C#6:s B#5:s | B#5:s F#5:t G#5:t A5:e~ A5:s G#5:t F#5:t G#5:s A5:s D#5:e. C#5:s |
      C#5:h r
    `,
    accompaniment: [
      {
        name: "Orchestra violin 1",
        instrument: "violin",
        notes: `
          E5 r:e E5:s D#5:s E5:e C#5:e | F#5 r:e F#5:s E5:s F#5:e D#5:e |
          G#5 r:e G#5:s F#5:s G#5:e C#5:e | D#5:e G#4:e r r |
          E5 r:e E5:s D#5:s E5:e E5:e | E5 r:e D#5:s C#5:s D#5:e D#5:e |
          D5 r:e D5:s C#5:s D5:e B4:e | E5:s C#5:s C#5:s A4:s A4:s C#5:s B4:e G#4:e F#4:s E4:s |
          E4 r r | F#5 r:e B#4:s A#4:s B#4:e D#5:e |
          G#5 r r | B4 r:e E#5:s D#5:s E#5:e E#5:e |
          F#5 r r | F#5 r:e B#4:s D#5:s C#5:e F#4:e |
          G#4 r:e C#5:s E5:s D#5:s C#5:s B#4:s C#5:s | G#5:h r |
          E5:e E5:e E5:e E5:e E5:e E5:e | E5:e E5:e E5:e E5:e E5:e E5:e |
          D#5~ D#5:s F##5:s F##5:s G#5:s G#5~ | G#5:e E5:e C#5:s B4:s A#4:s G#4:s F##4:e. G#4:s |
          G#4 r r | B4:e B4:e B4:e B4:e B4:e B4:e |
          B4:e B4:e B4:e B4:e B4:e B4:e | E5:e E5:e E5:e E5:e A#4:e A#4:e |
          B4:e B4:e D#5:e D#5:e F#5:e F#5:e | E#5:e E#5:e E#5:e E#5:e E#5:e E#5:e |
          E#5:e F#5:e F#5:e F#5:e F#5:e F#5:e | F#5:e F#5:e F#5:e F#5:e F#5:e F#5:e |
          F#5:e E5:e E5:e E5:e F#5:e F#5:e | G#5:e G#5:e E5:e E5:e E5:e E5:e |
          E5:e E5:e D5:e C#5:e B4:e D5:e | C#5 r:e C#5:s B4:s C#5:e C#5:e |
          B4 r:e D#5:s E5:s D#5:e D#5:e | D#5 r:e C#5:s B#4:s C#5:e C#5:e |
          C#5 r:e B#4:s A#4:s B#4:e D#5:e | E5:h. |
          B#4:h. | C#5:q. G#5:e E5~ |
          E5 r:e D#5:s C#5:s D#5:e D#5:e | D#5 r:e C#5:s B#4:s C#5:e C#5:e |
          C#5 r:e B#4:s A#4:s B#4:e B#4:e | C#5 B4:e A5:e G#5:e E#5:e |
          F#5:s A5:s A5:s F#5:s F#5~ F#5:s F#5:s G#5:s A5:s | D#5:e. B#4:t C#5:t D#5:e E5:s C#5:s B#4:e. C#5:s |
          G#4:h.
        `,
      },
      {
        name: "Orchestra violin 2",
        instrument: "violin",
        notes: `
          C#5 r:e C#5:s B#4:s C#5:e C#5:e | B#4 r:e D#5:s C#5:s D#5:e D#5:e |
          E5 r:e E5:s D#5:s C#5:e G#4:e | G#4 r r |
          G#4 r:e C#5:s B#4:s C#5:e G#4:e | C#5 r:e B4:s A#4:s B4:e F#4:e |
          B4 r:e B4:s A4:s B4:e E4:e | E4:s A4:s A4:s C#5:s D#5:s A4:s F#4:s E4:s E4:e F#4:e |
          G#4 r r | D#5 r:e D#5:s C#5:s D#5:e G#4:e |
          G#4 r r | G#4 r:e B4:s A4:s G#4:e G#4:e |
          F#4 r r | D#5 r:e G#4:s F#4:s G#4:e A4:e |
          G#4 r:e G#4:e A4:e F#5:e | B#4:h r |
          C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e | C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e |
          A#4~ A#4:s C#5:s C#5:s D#5:s D#5:s B4:s B4:s G#4:s | G#4:e G#4:e F##4:s G#4:s A#4:s B4:s D#4:e D#4:e |
          D#4 r r | G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e |
          F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e | E4:e E4:e E4:e E4:e E4:e E4:e |
          F#4:e F#4:e B4:e B4:e D#5:e D#5:e | D5:e D5:e C#5:e C#5:e C#5:e C#5:e |
          C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e | B#4:e B#4:e B#4:e B#4:e D#5:e D#5:e |
          C#5:e C#5:e C#5:e C#5:e D#5:e D#5:e | E5:e E5:e C#5:e C#5:e D5:e G#4:e |
          A4:e A4:e A4:e A4:e E4:e B4:e | A4 r:e E4:s D#4:s E4:e E4:e |
          F#4 r:e F#4:s G#4:s A4:e A4:e | G#4 r:e E4:s F#4:s G#4:e G#4:e |
          F#4 r:e G#4:s E4:s F#4:e D#4:e | C#4:h. |
          F#4:h. | G#4:h. |
          C#5 r:e B4:s C#5:s A4:e B4:e | B4 r:e A4:s F#4:s G#4:e A4:e |
          A4 r:e A4:s F#4:s D#4:e G#4:e | C#4 G#4:e A4:e B4:e D5:e |
          C#5 r:e F#5:s E5:s D#5:s C#5:s E5:s D#5:s | G#5:e F#5:e r:e G#4:s F#4:s G#4:e G#4:e |
          E4:h.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G#4 r:e G#4:s F#4:s G#4:e G#4:e | F#4 r:e B#4:e B#4:e B#4:e |
          C#5 r:e C#5:e G#4:e E4:e | B#3 r r |
          C#4 r:e G#4:e G#4:e G#4:e | F#4 r:e F#4:e F#4:e F#4:e |
          E4 r:e E4:e E4:e E4:e | E4:s F#4:s F#4:s C#4:s A3:s F#3:s A3:s G#3:s B3:e B3:e |
          B3 r r | A4 r:e G#4:e G#4:e G#4:e |
          C#4 r r | D4 r:e C#4:e C#4:e C#4:e |
          F#3 r r | B#4 r:e D#4:e E4:e D#4:e |
          C#4 r:e E4:e F#4:e A4:e | D#4:h r |
          G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e | A4:e A4:e A4:e B4:e A4:e G#4:e |
          F##4~ F##4:s A#4:s A#4:s G#4:s G#4:s D#4:s D#4:s E4:s | E4:e E4:e A#3:s B3:s C#4:s B3:s B3:s C#4:s D#4:t E4:t C#4:s |
          B3 r r | E4:e E4:e E4:e E4:e E4:e E4:e |
          D#4:e D#4:e D#4:e D#4:e D#4:e D#4:e | C#4:e C#4:e C#4:e C#4:e C#4:e C#4:e |
          B3:e B3:e B3:e B3:e B3:e B3:e | B3:e B3:e G#3:e G#3:e G#4:e G#4:e |
          G#4:e A4:e A4:e A4:e A4:e A4:e | A4:e F#4:e D#4:e D#4:e G#4:e G#4:e |
          G#4:e G#4:e G#4:e G#4:e B#4:e B#4:e | C#5:e C#5:e C#5:e C#5:e B4:e B4:e |
          A4:e E4:e F#4:e F#4:e B4:e E4:e | E4 r:e A4:e A4:e A4:e |
          F#4 r:e F#4:e F#4:e F#4:e | B4 r:e A4:e A4:e A4:e |
          A4 r:e G#4:e G#4:e G#4:e | G#4:h. |
          D#4:h. | C#4:h. |
          F#4 r:e F#4:e F#4:e B3:e | E4 r:e E4:e E4:e A3:e |
          D#4 r:e D#4:e D#4:e D#4:e | E4 E#4:e F#4:e G#4:e G#4:e |
          A4 r:e D#4:s E4:s F#4:e C#4:e | G#3:e B#3:e r:e C#4:e D#4:e G#3:e |
          G#3 C#4:h
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          C#4:s B#3:s C#4:e G#3:e G#3:e G#3:s C#4:s D#4:s E4:s | D#4:s C#4:s D#4:e G#3:e G#3:e G#3:s D#4:s E4:s F#4:s |
          E4:s D#4:s E4:e G#3:e G#3:e G#3:s C#4:s D#4:s E4:s | G#2 r r |
          C#4:s B#3:s C#4:e G#3:e G#3:e G#3:s C#4:s D#4:s E4:s | A3:s G#3:s A3:e F#3:e F#3:e F#3:s B3:s C#4:s D#4:s |
          G#3:s F#3:s G#3:e E3:e E3:e E3:s E4:s E4:s C#4:s | C#4:s A3:s A3:s F#3:s F#3:s E3:s D#3:s E3:s B3:e B2:e |
          E3 r r | D#3:s C#3:s D#3:e G#2:e G#2:e G#2:s D#3:s E3:s F#3:s |
          E3 r r | G#3:s F#3:s G#3:e C#3:e C#3:e C#3:s G#3:s A3:s B3:s |
          A3 r r | D#3:s C#3:s D#3:e G#2:e G#2:e G#2:s D#3:s E3:s F#3:s |
          E3:s G#3:s G#3:s E3:s C#3:s E3:s E3:s C#3:s A2 | G#2:h r |
          C#3 r r | C#3 r r |
          C#4~ C#4:s A#3:s A#3:s B3:s B3:s G#3:s G#3:s E3:s | E3:s C#3:s C#3:s A#2:s A#2:s G#2:s F##2:s G#2:s D#3:e D#2:e |
          G#2 r r | r:h. |
          r:h. | r:h. |
          r:h. | G#3:s F#3:s G#3:e C#3:e C#3:e C#3:s G#3:s A3:s B3:s |
          F#2 r r | D#3:s C#3:s D#3:e G#2:e G#2:e G#2:s D#3:s E3:s F#3:s |
          C#2 r r | r r:e C#4:e G#3:e E3:e |
          A3:e A2:e D3:e D#3:e E3:e E2:e | A3:s G#3:s A3:e E3:e E3:e E3:s A3:s B3:s C#4:s |
          D#3:s C#3:s D#3:e B2:e B2:e B2:s A3:s G#3:s F#3:s | E3:s D#3:s E3:e A2:e A2:e A2:s G#3:s F#3:s E3:s |
          D#3:s C#3:s D#3:e G#2:e G#2:e G#2:s G#3:s A#3:s B#3:s | C#4:s B#3:s C#4:e G#3:e G#3:e G#3:s C#4:s D#4:s E4:s |
          D#4:s C#4:s D#4:e G#3:e G#3:e G#3:s D#4:s E4:s F#4:s | E4:s D#4:s E4:e G#3:e G#3:e G#3:s C#4:s D#4:s E4:s |
          A3:s G#3:s A3:e F#3:e F#3:e F#3:s B3:s C#4:s D#4:s | G#3:s F#3:s G#3:e E3:e E3:e E3:s A3:s B3:s C#4:s |
          F#3:s E3:s F#3:e D#3:e D#3:e D#3:s G#3:s A#3:s B#3:s | E3:s D#3:s E3:e C#3:e C#3:e C#3:s C#4:s C#4:s A3:s |
          A3:s F#3:s F#3:s D3:s D3:s C#3:s B#2:s C#3:s F#2~ | F#2:e. F#3:s B#2:e C#3:e G#3:e G#2:e |
          C#4:s B#3:s C#4:e G#3:e G#3:e G#3:s C#4:s D#4:s E4:s
        `,
      },
    ],
  },
  {
    slug: "bach-violin-concerto-e-major-allegro-assai",
    title: "Violin Concerto in E major, 3rd movement (Allegro assai)",
    composer: "Johann Sebastian Bach, BWV 1042",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [3, 8],
    bpm: 84,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/BachJS/BWV1042/concerto-in-e-major/concerto-in-e-major-lys/solo_violin_3.ly",
    notes: `
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
      G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
      C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | G#5:e A5:e F#5:e | E5:q. |
      B4:s A4:s G#4:s E5:s B4:s A4:s | G#4:s F#4:s E4:s B4:s G#4:s F#4:s | E4:s F#4:s G#4:s B4:s D#5:s E5:s | A#3:s F#4:s E5:s G#5:s F#5:s E5:s |
      D#5:s C#5:s B4:s B5:s F#5:s E5:s | D#5:s C#5:s B4:s F#5:s D#5:s C#5:s | B4:s C#5:s D#5:s F#5:s A#5:s B5:s | E#4:s C#5:s G#5:s B5:s A#5:s G#5:s |
      A#5:s B5:s C#6:s A#5:s F#5:s E5:s | D#5:s B4:s D#5:s F#5:s B5:s F#5:s | G#5:s A5:s B5:s G#5:s E5:s D#5:s | C#5:s D#5:s E5:s C#5:s A#4:s G#4:s |
      F#4:s G#4:s A#4:s B4:s C#5:s D#5:s | E5:s F#5:s G#5:s A#5:s B5:s A#5:s | B5:s F#5:s D#5:s B4:s F#4:s A#4:s | B4:s F#4:s D#4:s F#4:s B3:e |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
      G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
      C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | G#5:e A5:e F#5:e | E5:q. |
      G#5:s F#5:s E5:s A5:s G#5:s F#5:s | E5:s D#5:s C#5:s B#4:s C#5:s E5:s | D#5:s E5:s F#5:s A5:s F#5:s D#5:s | B#4:s C#5:s D#5:s B#4:s G#4:s F#4:s |
      E4:s G#4:s C#5:s D#5:s E5:s C#5:s | A4:s B4:s C#5:s A4:s F#4:s E4:s | D#4:s F#4:s B4:s C#5:s D#5:s B4:s | G#4:s A4:s B4:s G#4:s E4:s D#4:s |
      C#4:s E4:s G#4:s C#5:s D#5:s E5:s | B#3:s D#4:s G#4:s D#5:s E5:s F#5:s | C#4:s G#4:s C#5:s E5:s F#5:s G#5:s | D#4:s F#4:s B#4:s D#5:s F#5:s A5:s |
      G#5:s F#5:s E5:s D#5:s C#5:s B4:s | A4:s G#5:s F#5:s E5:s D#5:s C#5:s | B#4:s F#5:s E5:s D#5:s C#5:s B#4:s | C#5:s G#4:s F#4:s E4:s D#4:s C#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
      G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
      C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | G#5:e A5:e F#5:e | E5:q. |
      G#4:s B4:s E5:s D#5:s E5:s B4:s | B4:s E5:s A4:s E5:s B4:s E5:s | C#5:s E5:s D5:s E5:s B4:s E5:s | C#5:s E5:s B4:s E5:s C#5:s E5:s |
      D#5:s F#5:s A5:s G#5:s A5:s F#5:s | B4:s G#5:s C#5:s G#5:s D5:s G#5:s | C#5:s G#5:s C#5:s F#5:s C#5:s E5:s | D#5:s C#5:s B4:s C#5:s D#5:s E5:s |
      F#5:s D#5:s B4:s G#4:s A4:e~ | A4:s F#4:s G#4:s B4:s E5:s F#5:s | G#5:s E#5:s C#5:s A4:s B4:e~ | B4:s G#4:s A4:s C#5:s F#5:s G#5:s |
      A5:s F#5:s E5:s C#5:s D5:s F#5:s | B5:s G#5:s E5:s C#5:s D5:s B4:s | C#5:s E5:s F#5:s D5:s B4:s G#5:s | A5:s E5:s C#5:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
      G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
      C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | G#5:e A5:e F#5:e | E5:q. |
      G#4:s F#4:s E4:s F#4:s G#4:s A4:s | B4:s G#4:t A4:t B4:s B4:t C#5:t D5:s B4:t C#5:t | D5:s D5:t E5:t F#5:s D5:t E5:t F#5:s F#5:t G#5:t | A5:s A5:t G#5:t A5:s E5:s E5:t D5:t C#5:t B4:t |
      A#4:s G#4:s F#4:s G#4:s A#4:s B4:s | C#5:s A#4:t B4:t C#5:s C#5:t D#5:t E5:s C#5:t D#5:t | E5:s E5:t F#5:t G#5:s E5:t F#5:t G#5:s G#5:t A#5:t | B5:s B5:t A#5:t B5:s F#5:s F#5:t E5:t D#5:t C#5:t |
      B#4:s F#5:t G#5:t A5:s F#5:t G#5:t A5:s F#5:s | C#5:s F#5:t G#5:t A5:s F#5:t G#5:t A5:s F#5:s | D#5:s F#5:t G#5:t A5:s F#5:s B#5:s F#5:s | E5:s D#5:s C#5:s D#5:s E5:s C#5:s |
      F##5:s C#5:t D#5:t E5:s C#5:t D#5:t E5:s C#5:s | G#5:s C#5:t D#5:t E5:s C#5:t D#5:t E5:s C#5:s | A#5:s C#5:t D#5:t E5:s C#5:s A#4:s D#5:s | B4:s A#4:s G#4:s A#4:s B4:s C#5:s |
      D#5:s G#5:t A#5:t B5:s G#5:t F#5:t E#5:s C#5:s | F#4:s C#5:s E#5:s B5:s A5:s G#5:s | C#5:s F#5:t G#5:t A5:s F#5:t E5:t D#5:s B4:s | E4:s B4:s D#5:s A5:s G#5:s F#5:s |
      B4:s E5:t F#5:t G#5:s G#5:t F#5:t E5:s E5:t D#5:t | C#5:s C#5:t D#5:t E5:s E5:t D#5:t C#5:s C#5:t B4:t | A4:s A4:t B4:t C#5:s C#5:t B4:t A4:s A4:t G#4:t | F##4:s E5:s D#5~ |
      D#5:s B4:t C#5:t D#5:s G#5:s D#5:s B4:s | A#4:s F##4:t G#4:t A#4:s C#5:s A#4:s F##4:s | D#4:s B3:t C#4:t D#4:s G#4:s D#4:s B3:s | A#3:s A#3:t B3:t C#4~ |
      C#4:s F##4:t E#4:t F##4:s C#4:t B##3:t C#4:s G#4:t F##4:t | G#4:s C#4:t B#3:t C#4:s A#4:t G#4:t A#4:s B3:t A#3:t | B3:s G#4:s E4:s C#4:s A#3:s G#4:t F##4:t | G#4:e. B4:t A4:t G#4:t F#4:t E4:t D#4:t |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
      G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
      E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s | E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
      C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s | G#5:e A5:e F#5:e | E5:q.
    `,
    accompaniment: [
      {
        name: "Orchestra violin 1",
        instrument: "violin",
        notes: `
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
          G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
          C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          G#5:e A5:e F#5:e | E5:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
          G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
          C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          G#5:e A5:e F#5:e | E5:q. |
          C#5:e C#5:e C#5:e | C#5:e C#5:e C#5:e |
          C#5:e C#5:e F#5:e | D#5:e D#5:e D#5:e |
          E5:q.~ | E5:q. |
          D#5:q. | E5:q. |
          E5:e E5:e E5:e | D#5:e D#5:e D#5:e |
          E5:e E5:e E5:e | F#5:e F#5:e F#5:e |
          G#5:e G#5:e G#5:e~ | G#5:e A5:s G#5:s F#5:e~ |
          F#5:s A5:s G#5:e D#5:e | C#5:q. |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
          G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
          C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          G#5:e A5:e F#5:e | E5:q. |
          E5:q.~ | E5:q.~ |
          E5:e F#5:e E5:e | E5 r:e |
          F#5:q.~ | F#5:e E5:e D5:e |
          C#5:e F#5:e E5:e | D#5 r:e |
          F#5:q.~ | F#5:e E5:e G#5:s F#5:s |
          G#5:q.~ | G#5:e F#5:e A5:s G#5:s |
          A5 r:e | B5 r:e |
          E5:e F#5:e G#5:e | A5 r:e |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
          G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
          C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          G#5:e A5:e F#5:e | E5:q. |
          B4:e D5:e C#5:e | B4:e D5~ |
          D5:e C#5:e B4:e | C#5 r:e |
          C#5:e E5:e D#5:e | C#5:e E5~ |
          E5:e D#5:e C#5:e | D#5 r:e |
          r:e B#4:s C#5:s B#4:e | r:e C#5:s D#5:s C#5:e |
          r:e D#5:s E5:s F#5:s D#5:s | E5:e C#5:e r:e |
          r:e C#5:s B4:s C#5:e | r:e B4:s A#4:s B4:e |
          r:e A#4:s B4:s C#5:s A#4:s | B4:e G#4:e r:e |
          G#5:q.~ | G#5:e E#5:e C#5:e |
          F#5:q.~ | F#5:e D#5:e B4:e |
          E5:q.~ | E5:q.~ |
          E5:q.~ | E5:e F##4 |
          r:e D#5:e G#5:e | r:e D#5:e A#5:e |
          r:e D#5:e B5:e | A#5:s G#5:s F##5:s E#5:s D#5:s C#5:s |
          E5:e C#5:e A#4:e | C#5:e A#4:e F##4:e |
          B3:e C#4:e D#4:e | G#3 r:e |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          B4:s C#5:s D#5:s F#5:s A5:e | A5:q. |
          G#5:s F#5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          A4:s G#4:s B4:s A4:s G#4:s A4:s | F#4:s E4:s F#4:s A4:s G#4:s F#4:s |
          E4:s F#4:s G#4:s B4:s E5:e | E5:s D#5:s F#5:s E5:s D#5:s C#5:s |
          E4:s F#4:s G#4:s B4:s D5:e | D5:q. |
          C#5:s E5:s A5:s G#5:s F#5:s E5:s | D#5:s C#5:s E5:s D#5:s C#5:s B4:s |
          G#5:e A5:e F#5:e | E5:q.
        `,
      },
      {
        name: "Orchestra violin 2",
        instrument: "violin",
        notes: `
          G#4 r:e | B4:e A4:e B4:e |
          B4 r:e | B4:e C#5:e D#5:e |
          E5:e B4:e A#4:e | B4:e F#4:e G#4:e |
          A4:e F#4:e E4:e | D#4:e F#4:e D#4:e |
          B3:e B4:e B4:e | C#5:e G#4:e A4:e |
          B4:e D5:e B4:e | G#4:e A4:e B4:e |
          A4:e C#5:e C#5:e | B4:e B4:e B4:e |
          B4:e C#5:e B4:e | B4:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          G#4 r:e | B4:e A4:e B4:e |
          B4 r:e | B4:e C#5:e D#5:e |
          E5:e B4:e A#4:e | B4:e F#4:e G#4:e |
          A4:e F#4:e E4:e | D#4:e F#4:e D#4:e |
          B3:e B4:e B4:e | C#5:e G#4:e A4:e |
          B4:e D5:e B4:e | G#4:e A4:e B4:e |
          A4:e C#5:e C#5:e | B4:e B4:e B4:e |
          B4:e C#5:e B4:e | B4:q. |
          E4:e E4:e E4:e | G#4:e G#4:e G#4:e |
          A4:e A4:e A4:e | G#4:e B#4:e B#4:e |
          C#5:q.~ | C#5:q. |
          B4:q.~ | B4 G#4:e |
          G#4:e G#4:e G#4:e | G#4:e G#4:e G#4:e |
          G#4:e G#4:e G#4:e | B#4:e B#4:e B#4:e |
          C#5:e C#5:e C#5:e~ | C#5:e C#5:s B4:s A4:e |
          G#4:e G#4:e F#4:e | E4:q. |
          G#4 r:e | B4:e A4:e B4:e |
          B4 r:e | B4:e C#5:e D#5:e |
          E5:e B4:e A#4:e | B4:e F#4:e G#4:e |
          A4:e F#4:e E4:e | D#4:e F#4:e D#4:e |
          B3:e B4:e B4:e | C#5:e G#4:e A4:e |
          B4:e D5:e B4:e | G#4:e A4:e B4:e |
          A4:e C#5:e C#5:e | B4:e B4:e B4:e |
          B4:e C#5:e B4:e | B4:q. |
          B4:q. | D5:q. |
          C#5:e B4:e B4:e | C#5 r:e |
          B4:q.~ | B4:e C#5:e G#4:e |
          E4:e A4:e A#4:e | B4 r:e |
          A4:q.~ | A4:e G#4:e B4:s A4:s |
          B4:q.~ | B4:e A4:e C#5:s B4:s |
          C#5:e F#5:e r:e | E5:e G#4:e r:e |
          C#5:e D5:e B4:e | C#5 r:e |
          G#4 r:e | B4:e A4:e B4:e |
          B4 r:e | B4:e C#5:e D#5:e |
          E5:e B4:e A#4:e | B4:e F#4:e G#4:e |
          A4:e F#4:e E4:e | D#4:e F#4:e D#4:e |
          B3:e B4:e B4:e | C#5:e G#4:e A4:e |
          B4:e D5:e B4:e | G#4:e A4:e B4:e |
          A4:e C#5:e C#5:e | B4:e B4:e B4:e |
          B4:e C#5:e B4:e | B4:q. |
          G#4:e B4:e A4:e | G#4:e G#4~ |
          G#4:e A4:e B4:e | A4 r:e |
          A#4:e C#5:e B4:e | A#4:e A#4~ |
          A#4:e B4:e C#5:e | B4 r:e |
          r:e F#4:s E4:s F#4:e | r:e E4:s D#4:s E4:e |
          r:e F#4:e G#4:e | G#4:e E4:e r:e |
          r:e F##4:s G#4:s F##4:e | r:e G#4:s A#4:s G#4:e |
          r:e C#4:e D#4:e | D#4:e D#4:e r:e |
          B4:q.~ | B4:e G#4:e E#4:e |
          A4:q.~ | A4:e F#4:e D#4:e |
          G#4:q.~ | G#4:q. |
          C#5:q. | A#4:q. |
          r:e B4:e D#5:e | r:e A#4:e C#5:e |
          r:e B4:e D#5:e | D#5 r:e |
          F##4 r:e | G#4 r:e |
          A4:e B4:e C#5:e | F#4 r:e |
          G#4 r:e | B4:e A4:e B4:e |
          B4 r:e | B4:e C#5:e D#5:e |
          E5:e B4:e A#4:e | B4:e F#4:e G#4:e |
          A4:e F#4:e E4:e | D#4:e F#4:e D#4:e |
          B3:e B4:e B4:e | C#5:e G#4:e A4:e |
          B4:e D5:e B4:e | G#4:e A4:e B4:e |
          A4:e C#5:e C#5:e | B4:e B4:e B4:e |
          B4:e C#5:e B4:e | B4:q.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          B3 r:e | B3:e D#4:e G#4:e |
          F#4 r:e | F#4:e E4:e F#4:e |
          B3 E4:e | F#4 E4:e |
          D#4:e F#4:e B3:e | B3:e. C#4:s B3:s A3:s |
          G#3:e E4:e G#4:e | G#4 F#4:e |
          E4:e B3:e G#3:e | E3:q. |
          E4:e F#4:e F#4:e | F#4:e F#4:e F#4:e |
          E4:e E4:e D#4:e | G#4:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          B3 r:e | B3:e D#4:e G#4:e |
          F#4 r:e | F#4:e E4:e F#4:e |
          B3 E4:e | F#4 E4:e |
          D#4:e F#4:e B3:e | B3:e. C#4:s B3:s A3:s |
          G#3:e E4:e G#4:e | G#4 F#4:e |
          E4:e B3:e G#3:e | E3:q. |
          E4:e F#4:e F#4:e | F#4:e F#4:e F#4:e |
          E4:e E4:e D#4:e | G#4:q. |
          C#4:e C#4:e C#4:e | E4:e E4:e E4:e |
          F#4:e F#4:e F#4:e | G#4:e G#4:e G#4:e |
          C#4:e E4:e G#4:e | F#4:e A4:e C#5:e |
          B3:e D#4:e F#4:e | E4:e G#4:e B4:e |
          C#4:e C#4:e C#4:e | B#3:e B#3:e B#3:e |
          C#4:e C#4:e C#4:e | D#4:e D#4:e D#4:e |
          E4:e E4:e E4:e | F#4:e F#4:e F#4:e |
          G#4:e G#4:e G#4:e | C#4:q. |
          B3 r:e | B3:e D#4:e G#4:e |
          F#4 r:e | F#4:e E4:e F#4:e |
          B3 E4:e | F#4 E4:e |
          D#4:e F#4:e B3:e | B3:e. C#4:s B3:s A3:s |
          G#3:e E4:e G#4:e | G#4 F#4:e |
          E4:e B3:e G#3:e | E3:q. |
          E4:e F#4:e F#4:e | F#4:e F#4:e F#4:e |
          E4:e E4:e D#4:e | G#4:q. |
          G#4:q.~ | G#4:q. |
          A4:e A4:e G#4:e | A4 r:e |
          A4:q. | G#4:e A4:e B4:e |
          C#5:e C#4:e F#4:e | F#4 r:e |
          D#4:e E4:e F#4:e | B3 r:e |
          E#4:e F#4:e G#4:e | C#4 r:e |
          F#4:e A4:e r:e | E4:e B4:e r:e |
          A4:e A4:e E4:e | E4 r:e |
          B3 r:e | B3:e D#4:e G#4:e |
          F#4 r:e | F#4:e E4:e F#4:e |
          B3 E4:e | F#4 E4:e |
          D#4:e F#4:e B3:e | B3:e. C#4:s B3:s A3:s |
          G#3:e E4:e G#4:e | G#4 F#4:e |
          E4:e B3:e G#3:e | E3:q. |
          E4:e F#4:e F#4:e | F#4:e F#4:e F#4:e |
          E4:e E4:e D#4:e | G#4:q. |
          E4:e E3:e E4:e | E4:e E3:e E4:e |
          E4:e E3:e E4:e | A3 r:e |
          F#4:e F#3:e F#4:e | F#4:e F#3:e F#4:e |
          F#4:e F#3:e F#4:e | B3 r:e |
          r:e D#4:s C#4:s D#4:e | r:e C#4:s B#3:s C#4:e |
          r:e B#3:e D#4:e | C#4:e G#4:e r:e |
          r:e A#4:s G#4:s A#4:e | r:e G#4:s F##4:s G#4:e |
          r:e F##4:s E#4:s F##4:e | G#4:e B3:e r:e |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:e G#4:e B4:e | r:e F##4:e D#4:e |
          r:e G#4:e G#3:e | r:e F##3:e A#3:e |
          A#3 r:e | A#3 r:e |
          B3:e C#4:e D#4:e | G#3 r:e |
          B3 r:e | B3:e D#4:e G#4:e |
          F#4 r:e | F#4:e E4:e F#4:e |
          B3 E4:e | F#4 E4:e |
          D#4:e F#4:e B3:e | B3:e. C#4:s B3:s A3:s |
          G#3:e E4:e G#4:e | G#4 F#4:e |
          E4:e B3:e G#3:e | E3:q. |
          E4:e F#4:e F#4:e | F#4:e F#4:e F#4:e |
          E4:e E4:e D#4:e | G#4:q.
        `,
      },
      {
        name: "Continuo",
        instrument: "cello",
        notes: `
          E3 r:e | G#3:e F#3:e E3:e |
          D#3 r:e | D#3:e C#3:e B2:e |
          E3:e D#3:e C#3:e | B2:e A2:e G#2:e |
          F#2:e D#3:e E3:e | B2:e D#3:e B2:e |
          E2:e E3:e D#3:e | C#3:e B2:e A2:e |
          G#2:e F#2:e E2:e | E3:e F#3:e G#3:e |
          A3:e F#3:e A3:e | B3:e C#4:e D#4:e |
          E4:e A3:e B3:e | E3:e G#2:e B2:e |
          E2 r:e | E3:e G#3:e E3:e |
          C#3:e E3:e C#3:e | F#3:e A#3:e F#3:e |
          B2 r:e | B3:e D#4:e B3:e |
          G#3:e B3:e G#3:e | C#3:e E#3:e C#3:e |
          F#3 r:e | B2:e C#3:e D#3:e |
          E3 r:e | E3:e C#3:e E3:e |
          A#2:e C#4:e B3:e | A#3:e F#3:e E3:e |
          D#3:e E3:e F#3:e | B2:e B3:s A3:s G#3:s F#3:s |
          E3 r:e | G#3:e F#3:e E3:e |
          D#3 r:e | D#3:e C#3:e B2:e |
          E3:e D#3:e C#3:e | B2:e A2:e G#2:e |
          F#2:e D#3:e E3:e | B2:e D#3:e B2:e |
          E2:e E3:e D#3:e | C#3:e B2:e A2:e |
          G#2:e F#2:e E2:e | E3:e F#3:e G#3:e |
          A3:e F#3:e A3:e | B3:e C#4:e D#4:e |
          E4:e A3:e B3:e | E3:e F#3:e G#3:e |
          C#3 r:e | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:q. |
          r:q. | r:e C#3:e D#3:e |
          E3 r:e | G#3:e F#3:e E3:e |
          D#3 r:e | D#3:e C#3:e B2:e |
          E3:e D#3:e C#3:e | B2:e A2:e G#2:e |
          F#2:e D#3:e E3:e | B2:e D#3:e B2:e |
          E2:e E3:e D#3:e | C#3:e B2:e A2:e |
          G#2:e F#2:e E2:e | E3:e F#3:e G#3:e |
          A3:e F#3:e A3:e | B3:e C#4:e D#4:e |
          E4:e A3:e B3:e | E3:e G#2:e B2:e |
          E3:e G#3:e F#3:e | E3 r:e |
          A3:e D3:e E3:e | A2 r:e |
          F#3:e D#3:e B2:e | E3 r:e |
          A2:e A3:e F#3:e | B3 r:e |
          B2:e C#3:e D#3:e | E3 r:e |
          C#3:e D#3:e E#3:e | F#3 r:e |
          F#3 r:e | G#3 r:e |
          A3:e D3:e E3:e | A2 r:e |
          E3 r:e | G#3:e F#3:e E3:e |
          D#3 r:e | D#3:e C#3:e B2:e |
          E3:e D#3:e C#3:e | B2:e A2:e G#2:e |
          F#2:e D#3:e E3:e | B2:e D#3:e B2:e |
          E2:e E3:e D#3:e | C#3:e B2:e A2:e |
          G#2:e F#2:e E2:e | E3:e F#3:e G#3:e |
          A3:e F#3:e A3:e | B3:e C#4:e D#4:e |
          E4:e A3:e B3:e | E3:e B2:e E2:e |
          r:q. | r:q. |
          r:q. | A3:e E3:e A2:e |
          r:q. | r:q. |
          r:q. | B3:e F#3:e B2:e |
          D#3 r:e | C#3 r:e |
          B#2:e r:e G#2:e | C#3:e E3:e C#3:e |
          A#2 r:e | G#2 r:e |
          F##2:e r:e D#2:e | G#2:e B2:e D#3:e |
          G#3:e E#3:e C#3:e | F#3:q.~ |
          F#3:e D#3:e B2:e | E3:q.~ |
          E3:e B3:e G#3:e | E3:e G#3:e E3:e |
          C#3:e E3:e C#3:e | C#4:e. E4:s D#4:s C#4:s |
          B3:e G#3:e r:e | F##3:e D#3:e r:e |
          B2:e G#2:e r:e | D#3:e D#2:e E#2:e |
          F##2:e A#2:e C#3:e | E3:e F##3:s A#3:s C#4:e |
          B2:e C#3:e D#3:e | G#2 r:e |
          E3 r:e | G#3:e F#3:e E3:e |
          D#3 r:e | D#3:e C#3:e B2:e |
          E3:e D#3:e C#3:e | B2:e A2:e G#2:e |
          F#2:e D#3:e E3:e | B2:e D#3:e B2:e |
          E2:e E3:e D#3:e | C#3:e B2:e A2:e |
          G#2:e F#2:e E2:e | E3:e F#3:e G#3:e |
          A3:e F#3:e A3:e | B3:e C#4:e D#4:e |
          E4:e A3:e B3:e | E3:q.
        `,
      },
    ],
  },
  {
    slug: "grieg-anitras-dance",
    title: "Anitra's Dance (Peer Gynt Suite No. 1)",
    composer: "Edvard Grieg, Op. 46 No. 3",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [3, 4],
    bpm: 132,
    level: "Advanced",
    source: "https://www.mutopiaproject.org/ftp/GriegE/O46/03-anitrasdance/03-anitrasdance-lys/violiniI.ly",
    notes: `
      E6:h.~ | E6 r r | r:h. | r r E4 |: A4:e G#4:e A4:e B4:e C5:e D5:e |
      E5:e A5:e E5 D5:s E5:s D5:s E5:s | C5:e A5:e C5 B4:s C5:s B4:s C5:s | A4:h r |
      A4:e C5:e A4 G4:s A4:s G4:s A4:s | F#4:e C5:e F#4:h | F4:e C5:e F4 E4:s F4:s E4:s F4:s |
      D#4:e B4:e D#4:h | B4:e A#4:e F#4:e B4:e A4:e F4:e | B4:e G#4:e E4:e B4:e G4:e D#4:e |
      B4:e F#4:e D4:e B4:e F4:e Db4:e | B4:e E4:e C4:e B4:e D#4:e B3:e | E4 r r | r:h. |
      E4:e F#4:e G4:e A4:e B4 | [1 E5 r E4 :| [2 E5 r r |: F5:q. E5:e E5:e D5:e |
      D5:q. E5:e E5:e F5:e | F5:h. | E5 r r | r r r:e F5:e | D5:e C5:e B4:e r:e r |
      r:e D5:e B4:e A4:e G#4:e r:e | r:h. | Bb5:q. A5:e A5:e G5:e | G5:q. A5:e A5:e Bb5:e | Bb5:h. |
      A5 r r | r r r:e Bb5:e | G5:e F5:e E5:e r:e r | r:e G5:e E5:e D5:e C#5:e r:e | r:h. | r:h. |
      r:h. | r r A4 | D5:e C#5:e D5:e E5:e F#5:e G5:e | A5:e D6:e A5 G5:s A5:s G5:s A5:s |
      F#5:e D6:e F#5 E5:s F#5:s E5:s F#5:s | D5:h r | r:h. | r:h. | r r A4 |
      D5:e C#5:e D5:e E5:e F5:e G5:e | A5:e D6:e A5 G5:s A5:s G5:s A5:s |
      F5:e D6:e F5 E5:s F5:s E5:s F5:s | D5:h r | r r r:e C5:e | F5:e E5:e F5:e G5:e A5:e Bb5:e |
      C6:e F6:e C6:h | r:h. | r r r:e E5:e | A5:e G#5:e A5:e B5:e C6:e D6:e | E6:e A6:e E6:h | r:h. |
      r r r:e B4:e | F#5:e E#5:e F#5:e G5:e A5:e B5:e | C6:e C5:e F#5:h | r:h. | r r r:e E4:e |
      B4:e A#4:e B4:e C5:e D5:e E5:e | F5:e F4:e B4:h | r r E5 | A5:e G#5:e A5:e B5:e C6:e D6:e |
      E6:e A6:e E6 D6:s E6:s D6:s E6:s | C6:e E6:e C6 B5:s C6:s B5:s C6:s | A5:h r |
      A5:e C6:e A5 G5:s A5:s G5:s A5:s | F#5:e C6:e F#5:h | F5:e C6:e F5 E5:s F5:s E5:s F5:s |
      D#5:e B5:e D#5:h | D5:e F5:e D5 C5:s D5:s C5:s D5:s | B4:e F5:e B4:h |
      Bb4:e F5:e Bb4 A4:s Bb4:s A4:s Bb4:s | G#4:e E5:e G#4:h | E5:e D#5:e B4:e E5:e D5:e Bb4:e |
      E5:e C#5:e A4:e E5:e C5:e G#4:e | E5:e B4:e G4:e E5:e A#4:e F#4:e |
      E5:e A4:e F4:e E5:e G#4:e E4:e | A4 r r | r:h. | A4:e B4:e C5:e D5:e E5 | [1 A5 r r :|
      [2 A5 r r | r:h. | A5:h.~ | A5 r r
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          B5:h.~ | B5 r r | r C4 D4 | r C4 B3 |:
          r C4 D4 | r E4 F4 | r E4 D4 | r C4 E4 |
          r F4 E4 | r D#4 D#4 | r F4 E4 | r D#4 D#4 |
          B4 r B5 | B4 r B5 | B4 r B5 | B4 r B5 |
          E4:e D#4:e E4:e F#4:e G4:e A4:e | B4:e E5:e B4:e A4:e G4:e F#4:e | E4:e F#4:e G4:e A4:e B4 | [1 E5 r r :|
          [2 E5 r r |: G#4:h~ G#4 | G#4:h~ G#4 | G#4:h.~ |
          G#4 r r | r:e F5:e D5:e C5:e B4:e r:e | r r:e D5:e B4:e A4:e | G#4:e r:e r r:e B4:e |
          G#4:e F4:e E4:e r:e r | C#5:h~ C#5 | C#5:h~ C#5 | C#5:h.~ |
          C#5 r r | r:e Bb5:e G5:e F5:e E5:e r:e | r r:e G5:e E5:e D5:e | C#5:e r:e r r:e E5:e |
          C#5:e Bb4:e A4:e r:e r | r F#4 G4 | r A4 B4 | r A4 G4 |
          r F#4 E4 | r F#4 G4 | r A4 B4 | r A4 G4 |
          r F4 G4 | r A4 Bb4 | r A4 G4 | r F4 E4 |
          r F4 G4 | r A4 Bb4 | r A4 G4 | r F4 F4 |
          r F4 F4 | r F4 F4 | r F4 F4 | r A4 A4 |
          r A4 A4 | r A4 A4 | r A4 A4 | r A4 A4 |
          r A4 A4 | r A4 A4 | r A4 A4 | r D4 D4 |
          r D4 D4 | r D4 D4 | r D4 D4 | r C4 D4 |
          r E4 F4 | r E4 D4 | r C4 C4 | r F4 E4 |
          r D#4 D#4 | r F4 E4 | r D#4 D#4 | r Bb4 A4 |
          r G4 G4 | r Bb4 A4 | r G#4 G#4 | E5 r E6 |
          E5 r E6 | E5 r E6 | E5 r E6 | A4:e G#4:e A4:e B4:e C5:e D5:e |
          E5:e A5:e E5:e D5:e C5:e B4:e | A4:e B4:e C5:e D5:e E5 | [1 A5 r r :| [2 A5 r r |
          r:h. | E5:h.~ | E5 r r
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          B4:h.~ | B4 r r | r E3 E3 | r E3 E3 |:
          r E3 E3 | r E3 E3 | r E3 E3 | r E3 A3 |
          r A3 G3 | r F#3 F#3 | r A3 G3 | r F#3 F#3 |
          B3 r A4 | G#4 r G4 | F#4 r F4 | E4 r D#4 |
          E3:e D#3:e E3:e F#3:e G3:e A3:e | B3:e E4:e B3:e A3:e G3:e F#3:e | E3:e F#3:e G3:e A3:e B3 | [1 E4 r r :|
          [2 E4 r r |: r D4 E4 | r D4 E4 | r D4 E4 |
          r D4 E4 | r:e F4:e D4:e C4:e B3:e r:e | r r:e D4:e B3:e A3:e | G#3:e r:e r r:e B3:e |
          G#3:e F3:e E3:e r:e r | r G4 A4 | r G4 A4 | r G4 A4 |
          r G4 A4 | r:e Bb4:e G4:e F4:e E4:e r:e | r r:e G4:e E4:e D4:e | C#4:e r:e r r:e E4:e |
          C#4:e Bb3:e A3:e r:e r | r A3 A3 | r A3 A3 | r A3 A3 |
          r A3 A3 | r A3 A3 | r A3 A3 | r A3 A3 |
          r A3 A3 | r A3 A3 | r A3 A3 | r A3 A3 |
          r A3 A3 | r A3 A3 | r A3 A3 | r A3 A3 |
          r r r:e C4:e | F4:e E4:e F4:e G4:e A4:e Bb4:e | C5:e F5:e C5:h | r:h. |
          r r r:e E4:e | A3:e G#3:e A3:e B3:e C4:e D4:e | E4:e A4:e E4:h | r:h. |
          r r r:e B3:e | F#4:e E#4:e F#4:e G4:e A4:e B4:e | C5:e C4:e F#4:h | r:h. |
          r r r:e E3:e | B3:e A#3:e B3:e C4:e D4:e E4:e | F4:e F3:e B3:h | r E3 E3 |
          r E3 E3 | r E3 E3 | r E3 E3 | r A3 G3 |
          r F#3 F#3 | r A3 G3 | r F#3 F#3 | r D4 C4 |
          r B3 B3 | r D4 C4 | r B3 B3 | E4 r D5 |
          C#5 r C5 | B4 r A#4 | A4 r G#4 | A3:e G#3:e A3:e B3:e C4:e D4:e |
          E4:e A4:e E4:e D4:e C4:e B3:e | A3:e B3:e C4:e D4:e E4 | [1 A4 r r :| [2 A4 r r |
          r:h. | E4:h.~ | E4 r r
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          r:h. | r r r | A2 r r | A2 r r |:
          A2 r r | A2 r r | A2 r r | A2 r r |
          A2 r r | A2 r r | A2 r r | B2 r r |
          B2 r B3 | B2 r B3 | B2 r B3 | B2 r B3 |
          E3 r r | r:h. | r r B3 | [1 E4 r r :|
          [2 E4 r r |: E2 r B2:e B2:e | E2 r B2:e B2:e | E2 r B2:e B2:e |
          E2 r B2:e B2:e | E2 r r:e F4:e | D4:e C4:e B3:e r:e r | r:e D4:e B3:e A3:e G#3:e r:e |
          r E3:e D3:e C3:e B2:e | A2 A3 C#4 | r A3 C#4 | r A3 C#4 |
          r A3 C#4 | r r r:e Bb4:e | G4:e F4:e E4:e r:e r | r:e G4:e E4:e D4:e C#4:e r:e |
          r A3:e G3:e F3:e E3:e | D3 r r | D3 r r | D3 r r |
          D3 r r | D3 r r | D3 r r | D3 r r |
          D3 r r | D3 r r | D3 r r | D3 r r |
          D3 r r | D3 r r | D3 r r | Eb3 r r |
          Eb3 r r | Eb3 r r | Eb3 r r | F#3 r r |
          F#3 r r | F#3 r r | F#3 r r | B2 r F#3:e F#3:e |
          B2 r F#3:e F#3:e | B2 r F#3:e F#3:e | B2 r B2:e B2:e | E2 r B2:e B2:e |
          E2 r B2:e B2:e | E2 r E3:e E3:e | E2 r E3:e E3:e | A2 r E3:e E3:e |
          A2 r E3:e E3:e | A2 r E3:e E3:e | A2 r E3:e E3:e | A2 r r |
          A2 r r | A2 r r | B2 r r | D3 r r |
          D3 r r | D3 r r | E3 r r | E3 r E4 |
          E3 r E4 | E3 r E4 | E3 r E4 | A3 r r |
          r:h. | r r E3 | [1 A3 r r :| [2 A3 r E3 |
          A2 r r | r:h. | r:h.
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-a-major-op3-no5-largo",
    part: "Solo violin",
    title: "Concerto in A major for two violins, Op. 3 No. 5, 2nd movement (Largo), violin 1",
    composer: "Antonio Vivaldi, RV 519",
    genre: "classical",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 40,
    level: "Advanced",
    source: "https://github.com/MutopiaProject/MutopiaProject/blob/master/ftp/VivaldiA/O3/vivaldi-o3/vivaldi-o3-lys/5/notes2.ily",
    notes: `
      r r:e C#5:s D5:s E5:s F#5:s E5:s A5:s E5:s F#5:s E5:s A5:s |
      D5:s E5:s D5:s B5:s D5:s G#5:s B5:s D5:s C#5:s B4:s A4:e r:e A5:s A4:s |
      B4:t C#5:t B4:t E5:t G#4:t A4:t G#4:t B4:t E4:t F#4:t E4:t G#4:t B4:t D5:t E5:t B4:t C#5:t B4:t A4:t E5:t C#5:t B4:t A4:t A5:t C#5:t B4:t A4:t E5:t A5:t F#5:t G#5:t E5:t |
      D#5~ D#5:s B4:s D#5:s F#5:s A5~ A5:s B4:s D#5:s F#5:s |
      G#5:e F#5:s E5:s D#5:e. E5:s E5 r:s G#5:s F#5:s E5:s |
      A5:t C#5:t B4:t C#5:t A5:t C#5:t B4:t C#5:t A5:t E5:t D5:t C#5:t A5:t E5:t D5:t C#5:t A5:t D5:t C#5:t D5:t A5:t D5:t C#5:t D5:t A5:t D5:t C#5:t D5:t A5:t F#5:t E5:t D5:t |
      B5:t D#5:t C#5:t D#5:t B5:t D#5:t C#5:t D#5:t B5:t D#5:t C#5:t D#5:t B5:t A5:t G#5:t F#5:t G#5:s3 F#5:s3 E5:s3 A5:s C#5:s B4:e. A4:s |
      A4 r:s E5:s C5:s B4:t A4:t F5:t D5:t C#5:t D5:t F5:t D5:t C#5:t D5:t G#5:t D5:t C#5:t D5:t G#5:t D5:t C#5:t D5:t |
      B5:t D5:t C#5:t D5:t B5:t D5:t C#5:t D5:t F5:t D5:t C#5:t D5:t E5:t D5:t C5:t B4:t C5:t A4:t G#4:t A4:t C5:t A4:t G#4:t A4:t D5:t A4:t G#4:t A4:t D5:t A4:t G#4:t A4:t |
      D5:t C#5:t D5:t D5:t D5:t C#5:t D5:t F5:t D5:t C#5:t D5:t F5:t D5:t C#5:t D5:t E5:t C#5:e B4:s A4:s D#5:e. E5:s |
      E5 r:e D5:e C#5:e B4:s A4:s G#4:e. A4:s |
      A4:w
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e | B4:e B4:e B4:e B4:e C#5:e C#4:e C#4:e C#4:e | B3:e B3:e B3:e B3:e C#4:e C#4:e C#4:e C#5:e | F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e F#4:e B4:e |
          B4:e C#5:e F#4:e F#4:e G#4:e G#4:e G#4:e G#4:e | E4:e E4:e E4:e E4:e F#4:e F#4:e F#4:e F#4:e | F#4:e F#4:e F#4:e B4:e B4:e A4:e A4:e G#4:e | A4:e C5:e C5:e C5:e B4:e B4:e B4:e B4:e |
          B4:e B4:e B4:e B4:e E4:e E4:e F4:e F4:e | F4:e F4:e F4:e F4:e E4:e E4:e F#4:e F#5:e | B4 r:e B4:e E4:e F#4:e B3:e B3:e | C#4:w
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e A4:e G#4:e G#4:e A4:e A3:e A3:e A3:e | G#3:e G#3:e G#3:e G#3:e A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e B3:e B3:e B3:e B3:e |
          E4:e A3:e B3:e B3:e E4:e E4:e D4:e D4:e | C#4:e C#4:e C#4:e C#4:e D4:e D4:e D4:e D4:e | D4:e D4:e D4:e D4:e E4:e C#4:s D4:s E4:e E4:e | A4:e A4:e A4:e A4:e G#4:e G#4:e G#4:e G#4:e |
          G#4:e G#4:e G#4:e G#3:e A3:e A3:e A3:e A3:e | G#3:e G#3:e G#3:e G#3:e A3:e A3:e A3:e A4:e | G#4 r:e G#3:e A3:e D3:e E3:e E3:e | A3:w
        `,
      },
    ],
  },
  {
    slug: "sailors-hornpipe",
    title: "Sailor's Hornpipe (College Hornpipe)",
    composer: "Traditional (hornpipe)",
    genre: "fiddle",
    key: "Bb major",
    fifths: -2,
    time: [4, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      D5:e C5:e |: Bb4 Bb3 Bb3 F4:e Eb4:e | D4:e F4:e Bb4 Bb4 D5:e Bb4:e | C5 C4 C4 C5:e Bb4:e | A4:e F4:e A4:e C5:e F5 G5:e A5:e |
      Bb5:e A5:e G5:e F5:e G5:e F5:e Eb5:e D5:e | Eb5:e D5:e C5:e Bb4:e Bb4:e A4:e G4:e F4:e | G4:e Bb4:e A4:e C5:e Bb4:e D5:e C5:e Eb5:e | [1 D5 Bb4 Bb4 D5:e C5:e :| [2 D5 Bb4 Bb4 F4:e Eb4:e |:
      D4:e F4:e Bb4:e F4:e D4:e F4:e Bb4:e F4:e | G4 Eb4 Eb4 G4:e F4:e | E4:e G4:e C5:e G4:e E4:e G4:e C5:e G4:e | A4 F4 F4 Eb5:e D5:e |
      Eb5 G5 G5:e F5:e Eb5:e D5:e | Eb5:e D5:e C5:e Bb4:e Bb4:e A4:e G4:e F4:e | G4:e Bb4:e A4:e C5:e Bb4:e D5:e C5:e Eb5:e | [1 D5 Bb4 Bb4 F4:e Eb4:e :| [2 D5 Bb4 Bb4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: Bb2 D3 D3 r | Bb2 D3 D3 r | F2 A2 A2 r | F2 A2 A2 r | Bb2 D3 Eb3 C3 | F3:h F2:h | Eb3 C3 D3 A2 | [1 Bb2 F2:e D2:e Bb2 r :| [2 Bb2 F2:e D2:e Bb2 r |: Bb2:h D3:h | Eb3 Eb3 Eb3 r | C3:h E3 r | F3 F3 F3 r | Eb3:h C3:h | F3:h F2:h | Eb3 C3 D3 A2 | [1 Bb2 F2:e D2:e Bb2 r :| [2 Bb2 F2:e D2:e Bb2:e r:e
        `,
      },
    ],
  },
  {
    slug: "devils-dream",
    title: "Devil's Dream",
    composer: "Traditional (American reel)",
    genre: "fiddle",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 100,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      E5 |: A5:e G#5:e A5:e E5:e A5:e G#5:e A5:e E5:e | A5:e G#5:e A5:e E5:e F#5:e E5:e D5:e C#5:e | D5:e F#5:e B4:e F#5:e D5:e F#5:e B4:e F#5:e | D5:e F#5:e B4:e F#5:e A5:e G#5:e F#5:e E5:e |
      A5:e G#5:e A5:e E5:e A5:e G#5:e A5:e E5:e | A5:e G#5:e A5:e E5:e F#5:e E5:e D5:e C#5:e | D5:e F#5:e E5:e D5:e C#5:e A4:e B4:e A4:e | E4 A4 A4 E5 :|:
      C#5:e E5:e A4:e E5:e C#5:e E5:e A4:e E5:e | C#5:e E5:e A4:e E5:e F#5:e E5:e D5:e C#5:e | D5:e F#5:e B4:e F#5:e D5:e F#5:e B4:e F#5:e | D5:e F#5:e B4:e F#5:e A5:e G#5:e F#5:e E5:e |
      C#5:e E5:e A4:e E5:e C#5:e E5:e A4:e E5:e | C#5:e E5:e A4:e E5:e F#5:e E5:e D5:e C#5:e | D5:e F#5:e E5:e D5:e C#5:e A4:e B4:e A4:e | [1 E4 A4 A4 E5 :| [2 E4 A4 A4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: A2 A3 A2 A3 | A2 A3 D3 r | B2 B3 B2 B3 | B2 B3 E3 r | A2 A3 A2 A3 | A2 A3 D3 A2 | D3 B2 C#3 D3 | E3 E2 A2 r :|: A2 A3 A2 A3 | A2 A3 D3 r | B2 B3 B2 B3 | B2 B3 E3 r | A2 A3 A2 A3 | A2 A3 D3 A2 | D3 B2 E3 E2 | [1 E3 E2 E3 r :| [2 E3 E2 E3
        `,
      },
    ],
  },
  {
    slug: "turkey-in-the-straw",
    title: "Turkey in the Straw (Old Zip Coon)",
    composer: "Traditional (American reel)",
    genre: "fiddle",
    key: "C major",
    fifths: 0,
    time: [2, 4],
    bpm: 80,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      E5:s D5:s |: C5:s B4:s C5:s D5:s C5:e E4:s F4:s | G4:s A4:s G4:s E4:s G4:e C5:s D5:s | E5:e E5:e E5:s D5:s C5:s D5:s | E5:e D5:e D5:e E5:s D5:s |
      C5:s B4:s C5:s D5:s C5:e E4:s F4:s | G4:s A4:s G4:s E4:s G4:e C5:s D5:s | E5:s D5:s E5:s F5:s G5:s E5:s C5:s E5:s | [1 E5:e C5:e C5:e E5:s D5:s :| [2 E5:e C5:e C5:e C5:s D5:s |:
      E5:s F5:s G5:s A5:s G5:e G5:s F5:s | E5:s F5:s G5:s A5:s G5:e G5:s E5:s | F5:s G5:s A5:s B5:s A5:e A5:s G5:s | F5:s G5:s A5:s B5:s A5:e A5:s B5:s |
      C6:s B5:s C6:s A5:s A5:s G5:s E5:s G5:s | E5:s F5:s E5:s C5:s D5:e C5:s D5:s | E5:e E5:s C5:s D5:s C5:s A4:s C5:s | [1 G4:e C5:e C5:e C5:s D5:s :| [2 G4:e C5:e C5:e
    `,
  },
  {
    slug: "arkansas-traveler",
    title: "Arkansas Traveler",
    composer: "Traditional (American reel)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 84,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      D5:e D5:e B4:e B4:e | A4:e A4:e B4:e D5:e | F#5:e F#5:e E5:e E5:e | D5:s F#5:s E5:s D5:s B4:e A4:e |
      D5:s E5:s F#5:s D5:s B4:s C#5:s D5:s B4:s | A4:e A4:e B4:e D5:e | D5:s C#5:s D5:s G4:s B4:s D5:s A4:s G4:s | F#4:s D4:s E4:s D4:s D4 |
      D5:e D5:e B4:e B4:e | A4:e A4:e B4:e D5:e | E5:e E5:e F#5:e F#5:e | D5:e E5:s D5:s B4:e A4:e |
      D5:e D5:e B4:e B4:e | A4:e A4:e B4:e D5:e | E5:e E5:e F#5:e F#5:e | D5:e E5:s D5:s B4:e A4:e |
      D5:e D5:e B4:e B4:e | A4:e A4:e B4:e D5:e | F#5:e F#5:e E5:e E5:e | D5:s F#5:s E5:s D5:s B4:e A4:e |
      D5:s E5:s F#5:s D5:s B4:s C#5:s D5:s B4:s | A4:e A4:e B4:e D5:e | D5:s C#5:s D5:s A4:s B4:s D5:s A4:s D5:s | F#5:s D5:s E5:s C#5:s D5 |
    `,
  },
  {
    slug: "fishers-hornpipe",
    title: "Fisher's Hornpipe",
    composer: "Traditional (hornpipe)",
    genre: "fiddle",
    key: "F major",
    fifths: -1,
    time: [4, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      C5 |: F5:e C5:e A4:e C5:e Bb4:e D5:e C5:e Bb4:e | A4:e C5:e A4:e C5:e Bb4:e D5:e C5:e Bb4:e | A4:e F4:e A4:e F4:e Bb4:e G4:e Bb4:e G4:e | A4:e F4:e A4:e F4:e G4 C5 |
      F5:e C5:e A4:e C5:e Bb4:e D5:e C5:e Bb4:e | A4:e C5:e A4:e C5:e Bb4:e D5:e C5:e Bb4:e | A4:e Bb4:e C5:e D5:e E5:e F5:e G5:e E5:e | [1 F5 F5 F5 C5 :| [2 F5 F5 F5 E5:e F5:e |:
      G5:e E5:e C5:e E5:e G5:e E5:e Bb5:e G5:e | A5:e F5:e C5:e F5:e A5:e F5:e Bb5:e A5:e | G5:e E5:e C5:e E5:e G5:e E5:e Bb5:e A5:e | G5:e F5:e E5:e D5:e C5 Bb4:e C5:e |
      D5:e Bb4:e F4:e Bb4:e D5:e Bb4:e F5:e D5:e | C5:e A4:e F4:e A4:e C5:e A4:e F5:e C5:e | D5:e F5:e E5:e D5:e C5:e Bb4:e A4:e G4:e | [1 F4 F4 F4 E5:e F5:e :| [2 F4 F4 F4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: F2 F3 D3 Bb2 | F3 F2 Bb2 D3 | F3 F2 E3 C3 | F3 F2 C3 C2 | F2 F3 D3 Bb2 | F3 F2 Bb2 D3 | F3 F2 C3 C3 | [1 F3 F3 F3 r :| [2 F3 F3 F3 r |: C3 E3 C3:h | F3 A3 F3:h | C3 E3 C3:h | G2 G3 C3 r | Bb3 Bb2 Bb3 Bb2 | F3 F2 F3 r | Bb2:h C3 C2 | [1 F2 A2:e C3:e F3 r :| [2 F2 A2:e C3:e F3
        `,
      },
    ],
  },
  {
    slug: "liverpool-hornpipe",
    title: "Liverpool Hornpipe",
    composer: "Traditional (hornpipe)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      A4 |: F#4:e D4:e F#4:e A4:e D5:e F#5:e A5:e F#5:e | G5:e E5:e F#5:e D5:e D5:e C#5:e B4:e A4:e | G4:e B4:e G4:e B4:e F#4:e A4:e F#4:e A4:e | E4:e F#4:e G4:e A4:e G4:e F#4:e E4:e D4:e |
      F#4:e D4:e F#4:e A4:e D5:e F#5:e A5:e F#5:e | G5:e E5:e F#5:e D5:e D5:e C#5:e B4:e A4:e | A5:e F#5:e D5:e F#5:e G5:e E5:e C#5:e A4:e | [1 D5 D5 D5 A4 :| [2 D5 D5 D5 r |:
      D5:e F#5:e D5:e F#5:e C#5:e E5:e C#5:e E5:e | B4:e D5:e B4:e D5:e B4:e A4:e G4:e F#4:e | G4:e B4:e G4:e B4:e F#4:e A4:e F#4:e A4:e | E4:e F#4:e G4:e A4:e G4:e F#4:e E4:e D4:e |
      F#4:e D4:e F#4:e A4:e D5:e F#5:e A5:e F#5:e | G5:e E5:e F#5:e D5:e D5:e C#5:e B4:e A4:e | A5:e F#5:e D5:e F#5:e G5:e E5:e C#5:e A4:e | [1 D5 D5 D5 r :| [2 D5 D5 D5
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | G3:e D4:e B3:e D4:e D3:e A3:e F#3:e A3:e | A2:e G3:e E3:e G3:e A2:e G3:e E3:e G3:e |
          D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | D3:e A3:e F#3:e A3:e A2:e G3:e E3:e G3:e | [1 D3 D3 D3 r :| [2 D3 D3 D3 r |:
          F#3:e D4:e A3:e D4:e A3:e E4:e C#4:e E4:e | G3:e D4:e B3:e D4:e G3:e D4:e B3:e D4:e | G3:e D4:e B3:e D4:e D3:e A3:e F#3:e A3:e | A2:e G3:e E3:e G3:e A2:e G3:e E3:e G3:e |
          D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | D3:e A3:e F#3:e A3:e A2:e G3:e E3:e G3:e | [1 D3 D3 D3 r :| [2 D3 D3 D3
        `,
      },
    ],
  },
  {
    slug: "ricketts-hornpipe",
    title: "Rickett's Hornpipe",
    composer: "Traditional (hornpipe)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      A4:e3 B4:e3 C#5:e3 |: D5:e C#5:e D5:e A4:e F#4:e A4:e D5:e F#5:e | E5:e D5:e C#5:e B4:e A4 G5 | F#5:e G5:e A5:e F#5:e G5:e F#5:e E5:e D5:e | E5:e D5:e C#5:e B4:e A4 G5:e3 F#5:e3 E5:e3 |
      D5:e C#5:e D5:e A4:e F#4:e A4:e D5:e F#5:e | E5:e D5:e C#5:e B4:e A4 G5 | F#5:e A5:e F#5:e D5:e E5:e G5:e E5:e C#5:e | [1 D5 D5 D5 A4:e3 B4:e3 C#5:e3 :| [2 D5 D5 D5 F#5:e G5:e |:
      A5:e F#5:e A5:e F#5:e D5 G5:e A5:e | B5:e G5:e B5:e G5:e E5 F#5:e G5:e | A5:e F#5:e B5:e A5:e G5:e F#5:e E5:e D5:e | E5:e D5:e C#5:e B4:e A4 G5:e3 F#5:e3 E5:e3 |
      D5:e C#5:e D5:e A4:e F#4:e A4:e D5:e F#5:e | E5:e D5:e C#5:e B4:e A4 G5 | F#5:e A5:e F#5:e D5:e E5:e G5:e E5:e C#5:e | [1 D5 D5 D5 F#5:e G5:e :| [2 D5 D5 D5
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | E3:e A3:e G3:e A3:e E3:e A3:e G3:e A3:e | D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | A2:e G3:e E3:e G3:e A2:e G3:e E3:e G3:e |
          D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | E3:e A3:e G3:e A3:e E3:e A3:e G3:e A3:e | D3:e A3:e F#3:e A3:e A2:e G3:e E3:e G3:e | [1 D3 D3 D3 r :| [2 D3 D3 D3 r |:
          D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | D3:e B3:e G3:e B3:e C#3:e A3:e G3:e A3:e | D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | E3:e A3:e G3:e A3:e E3:e A3:e G3:e A3:e |
          D3:e A3:e F#3:e A3:e D3:e A3:e F#3:e A3:e | E3:e A3:e G3:e A3:e E3:e A3:e G3:e A3:e | D3:e A3:e F#3:e A3:e A2:e G3:e E3:e G3:e | [1 D3 D3 D3 r :| [2 D3 D3 D3
        `,
      },
    ],
  },
  {
    slug: "miss-mcleods-reel",
    title: "Miss McLeod's Reel",
    composer: "Traditional (reel)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 104,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      B4:e |: G4 G5 E5:e D5:e E5:e G5:e | B4:e B4:e B4:e A4:e B4 B4:e A4:e | G4 G5 E5:e D5:e E5:e G5:e | A4:e A4:e A4:e G4:e A4 A4:e B4:e |
      G4 G5 E5:e D5:e E5:e G5:e | B4:e B4:e B4:e A4:e B4 B4:e A4:e | E5:e E5:e E5:e D5:e E5 D5:e F#5:e | G5:e E5:e D5:e B4:e A4 A4:e B4:e :|:
      G4:e A4:e B4:e C5:e D5:e G4:e B4:e G4:e | B4:e B4:e B4:e A4:e B4 B4:e A4:e | G4:e A4:e B4:e C5:e D5:e G4:e B4:e G4:e | A4:e A4:e A4:e G4:e A4 A4:e B4:e |
      G4:e A4:e B4:e C5:e D5:e G4:e B4:e G4:e | B4:e B4:e B4:e A4:e B4 B4:e D5:e | E5:e E5:e E5:e D5:e E5 D5:e F#5:e | [1 G5:e E5:e D5:e B4:e A4 A4:e B4:e :| [2 G5:e E5:e D5:e B4:e A4 A4:e
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e |: G2 B3 G3 C4 | G3 B3 D3 B3 | G3 B3 D3 B3 | F#3 C4 D3 C4 | G3 B3 G3 C4 | G3 B3 D3 B3 | C3 A3 E3 A3 | D3 G3 D3 r :|: G3 B3 D3 B3 | G3 B3 D3 B3 | G3 B3 D3 B3 | F#3 C4 D3 C4 | G3 B3 D3 B3 | G3 B3 B2 D3 | C3 A3 D3 A3 | [1 G3 B3 D3 r :| [2 G3 B3 D3 r:e
        `,
      },
    ],
  },
  {
    slug: "flowers-of-edinburgh",
    title: "Flowers of Edinburgh",
    composer: "Traditional (Scottish reel)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 100,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      A4 |: D4:e E4:e F#4:e D4:e G4:e F#4:e G4:e A4:e | B4:e G4:e B4:e D5:e C5:e B4:e A4:e G4:e | F#4 E4 D4:e E4:e F#4:e G4:e | A4:e F#4:e D4:e F#4:e E4:h |
      D4:e E4:e F#4:e D4:e G4:e F#4:e G4:e A4:e | B4:e G4:e B4:e D5:e E5:e F#5:e G5:e E5:e | D5:e C5:e B4:e A4:e G4:e F#4:e G4:e A4:e | [1 B4 G4 G4 A4 :| [2 B4 G4 G4 D5 |:
      G5:e F#5:e G5:e A5:e B5 G5 | F#5:e E5:e F#5:e G5:e A5 F#5 | E5:e D5:e E5:e F#5:e G5:e F#5:e E5:e D5:e | B4 E5 E5 G5 |
      D5:e B4:e G4:e B4:e D5 D5 | E5:e D5:e E5:e F#5:e G5:e F#5:e E5:e D5:e | C5:e B4:e A4:e G4:e E4:e F#4:e G4:e A4:e | [1 B4 G4 G4 D5 :| [2 B4 G4 G4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: G2 B3 D3 G3 | G2 D4 G3 C4 | D2 A3 D3 F#3 | D2 F#3 C2 E2 | G2 B3 D3 G3 | G2 B3 C3 G3 | G2 B3 D2 F#2 | [1 G2 r G3 r :| [2 G2 r G3 r |: G2 B3 D3 G3 | D2 A3 D3 F#3 | C3 C4 E3 G3 | G2 r C3 B2 | G2 B3 D3 G3 | C3 A2 G2 r | G2 B3 D2 F#2 | [1 G2 r G3 r :| [2 G2 r G3
        `,
      },
    ],
  },
  {
    slug: "st-patricks-day",
    title: "St. Patrick's Day in the Morning",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/musiciansomnibus00howe",
    notes: `
      D4:e |: G4:e A4:e G4:e G4:e A4:e B4:e | D5:e E5:e D5:e D5:e B4:e G4:e | B4:e A4:e B4:e A4:e F#4:e D4:e | E4:e F#4:e E4:e E4 D4:e |
      G4:e A4:e G4:e G4:e A4:e B4:e | D5:e E5:e D5:e D5:e B4:e G4:e | B4:e A4:e B4:e A4:e F#4:e D4:e | [1 E4 F#4:e G4 D4:e :| [2 E4 F#4:e G4 E5:e |
      D5:e E5:e F#5:e G5 E5:e | F#5:e E5:e D5:e E5:e D5:e B4:e | D5:e E5:e F#5:e G5 E5:e | A5:e F#5:e D5:e E5 F#5:e | D5:e E5:e F#5:e G5 E5:e |
      F#5 D5:e E5:e F#5:e G5:e | G4:e F#4:e G4:e G4:e A4:e B4:e | D5:e E5:e D5:e D5:e B4:e G4:e | B4:e A4:e B4:e A4:e F#4:e D4:e | E4 F#4:e G4
    `,
  },
  {
    slug: "durangs-hornpipe",
    title: "Durang's Hornpipe",
    composer: "Traditional (American hornpipe, 1785)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 100,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n46/mode/1up",
    notes: `
      A4 |: D4:e A4:e F#4:e A4:e D4:e A4:e F#4:e A4:e | B4:e C#5:e D5:e B4:e B4:e A4:e F#4:e A4:e | D4:e A4:e F#4:e A4:e D4:e A4:e F#4:e A4:e | A3:e E4:e C#4:e E4:e A3:e E4:e C#4:e E4:e |
      D4:e A4:e F#4:e A4:e D4:e A4:e F#4:e A4:e | B4:e C#5:e D5:e B4:e B4:e A4:e F#4:e A4:e | F#5:e G5:e A5:e F#5:e B5:e G5:e E5:e C#5:e | D5 D5 D5 A4 :|:
      D5:e E5:e F#5:e E5:e D5:e C#5:e B4:e A4:e | B4:e C#5:e D5:e C#5:e B4:e A4:e G4:e F#4:e | E4 E4 E5:e D5:e C#5:e B4:e | A4:e C#5:e E5:e C#5:e D5:e B4:e A4:e G#4:e |
      A4:e G#4:e A4:e B4:e C#5:e B4:e C#5:e D5:e | E5:e D5:e E5:e F#5:e G5:e F#5:e G5:e E5:e | F#5:e G5:e A5:e F#5:e B5:e G5:e E5:e C#5:e | [1 D5 D5 D5 A4 :| [2 D5 D5 D5
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: D3 F#3 D3 F#3 | D3 G3 D3 F#3 | D3 F#3 D3 F#3 | A2 E3 A2 E3 | D3 F#3 D3 F#3 | D3 G3 D3 F#3 | A2 F#3 A2 E3 | D3 D3 D3 r :|: F#3 A3 D3 F#3 | D3 G3 D3 F#3 | E3 G#3 E3 G#3 | E3 A3 D3 r | C#3 G3 A2 G3 | C#3 G3 E3 G3 | F#3 A3 G3 A3 | [1 D4 D4 D4 r :| [2 D4 D4 D4
        `,
      },
    ],
  },
  {
    slug: "leather-britches",
    title: "Leather Britches (Lord McDonald's Reel)",
    composer: "Traditional (Scottish reel, played in old-time and bluegrass as Leather Britches)",
    genre: "fiddle",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 144,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n24/mode/1up",
    notes: `
      B4:e | D5:q. E5:e D5:e B4:e G5:e B4:e | D5:e B4:e G5:e B4:e A5:e A4:e A4:e B4:e | D5:q. E5:e D5:e B4:e G5:e B4:e |
      A4:e C5:e B4:e A4:e B4:e G4:e G4:e B4:e | B4:e D5:e D5:e E5:e D5:e B4:e G5:e B4:e | D5:e B4:e G5:e B4:e A5:e A4:e A4:e B4:e | B4:e D5:e D5:e E5:e D5:e B4:e G5:e B4:e |
      A4:e C5:e B4:e A4:e B4:e G4:e G4:e :|: B4:e | D5:e G5:e B5:e G5:e A5:e G5:e B5:e G5:e | D5:e G5:e B5:e G5:e A5:e G5:e E5:e G5:e |
      D5:e G5:e B5:e G5:e A5:e G5:e B5:e G5:e | D5:e E5:e D5:e C5:e B4:e G4:e G4:e E4:e | D4:e G4:e B4:e G4:e A4:e G4:e B4:e G4:e | D4:e G4:e B4:e G4:e A4:e G4:e E4:e G4:e |
      B4:e A4:e G4:e F#4:e G4:e F#4:e E4:e D4:e | E4:e F#4:e G4:e A4:e B4:e G4:e G4:e :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | G2 G3 G2 G3 | G2 G3 D3 F#3 | G2 G3 G2 G3 | D3 F#3 G2 G3 | G2 G3 G2 G3 | G2 G3 D3 F#3 | G2 G3 G2 G3 | D3 F#3 G3 G2:e :|: r:e |
          G2 G3 G2 G3 | G2 G3 C3 G3 | G2 G3 G2 G3 | D3 F#3 G3 G3 | G2 G3 G2 G3 | G2 G3 C3 G3 | G2 G3 G2 G3 | C3 D3 G3 G2:e :|
        `,
      },
    ],
  },
  {
    slug: "come-haste-to-the-wedding",
    title: "Haste to the Wedding",
    composer: "Traditional (jig)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [6, 8],
    bpm: 144,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n8/mode/1up",
    notes: `
      A4:e | A4:e F#4:e G4:e A4:e G5:e F#5:e | E5:e D5:e E5:e F#5:e D5:e B4:e | A4:e F#4:e A4:e A4:e D5:e F#4:e |
      E4:e F#4:e E4:e E4 F#4:s G4:s | A4:e F#4:e G4:e A4:e G5:e F#5:e | E5:e D5:e E5:e F#5:e D5:e B4:e | A4:e F#4:e A4:e F#5:e A5:e F#5:e |
      D5:e D5:e D5:e D5 F#5:s G5:s | A5:e F#5:e A5:e A5:e F#5:e A5:e | B5:e G5:e B5:e B5:e A5:e G5:e | F#5:e G5:e A5:e A5:e G5:e F#5:e |
      E5:e F#5:e E5:e E5:e F#5:e G5:e | A5:q. F#5:q. | E5:e D5:e E5:e F#5:e D5:e B4:e | A4:e F#4:e A4:e F#5:e A5:e F#5:e |
      D5:e D5:e D5:e D5
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | D3:q F#3:e F#3:q F#3:e | E3:q E3:e F#3:q F#3:e | D3:q F#3:e F#3:q F#3:e | A2:q G3:e G3:q r:e | D3:q F#3:e F#3:q F#3:e | G3:q G3:e F#3:q F#3:e | A3:q A3:e A3:q A3:e | D3:q A3:e A3:q r:e | D3:q D3:e D3:q D3:e | D3:q D3:e D3:q D3:e | D3:q D3:e D3:q r:e | A2:q A2:e A2:q r:e | D3:q. A3:q. | G3:q G3:e G3:q G3:e | A3:q A3:e A3:q A3:e | D3:q A3:e A3:q
        `,
      },
    ],
  },
  {
    slug: "fairy-dance",
    title: "The Fairy Dance",
    composer: "Nathaniel Gow (1766–1831), Scottish reel",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 84,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n24/mode/1up",
    notes: `
      D5:s E5:s |: F#5:e F#5:s D5:s F#5:e F#5:s D5:s | G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s G5:s | F#5:e F#5:s A5:s G5:s F#5:s E5:s D5:s |
      C#5:s A4:s B4:s C#5:s D5:e D5:s E5:s | F#5:e F#5:s D5:s F#5:e F#5:s D5:s | G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s G5:s | F#5:e F#5:s A5:s G5:s F#5:s E5:s D5:s |
      C#5:s A4:s B4:s C#5:s D5:e :|: F#5:s G5:s | A5:e A5:e B5:e. F#5:s | G5:e G5:e A5:e. G5:s |
      F#5:e F#5:s A5:s G5:s F#5:s E5:s D5:s | C#5:s A4:s B4:s C#5:s D5:s E5:s F#5:s G5:s | A5:e A5:e B5:e. F#5:s | G5:e G5:e A5:e. G5:s |
      F#5:e F#5:s A5:s G5:s F#5:s E5:s D5:s | C#5:s A4:s B4:s C#5:s D5:e :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e |: D3:e F#3:e D3:e F#3:e | C#3:e E3:e C#3:e E3:e | D3:e F#3:e G2:e E3:e | A2:e E3:e D3:e r:e | D3:e F#3:e D3:e F#3:e | C#3:e E3:e C#3:e E3:e | D3:e F#3:e G2:e E3:e | A2:e E3:e D3:e :|: r:e | D3:e F#3:e D#3:e F#3:e | E3:e G3:e C#3:e E3:e | D3:e F#3:e G2:e E3:e | A2:e E3:e D3:e r:e | D3:e F#3:e D#3:e F#3:e | E3:e G3:e C#3:e E3:e | D3:e F#3:e G2:e E3:e | A2:e E3:e D3:e :|
        `,
      },
    ],
  },
  {
    slug: "masons-apron",
    title: "The Mason's Apron",
    composer: "Traditional (Scottish/Irish reel)",
    genre: "celtic",
    key: "A major",
    fifths: 3,
    time: [2, 4],
    bpm: 76,
    pickup: 0.5,
    level: "Advanced",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n37/mode/1up",
    notes: `
      G#5:e | A5:s A4:s A4:s B4:s A4:s B4:s A4:s F#4:s | E4:s F#4:s A4:s B4:s C#5:e B4:s A4:s | D5:s B4:s B4:s C#5:s B4:s C#5:s B4:s A4:s |
      B4:s C#5:s D5:s E5:s F#5:e E5:s D5:s | A5:s A4:s A4:s B4:s A4:s B4:s A4:s F#4:s | E4:s F#4:s G#4:s B4:s C#5:e B4:s A4:s | B4:s C#5:s D5:s E5:s F#5:s E5:s F#5:s A5:s |
      A4:s3 A4:s3 A4:s3 C#5:s B4:s A4:e E5:e | C#5:s A4:s E5:s A4:s F#5:s A4:s E5:s A4:s | C#5:s A4:s E5:s A4:s F#5:s E5:s D5:s C#5:s | D5:s B4:s F#5:s B4:s B5:s B4:s F#5:s B4:s |
      D5:s B4:s F#5:s B4:s F#5:e E5:s D5:s | C#5:s A4:s E5:s A4:s F#5:s A4:s E5:s A4:s | C#5:s A4:s E5:s A4:s F#5:s E5:s D5:s C#5:s | B4:s C#5:s D5:s E5:s F#5:s E5:s F#5:s A5:s |
      A4:s3 A4:s3 A4:s3 C#5:s B4:s A4:e
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e | B3:e B3:e B3:e B3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | B3:e C#4:e D4:e D4:e | E4:e E3:e A3:e A3:s r:s | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | B3:e B3:e B3:e B3:e | B3:e B3:e B3:e B3:e | A3:e A3:e A3:e A3:e | A3:e A3:e A3:e A3:e | B3:e C#4:e D4:e D4:e | E4:e E3:e A3:e
        `,
      },
    ],
  },
  {
    slug: "jordan-is-a-hard-road",
    title: "Jordan Is a Hard Road to Travel",
    composer: "Daniel Decatur Emmett (1853)",
    genre: "fiddle",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 96,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n50/mode/1up",
    notes: `
      D5 |: G5:e. G5:s G5:e. G5:s F#5 D5 | G5:e. G5:s G5:e. G5:s F#5 D5 | G5:e. F#5:s G5:e. F#5:s G5:e. B5:s A5:e. G5:s |
      F#5:e D5:e r:h D5 | G5:e. F#5:s G5:e. E5:s F#5 D5 | E5:e. D5:s E5:e. C5:s D5 B4 | C5:e. B4:s C5:e. C5:s A4 D5:e. C5:s |
      B4:e G4:e r:h D4 | G4:e. F#4:s G4:e. A4:s B4:e. C5:s D5:e. B4:s | C5:e. B4:s C5:e. E5:s D5:q. B4:e | G4:e. F#4:s G4:e. A4:s B4:e. C5:s D5:e. B4:s |
      C5:e A4:e r:h D5 | G4:e. F#4:s G4:e. A4:s B4:e. C5:s D5:e. B4:s | C5:e. B4:s C5:e. E5:s G5:q. G5:e | F#5:e. D5:s D5:e. D5:s D5 D5:e. E5:s |
      D5:e. B4:s A4:e. B4:s G4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: G3 B3 D3 F#3 | G3 B3 D3 F#3 | G3 B3 C3 E3 | D3 A3 D3 A3 | G3 B3 D3 F#3 | E3 G3 D3 G3 | C3 E3 D3 F#3 | G3 B3 G3 B3 |
          G2 G3 G3 G3 | G2 G3 G3 G3 | G2 G3 G3 G3 | D3 F#3 D3 F#3 | G2 G3 G3 G3 | C3 G3 G3 G3 | D2 D3 D3 D3 | G2 G3 G3 :|
        `,
      },
    ],
  },
  {
    slug: "hulls-victory",
    title: "Hull's Victory",
    composer: "Traditional (New England hornpipe, c. 1812)",
    genre: "fiddle",
    key: "F major",
    fifths: -1,
    time: [4, 4],
    bpm: 108,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n46/mode/1up",
    notes: `
      C5 |: F5:e C5:e F5:e A5:e F5:e C5:e F5:e G5:e | A5:e G5:e F5:e E5:e F5 F5 | C5 C5:e D5:e C5 C5:e Bb4:e |
      A4:e Bb4:e G4:e A4:e F4 C5 | F5:e C5:e F5:e A5:e F5:e C5:e F5:e A5:e | G5 G5 G5 A5:e G5:e | F5:e E5:e D5:e C5:e Bb4:e C5:e D5:e Bb4:e |
      C5 C5 C5 :|: C5 | F5:e E5:e F5:e G5:e A5:e G5:e F5:e E5:e | D5 Bb4 Bb4 E5:e F5:e |
      G5:e F5:e G5:e A5:e Bb5:e A5:e G5:e F5:e | E5 C5 C5 D5:e E5:e | F5:e C5:e F5:e A5:e F5:e C5:e F5:e A5:e | G5:e C5:e G5:e Bb5:e G5:e C5:e G5:e Bb5:e |
      A5:e G5:e F5:e A5:e G5:e F5:e E5:e G5:e | F5 F5 F5 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r |: F2:h F3:h | C3 G3 F3 r | F3 A3 A3 A3 | C3 E3 F3 r | F2 A3 C3 A3 | E3 G3 G3 r | D3 G3 G2 G3 | C3 E3 E3 :|: r | A2:h F2:h | Bb2 G3 G3 r | Bb2:h G2:h | C3 G3 G3 Bb2 | A2:h F2:h | E2:h C2:h | F2 F3 C3 G3 | F3 C3 F2 :|
        `,
      },
    ],
  },
  {
    slug: "listen-to-the-mocking-bird",
    title: "Listen to the Mocking Bird",
    composer: "Septimus Winner (as Alice Hawthorne, 1855)",
    genre: "fiddle",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 72,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n11/mode/1up",
    notes: `
      B4:s C5:s | D5:e D5:e F#5:e E5:s D5:s | D5:e G5 E5:s D5:s | D5:e F#5 E5:s D5:s |
      D5:e G5 B4:s C5:s | D5:e D5:e F#5:e E5:s D5:s | D5:e G5 B4:s B4:s | C5:s E5:s E5:s E5:s E5:s D5:s C5:s A4:s |
      G4:q. B4:s B4:s | B4:s A4:s A4:s A4:s A4:e A4:s A4:s | A4:s G4:s G4:s G4:s G4:e G4:s G4:s | A4:s A4:s A4:s A4:s A4:s C5:s B4:s A4:s |
      B4:q. B4:s B4:s | B4:s A4:s A4:s A4:s A4:e A4:s A4:s | A4:s G4:s G4:s G4:s G4:e B4:s B4:s | C5:s E5:s E5:s E5:s E5:s D5:s D5:s F#4:s |
      G4:q. D5:e | D5:e. D5:s F#5:e E5:s F#5:s | A5:e G5 F#5:s E5:s | D5:e F#5 E5:s D5:s |
      D5:e G5 D5:e | D5:e D5:e F#5:e E5:s F#5:s | A5:e G5 B4:s B4:s | C5:s E5:s E5:s E5:s E5:s D5:s C5:s A4:s |
      G4:q.
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:e | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:q. D4:t D4:t D4:t D4:t | D4:s C4:s C4:e r:e C4:t C4:t C4:t C4:t | C4:s B3:s B3:e r:e B3:e | D4:s D4:s D4:s D4:s D4:s F#4:s G4:s D4:s | G4:q r:e D4:t D4:t D4:t D4:t | D4:s C4:s C4:e r:e C4:t C4:t C4:t C4:t | C4:s B3:s B3:e r:e F4:e | E4:s G4:s G4:s G4:s F#4:s F#4:s F#4:s C4:s | B3:q r | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:e | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:q. G3:t G3:t G3:t G3:t | G3:s F#3:s F#3:e r:e F#3:t F#3:t F#3:t F#3:t | G3:s G3:s G3:e r:e B3:e | C4:s C4:s C4:s C4:s C4:s A3:s G3:s F#3:s | G3:q r:e G3:t G3:t G3:t G3:t | G3:s F#3:s F#3:e r:e F#3:t F#3:t F#3:t F#3:t | G3:s G3:s G3:e r:e B3:e | C4:s C4:s C4:s C4:s C4:s C4:s C4:s A3:s | G3:q r | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h
        `,
      },
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | D3:s C4:s A3:s C4:s D3:s C4:s A3:s C4:s | G3:s D4:s B3:s D4:s G3:s D4:s B3:s D4:s | D3:s C4:s A3:s C4:s D3:s C4:s A3:s C4:s | G3:s D4:s B3:s D4:s G3:s D4:s B3:s D4:s | D3:s C4:s A3:s C4:s D3:s C4:s A3:s C4:s | G3:s D4:s B3:s D4:s G3:s D4:s B3:s D4:s | C3:s A3:s E3:s A3:s D3:s C4:s F#3:s C4:s | G3:s D4:s B3:s D4:s G3:e r:e | D2:q D2:q | G2:q G2:q | D2:s r:s A2:s r:s F#2:s r:s D2:s r:s | G2:q. r:e | D2:q D2:q | G2:q G2:q | C2:q D2:q | G2:q G2:e r:e | D2:q D2:q | G2:q G2:q | D2:q D2:q | G2:q G2:q | D2:q D2:q | G2:q G2:q | C2:q D2:q | G2:q G2:e
        `,
      },
    ],
  },
  {
    slug: "golden-slippers",
    title: "Oh! Dem Golden Slippers",
    composer: "James A. Bland (1879)",
    genre: "fiddle",
    key: "G",
    fifths: 1,
    time: [2, 4],
    bpm: 100,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/loc-american-sheet-mus-2023832435-oh-dem-golden-slippers",
    notes: `
      G4:s A4:s | B4:e B4:e B4:s A4:s G4:s A4:s | B4:e B4:e B4:e G4:s A4:s | B4:e B4:s B4:s B4:s A4:s B4:s C5:s |
      B4:e A4:e A4:e F#4:s G4:s | A4:e A4:e A4:e F#4:s G4:s | A4:e A4:e A4:e F#4:s G4:s | A4:s A4:s C5:s C5:s B4:s B4:s A4:s A4:s |
      G4 r:e G4:s A4:s | B4:e B4:e B4:s A4:s G4:s A4:s | B4:e B4:e B4:e G4:s A4:s | B4:e B4:s B4:s B4:s A4:s B4:s C5:s |
      B4:e A4:e A4:e F#4:s G4:s | A4:e A4:e A4:e F#4:s G4:s | A4:e A4:e A4:e F#4:s G4:s | A4:s A4:s C5:s C5:s B4:s B4:s A4:s A4:s |
      G4 r |: D4:q. G4:e | B4:e A4:e G4:s D4:e. | E4:q. A4:e |
      C5:e A4:e E4:s E4:e. | F#4:e F#4:e F#4:s F#4:e G4:s | A4:e A4:e A4:e. F#4:s | G4:e F#4:e G4:e A4:e |
      B4:q. r:e | D4:q. G4:e | B4:e A4:e G4:s D4:e. | E4:q. A4:e |
      C5:e A4:e E4:s E4:e. | F#4:e F#4:e F#4:s F#4:e G4:s | A4:e A4:e C5:e. C5:s | B4:e. C5:s B4:e A4:e |
      [1 G4:e E4:e D4:e B3:e :| [2 G4:q.
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          r:e | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h |: D4:q. G4:e | B4:e A4:e G4:s D4:e. | E4:q. A4:e | C5:e A4:e E4:s E4:e. | D4:e D4:e D4:s D4:e G4:s | F#4:e F#4:e F#4:e. D4:s | D4:e D4:e D4:e D4:e | D4:q. r:e | D4:q. G4:e | B4:e A4:e G4:s D4:e. | E4:q. A4:e | C5:e A4:e E4:s E4:e. | D4:e D4:e D4:s D4:e G4:s | F#4:e F#4:e F#4:e. F#4:s | G4:e. G4:s G4:e F#4:e | [1 G4:e E4:e D4:e B3:e :| [2 G4:q.
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          r:e | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h | r:h |: D3:q. G3:e | B3:e A3:e G3:s D3:e. | E3:q. A3:e | C4:e A3:e E3:s E3:e. | C4:e C4:e C4:s C4:e B3:s | A3:e A3:e A3:e. C4:s | B3:e A3:e B3:e C4:e | B3:q. r:e | D3:q. G3:e | B3:e A3:e G3:s D3:e. | E3:q. A3:e | C4:e A3:e E3:s E3:e. | C4:e C4:e C4:s C4:e B3:s | A3:e A3:e A3:e. A3:s | B3:e. E4:s D4:e C4:e | [1 B3:e E4:e D4:e B3:e :| [2 B3:q.
        `,
      },
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | G2:e r:e G2:e r:e | G2:e r:e G2:e r:e | E2:e r:e E2:e r:e | C2:q. r:e | D2:e r:e D2:e r:e | D2:e r:e D2:e r:e | C2:e A2:e D2:e D2:e | G2:e G3:e G3:e r:e | G2:e G3:e G2:e G3:e | G2:e G3:e G2:e G3:e | E2:e G3:e E2:e G3:e | C2:e A3:e A3:e r:e | D2:e F#3:e D2:e F#3:e | D2:e F#3:e D2:e F#3:e | C2:e A2:e D2:e D2:e | G2:e G3:e G3:e r:e |: D3:q. G3:e | B3:e A3:e G3:s D3:e. | E3:q. A3:e | C4:e A3:e E3:s E3:e. | D3:e D3:e D3:s D3:e D3:s | D3:e D3:e D3:e. D3:s | G3:e D3:e G3:e D3:e | G2:e G3:e G2:e G3:e | D3:q. G3:e | B3:e A3:e G3:s D3:e. | E3:q. A3:e | C4:e A3:e E3:s E3:e. | D3:e D3:e D3:s D3:e D3:s | D3:e D3:e G2:e. G2:s | D3:q. D3:e | [1 G2:e E3:e D3:e B2:e :| [2 G2:e G3:e G3:e
        `,
      },
    ],
  },
  {
    slug: "red-wing",
    title: "Red Wing",
    composer: "Kerry Mills (1907), transposed from B♭ to G",
    genre: "fiddle",
    key: "G",
    fifths: 1,
    time: [2, 4],
    bpm: 100,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/sm_redwing",
    notes: `
      D4:e |: G4:e G4:s F#4:s G4:e B4:e | D5:q. G4:e | C5:e C5:s E5:s G5:e E5:e |
      D5:q. B4:e | C5:e C5:s B4:s A4:e C5:e | B4:e B4:s A4:s G4:e B4:e | A4:e E4:e F#4:e G4:e |
      A4:s B4:s A4:s F#4:s D4:e D4:e | G4:e G4:s F#4:s G4:e B4:e | D5:q. G4:e | C5:e C5:s E5:s G5:e E5:e |
      D5:q. B4:e | C5:e C5:s B4:s A4:e C5:e | B4:e B4:s A4:s G4:e B4:e | A4:e E4:e F#4:s E4:s D4:e |
      [1 G4:q. D4:e :| [2 G4:q G5:e F#5:e | E5:q E5:e. D#5:s | E5:e G5:e F#5:e E5:e |
      D5:q B4:q~ | B4:e D5:e E5:e D5:e | D5:q A4:q~ | A4:e D5:e E5:e D5:e |
      D5:q B4:q~ | B4:q G5:e F#5:e | E5:q E5:e. D#5:s | E5:e G5:e F#5:e E5:e |
      D5:q B4:q~ | B4:e D5:e E5:e D5:e | D5:q A4:q~ | A4:e C5:e B4:e A4:e |
      G4:e C#4:s D4:s E4:e D4:e | G4:e r:e G5:e
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e |: G2:e D3:e D2:e D3:e | G2:e G3:e A3:e B3:e | C3:e E3:e C3:e E3:e | G2:e D3:e D3:e r:e | A2:e D3:e D2:e D3:e | G2:e D3:e E2:e E3:e | E2:e C#3:e A2:e C#3:e | D2:e D3:e A2:e D3:e | G2:e D3:e D2:e D3:e | G2:e G3:e A3:e B3:e | C3:e E3:e C3:e E3:e | G2:e D3:e D3:e r:e | A2:e D3:e D2:e D3:e | G2:e D3:e E2:e E3:e | A2:e C#3:e D2:e C3:e | [1 D3:e D2:e G2:e r:e :| [2 G2:q r:q | C3:e E3:e G2:e E3:e | C3:e E3:e G2:e E3:e | G2:e D3:e D2:e D3:e | G2:e D3:e D2:e D3:e | A2:e C3:e D2:e C3:e | A2:e C3:e D2:e C3:e | G2:e D3:e D2:e D3:e | G2:e D3:e D2:e D3:e | C3:e E3:e G2:e E3:e | C3:e E3:e G2:e E3:e | G2:e D3:e D2:e D3:e | G2:e D3:e D2:e D3:e | A2:e C3:e D2:e C3:e | A2:e C3:e D2:e C3:e | G2:e C#3:s D3:s C3:e D3:e | G2:e r:e B2:e
        `,
      },
    ],
  },
  {
    slug: "rocky-road-to-dublin",
    title: "The Rocky Road to Dublin",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "A major",
    fifths: 3,
    time: [9, 8],
    bpm: 160,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n221/mode/1up",
    notes: `
      |: E5:e F#5:e E5:e D5 B4:e A4 A4:e | E4 A4:e A4 A4:e B4:e C#5:e D5:e | E5:e F#5:e E5:e D5 B4:e A4 C#5:e |
      B4 A4:e G#4 A4:e B4:e C#5:e D5:e :| E5 A5:e A5 F#5:e G#5 B5:e | E5 A5:e A5 A4:e B4:e C#5:e D5:e | E5 A5:e A5 F#5:e G#5 E5:e |
      D5 B4:e G#4 A4:e B4:e C#5:e D5:e | E5 A5:e A5 F#5:e G#5 E5:e | E5 A5:e A5 A4:e B4:e C#5:e D5:e | E5:e F#5:e G#5:e F#5:e G#5:e A5:e G#5:e F#5:e E5:e |
      D5 B4:e G#4 A4:e B4:e C#5:e D5:e | E5:e C#5:e A4:e E5:e C#5:e A4:e A4 A5:e | E5:e C#5:e A4:e E5:e C#5:e A4:e B4:e C#5:e D5:e | E5:e C#5:e A4:e E5:e C#5:e A4:e A5 C#5:e |
      D5 B4:e G#4 A4:e B4:e C#5:e D5:e | E5:e C#5:e A4:e E5:e C#5:e A4:e A4 A5:e | E5:e C#5:e A4:e E5:e C#5:e A4:e B4:e C#5:e D5:e | E5:e F#5:e G#5:e F#5:e G#5:e A5:e G#5:e F#5:e E5:e |
      D5 B4:e G#4 A4:e B4:e C#5:e D5:e |
    `,
  },
  {
    slug: "garryowen",
    title: "Garryowen",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n3/mode/1up",
    notes: `
      G5:s F#5:s | E5:e D5:e C5:e B4:e A4:e G4:e | B4:e C5:e B4:e B4:e G5:e F#5:e | E5:e D5:e C5:e B4:e A4:e G4:e |
      A4:e B4:e A4:e A4:e G5:e F#5:e | E5:e D5:e C5:e B4:e A4:e G4:e | B4:e C5:e B4:e B4 C5:e | D5:e E5:e F#5:e G5:e D5:e B4:e |
      A4:e B4:e A4:e A4 :|: B4:s C5:s | D5 B4:e D5 B4:e | D5 B4:e D5:e G5:e F#5:e |
      E5 C5:e E5 C5:e | E5 C5:e E5 F#5:e | G5 A5:e B5 A5:e | G5:e F#5:e E5:e D5:e C5:e B4:e |
      D5:e E5:e F#5:e G5:e D5:e B4:e | A4:e B4:e A4:e A4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | G2:q D3:e D3:q D3:e | D3:q D3:e D3:q r:e |  G3:q G3:e G3:q G3:e |  D3:q D3:e D3:q D3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  D3:q D3:e D3:e r:e :|: r:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  G3:q G3:e G3:q G3:e |  D3:q D3:e D3:e r:e :|
        `,
      },
    ],
  },
  {
    slug: "rakes-of-kildare",
    title: "The Rakes of Kildare",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n6/mode/1up",
    notes: `
      D4:e | D4 G4:e G4:e F#4:e G4:e | A4:e B4:e C5:e D5 E5:e | F5:e E5:e F5:e D5:e E5:e D5:e |
      C5:e A4:e G4:e F#4:q. | D4:e G4:e G4:e G4:e F#4:e G4:e | A4:e B4:e C5:e D5 E5:e | F5:e E5:e D5:e C5:e A4:e F#4:e |
      A4:e G4:e G4:e G4 :|: D5:e | G5:e F#5:e G5:e D5:e E5:e F#5:e | G5:e F#5:e G5:e A5 G5:e |
      F5:e E5:e F5:e D5:e E5:e D5:e | C5:e A4:e G4:e F#4 D5:e | G5:e F#5:e G5:e D5:e E5:e F#5:e | G5:e F#5:e G5:e A5 G5:e |
      F5:e E5:e D5:e C5:e A4:e F#4:e | A4:e G4:e G4:e G4 :|
    `,
  },
  {
    slug: "devil-among-the-tailors",
    title: "The Devil Among the Tailors",
    composer: "Traditional (reel)",
    genre: "celtic",
    key: "A major",
    fifths: 3,
    time: [2, 2],
    bpm: 144,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n25/mode/1up",
    notes: `
      E5:e | A5 E5:e A5:e A5 E5:e A5:e | A5 E5:e A5:e F#5:e E5:e D5:e C#5:e | D5:e F#5:e B4:e F#5:e D5:e F#5:e B4:e F#5:e |
      D5:e F#5:e B4:e A5:e G#5:e A5:e B5:e G#5:e | A5 E5:e A5:e A5 E5:e A5:e | A5 E5:e A5:e F#5:e E5:e D5:e C#5:e | F#5:e D5:e C#5:e B4:e E5:e C#5:e B4:e A4:e |
      E4 G#4 A4 r:e E5:e | C#5:e E5:e A4:e E5:e C#5:e E5:e A4:e E5:e | C#5:e E5:e A4:e A5:e F#5:e E5:e D5:e C#5:e | D5:e F#5:e B4:e F#5:e D5:e F#5:e B4:e F#5:e |
      D5:e F#5:e B4:e A5:e G#5:e A5:e B5:e G#5:e | C#5:e E5:e A4:e E5:e C#5:e E5:e A4:e E5:e | C#5:e E5:e A4:e A5:e F#5:e E5:e D5:e C#5:e | F#5:e D5:e C#5:e B4:e E5:e C#5:e B4:e A4:e |
      E4 G#4 A4 r:e
    `,
  },
  {
    slug: "green-fields-of-america",
    title: "The Green Fields of America",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 80,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/OldTimeJigsAndReels/page/n27/mode/1up",
    notes: `
      A4:s B4:s | C5:e E5:s C5:s B4:e D5:s B4:s | A4:s G4:s A4:s B4:s A4:s G4:s E4:s F#4:s | G4:s A4:s G4:s E4:s D4:s E4:s G4:s B4:s |
      A4:s G4:s A4:s B4:s A4:s G4:s E4:s B4:s | C5:e E5:s C5:s B4:e D5:s B4:s | A4:s G4:s A4:s B4:s A4:s G4:s E4:s F#4:s | G4:s A4:s G4:s E4:s D4:s E4:s G4:s A4:s |
      B4:s G4:s A4:s F#4:s G4:e :|: D4:e | G4:s A4:s B4:s C5:s D5:e E5:s F#5:s | G5:s F#5:s G5:s E5:s D5:s B4:s G4:s B4:s |
      C5:e E5:s C5:s B4:e D5:s B4:s | A4:s G4:s A4:s B4:s A4:s G4:s E4:e | G5:s F#5:s G5:s E5:s D5:s B4:s G4:s B4:s | C5:s A4:s B4:s G4:s A4:s G4:s E4:s F#4:s |
      G4:s A4:s G4:s E4:s D4:s E4:s G4:s A4:s | B4:s G4:s A4:s F#4:s G4:e :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | A2:e C4:e G2:e r:e | A2:e C4:e E3:e A3:e | G2:e B3:e D3:e G3:e | A2:e C4:e E3:e A3:e | A2:e C4:e G2:e r:e | A2:e C4:e E3:e A3:e | G2:e B3:e D3:e G3:e | D2:e F#2:e G2:e :|: r:e | G2:e B3:e D3:e G3:e | C3:e G3:e G2:e B3:e | A2:e r:e G2:e r:e | A2:e C4:e E3:e A3:e | G2:e B3:e C3:e G3:e | G2:e B3:e A2:e r:e | G2:e B3:e D3:e G3:e | D2:e F#2:e G2:e :|
        `,
      },
    ],
  },
  {
    slug: "pop-goes-the-weasel",
    title: "Pop Goes the Weasel",
    composer: "Traditional (English country dance)",
    genre: "folk",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 120,
    pickup: 0.5,
    level: "Beginner",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n45/mode/1up",
    notes: `
      D4:e | G4 G4:e A4 A4:e | B4:e D5:e B4:e G4 r:e | G4 G4:e A4 A4:e |
      B4:q. G4 r:e | G4 G4:e A4 A4:e | B4:e D5:e B4:e G4 r:e | E5:e r A4 C5:e |
      B4:q. G4 :| A4:e | G5 G5:e E5 G5:e | F#5:e A5:e F#5:e D5 D5:e |
      G5 G5:e E5 G5:e | F#5:q. D5 B4:e | C5 B4:e C5 D5:e | E5 F#5:e G5 G5:e |
      E5:e r A4 C5:e | B4:q. G4
    `,
  },
  {
    slug: "opera-reel",
    title: "Opera Reel",
    composer: "Traditional (New England reel)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 100,
    level: "Easy",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n45/mode/1up",
    notes: `
      D4 D4 F#4:e A4:e F#4:e A4:e | D4 D4 E4:e D4:e E4:e F#4:e | D4 D4 F#4:e A4:e F#4:e A4:e | B4:e D5:e A4:e F#4:e E4 E4 :|: D5 D5 D5:e A4:e F#4:e A4:e |
      D5 D5 E5:e F#5:e G5:e E5:e | D5 D5 D5:e A4:e F#4:e A4:e | B4:e D5:e A4:e F#4:e E4 E4 :|: A5:e F#5:e A5:e F#5:e G5:e E5:e G5:e E5:e |
      F#5:e A5:e E5:e D5:e C#5:e B4:e A4 | A5:e F#5:e A5:e F#5:e G5:e E5:e G5:e E5:e | F#5:e A5:e E5:e C#5:e D5 D5 :|: D5 F#5:e D5:e E5:e F#5:e G5:e E5:e |
      D5 F#5:e D5:e E5:e D5:e C#5:e A4:e | D5 F#5:e D5:e E5:e F#5:e G5:e E5:e | F#5:e A5:e E5:e C#5:e D5 D5 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: D3 F#3 D3 F#3 | D3 F#3 A2 A3 | D3 F#3 D3 F#3 | D3 D3 C#3 A2 :|: D3 F#3 D3 F#3 | D3 F#3 A2 A3 | D3 F#3 D3 F#3 | D3 D3 C#3 A2 :|: D3 D3 C#3 C#3 | D3 D3 A2 A2 | D3 D3 C#3 C#3 | D3 A2 D3 D3 :|: D3 A3 A2 A3 | D3 A3 A3 A3 | D3 A3 A2 A3 | D3 A2 D3 D3 :|
        `,
      },
    ],
  },
  {
    slug: "chorus-jig",
    title: "Chorus Jig",
    composer: "Traditional (New England contra dance)",
    genre: "fiddle",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 80,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n45/mode/1up",
    notes: `
      A4:s G4:s | F#4:e D4:s F#4:s A4:s B4:s A4:s G4:s | F#4:s A4:s D4:s F#4:s A4:e D5:e | D4:e D4:s F#4:s A4:s B4:s A4:s F#4:s |
      G4:s F#4:s E4:s F#4:s G4:e :| C#5:e | D5:s. B4:t C#5:s. A4:t B4:s. G4:t A4:s. F#4:t | A4:s. D5:t C#5:s. D5:t A4:e B4:s. C#5:t |
      D5:s. B4:t C#5:s. A4:t B4:s. G4:t A4:s. F#4:t | A4:s. C#5:t B4:s. A4:t G4:e B4:s. C#5:t | D5:s. B4:t C#5:s. A4:t B4:s. G4:t F#4:s. G4:t | A4:s. B4:t C#5:s. D5:t E5:s. F#5:t G5:s. E5:t |
      D5:s. B4:t C#5:s. A4:t B4:s. G4:t A4:s. F#4:t | A4:s. C#5:t B4:s. A4:t G4:e A5:s G5:s | F#5:s D5:s D5:s D5:s F#5:s D5:s D5:s D5:s | A4:s D5:s F#5:s A5:s A5:s B5:s A5:s G5:s |
      F#5:s D5:s D5:s D5:s F#5:s D5:s D5:s D5:s | A4:s D5:s E5:s F#5:s G5:e A5:s G5:s | F#5:s D5:s D5:s D5:s F#5:s D5:s D5:s D5:s | A4:s D5:s F#5:s A5:s A5:s B5:s A5:s G5:s |
      D5:s F#5:s F#5:s F#5:s D5:s F#5:s F#5:s F#5:s | E5:s D5:s E5:s F#5:s G5:e C#5:e | D5:s. B4:t C#5:s. A4:t B4:s. G4:t F#4:s. G4:t | A4:s. D5:t C#5:s. D5:t A4:e B4:s. C#5:t |
      D5:s. B4:t C#5:s. A4:t B4:s. G4:t A4:s. F#4:t | A4:s. C#5:t B4:s. A4:t G4:e B4:s. C#5:t | D5:s. B4:t C#5:s. A4:t B4:s. G4:t F#4:s. G4:t
    `,
  },
  {
    slug: "lamplighters-hornpipe",
    title: "Lamplighter's Hornpipe",
    composer: "Traditional (hornpipe)",
    genre: "fiddle",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 90,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n50/mode/1up",
    notes: `
      C#5:e D5:e | E5:e C#5:e E5:e C#5:e E5:e A5:e G#5:e F#5:e | E5:e C#5:e E5:e C#5:e E5:e A5:e G#5:e F#5:e | E5:e C#5:e E5:e C#5:e F#5:e E5:e D5:e C#5:e |
      D5 B4 B4 C#5:e D5:e | E5:e C#5:e E5:e C#5:e E5:e A5:e G#5:e F#5:e | E5:e C#5:e E5:e C#5:e E5:e A5:e G#5:e F#5:e | E5:e F#5:e D5:e E5:e C#5:e A4:e B4:e G#4:e |
      E4 A4 A4 :| C#5:e D5:e |: E5:e D5:e C#5:e D5:e E5 F#5:e E5:e | D5:e C#5:e B4:e C#5:e D5 E5:e D5:e |
      C#5:e A4:e C#5:e A4:e D5:e C#5:e B4:e A4:e | B4 B4 B4 C#5:e D5:e | E5:e D5:e C#5:e D5:e E5 F#5:e E5:e | D5:e C#5:e B4:e C#5:e D5 E5:e D5:e |
      C#5:e A5:e A4:e E5:e D5:e F#5:e B4:e D5:e | E4 A4 A4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r | A3 C#4 E3 C#4 | A3 C#4 E3 C#4 | A3 C#4 C#3 E3 | B2 E3 E3 r | A2 E3 E3 A3 | A3 C#4 E3 C#4 | C#3 D3 E3 E3 | A2 E3 E3 :| r |: A3 C#4 E3 C#4 | G#3 B3 E3 G#3 | A3 C#4 E3 C#4 | E3 G#3 G#3 r | A3 C#4 E3 C#4 | G#3 B3 E3 G#3 | C#3 E3 D3 E3 | A2 E3 E3 :|
        `,
      },
    ],
  },
  {
    slug: "toss-the-feathers",
    title: "Toss the Feathers",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 160,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n241/mode/1up",
    notes: `
      |: D4 A4:e D4:e E4:e D4:e A4:e. D4:s | D4 A4:e G4:e E4:e G4:e G4:e. E4:s | D4 A4:e D4:e E4:e D4:e E4:e G4:e |
      [1 A4:e D5:e D5:e B4:e C#5:e A4:e G4:e E4:e :| [2 A4:e C#5:e G4:e E4:e A4:e D4:e D4 | A4:e D5 D5:e D5 C#5:e D5:e | E5:e D5:e C#5:e D5:e E5:e D5:e C#5:e D5:e |
      E5:e D5:e A5:e D5:e F#5:e D5:e A5:e D5:e | E5:e D5:e C#5:e E5:e E5:e D5:e C#5:e E5:e | E5:e A5 G#5:e E5:e G5 E5:e | D5:e F#5:e E5:e D5:e C#5:e A4:e G4:e E4:e |
      D4 E4:e D4:e E4:e A4:e A4:e B4:e | C#5:e D5:e E5:e D5:e C#5:e A4:e G4:e E4:e | D4 A4:e D4:e E4:e D4:e A4:e. D4:s | D4 A4:e G4:e E4:e G4:e G4:e. E4:s |
      D4 A4:e D4:e E4:e D4:e E4:e G4:e | A4:e C#5:e G4:e E4:e A4:e D4:e D4
    `,
  },
  {
    slug: "morning-star",
    title: "The Morning Star",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [2, 2],
    bpm: 160,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n234/mode/1up",
    notes: `
      G4:e A4:e |: B4 B4:e A4:e B4:e G4:e E4:e F#4:e | G4:e A4:e B4:e D5:e E5:e F#5:e E5:e D5:e | B4 B4:e A4:e B4:e G4:e E4:e G4:e |
      F#4:e G4:e A4:e F#4:e G4 :| G4:e A4:e | B4:e D5:e E5:e F#5:e G5 E5:e G5:e | F#5 D5:e F#5:e E5:e D5:e B4:e A4:e |
      B4:e D5:e E5:e F#5:e G5 F#5:e G5:e | A5:e G5:e F#5:e G5:e E5 r | B4:e D5:e E5:e F#5:e G5 E5:e G5:e | F#5 D5:e F#5:e E5:e D5:e B4:e A4:e |
      B4:e D5:e D5:e C#5:e D5 E5:e F#5:e | G5:e E5:e A5:e F#5:e G5:e F#5:e E5:e D5:e | B4 B4:e A4:e B4:e G4:e E4:e F#4:e | G4:e A4:e B4:e D5:e E5:e F#5:e E5:e D5:e |
      B4 B4:e A4:e B4:e G4:e E4:e G4:e | F#4:e G4:e A4:e F#4:e G4
    `,
  },
  {
    slug: "jenny-picking-cockles",
    title: "Jenny Picking Cockles",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 160,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n262/mode/1up",
    notes: `
      A4:e D5:e D5:e C#5:e A4:e G4:e E4:e F#4:e | G4:e E4:e C#5:e E4:e D5:e E4:e C#5:e E4:e | A4:e D5:e D5:e C#5:e A4:e G4:e E4:e F#4:e | G4:e E4:e C#5:e E4:e E4:e D4:e F#4:e G4:e |
      A4:e D5:e D5:e C#5:e A4:e G4:e E4:e F#4:e | G4:e E4:e E4 C#5 C#5:e D5:e | E5:e D5:e C#5:e A4:e A4:e G4:e E4:e F#4:e | G4:e E4:e C#5:e E4:e E4:e D4:e D4 |
      F#5 F#5:e D5:e E5 E5:e D5:e | C#5:e A4:e A4:e B4:e C#5:e D5:e E5:e G5:e | F#5 F#5:e D5:e E5 E5:e D5:e | E5:e A5:e G5:e E5:e E5:e D5:e D5 |
      F#5 F#5:e D5:e E5 E5:e D5:e | C#5:e A4:e A4:e B4:e C#5:q. D5:e | E5:e D5:e C#5:e A4:e A4:e G4:e E4:e F#4:e | G4:e E4:e C#5:e E4:e E4:e D4:e D4
    `,
  },
  {
    slug: "paddy-orafferty",
    title: "Paddy O'Rafferty",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n187/mode/1up",
    notes: `
      |: G4:e A4:e B4:e D4:e E4:e D4:e | D4:e C5:e B4:e A4:e G4:e E4:e | G4:e A4:e B4:e D4:e E4:e D4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e | G4:e A4:e B4:e D4:e E4:e D4:e | D4:e C5:e B4:e A4:e B4:e C5:e | D5:e C5:e B4:e A4:e G4:e E4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e :|: D4:e B4:e B4:e D4:e A4:e A4:e | D4:e B4:e B4:e A4:e G4:e E4:e | D4:e B4:e B4:e D4:e A4:e A4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e | D4:e B4:e B4:e D4:e A4:e A4:e | D4:e B4:e B4:e A4:e B4:e C5:e | D5:e C5:e B4:e A4:e G4:e E4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e :|: D5:e C5:e D5:e E5:e F#5:e G5:e | D5:e E5:e D5:e D5:e B4:e G4:e | D5:e C#5:e D5:e E5:e F#5:e G5:e |
      G4:e A4:e G4:e G4:e E4:e D4:e | D5:e C#5:e D5:e E5:e F#5:e G5:e | D5:e E5:e D5:e D5:e E5:e F#5:e | G5:e F#5:e E5:e D5:e C5:e B4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e :|: B4:e D4:e D4:e E4:e D4:e D4:e | B4:e G4:e B4:e A4:e G4:e E4:e | B4:e D4:e D4:e E4:e D4:e D4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e | B4:e D4:e D4:e E4:e D4:e D4:e | B4:e G4:e B4:e A4:e B4:e C5:e | D5:e C5:e B4:e A4:e G4:e E4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e :|: B4 G4:e A4 G4:e | B4 G4:e A4:e G4:e E4:e | B4 G4:e A4:e G4:e E4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e | B4:e G4:e G4:e A4:e G4:e G4:e | B4:e G4:e G4:e A4:e B4:e C5:e | D5:e C5:e B4:e A4:e G4:e E4:e |
      G4:e A4:e G4:e G4:e E4:e D4:e :|
    `,
  },
  {
    slug: "mountain-top-hornpipe",
    title: "The Mountain Top (hornpipe)",
    composer: "Traditional (Irish hornpipe)",
    genre: "celtic",
    key: "B-flat major",
    fifths: -2,
    time: [2, 4],
    bpm: 72,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n303/mode/1up",
    notes: `
      F4:s Eb4:s | D4:s F4:s Bb4:s C5:s D5:e C5:s D5:s | Eb5:s D5:s C5:s Bb4:s G4:e F4:s Eb4:s | D4:s F4:s Bb4:s C5:s D5:s Bb4:s A4:s Bb4:s |
      G5:s F5:s D5:s Bb4:s C5:e F4:s Eb4:s | D4:s F4:s Bb4:s C5:s D5:e C5:s D5:s | Eb5:s D5:s C5:s Bb4:s G4:e F4:s Eb4:s | D4:s F4:s Bb4:s D5:s C5:s Bb4:s A4:s C5:s |
      Bb4:e D5:e Bb4:e :|: Bb4:s C5:s | D5:s Bb4:s A4:s Bb4:s G4:s Bb4:s F4:s Bb4:s | D4:s F4:s Bb4:s C5:s D5:s Bb4:s A4:s Bb4:s |
      G5:s Bb4:s F5:s Bb4:s Eb5:s D5:s C5:s Bb4:s | G4:s C5:s C5:s Bb4:s A4:s Bb4:s C5:s Eb5:s | D5:s Bb4:s A4:s Bb4:s G4:s Bb4:s F4:s Bb4:s | D4:s F4:s Bb4:s C5:s D5:s Bb4:s A4:s Bb4:s |
      G5:s Bb4:s F5:s Bb4:s Eb5:s D5:s C5:s Bb4:s | A4:s F4:s G4:s A4:s Bb4:e :|
    `,
  },
  {
    slug: "scholar-hornpipe",
    title: "The Scholar (hornpipe)",
    composer: "Gillan, from O'Neill's Music of Ireland",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 72,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n315/mode/1up",
    notes: `
      A4:s A4:s | D5:s F#5:s A5:s F#5:s G5:s F#5:s E5:s G5:s | F#5:s D5:s A4:s G4:s F#4:s G4:s A4:s C5:s | B4:s G4:s F#4:s G4:s E4:s F#4:s G4:s G5:s |
      F#5:s D5:s E5:s C#5:s D5:s C#5:s B4:s A4:s | D5:s F#5:s A5:s F#5:s G5:s F#5:s E5:s G5:s | F#5:s D5:s A4:s G4:s F#4:s G4:s A4:s C5:s | B4:s G4:s F#4:s G4:s E4:s F#4:s G4:s G5:s |
      [1 F#5:s G5:s E5:s C#5:s D5:e :| [2 F#5:s G5:s E5:s C#5:s D5:s E5:s F#5:s G5:s |: A5:e F#5:s D5:s D5:s F#5:s A5:s F#5:s | D5:s F#5:s A5:s F#5:s B5:s A5:s G5:s F#5:s |
      G5:s F#5:s G5:s E5:s C5:s E5:s G5:s E5:s | C5:s E5:s G5:s E5:s A5:s G5:s F#5:s E5:s | A5:s G#5:s A5:s F#5:s D5:s F#5:s A5:s F#5:s | D5:s F#5:s A5:s F#5:s B5:s A5:s G5:s F#5:s |
      G5:s F#5:s G5:s F#5:s G5:s B5:s A5:s G5:s | [1 F#5:s D5:s E5:s C#5:s D5:s E5:s F#5:s G5:s :| [2 F#5:s G5:s E5:s C#5:s D5:e
    `,
  },
  {
    slug: "repeal-of-the-union",
    title: "Repeal of the Union",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 120,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n232/mode/1up",
    notes: `
      A4:q F#4:e3 E4:e3 D4:e3 A4:e D4:e F#4:e3 E4:e3 D4:e3 | G4:e3 F#4:e3 E4:e3 C#5:e E4:e D5:e E4:e C#5:e E4:e | A4:e D4:e F#4:e3 E4:e3 D4:e3 A4:e D4:e F#4:e D4:e | G4:e E4:e D5:e E4:e D4:e3 D4:e3 D4:e3 D4:q |
      A4:q F#4:e3 E4:e3 D4:e3 A4:e D4:e F#4:e3 E4:e3 D4:e3 | G4:e E4:e C#5:e E4:e D5:e E4:e C#5:e E4:e | A4:e D4:e F#4:e3 E4:e3 D4:e3 A4:q F#4:e3 E4:e3 D4:e3 | G4:e E4:e C#5:e E4:e D4:q D4:q |
      A4:e D5:e D5:e E5:e F#5:e D5:e E5:e C#5:e | A4:e B4:e C#5:e A4:e D5:e B4:e C#5:e A4:e | A4:e D5:e D5:e E5:e F#5:e D5:e E5:e C#5:e | G4:e E4:e C#5:e E4:e D4:e3 D4:e3 D4:e3 D4:q |
      A4:e D5:e D5:e E5:e F#5:e D5:e E5:e C#5:e | A4:e B4:e C#5:e A4:e D5:e B4:e C#5:e A4:e | A5:e3 G5:e3 F#5:e3 G5:e3 F#5:e3 E5:e3 F#5:e3 E5:e3 D5:e3 C#5:e3 B4:e3 A4:e3 | G4:e E4:e C#5:e E4:e D4:q D4:q
    `,
  },
  {
    slug: "green-mountain",
    title: "The Green Mountain",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 120,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n237/mode/1up",
    notes: `
      D5:e B4:e | A4:e F#4:e A4:e B4:e A4:e F#4:e E4:e F#4:e | D4:e F#4:e F#4:e3 D4:e3 F#4:e3 A4:e B4:e D5:e E5:e | F#5:e B4:e B4:e A4:e B4:e C#5:e D5:e E5:e |
      F#5:e D5:e G5:e F#5:e E5:e F#5:e D5:e B4:e | A4:e F#4:e A4:e B4:e A4:e F#4:e E4:e F#4:e | D4:e F#4:e F#4:e3 E4:e3 F#4:e3 A4:e B4:e D5:e E5:e | F#5:e B4:e B4:e A4:e B4:e C#5:e D5:e B4:e |
      A4:e F#4:e E4:e F#4:e D4:q E5:e G5:e | F#5:e G5:e A5:e B5:e A5:e F#5:e D5:e E5:e | F#5:e D5:e A5:e D5:e F#5:e D5:e D5:e F#5:e | E5:e F#5:e G5:e A5:e B5:e E5:e E5:e F#5:e |
      G5:e3 F#5:e3 E5:e3 B5:e E5:e G5:e F#5:e E5:e G5:e | F#5:e G5:e A5:e F#5:e B5:e F#5:e A5:e F#5:e | D5:e E5:e F#5:e D5:e E5:e F#5:e D5:e E5:e | F#5:e B4:e B4:e A4:e B4:e C#5:e D5:e B4:e |
      A4:e F#4:e E4:e F#4:e D4:q
    `,
  },
  {
    slug: "old-folks-at-home",
    title: "Old Folks at Home (Swanee River)",
    composer: "Stephen Foster (1851)",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 76,
    level: "Easy",
    source: "https://archive.org/details/gml-foster-early-18-foste-oldfo",
    notes: `
      F#4:h E4:e D4:e F#4:e E4:e | D4 D5 B4:e D5:q. | A4:h F#4:q. D4:e | E4:h. r |
      F#4:h E4:e D4:e F#4:e E4:e | D4 D5 B4:e D5:q. | A4 F#4:e. D4:s E4 E4 | D4:h. r |
      F#4:h E4:e D4:e F#4:e E4:e | D4 D5 B4 D5 | A4:h F#4 D4 | E4:h. r |
      F#4:h E4:e D4:e F#4:e E4:e | D4 D5 B4 D5 | A4 F#4:e. D4:s E4 E4:e. E4:s | D4:h. r |: C#5:q. D5:e E5 A4 |
      A4:q. B4:e A4 D5 | D5 B4 G4 B4 | A4:h. r | F#4:h E4:e D4:e F#4:e E4:e |
      D4 D5 B4 D5 | A4 F#4:e. D4:s E4 E4:e. E4:s | D4:h. r :|
    `,
  },
  {
    slug: "hard-times-come-again-no-more",
    title: "Hard Times Come Again No More",
    composer: "Stephen Foster (1854)",
    genre: "folk",
    key: "Eb major",
    fifths: -3,
    time: [4, 4],
    bpm: 72,
    pickup: 1,
    level: "Easy",
    source: "https://archive.org/details/gml-foster-early-15-foste-hardt",
    notes: `
      Eb4:e F4:e | G4 G4:e G4:e G4:e Bb4 G4:e | F4:e Eb4:e Eb4:e F4:e G4 C5:e. Bb4:s | Bb4 G4 G4:e Eb4:e F4:e. F4:s |
      Eb4:h r Eb4:e F4:e | G4 G4:e G4:e G4:e Bb4 G4:e | F4:e Eb4:e Eb4:e F4:e G4 C5 | Bb4 G4 G4:e Eb4:e F4:e. F4:s |
      Eb4:h r G4:e Ab4:e | Bb4 r:e Bb4:e Bb4 A4:e Bb4:e | C5:h Bb4 r | Eb5 Bb4 C5 Bb4 |
      G4:e G4:e F4:e. Eb4:s F4 Eb4:e F4:e | G4 G4:e G4:e G4:e Bb4 G4:e | F4:e. Eb4:s Eb4:e F4:e G4 C5 | Bb4 G4 G4:e Eb4:e F4:e. F4:s |
      Eb4:h.
    `,
  },
  {
    slug: "hardiman-the-fiddler",
    title: "Hardiman the Fiddler",
    composer: "Traditional (Irish slip jig), set by Francis O'Neill",
    genre: "celtic",
    key: "A Mixolydian",
    fifths: 2,
    time: [9, 8],
    bpm: 160,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n221/mode/1up",
    notes: `
      A4 G4:e F#4:e D4:e E4:e F#4 G4:e | A4:q. A4:e G4:e A4:e C#5:e A4:e G4:e | A4 G4:e F#4:e D4:e F#4:e F#4 G4:e | A4:e D5:e D5:e D5:e E5:e D5:e C#5:e A4:e G4:e :| A4:e D5:e D5:e D5 E5:e F#5 F#5:e |
      A4:e D5:e D5:e D5:e E5:e D5:e C#5:e A4:e G4:e | A4:e D5:e D5:e D5 E5:e F#5 G5:e | A5:e G5:e F#5:e G5:e E5:e D5:e C#5:e A4:e G4:e | A4:e D5:e D5:e D5 E5:e F#5 F#5:e |
      A4:e D5:e D5:e D5:e E5:e D5:e C#5:e A4:e G4:e | D5:e C#5:e A4:e C#5:e D5:e E5:e F#5 G5:e | A5:e G5:e F#5:e G5:e E5:e D5:e C#5:e A4:e G4:e
    `,
  },
  {
    slug: "swaggering-jig",
    title: "The Swaggering Jig",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [9, 8],
    bpm: 160,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n221/mode/1up",
    notes: `
      D5:e | B4:e G4:e G4:e A4:e G4:e E4:e D4:e G4:e G4:e | B4:e A4:e G4:e G4:e F#4:e G4:e A4:e r:e D5:e | B4:e G4:e G4:e A4:e G4:e E4:e D4:e G4:e G4:e |
      C5:e B4:e A4:e B4:e G4:e E4:e D4 :| C5:e | B4:e D5:e C5:e D5:e G5:e F#5:e D5:e B4:e G4:e | B4:e D5:e D5:e D5:e B4:e G4:e A4:e r:e C5:e |
      B4:e D5:e D5:e D5:e G5:e E5:e D5:e B4:e G4:e | C5:e B4:e A4:e B4:e G4:e E4:e D4:e r:e C5:e | B4:e D5:e C5:e D5:e G5:e F#5:e D5:e B4:e G4:e | B4:e D5:e D5:e D5:e B4:e G4:e A4:e r:e F#5:e |
      G5:e F#5:e E5:e D5:e B4:e D5:e C5:e B4:e A4:e | C5:e B4:e A4:e B4:e G4:e E4:e D4
    `,
  },
  {
    slug: "light-and-airy",
    title: "Light and Airy",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "A major",
    fifths: 3,
    time: [9, 8],
    bpm: 160,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n221/mode/1up",
    notes: `
      C#5 A4:e A4 A4:e C#5:e r:e A4:e | B4:e C#5:e D5:e E5:e C#5:e A4:e B4:e C#5:e D5:e | C#5 A4:e A4 A4:e C#5:e r:e A4:e | B4 G4:e G4:e r:e A4:e B4:e C#5:e D5:e :| E5:q. D#5 E5:e C#5:e r:e A4:e |
      B4:e C#5:e D5:e E5:e C#5:e A4:e B4:e C#5:e D5:e | E5:q. D#5 E5:e C#5:e r:e A4:e | B4:e r:e G4:e G4 A4:e B4:e C#5:e D5:e | E5:q. D#5 E5:e C#5:e r:e A4:e |
      B4:e C#5:e D5:e E5:e C#5:e A4:e B4:e C#5:e D5:e | E5:q. F#5:q. G5:q. | B4:e r:e G4:e G4 A4:e B4:e C#5:e D5:e
    `,
  },
  {
    slug: "humours-of-ballymanus",
    title: "The Humours of Ballymanus",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [9, 8],
    bpm: 160,
    level: "Easy",
    source: "https://archive.org/details/oneills-1850/page/n222/mode/1up",
    notes: `
      |: A4 A4:e A4:e G4:e F#4:e A4:e G4:e F#4:e | A4 A4:e A4:e G4:e F#4:e B4:e C#5:e D5:e | A4 A4:e A4:e G4:e F#4:e A4:e G4:e F#4:e |
      B4 B4:e B4 A4:e B4:e C#5:e D5:e :|: D5:e F#5:e G5:e A5:e F#5:e D5:e C#5:e B4:e A4:e | D5:e F#5:e G5:e A5:e F#5:e D5:e F#5:e G5:e A5:e | D5:e F#5:e G5:e A5:e F#5:e D5:e C#5:e B4:e A4:e |
      B4 B4:e B4 A4:e B4:e C#5:e D5:e :|: F#4:e A4:e F#4:e D5:e A4:e F#4:e D5:e A4:e G4:e | F#4:e A4:e F#4:e D5:e A4:e F#4:e B4:e C#5:e D5:e | F#4:e A4:e F#4:e D5:e A4:e F#4:e D5:e A4:e F#4:e |
      B4 B4:e B4 A4:e B4:e C#5:e D5:e :|
    `,
  },
  {
    slug: "kid-on-the-mountain",
    title: "The Kid on the Mountain",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "E minor",
    fifths: 1,
    time: [9, 8],
    bpm: 160,
    level: "Advanced",
    source: "https://archive.org/details/oneills-1850/page/n228/mode/1up",
    notes: `
      |: E4:e F#4:e E4:e F#4:e E4:e D4:e G4:q F#4:e | E4:e F#4:e E4:e C5:e B4:e A4:e B4:e G4:e E4:e | E4:e F#4:e E4:e F#4:e E4:e D4:e G4:q G4:s A4:s |
      B4:e A4:e G4:e F#4:e A4:e G4:e F#4:e E4:e D4:e :| |: B4:e G4:e B4:e A4:e F#4:e A4:e G4:q D4:e | G4:e A4:e B4:e D5:e F#5:e E5:e D5:e C5:e A4:e |
      B4:e G4:e B4:e A4:e F#4:e A4:e G4:q A4:e | B4:e A4:e G4:e F#4:e A4:e G4:e F#4:e E4:e D4:e :| |: G5:e F#5:e E5:e E5:e F#5:e E5:e E5:q E5:s F#5:s |
      G5:e F#5:e G5:e E5:e F#5:e G5:e A5:e F#5:e D5:e | G5:e F#5:e E5:e E5:e F#5:e E5:e E5:q G5:s A5:s | B5:e A5:e G5:e F#5:e A5:e G5:e F#5:e E5:e D5:e :| |: E5:e B4:e B4:e E5:q F#5:e G5:q F#5:e |
      E5:e B4:e B4:e E5:e F#5:e G5:e A5:e F#5:e D5:e | E5:e B4:e B4:e E5:q F#5:e G5:q G5:s A5:s | B5:e A5:e G5:e F#5:e A5:e G5:e F#5:e E5:e D5:e :| |: E5:e B4:e E5:e D5:e B4:e A4:e G4:q A4:e |
      B4:e E5:e E5:e D5:e B4:e A4:e B4:e G4:e E4:e | E5:e B4:e E5:e D5:e B4:e A4:e G4:q A4:e | B4:e A4:e G4:e F#4:e A4:e G4:e F#4:e E4:e D4:e :| |: B3:e E4:e E4:e E5:e B4:e G4:e E4:q E4:e |
      B3:e E4:e E4:e E4:e F#4:e G4:e A4:e F#4:e D4:e | B3:e E4:e E4:e E5:e B4:e G4:e E4:q G4:s A4:s | B4:e A4:e G4:e F#4:e A4:e G4:e F#4:e E4:e D4:e :|
    `,
  },
  {
    slug: "give-us-a-drink-of-water",
    title: "Give Us a Drink of Water",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [9, 8],
    bpm: 160,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n224/mode/1up",
    notes: `
      D4:e | G4:e B4:e D5:e G5:e D5:e C5:e B4:e A4:e G4:e | B4:s D5:e. B4:e C5:e A4:e A4:e A4:q A4:e | G4:e B4:e D5:e G5:e D5:e C5:e B4:e A4:e G4:e |
      B4:s C5:e. A4:e B4:e G4:e G4:e G4:q :| D5:e | G5:e F#5:e G5:e E5:e F#5:e G5:e A5:e F#5:e D5:e | G5:e F#5:e G5:e E5:e F#5:e G5:e A5:q D5:e |
      G5:e F#5:e G5:e B5:e A5:e G5:e F#5:e E5:e D5:e | E5:e F#5:e G5:e A5:e F#5:e D5:e G5:q D5:e | G5:e F#5:e G5:e E5:e F#5:e G5:e A5:e F#5:e D5:e | G5:e F#5:e G5:e E5:e F#5:e G5:e A5:q A5:e |
      B5:e A5:e G5:e A5:e G5:e F#5:e G5:e F#5:e D5:e | E5:e F#5:e G5:e A5:e F#5:e D5:e G5:q
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | G2:q. G3:q. G3:q. | G2:q. C3:q. A2:q. | G2:q. G3:q. G3:q. | D2:q. G2:q. G3:q :| r:e | C2:q. G3:q. A2:q. | C2:q. G3:q. D3:q. | G2:q. G3:q. F#2:q. | E2:q. F#2:q. G2:q. | C2:q. G3:q. A2:q. | C2:q. G3:q. D3:q. | G3:q. F#3:q. D3:q. | C3:q. A2:q. G2:q
        `,
      },
    ],
  },
  {
    slug: "boys-of-ballysadare",
    title: "The Boys of Ballysadare",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [9, 8],
    bpm: 160,
    level: "Easy",
    source: "https://archive.org/details/oneills-1850/page/n224/mode/1up",
    notes: `
      D4:q G4:e G4:q A4:e B4:q D5:e | E5:e G5:e E5:e D5:q E5:e G5:q. | D4:q G4:e G4:q A4:e D5:q B4:e | A4:e B4:e A4:e B4:q G4:e E4:q G4:e |
      D4:q G4:e G4:q A4:e B4:q D5:e | E5:e G5:e E5:e D5:q E5:e G5:q A5:e | B5:q A5:e G5:q E5:e D5:q B4:e | A4:e B4:e A4:e B4:q G4:e E4:q G4:e |
      D5:q D5:e D5:q C5:e D5:q B4:e | D5:q D5:e E5:q F#5:e G5:q. | B4:q D5:e D5:q B4:e D5:q B4:e | A4:q G4:e B4:q G4:e E4:q D4:e |
      D5:q D5:e D5:q B4:e D5:q B4:e | D5:q D5:e E5:q F#5:e G5:q A5:e | B5:q A5:e G5:q E5:e D5:q B4:e | A4:e B4:e A4:e B4:q G4:e E4:q G4:e |
    `,
  },
  {
    slug: "a-blast-of-wind",
    title: "A Blast of Wind",
    composer: "Traditional (Irish slip jig)",
    genre: "celtic",
    key: "E Dorian",
    fifths: 2,
    time: [9, 8],
    bpm: 160,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n222/mode/1up",
    notes: `
      D5:q. D5:e A4:e G4:e F#4:e E4:e D4:e | D5:q D5:e D5:e A4:e F#4:e G4:q E4:e | A4:e B4:e C#5:e D5:e A4:e G4:e F#4:e G4:e A4:e | C5:e B4:e C5:e E4:q F#4:e G4:q E4:e :| D5:q G5:e F#5:e D5:e F#5:e E5:e C#5:e E5:e |
      D5:q G5:e F#5:e D5:e F#5:e G5:q E5:e | D5:q G5:e F#5:e D5:e F#5:e E5:e C#5:e E5:e | C5:e B4:e C5:e E4:q F#4:e G4:q E4:e | D5:q G5:e F#5:e D5:e F#5:e E5:e C#5:e E5:e |
      D5:q G5:e F#5:e D5:e F#5:e G5:q E5:e | A5:e F#5:e D5:e G5:e E5:e C#5:e D5:q B4:e | C5:e B4:e C5:e E4:q F#4:e G4:q E4:e |
    `,
  },
  {
    slug: "behind-the-bush-in-the-garden",
    title: "Behind the Bush in the Garden",
    composer: "Traditional (Irish single jig)",
    genre: "celtic",
    key: "A minor",
    fifths: 0,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/popularselection00onei/page/n14/mode/1up",
    notes: `
      A4:s B4:s | C5 A4:e A4:e G4:e E4:e | C5 A4:e A4:e G4:e E4:e | G4 G4:e G4:e A4:e E4:e |
      G4:q. E4 B4:e | C5 D5:e E5 A5:e | G5 E5:e D5 E5:e | C5 A4:e B4:e A4:e G4:e |
      A4:q. A4 :|: A4:s B4:s | C5 B4:e C5 D5:e | E5:e F5:e E5:e E5 D5:e |
      C5 B4:e C5 D5:e | E5:q. G4 G4:e [1 C5 B4:e C5 D5:e | E5:e F5:e E5:e E5 D5:e | C5:e B4:e A4:e B4:e A4:e G4:e |
      A4:q. A4 :| [2 C5 D5:e E5 A5:e | G5 E5:e D5 E5:e | C5 A4:e B4:e A4:e G4:e |
      A4:q. A4
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | A2:q. E3:q. | A2:q. E3:q. | C2:q. G3:q r:e | E2:q. G2:q. | A2:q. A3:q. | E3:q. D3:q. | C3:q. B2:q. | A2:q. A3 :|: r:e | A2:q. A3:q. | E4:q. C4:q. | A2:q. A3:q. | C2:q. G3:q. [1 A2:q. A3:q. | E4:q. C4:q. | E2:q. G2:q. | A2:q. A3 :| [2 A2:q. A3:q. | E3:q. D3:q. | C3:q. B2:q. | A2:q. A3
        `,
      },
    ],
  },
  {
    slug: "beauties-of-ireland",
    title: "The Beauties of Ireland",
    composer: "Traditional (Irish single jig in 12/8, the rhythm of a slide)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [12, 8],
    bpm: 170,
    level: "Intermediate",
    source: "https://archive.org/details/popularselection00onei/page/n14/mode/1up",
    notes: `
      F#4 D4:e D4:e F#4:e D4:e D4:e F#4:e D4:e D4:e F#4:e D4:e | E4 A3:e A3:e C#4:e A3:e A3:e C#4:e A3:e A3:e C#4:e A3:e | F#4 D4:e D4:e F#4:e D4:e D4:e F#4:e D4:e D4:e F#4:e D4:e | [1 B4:e C#5:e D5:e E5:e D5:e C#5:e D5 B4:e A4 G4:e :| [2 B4:e C#5:e D5:e E5:e D5:e C#5:e D5 r:e D5 |: A5:e |
      F#5 D5:e D5:e E5:e F#5:e G5:e A5:e G5:e F#5:e G5:e F#5:e | E5:e C#5:e A4:e A4:e C#5:e A4:e E5:e C#5:e A4:e A4:e C#5:e A4:e | F#5 D5:e D5:e E5:e F#5:e G5:e B5:e G5:e F#5:e A5:e F#5:e | [1 E5:e C#5:e A4:e A4:e B4:e C#5:e D5 r:e D5 :| [2 E5:e C#5:e A4:e A4:e B4:e C#5:e D5 B4:e A4 G4:e
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          D2:q. D3:q. F#2:q. D2:q. | A2:q. A2:q. A2:q. C#2:q. | D2:q. D3:q. D2:q. F#2:q. | [1 G2:q. G3:q. D3:q. A2:q. :| [2 G2:q. G3:q. D2:q r:e F#3:q |: r:e | D2:q. F#3:q. G2:q. F#2:q. | A2:q. A3:q. A2:q. A3:q. | D2:q. F#3:q. G3:q. F#3:q. | [1 E3:q. C#3:q. D2:q r:e F#3:q :| [2 E3:q. C#3:q. D3:q. A2:q.
        `,
      },
    ],
  },
  {
    slug: "get-up-old-woman-and-shake-yourself",
    title: "Get Up Old Woman and Shake Yourself",
    composer: "Traditional (Irish single jig)",
    genre: "celtic",
    key: "E minor",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/popularselection00onei/page/n14/mode/1up",
    notes: `
      E4:s F#4:s | G4 B4:e B4:e A4:e B4:e | G4 E4:e E4 G4:e | F#4 A4:e A4:e F#4:e A4:e |
      F#4 D4:e D4:e E4:e F#4:e | G4 B4:e B4:e A4:e B4:e | D5:e E5:e F#5:e G5:e F#5:e E5:e | D5:e C5:e B4:e B4:e A4:e B4:e |
      G4 E4:e E4 :|: B4:s C#5:s | D5 B4:e B4:e A4:e B4:e | D5 B4:e A4:e B4:e C#5:e |
      D5 B4:e B4:e A4:e B4:e | G4 E4:e E4 B4:s C#5:s | D5 B4:e B4:e A4:e B4:e | D5:e E5:e F#5:e G5:e F#5:e E5:e |
      D5:e C5:e B4:e B4:e A4:e B4:e | G4 E4:e E4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | E2:q. E3:q. | E2:q. E3:q. | D2:q. F#3:q. | D2:q. F#2:q. | G2:q. G3:q. | G2:q. G3:q. | D3:q. B2:q. | E2:q. E3 :|: r:e | G2:q. G3:q. | D3:q. A2:q. | G2:q. G3:q. | E2:q. E3:q. | G2:q. G3:q. | G2:q. G3:q. | D3:q. B2:q. | E2:q. E3 :|
        `,
      },
    ],
  },
  {
    slug: "northern-road",
    title: "The Northern Road",
    composer: "Traditional (Irish single jig)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/popularselection00onei/page/n13/mode/1up",
    notes: `
      D5:e | A4:e G4:e F#4:e A4 D4:e | D4:e E4:e D4:e F#4:e E4:e D4:e | A4:e G4:e F#4:e A4 D4:e |
      F#4:q. D5:q. | A4:e G4:e F#4:e A4 D4:e | D4:e E4:e D4:e A4:e G4:e F#4:e | E4:e F#4:e E4:e E4 F#4:e |
      G4:q. B4:q. :|: A4:e B4:e C#5:e D5 F#4:e | A4:e G4:e F#4:e D5 F#4:e | A4:e B4:e C#5:e D5:e A4:e F#4:e |
      B4:q. D5:q. [1 A4:e B4:e C#5:e D5:e E5:e D5:e | C#5:e B4:e A4:e D5 A4:e | B4:e C#5:e D5:e E4:e F#4:e E4:e | G4:q. B4:q. :| [2 F#5:e A5:e F#5:e G5:e E5:e C#5:e |
      F#5:e D5:e B4:e A4:e F#4:e D4:e | E4:e F#4:e E4:e E4 F#4:e | G4:q. B4:q.
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | D2:q. F#3:q r:e | D2:q. F#2:q. | A2:q. F#2:q. | D2:q. F#3:q. | D2:q. F#3:q r:e | D2:q. F#2:q. | E2:q. E3:q. | G2:q. B2:q. :|: D2:q. F#3:q. | D2:q. F#3:q. | D2:q. F#2:q. | G2:q. G3:q. [1 D2:q. F#3:q. | A2:q. F#2:q. | E2:q. E3:q. | G2:q. B2:q. :| [2 F#3:q. E3:q. | D3:q. A2:q. | E2:q. E3:q. | G2:q. B2:q.
        `,
      },
    ],
  },
  {
    slug: "trip-it-up-stairs",
    title: "Trip It Up Stairs",
    composer: "Traditional (Irish single jig)",
    genre: "celtic",
    key: "D Mixolydian",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    level: "Easy",
    source: "https://archive.org/details/popularselection00onei/page/n13/mode/1up",
    notes: `
      G4 A4:e B4 G4:e | A4 G4:e F#4:e G4:e A4:e | B4 E4:e E4:e F#4:e E4:e | B4 E4:e E4:e F#4:e E4:e |
      G4 A4:e B4 C#5:e | D5 A4:e B4:e A4:e G4:e | F#4 D4:e D4:e E4:e D4:e | F#4 D4:e D4:e E4:e D4:e :|: D5 D5:e D5:e A4:e F#4:e |
      D4:e F#4:e A4:e D5:e A4:e F#4:e | G4 E4:e E4:e F#4:e E4:e | G4 E4:e E4:e F#4:e E4:e | D5:e C#5:e D5:e E5:e D5:e C#5:e |
      D5:e C#5:e B4:e A4:e B4:e G4:e | F#4 D4:e D4:e E4:e D4:e | F#4 D4:e D4:e E4:e D4:e :|: G5 G5:e G5:e A5:e G5:e |
      F#5 F#5:e F#5:e G5:e F#5:e | E5 E5:e E5 G5:e | A5:e G5:e E5:e E5 F#5:e | G5:e F#5:e G5:e A5:e G5:e F#5:e |
      E5:e D5:e C5:e B4:e A4:e G4:e | F#4 D4:e D4:e E4:e D4:e | F#4 D4:e D4:e E4:e D4:e :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          G2:q. G3:q. | D2:q. F#2:q. | E2:q. E3:q. | E2:q. E3:q. | G2:q. G3:q. | D3:q. B2:q. | D2:q. D3:q. | D2:q. D3:q. :|: D2:q. D3:q. | A2:q. F#2:q. | E2:q. E3:q. | E2:q. E3:q. | D3:q. C#3:q. | B2:q. A2:q. | D2:q. D3:q. | D2:q. F#2:q. :|: G2:q. G3:q. | D2:q. F#3:q. | E2:q. E3:q. | E2:q. E3:q. | G2:q. A2:q. | C3:q. B2:q. | D2:q. D3:q. | D2:q. D3:q. :|
        `,
      },
    ],
  },
  {
    slug: "tobins-favorite",
    title: "Tobin's Favorite",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n154/mode/1up",
    notes: `
      A4:s F#4:s |: D4:e F#4:e A4:e D5:e C#5:e D5:e | E5:e C#5:e A4:e C#5:e D5:e E5:e | F#5:e D5:e F#5:e G5:e F#5:e G5:e |
      E5:e C#5:e A4:e G4:e F#4:e E4:e | D4:e F#4:e A4:e D5:e C#5:e D5:e | E5:e C#5:e A4:e E5:e F#5:e G5:e | F#5:s G5:s A5:e F#5:e G5:e E5:e C#5:e |
      E5:e D5:e C#5:e D5:q :|: D5:e | D5:e F#5:e A5:e A5:e G5:e F#5:e | E5:s F#5:s G5:e E5:e E5:e F#5:e G5:e |
      F#5:e D5:e F#5:e G5:e F#5:e G5:e | E5:e C#5:e A4:e G4:e F#4:e E4:e | D4:e F#4:e A4:e D5:e C#5:e D5:e | E5:e C#5:e A4:e E5:e F#5:e G5:e |
      F#5:s G5:s A5:e F#5:e G5:e E5:e C#5:e | E5:e D5:e C#5:e D5:q :|
    `,
  },
  {
    slug: "banish-misfortune",
    title: "Banish Misfortune",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n155/mode/1up",
    notes: `
      A4:s G4:s |: F#4:q D4:e D4:e E4:e D4:e | D4:e E4:e F#4:e G4:e F#4:e G4:e | A4:q. C#5:e A4:e G4:e |
      A4:e B4:e C#5:e D5:s C#5:s A4:e G4:e | F#4:q D4:e D4:e E4:e D4:e | D4:e E4:e F#4:e G4:e F#4:e G4:e | A4:e D5:e B4:e C#5:e D5:e E5:e |
      D5:q. D5:q :|: D5:s E5:s | F#5:q D5:s D5:s D5:e C#5:e D5:e | D5:e F#5:e A5:e A5:e G5:e F#5:e |
      E5:q C#5:s C#5:s C#5:e B4:e C#5:e | E5:s D5:s E5:e F#5:e G5:e F#5:e E5:e | [1 F#5:q D5:s D5:s D5:e C#5:e D5:e | D5:e F#5:e A5:e A5:e G5:e F#5:e |
      G5:s F#5:s E5:e D5:e C#5:e D5:e E5:e | D5:q. D5:q :| [2 F#5:e G5:e A5:e G5:e A5:e B5:e | A5:e F#5:e D5:e E5:e C#5:e A4:e |
      F#5:e E5:e D5:e C#5:e D5:e E5:e | D5:q. D5:q |: D5:s E5:s | F#5:s E5:s D5:e F#5:e E5:s D5:s C#5:e E5:e |
      D5:s C#5:s A4:e B4:e C#5:e A4:e G4:e | F#4:q D4:e D4:e E4:e D4:e | D4:e E4:e F#4:e G4:e F#4:e G4:e | A4:s G4:s A4:e B4:e C#5:e A4:e G4:e |
      A4:e D5:e B4:e C#5:e D5:e E5:e | F#5:e E5:e D5:e C#5:e D5:e E5:e | D5:q. D5:q :|
    `,
  },
  {
    slug: "lark-in-the-morning",
    title: "The Lark in the Morning",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "E minor",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n200/mode/1up",
    notes: `
      B3:e |: E4:q C5:e B4:e G4:e E4:e | D4:q D5:e A4:e F#4:e D4:e | E4:q C5:e B4:e A4:e F#4:e |
      G4:e F#4:e E4:e E5:q E5:s F#5:s | G5:e F#5:e E5:e D5:e C5:e B4:e | A4:s B4:s A4:e G4:e F#4:e E4:e D#4:e | E4:e F#4:e G4:e A4:e B4:e C5:e |
      B4:e G4:e F#4:e E4:q :|: B4:e | E5:e B4:e E5:e G5:s B5:e. E5:e | D5:e A4:e D5:e F#5:s A5:e. F#5:e |
      E5:e B4:e E5:e G5:s B5:e. E5:e | F#5:s A5:e. F#5:e G5:s B5:e. E5:e | F#5:s A5:e. F#5:e G5:e F#5:e E5:e | D5:e C5:e D5:e A4:e F#4:e D#4:e |
      E4:e F#4:e G4:e A4:e B4:e C5:e | B4:e G4:e F#4:e E4:q :|
    `,
  },
  {
    slug: "cliffs-of-moher",
    title: "The Cliffs of Moher",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n170/mode/1up",
    notes: `
      D5:e |: G5:e F#5:e G5:e A5:e G5:e F#5:e | D5:e G5:e G5:e F#5:e D5:e C5:e | A4:e G4:e G4:e A4:s G4:s F#4:e E4:e |
      D4:e G4:e G4:e A4:e G4:e G4:e | G5:e F#5:e G5:e A5:e G5:e F#5:e | D5:e G5:e G5:e F#5:e D5:e C5:e | A4:e G4:e G4:e A4:s G4:s F#4:e E4:e |
      D4:e G4:e G4:e G4:q :| A4:e | D5:e E5:e D5:e C5:e A4:e A4:e | D5:e E5:e D5:e C5:e A4:e G4:e |
      E4:s G4:s A4:e B4:e C5:e A4:e G4:e | E4:s G4:s A4:e B4:e C5:q A4:e | D5:e E5:e D5:e C5:e A4:e A4:e | D5:e E5:e D5:e C5:e A4:e G4:e |
      E4:s G4:s A4:e B4:e C5:e A4:e F#4:e | F#4:e G4:e G4:e G4:q
    `,
  },
  {
    slug: "connaughtmans-rambles",
    title: "The Connaughtman's Rambles",
    composer: "Traditional (Irish jig)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n197/mode/1up",
    notes: `
      B4:s3 A4:s3 G4:s3 |: F#4:e A4:e A4:e D5:e A4:e A4:e | B4:e A4:e A4:e D5:e A4:e G4:e | F#4:e A4:e A4:e D5:e F#5:e E5:e |
      D5:e B4:e B4:e B4:e A4:e G4:e | F#4:e A4:e A4:e D5:e A4:e A4:e | B4:e A4:e B4:e D5:e E5:e F#5:e | G5:e F#5:e E5:e D5:e F#5:e E5:e |
      D5:e B4:e B4:e B4:q :|: F#5:e | F#5:e B5:e B5:e F#5:e A5:e A5:e | F#5:e E5:e F#5:e D5:e E5:e F#5:e |
      F#5:e B5:e B5:e F#5:e A5:e A5:e | F#5:e E5:e D5:e E5:q E5:e | F#5:e B5:e B5:e A5:e F#5:e E5:e | D5:e B4:e C#5:e D5:e E5:e F#5:e |
      G5:e F#5:e E5:e D5:e F#5:e E5:e | D5:e B4:e B4:e B4:q :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e |: D2:q. F#3:q. | G2:q. F#2:q. | D2:q. F#3:q. | G2:q. G3:q. | D2:q. F#3:q. | G2:q. G3:q. | E2:q. F#2:q. | G2:q. G3:q :|: r:e | D2:q. F#3:q. | D2:q. F#3:q. | D2:q. F#2:q. | A2:q. A3:q. | D2:q. F#3:q. | G2:q. G3:q. | E2:q. F#2:q. | G2:q. G3:q :|
        `,
      },
    ],
  },
  {
    slug: "bucks-of-oranmore",
    title: "The Bucks of Oranmore",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 110,
    pickup: 1,
    level: "Advanced",
    source: "https://archive.org/details/oneills-1850/page/n236/mode/1up",
    notes: `
      D5:e B4:e | A4 F#4:e A4:e A4 D5:e B4:e | A4:e3 B4:e3 A4:e3 F#4:e A4:e B4:e E4:e E4:e r:e | A4 F#4:e A4:e A4 B4:e D5:e |
      E5:e3 F#5:e3 G5:e3 F#5:e D5:e E5:e C#5:e D5:e B4:e | A4 F#4:e A4:e A4 D5:e B4:e | A4:e3 B4:e3 A4:e3 F#4:e A4:e B4:e E4:e E4:e F#4:e | D4:e E4:e F#4:e G4:e A4:e F#4:e A4:e B4:e |
      D5:e E5:e F#5:e D5:e E5:e C#5:e D5:e B4:e | A4:e D4:e F#4:e3 E4:e3 D4:e3 A4 D5:e B4:e | A4:e D4:e F#4:e A4:e B4:e E4:e E4:e r:e | A4:e D4:e F#4:e3 E4:e3 D4:e3 A4 B4:e D5:e |
      E5:e3 F#5:e3 G5:e3 F#5:e D5:e E5:e C#5:e D5:e B4:e | A4:e D4:e F#4:e3 E4:e3 D4:e3 A4 D5:e B4:e | A4:e D4:e F#4:e3 E4:e3 D4:e3 B4:e E4:e E4:e r:e | D4:e E4:e F#4:e G4:e A4:e F#4:e A4:e B4:e |
      D5:e E5:e F#5:e D5:e E5:e F#5:e G5:e E5:e | A5:e3 B5:e3 A5:e3 F#5:e D5:e E5:e D5:e D5:e F#5:e | A5:e3 B5:e3 A5:e3 F#5:e D5:e E5:e B4:e B4:e r:e | A5:e3 B5:e3 A5:e3 F#5:e D5:e E5:e D5:e D5:e F#5:e |
      E5:e3 F#5:e3 G5:e3 F#5:e D5:e E5:e B4:e B4:e r:e | A5:e3 B5:e3 A5:e3 F#5:e D5:e E5:e D5:e D5:e F#5:e | A5:e3 B5:e3 A5:e3 F#5:e D5:e E5:e B4:e B4:e r:e | A5:e3 B5:e3 A5:e3 F#5:e D5:e E5:e D5:e D5:e F#5:e |
      G5:e3 F#5:e3 E5:e3 F#5:e D5:e E5:e B4:e B4:e D5:e | F#5:e3 G5:e3 F#5:e3 D5:e F#5:e E5:e3 F#5:e3 E5:e3 D5:e E5:e | F#5:e3 G5:e3 F#5:e3 D5:e F#5:e E5:e B4:e B4:e r:e | F#5:e3 G5:e3 F#5:e3 D5:e F#5:e E5:e3 F#5:e3 E5:e3 D5:e F#5:e |
      E5:e3 F#5:e3 G5:e3 F#5:e D5:e E5:e B4:e B4:e D5:e | F#5:e3 G5:e3 F#5:e3 D5:e F#5:e E5:e3 F#5:e3 E5:e3 D5:e E5:e | F#5:e3 G5:e3 F#5:e3 D5:e F#5:e E5:e B4:e B4:e r:e | F#5:e A5:e A5:e F#5:e B5:e F#5:e A5:e F#5:e |
      E5:e3 F#5:e3 G5:e3 F#5:e D5:e E5:e C#5:e D5:e B4:e |
    `,
  },
  {
    slug: "star-of-munster",
    title: "The Star of Munster",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "A minor",
    fifths: 0,
    time: [2, 2],
    bpm: 110,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n240/mode/1up",
    notes: `
      E5:e D5:e | C5 A4:e C5:e B4 G4:e B4:e | A4:e G4:e E4:e F#4:e G4:e E4:e D4:e F4:e | E4:e A4:e A4:e B4:e C5:e B4:e C5:e D5:e |
      E5:e A5:e A5:e F#5:e G5:e F5:e E5:e D5:e | C5 A4:e C5:e B4 G4:e B4:e | A4:e G4:e E4:e F#4:e G4:e E4:e D4:e F4:e | E4:e A4:e A4:e B4:e C5:e D5:e E5:e D5:e |
      C5:e A4:e B4:e G#4:e A4 r | E5:e A5:e A5:e B5:e A5:e G5:e E5:e G5:e | A5:e G5:e B5:e G5:e A5:e G5:e E5:e F#5:e | G5:e F#5:e G5:e A5:e G5:e F#5:e E5:e F#5:e |
      G5:e E5:e A5:e F#5:e G5:e F5:e E5:e D5:e | E5:e A5:e A5:e B5:e A5:e G5:e E5:e G5:e | A5:e G5:e B5:e G5:e A5:e G5:e E5:e F#5:e | G5 G5:e E5:e A5 A5:e G5:e |
      B5 B5:e A5:e G5:e F5:e E5:e D5:e |
    `,
  },
  {
    slug: "musical-priest",
    title: "The Musical Priest",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "B minor",
    fifths: 2,
    time: [2, 2],
    bpm: 110,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n251/mode/1up",
    notes: `
      |: B4:e A4:e | F#4:e B4:e B4:e A4:e B4:e A4:e B4:e D5:e | C#5:e B4:e A4:e F#5:e E5:e C#5:e B4:e A4:e |
      F#4:e B4:e B4:e A4:e B4 B4:e D5:e | C#5:e B4:e A4:e C#5:e B4 :| B4:e C#5:e | D5 D5:e C#5:e D5:e F#5:e E5:e D5:e |
      C#5:e A4:e E5:e G5:e F#5:e A5:e E5:e C#5:e | D5 D5:e C#5:e D5:e E5:e F#5:e B5:e | A5:e F#5:e E5:e C#5:e B4 B4:e C#5:e | D5:e C#5:e D5:e C#5:e D5:e F#5:e E5:e D5:e |
      C#5:e A4:e E5:e G5:e F#5:e A5:e E5:e C#5:e | D5:e C#5:e B4:e C#5:e D5:e E5:e F#5:e B5:e | A5:e F#5:e E5:e C#5:e B4 B4:e C#5:e | D5:e. B4:s B4:e3 B4:e3 B4:e3 B5:e A5:e F#5:e B5:e |
      A5:e F#5:e E5:e C#5:e A4:e B4:e C#5:e E5:e | D5:e. B4:s B4:e3 B4:e3 B4:e3 B5:e A5:e F#5:e B5:e | A5:e F#5:e E5:e C#5:e B4 D5:e E5:e | F#5:e B5:e B5:e C#6:e B5:e A5:e F#5:e B5:e |
      A5:e F#5:e E5:e C#5:e A4:e B4:e C#5:e E5:e | D5:e C#5:e B4:e C#5:e D5:e E5:e F#5:e B5:e | A5:e F#5:e E5:e C#5:e D5:e B4:e C#5:e A4:e | F#4:e B4:e B4:e A4:e B4:e A4:e B4:e D5:e |
      C#5:e B4:e A4:e F#5:e E5:e C#5:e B4:e A4:e | F#4:e B4:e B4:e A4:e B4 B4:e D5:e | C#5:e B4:e A4:e C#5:e B4
    `,
  },
  {
    slug: "wind-that-shakes-the-barley",
    title: "The Wind That Shakes the Barley",
    composer: "Traditional (Irish reel)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 110,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n290/mode/1up",
    notes: `
      B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e | B4 B4:e A4:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e |
      G5:e F#5:e E5:e D5:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e | B4 B4:e A4:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e |
      G5:e F#5:e E5:e D5:e B4 D5:e E5:e | F#5 F#5:e D5:e G5 G5:e E5:e | F#5 F#5:e D5:e B4:e C#5:e D5:e E5:e | F#5 F#5:e D5:e G5 F#5:e G5:e |
      A5:e F#5:e E5:e D5:e B4:e C#5:e D5:e E5:e | F#5 F#5:e D5:e G5 G5:e E5:e | F#5 F#5:e D5:e B4:e C#5:e D5:e E5:e | F#5:e A5:e F#5:e D5:e G5:e B5:e G5:e E5:e |
      A5:e F#5:e E5:e D5:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e | B4 B4:e A4:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e |
      G5:e F#5:e E5:e D5:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e | B4 B4:e A4:e B4:e C#5:e D5:e B4:e | A4 A4:e B4:e A4:e F#4:e E4:e D4:e |
      G5:e F#5:e E5:e D5:e B4 D5:e E5:e | F#5 F#5:e D5:e G5 G5:e E5:e | F#5 F#5:e D5:e B4:e C#5:e D5:e E5:e | F#5 F#5:e D5:e G5 F#5:e G5:e |
      A5:e F#5:e E5:e D5:e B4:e C#5:e D5:e E5:e | F#5 F#5:e D5:e G5 G5:e E5:e | F#5 F#5:e D5:e B4:e C#5:e D5:e E5:e | F#5:e A5:e F#5:e D5:e G5:e B5:e G5:e E5:e |
      A5:e F#5:e E5:e D5:e B4:e C#5:e D5:e
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r:e | D2:q A3:q D3:q F#3:q | G2:q D4:q G3:q B3:q | D2:q A3:q D3:q F#3:q | G2:q D4:q G3:q B3:q | D2:q A3:q D3:q F#3:q | G2:q D4:q B3:q B3:q | D2:q A3:q D3:q F#3:q | E2:q G3:q G2:q r:q | D2:q F#3:q E2:q r:q | D2:q F#3:q E3:q G3:q | D2:q F#3:q G2:q F#2:q | D2:q r:q G2:q F#2:q | D2:q F#3:q E2:q r:q | D2:q F#3:q E3:q G3:q | D3:q r:q G2:q r:q | D2:q r:q G2:q F#2:e r:e | D2:q A3:q D3:q F#3:q | G2:q D4:q G3:q B3:q | D2:q A3:q D3:q F#3:q | G2:q D4:q G3:q B3:q | D2:q A3:q D3:q F#3:q | G2:q D4:q B3:q B3:q | D2:q A3:q D3:q F#3:q | E2:q G3:q G2:q r:q | D2:q F#3:q E2:q r:q | D2:q F#3:q E3:q G3:q | D2:q F#3:q G2:q F#2:q | D2:q r:q G2:q F#2:q | D2:q F#3:q E2:q r:q | D2:q F#3:q E3:q G3:q | D3:q r:q G2:q r:q | D2:q r:q G2:q F#2:e
        `,
      },
    ],
  },
  {
    slug: "harvest-home",
    title: "The Harvest Home",
    composer: "Traditional (Irish hornpipe)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 90,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n307/mode/1up",
    notes: `
      A4:e F#4:e | D4:e A4:e F#4:e A4:e D4:e A4:e F#4:e A4:e | D5:e E5:e F#5:e E5:e D5:e C#5:e B4:e A4:e | E5:e A4:e F#5:e A4:e G5:e A4:e F#5:e A4:e |
      E5:e D5:e C#5:e B4:e A4:e G4:e F#4:e E4:e | D4:e A4:e F#4:e A4:e D4:e A4:e F#4:e A4:e | D5:e E5:e F#5:e E5:e D5:e C#5:e B4:e A4:e | D5:e A4:e F#4:e A4:e F#5:e G5:e E5:e C#5:e |
      D5 D5 D5 :|: C#5:e D5:e | E5:e. A4:s A4:e3 A4:e3 A4:e3 F#5:e. A4:s A4:e3 A4:e3 A4:e3 | E5:e. A4:s A4:e3 A4:e3 A4:e3 F#5:e. A4:s A4:e3 A4:e3 A4:e3 |
      E5:e A4:e F#5:e A4:e G5:e A4:e F#5:e A4:e | E5:e3 F#5:e3 E5:e3 D5:e3 C#5:e3 B4:e3 A4:e3 B4:e3 A4:e3 G4:e3 F#4:e3 E4:e3 | D4:e A4:e F#4:e A4:e D4:e A4:e F#4:e A4:e | D5:e E5:e F#5:e E5:e D5:e C#5:e B4:e A4:e |
      D5:e A4:e F#4:e A4:e F#5:e G5:e E5:e C#5:e | D5 D5 D5 :|
    `,
  },
  {
    slug: "off-to-california",
    title: "Off to California",
    composer: "Traditional (Irish hornpipe)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 45,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n312/mode/1up",
    notes: `
      D4:s3 E4:s3 F#4:s3 | G4:s. F#4:t G4:s. B4:t A4:s. G4:t E4:s. D4:t | G4:s. B4:t D5:s. G5:t E5:e D5:s3 E5:s3 F#5:s3 | G5:s. F#5:t G5:s. D5:t E5:s. D5:t B4:s. G4:t |
      A4:s. B4:t A4:s. G4:t E4:e D4:s3 E4:s3 F#4:s3 | G4:s. F#4:t G4:s. B4:t A4:s. G4:t E4:s. D4:t | G4:s. B4:t D5:s. G5:t E5:e D5:s3 E5:s3 F#5:s3 | G5:s. F#5:t G5:s. D5:t E5:s. D5:t B4:s. G4:t |
      A4:s. B4:t A4:s. F#4:t G4:e :|: D5:s3 E5:s3 F#5:s3 | G5:s. F#5:t E5:s. G5:t F#5:s. E5:t D5:s. F#5:t | E5:s. D5:t E5:s. F#5:t E5:s. D5:t B4:s. D5:t |
      G5:s. F#5:t G5:s. D5:t E5:s. D5:t B4:s. G4:t | A4:s. B4:t A4:s. G4:t E4:e D4:e | G4:s3 A4:s3 G4:s3 B4:s. G4:t A4:s. G4:t E4:s. D4:t | G4:s. B4:t D5:s. G5:t E5:e D5:s3 E5:s3 F#5:s3 |
      G5:s. F#5:t G5:s. D5:t E5:s. D5:t B4:s. G4:t | A4:s. B4:t A4:s. F#4:t G4:e :|
    `,
  },
  {
    slug: "boys-of-bluehill",
    title: "The Boys of Bluehill",
    composer: "Traditional (Irish hornpipe)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 45,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n326/mode/1up",
    notes: `
      F#4:s A4:s | B4:s A4:s F#4:s A4:s D4:e F#4:s A4:s | B4:s A4:s B4:s D5:s E5:e D5:s E5:s | F#5:s A5:s A5:s F#5:s E5:s G5:s F#5:s E5:s |
      D5:s F#5:s E5:s D5:s B4:e D5:s B4:s | B4:s A4:s F#4:s A4:s D4:e F#4:s A4:s | B4:s A4:s B4:s D5:s E5:e D5:s E5:s | F#5:s A5:s A5:s F#5:s E5:s G5:s F#5:s E5:s |
      D5:e D5:s D5:s D5:e :|: F#5:s G5:s | A5:s F#5:s D5:s F#5:s A5:e G5:s F#5:s | G5:s F#5:s G5:s A5:s B5:e A5:s G5:s |
      F#5:s A5:s A5:s F#5:s E5:s G5:s F#5:s E5:s | D5:s F#5:s E5:s D5:s B4:e D5:s B4:s | B4:s A4:s F#4:s A4:s D4:e F#4:s A4:s | B4:s A4:s B4:s D5:s E5:e D5:s E5:s |
      F#5:s A5:s A5:s F#5:s E5:s G5:s F#5:s E5:s | D5:e D5:s D5:s D5:e :|
    `,
  },
  {
    slug: "chief-oneills-favorite",
    title: "Chief O'Neill's Favorite",
    composer: "Traditional (Irish hornpipe)",
    genre: "celtic",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 90,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/oneills-1850/page/n298/mode/1up",
    notes: `
      D5:e E5:e | F#5:e E5:e F#5:e G5:e A5:e F#5:e G5:e E5:e | F#5:e D5:e E5:e D5:e D5:e C#5:e A4:e G4:e | F#4:e E4:e F#4:e D4:e F#4:e G4:e A4:e B4:e |
      C#5:e A4:e D5:e C#5:e A4 D5:e E5:e | F#5:e E5:e F#5:e G5:e A5:e F#5:e G5:e E5:e | F#5:e D5:e E5:e D5:e D5:e C#5:e A4:e G4:e | F#4:e E4:e F#4:e D4:e G4:e B4:e A4:e G4:e |
      F#4 D4 D4 :|: D4:e E4:e | F#4:e E4:e F#4:e D4:e F#4:e G4:e A4:e B4:e | C#5:e A4:e D5:e B4:e C#5:e A4:e G4:e B4:e |
      A4:e D5:e D5:e E5:e F#5:e D5:e E5:e D5:e | C#5:e A4:e D5:e C#5:e A4 D5:e E5:e | F#5:e E5:e F#5:e G5:e A5:e F#5:e G5:e E5:e | F#5:e D5:e E5:e D5:e D5:e C#5:e A4:e G4:e |
      F#4:e E4:e F#4:e D4:e G4:e B4:e A4:e G4:e | F#4 D4 D4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          r | D2 A3 D3 F#3 | A2 E4 A3 C#4 | D2 A3 D3 F#3 | A2 E4 A3 D4 | D2 A3 D3 F#3 | A2 E4 A3 C#4 | D2 F#3 G2 r | D2 r D3 :|: r | D2 A3 D3 F#3 | C#3 B2 A2 G2 | D2 A3 D3 F#3 | A2 E4 A3 D4 | D2 A3 D3 F#3 | A2 E4 A3 C#4 | D2 F#3 G2 r | D2 r D3 :|
        `,
      },
    ],
  },
  {
    slug: "money-musk",
    title: "Money Musk",
    composer: "Traditional (Scottish reel, a New England contra-dance tune)",
    genre: "fiddle",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 120,
    pickup: 0.5,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n44/mode/1up",
    notes: `
      |: F#5:e | E5:e A4:e C#5:e A4:e E5:e A4:e D5:e F#5:e | E5:e A4:e C#5:e A4:e B4:e C#5:e D5:e F#5:e |
      E5:e A4:e C#5:e A4:e C#5:e E5:e E5:e A5:e | F#5:e D5:e B4:e E5:e C#5:e A4:e A4:e F#5:e | E5:e A4:e C#5:e A4:e E5:e A4:e D5:e F#5:e | E5:e A4:e C#5:e A4:e B4:s C#5:s B4:e E5:e F#5:e |
      E5:e A4:e C#5:e A4:e C#5:s D5:s E5:e E5:e A5:e | F#5:e D5:e B4:e E5:e C#5:e A4:e A4:e :|: A5:e | A5:e E5:e E5:e A5:e C#5:e A5:e E5:e A5:e |
      A5:e E5:e D5:e A5:e C#5:e A5:e B4:e A5:e | A5:e E5:e F#5:e A5:e E5:e A5:e C#5:e A5:e | F#5:e D5:e B4:e E5:e C#5:e A4:e A4:e A5:e | A5:e E5:e E5:e A5:e C#5:e A5:e E5:e A5:e |
      A5:e E5:e D5:e A5:e C#5:e A5:e B4:e A5:e | A5:e E5:e F#5:e A5:e E5:e A5:e F#5:e A5:e | C#5:e A5:e B4:e A5:e C#5:e A4:e A4:e :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: r:e | A3 A3 A3 A3 | A3 A3 G#3 G#3 | A3 A3 E3 E3 | D3 E3 A3 A3 | A3 A3 A3 A3 | A3 A3 G#3 G#3 | A3 A3 E3 E3 | D3 E3 A3 A3:e :|: r:e | A3 A3 A3 A3 | A3 A3 A3 G#3 | A3 A3 E3 E3 | D3 E3 A3 A3 | A3 A3 A3 A3 | A3 A3 A3 G#3 | A3 A3 E3 E3 | D3 E3 A2 E3:e :|
        `,
      },
    ],
  },
  {
    slug: "speed-the-plough",
    title: "Speed the Plough",
    composer: "Traditional (English reel, a New England contra-dance tune)",
    genre: "fiddle",
    key: "A major",
    fifths: 3,
    time: [4, 4],
    bpm: 120,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n44/mode/1up",
    notes: `
      |: A4 | A4:e B4:e C#5:e D5:e E5:e F#5:e E5:e C#5:e | E5:e A5:e E5:e C#5:e E5:e G#5:e E5:e C#5:e |
      D5:e F#5:e D5:e B4:e C#5:e E5:e C#5:e A4:e | B4:e E4:e B4:e A4:e G#4:e A4:e B4:e C#5:e | A4:e B4:e C#5:e D5:e E5:e F#5:e E5:e C#5:e | E5:e A5:e E5:e C#5:e E5:e G#5:e E5:e C#5:e |
      D5:e F#5:e D5:e B4:e C#5:e E5:e C#5:e A4:e | E4:e A4:e G#4:e B4:e A4 :|: E5 | A5 G#5:e A5:e A5:e E5:e C#5:e E5:e |
      A5:e A4:e G#5:e A4:e F#5:e A4:e E5:e A4:e | D5:e F#5:e D5:e B4:e C#5:e E5:e C#5:e A4:e | B4:e E4:e B4:e A4:e G#4:e A4:e B4:e C#5:e | C#5:e C#5:e E5:e E5:e A5:e A4:e E5:e A4:e |
      F#5:e D5:e B4:e D5:e E5:e C#5:e A4:e C#5:e | D5:e F#5:e D5:e B4:e C#5:e E5:e C#5:e A4:e | E4:e A4:e G#4:e B4:e A4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: r | A3 C#4 E3 C#4 | A3 C#4 C#4 C#4 | D3 F#3 E3 A3 | E3 B3 B3 B3 | A2 A3 E3 A3 | A3 C#4 C#4 C#4 | D3 F#3 E3 A3 | E3 G#3 A3 :|: r | A2:q. A2:e A2:e E3:e C#3:e E3:e | A2 G#2 F#2 E2 | D3 F#3 E3 A3 | G#3 B3 E3 G#3 | C#3 E3 A2 E3 | D3 F#3 C#3 E3 | D3 F#3 E3 A3 | E2 E3 A2 :|
        `,
      },
    ],
  },
  {
    slug: "lady-walpoles-reel",
    title: "Lady Walpole's Reel",
    composer: "Traditional (contra-dance reel)",
    genre: "fiddle",
    key: "Bb major",
    fifths: -2,
    time: [4, 4],
    bpm: 120,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n48/mode/1up",
    notes: `
      |: F4 | Bb4 D5 D5:e Eb5:e C5:e D5:e | Bb4 F4 F4 F4:e Eb4:e |
      D4:e F4:e Bb4:e F4:e Eb4:e D4:e Eb4:e G4:e | F4:e G4:e F4:e Eb4:e D4 Bb3 | Bb4:e F4:e D5:e Bb4:e F5:e D5:e G5:e F5:e | Bb5:e A5:e G5:e F5:e Eb5:e D5:e C5:e Bb4:e |
      A4:e C5:e F5:e C5:e Bb4:e A4:e Bb4:e D5:e | C5:e Bb4:e A4:e G4:e F4 :|: F5 | F5:e Bb5:e F5:e D5:e Bb4:e D5:e Bb4:e F4:e |
      Eb4:e D4:e Eb4:e F4:e G4:e F4:e Eb4:e D4:e | C4 G5:e F5:e Eb5:e D5:e C5:e Bb4:e | A4:e Bb4:e C5:e A4:e F4 F5:e3 G5:e3 A5:e3 | Bb5:e F5:e D5:e F5:e G5:e Eb5:e C5:e Eb5:e |
      D5:e F5:e Bb4:e D5:e C5:e A4:e F4 | F5:e G5:e F5:e Eb5:e D5:e C5:e Bb4:e A4:e | Bb4 Bb4 Bb4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: r | Bb2 D3 F2 C3 | Bb2 D3 Bb2 D3 | Bb2 D3 Bb2 Eb3 | Bb2 D3 Bb2 D3 | Bb2 D3 Bb2 D3 | Bb2 D3 Bb2 D3 |
          F2 C3 Bb2 D3 | C3 E3 F3 :|: r | Bb2 D3 Bb2 D3 | Bb2 Eb3 Bb2 Eb3 | F2 C3 F2 C3 | F2 C3 F2 C3 |
          Bb2 D3 Bb2 Eb3 | Bb2 D3 F2 C3 | Bb2 D3 F2 C3 | Bb2 D3 Bb2 :|
        `,
      },
    ],
  },
  {
    slug: "white-cockade",
    title: "The White Cockade",
    composer: "Traditional (Scottish, a New England contra-dance tune)",
    genre: "fiddle",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 120,
    pickup: 1,
    level: "Easy",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n47/mode/1up",
    notes: `
      |: G4:e A4:e | B4 B4 B4 A4:e G4:e | D5 B4 B4 G5 |
      D5 B4 B4 A4:e G4:e | F#4 A4 A4 G4:e A4:e | B4 B4 B4 A4:e G4:e | B4 D5 G5:q. A5:e |
      B5:e A5:e G5:e F#5:e E5:e F#5:e G5:e E5:e | D5 B4 B4 :|: B4:e C#5:e | D5 B4 G5 B4 |
      D5 B4 B4 B4:e C#5:e | D5 B4 G5 F#5:e G5:e | A5 A4 A4 G4:e A4:e | B4 B4 B4 A4:e G4:e |
      B4 D5 G5:q. A5:e | B5:e A5:e G5:e F#5:e E5:e F#5:e G5:e E5:e | D5 B4 B4 :|
    `,
    accompaniment: [
      {
        name: "Bass",
        instrument: "cello",
        notes: `
          |: r | G2 G3 D3 G3 | G3 B3 D3 B3 | G3 B3 D3 B3 | F#3 C4 D3 C4 | G3 B3 D3 B3 | G2 D3 D3 r | B2 D3 C3 E3 | G2 D3 D3 :|: r | B2 D3 G2 D3 | B2 D3 D3 r | B2 D3 A2 C#3 | D3 F#3 F#3 r | G2 G3 D3 G3 | G3 B3 B2 D3 | B2 D3 C3 E3 | G2 D3 G3 :|
        `,
      },
    ],
  },
  {
    slug: "campbells-are-coming",
    title: "The Campbells Are Coming",
    composer: "Traditional (Scottish)",
    genre: "celtic",
    key: "G major",
    fifths: 1,
    time: [6, 8],
    bpm: 150,
    pickup: 0.5,
    level: "Easy",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n44/mode/1up",
    notes: `
      |: D4:e | G4:e B4:e D5:e D5:e. B4:s G4:e | B4:e C5:e B4:e B4 A4:e |
      G4:e B4:e E5:e D5:e B4:e G4:e | A4:e B4:e A4:e A4:e F#4:e D4:e | G4:e B4:e D5:e D5:e B4:e G4:e | B4 D5:e G5 A5:e |
      B5:e A5:e G5:e E5:s G5:e. E5:e | D5:e B4:e B4:e B4 :|: D5:e | G5 G5:e G5:e A5:e B5:e |
      D5 D5:e D5:e. C5:s B4:e | G5 G5:e G5:e A5:e B5:e | E5 E5:e E5 D5:e | D5:e E5:e F#5:e G5:e F#5:e E5:e |
      D5:e B4:e D5:e G5 A5:e | B5:e A5:e G5:e E5:e G5:e E5:e | D5:e B4:e B4:e B4 :|
    `,
  },
  {
    slug: "yankee-doodle",
    title: "Yankee Doodle",
    composer: "Traditional (American)",
    genre: "folk",
    key: "D major",
    fifths: 2,
    time: [2, 4],
    bpm: 100,
    level: "Easy",
    source: "https://archive.org/details/musiciansomnibus00howe/page/n19/mode/1up",
    notes: `
      |: D5:e D5:e E5:e F#5:e | D5:e F#5:e E5:e C#5:e | D5:e D5:e E5:e F#5:e |
      D5 C#5:e A4:e | D5:e D5:e E5:e F#5:e | G5:e F#5:e E5:e D5:e | C#5:e A4:e B4:e C#5:e |
      D5 D5 :|: D5:e C#5:e B4:e G4:e | B4:e D5:e C5 | A4:e B4:e A4:e G4:e |
      F#4:e G4:e A4 | D5:e C#5:e B4:e G4:e | B4:e D5:e C5 | A4:e D5:e C#5:e E5:e |
      D5 D5 :|
    `,
  },
  {
    slug: "wohlfahrt-op45-no1",
    title: "Study No. 1 from 60 Studies, Op. 45",
    composer: "Franz Wohlfahrt",
    genre: "etude",
    key: "C major",
    fifths: 0,
    time: [4, 4],
    bpm: 80,
    level: "Easy",
    source: "https://archive.org/details/imslp-studies-for-the-violin-op45-wohlfahrt-franz",
    notes: `
      C5:e B4:e C5:e B4:e C5:e D5:e E5:e D5:e | C5:e B4:e C5:e B4:e C5:e G4:e E4:e G4:e | C5:e B4:e C5:e B4:e C5:e D5:e E5:e D5:e | C5:e B4:e C5:e B4:e C5:e G4:e E4:e G4:e |
      C5:e B4:e C5:e B4:e C5:e D5:e E5:e F5:e | G5:e A5:e B5:e A5:e G5:e F5:e E5:e D5:e | C5:e B4:e C5:e B4:e C5:e B4:e A4:e G4:e | F4:e E4:e D4:e C4:e B3:e G3:e A3:e B3:e |
      C4:e B3:e C4:e B3:e C4:e B3:e C4:e B3:e | C4:e E4:e G4:e C5:e E5:e C5:e G4:e E4:e | C4:e B3:e C4:e B3:e C4:e B3:e C4:e B3:e | C4:e E4:e G4:e C5:e E5:e C5:e G4:e E4:e |
      F4:e G4:e A4:e G4:e F4:e G4:e A4:e G4:e | F4:e G4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e A3:e G3:e A3:e B3:e C4:e D4:e E4:e | F4:e E4:e D4:e E4:e F4:e G4:e A4:e B4:e |
      C5:e B4:e C5:e D5:e E5:e F5:e G5:e A5:e | B5:e A5:e G5:e A5:e B5:e A5:e G5:e A5:e | B5:e A5:e G5:e A5:e G5:e F5:e D5:e B4:e | G4:e B4:e D5:e F5:e G5:e F5:e D5:e B4:e |
      C5:e B4:e C5:e B4:e C5:e D5:e E5:e D5:e | C5:e B4:e C5:e B4:e C5:e G4:e E4:e G4:e | C5:e B4:e C5:e B4:e C5:e D5:e E5:e D5:e | C5:e B4:e C5:e B4:e C5:e G4:e E4:e G4:e |
      C5:e D5:e E5:e D5:e C5:e D5:e E5:e D5:e | C5:e E5:e C5:e G4:e E4:e C5:e G4:e E4:e | C4:e B3:e C4:e B3:e C4:e G3:e A3:e B3:e | C4:h. r:q |
    `,
  },
  {
    slug: "wohlfahrt-op45-no2",
    title: "Study No. 2 from 60 Studies, Op. 45",
    composer: "Franz Wohlfahrt",
    genre: "etude",
    key: "C major",
    fifths: 0,
    time: [4, 4],
    bpm: 80,
    level: "Easy",
    source: "https://archive.org/details/imslp-studies-for-the-violin-op45-wohlfahrt-franz",
    notes: `
      C4:e E4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e C4:e D4:e C4:e B3:e G3:e A3:e B3:e | C4:e E4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e C4:e D4:e C4:e B3:e G3:e A3:e B3:e |
      C4:e E4:e A4:e G4:e F4:e E4:e D4:e E4:e | F4:e A4:e D5:e C5:e B4:e A4:e G4:e F4:e | E4:e G4:e F4:e E4:e D4:e F4:e E4:e D4:e | C4:e G3:e A3:e B3:e C4:e D4:e E4:e F#4:e |
      G4:e B4:e E5:e D5:e C5:e B4:e A4:e G4:e | F#4:e G4:e A4:e G4:e F#4:e D4:e E4:e F#4:e | G4:e B4:e E5:e D5:e C5:e B4:e A4:e G4:e | F#4:e G4:e A4:e G4:e F#4:e D4:e E4:e F#4:e |
      G4:e B4:e E5:e D5:e C5:e B4:e A4:e B4:e | C5:e E5:e A5:e G5:e F#5:e E5:e D5:e C5:e | B4:e D5:e C5:e B4:e A4:e C5:e B4:e A4:e | G4:e B4:e E5:e D5:e C5:e B4:e A4:e G4:e |
      F4:e B4:e D5:e C5:e B4:e A4:e G4:e F4:e | E4:e G4:e C5:e B4:e A4:e G4:e F4:e E4:e | D4:e F4:e B4:e A4:e G4:e F4:e E4:e D4:e | C4:e E4:e A4:e G4:e F4:e E4:e D4:e C4:e |
      B3:e C4:e D4:e C4:e B3:e G3:e A3:e B3:e | C4:e E4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e C4:e D4:e C4:e B3:e G3:e A3:e B3:e | C4:e E4:e A4:e G4:e F4:e E4:e D4:e E4:e |
      F4:e A4:e D5:e C5:e B4:e A4:e G4:e F4:e | E4:e G4:e F4:e E4:e D4:e F4:e E4:e D4:e | C4:e E4:e G4:e E4:e C4:e r:e r:q |
    `,
  },
  {
    slug: "wohlfahrt-op45-no3",
    title: "Study No. 3 from 60 Studies, Op. 45",
    composer: "Franz Wohlfahrt",
    genre: "etude",
    key: "G major",
    fifths: 1,
    time: [2, 4],
    bpm: 60,
    level: "Easy",
    source: "https://archive.org/details/imslp-studies-for-the-violin-op45-wohlfahrt-franz",
    notes: `
      E5:s D5:s C5:s B4:s A4:s B4:s C5:s A4:s | D5:s C5:s B4:s A4:s G4:s A4:s B4:s G4:s | C5:s B4:s A4:s G4:s F#4:s D4:s E4:s F#4:s | G4:s B4:s D5:s G5:s B5:s A5:s G5:s F#5:s |
      E5:s D5:s C5:s B4:s A4:s B4:s C5:s A4:s | D5:s C5:s B4:s A4:s G4:s A4:s B4:s G4:s | F#4:s E4:s D4:s C4:s B3:s D4:s G4:s B4:s | C5:s D5:s E5:s F#5:s G5:s B4:s C5:s D5:s |
      E5:s G5:s F#5:s G5:s A5:s G5:s F#5:s E5:s | D5:s B4:s G4:s B4:s D5:s G5:s F#5:s G5:s | E5:s G5:s F#5:s G5:s A5:s G5:s F#5:s E5:s | D5:s B4:s G4:s B4:s D5:s B4:s E5:s D5:s |
      C5:s A4:s D5:s C5:s B4:s G4:s C5:s B4:s | A4:s G4:s F#4:s E4:s D4:s D5:s E5:s D5:s | C5:s A4:s D5:s C5:s B4:s G4:s C5:s B4:s | A4:s G4:s F#4:s E4:s D4:s C4:s B3:s A3:s |
      G3:s A3:s B3:s C4:s D4:s E4:s F#4:s G4:s | A4:s B4:s C5:s D5:s E5:s A4:s B4:s C5:s | E5:s D5:s C5:s B4:s C5:s D5:s E5:s F#5:s | A5:s G5:s D5:s B4:s G4:s B4:s C5:s D5:s |
      E5:s D5:s C5:s B4:s A4:s B4:s C5:s A4:s | D5:s C5:s B4:s A4:s G4:s A4:s B4:s G4:s | C5:s B4:s A4:s G4:s F#4:s D4:s E4:s F#4:s | G4:s B4:s D5:s G5:s B5:s B4:s C5:s D5:s |
      E5:s D5:s C5:s B4:s A4:s B4:s C5:s A4:s | D5:s C5:s B4:s A4:s G4:s A4:s B4:s G4:s | F#4:s E4:s D4:s C4:s B3:s D4:s G4:s B4:s | C5:s D5:s E5:s F#5:s G5:s B5:s A5:s G5:s |
      F#5:s E5:s D5:s C5:s B4:s G4:s F#4:s E4:s | D4:s C4:s B3:s A3:s G3:q |
    `,
  },
  {
    slug: "kayser-op20-no1",
    title: "Study No. 1 from 36 Studies, Op. 20",
    composer: "Heinrich Ernst Kayser",
    genre: "etude",
    key: "C major",
    fifths: 0,
    time: [4, 4],
    bpm: 72,
    level: "Easy",
    source: "https://archive.org/details/thirtysixelemen00svegoog",
    notes: `
      E5:e G5:e E5:e C5:e B4:e D5:e B4:e G4:e | C5:e B4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e D4:e G4:e B4:e D5:e C5:e A4:e F#4:e | G4:e A4:e B4:e C5:e D5:e E5:e F5:e G5:e |
      E5:e G5:e E5:e C5:e B4:e D5:e B4:e G4:e | C5:e B4:e A4:e G4:e F4:e E4:e D4:e C4:e | E4:e A4:e C5:e F5:e E5:e D5:e B4:e G#4:e | A4:e A4:e B4:e C5:e D5:e E5:e F#5:e G#5:e |
      A5:e C6:e A5:e G5:e F#5:e A5:e G5:e F#5:e | G5:e B5:e G5:e F#5:e E5:e G5:e E5:e D5:e | C5:e E5:e C5:e B4:e A4:e C5:e A4:e G4:e | F#4:e A4:e F#4:e E4:e D4:e F#4:e G4:e A4:e |
      B4:e D5:e G5:e B5:e A5:e F#5:e D5:e A4:e | G4:e B4:e E5:e G5:e F#5:e D5:e B4:e F#4:e | E4:e G4:e C5:e E5:e D5:e B4:e G4:e D4:e | C5:e A4:e B4:e G4:e F#4:e G4:e A4:e A#4:e |
      B4:e D5:e G5:e B5:e A5:e F#5:e D#5:e A4:e | G4:e B4:e E5:e G5:e F5:e D5:e B4:e F4:e | E4:e G4:e C5:e E5:e D4:e A4:e C5:e F#5:e | A5:e G5:e D5:e B4:e G4:e B4:e C5:e D5:e |
      E5:e G5:e E5:e C5:e B4:e D5:e B4:e G4:e | C5:e B4:e A4:e G4:e F4:e E4:e D4:e C4:e | B3:e D4:e G4:e B4:e D5:e C5:e A4:e F#4:e | G4:e A4:e B4:e C5:e D5:e E5:e F5:e G5:e |
      E5:e G5:e E5:e C5:e B4:e D5:e B4:e G4:e | C5:e B4:e A4:e G4:e F4:e E4:e D4:e C4:e | A3:e B3:e C4:e D4:e E4:e F#4:e G#4:e A4:e | D4:e E4:e F4:e G4:e A4:e B4:e C#5:e D5:e |
      G4:e A4:e B4:e C5:e D5:e E5:e F#5:e G5:e | C5:e D5:e E5:e F5:e G5:e A5:e B5:e C6:e | A5:e B5:e A5:e G5:e F5:e E5:e D5:e C5:e | B4:e A4:e G4:e A4:e B4:e C5:e D5:e E5:e |
      F5:e G5:e F5:e E5:e D5:e C5:e B4:e A4:e | G4:e F4:e E4:e F4:e G4:e A4:e B4:e C5:e | A4:e B4:e C5:e D5:e E5:e F5:e G5:e A5:e | G5:e F5:e E5:e D5:e C5:e B4:e A4:e G4:e |
      E5:e C5:e B4:e A4:e G4:e F4:e E4:e D4:e | C4:h. r:q |
    `,
  },
  {
    slug: "kreutzer-etude-2",
    title: "Étude No. 2 in C major from 42 Études ou Caprices",
    composer: "Rodolphe Kreutzer",
    genre: "etude",
    key: "C major",
    fifths: 0,
    time: [4, 4],
    bpm: 60,
    level: "Intermediate",
    source: "https://archive.org/details/fortytwoetudesor00kreuuoft",
    notes: `
      C5:s E5:s G5:s F5:s E5:s F5:s D5:s E5:s C5:s E5:s G5:s F5:s E5:s F5:s D5:s E5:s | C5:s E5:s G5:s F5:s E5:s F5:s D5:s E5:s C5:s D5:s E5:s D5:s C5:s D5:s B4:s C5:s |
      A4:s C5:s E5:s D5:s C5:s D5:s B4:s C5:s A4:s C5:s E5:s D5:s C5:s D5:s B4:s C5:s | A4:s C5:s E5:s D5:s C5:s D5:s B4:s C5:s A4:s B4:s C5:s B4:s A4:s B4:s G4:s A4:s |
      F4:s A4:s C5:s Bb4:s A4:s Bb4:s G4:s A4:s F4:s A4:s D5:s C5:s B4:s C5:s A4:s B4:s | G4:s B4:s D5:s C5:s B4:s C5:s A4:s B4:s G4:s B4:s E5:s D5:s C5:s D5:s B4:s C5:s |
      A4:s C5:s E5:s D5:s C5:s D5:s B4:s C5:s A4:s C5:s F5:s E5:s D5:s E5:s C5:s D5:s | B4:s D5:s F5:s E5:s D5:s E5:s C5:s D5:s B4:s D5:s G5:s F5:s E5:s F5:s D5:s E5:s |
      C5:s E5:s G5:s F5:s E5:s F5:s G5:s E5:s A5:s A4:s B4:s C5:s D5:s E5:s F5:s D5:s | G5:s G4:s A4:s B4:s C5:s D5:s E5:s C5:s F5:s F4:s G4:s A4:s B4:s C5:s D5:s B4:s |
      E5:s E4:s F4:s G4:s A4:s B4:s C5:s A4:s D5:s D4:s E4:s F4:s G4:s A4:s B4:s G4:s | C5:s C4:s D4:s E4:s F4:s A4:s B4:s C5:s D5:s D4:s E4:s F4:s G4:s B4:s C5:s D5:s |
      E5:s E4:s F4:s G4:s A4:s C5:s D5:s E5:s F5:s F4:s G4:s A4:s B4:s D5:s E5:s F5:s | G5:s G4:s A4:s B4:s C5:s E5:s F5:s G5:s A5:s A4:s B4:s C5:s D5:s F5:s G5:s A5:s |
      B5:s B4:s C5:s D5:s E5:s G5:s A5:s B5:s C6:s C5:s D5:s E5:s F5:s A5:s B5:s C6:s | D6:s D5:s E5:s F5:s G5:s G4:s G5:s F5:s E5:s C5:s D5:s E5:s F5:s F4:s F5:s E5:s |
      D5:s B4:s C5:s D5:s E5:s E4:s E5:s D5:s C5:s A4:s B4:s C5:s D5:s D4:s D5:s C5:s | B4:s G4:s A4:s B4:s C5:s D5:s E5:s C5:s F5:s D5:s E5:s F5:s G5:s G4:s A4:s B4:s |
      C5:s G5:s F#5:s G5:s E5:s G5:s D5:s G5:s C5:s E5:s D5:s E5:s C5:s E5:s B4:s E5:s | A4:s A5:s G#5:s A5:s F5:s A5:s E5:s A5:s D5:s F5:s E5:s F5:s D5:s F5:s C5:s F5:s |
      B4:s B5:s A#5:s B5:s G5:s B5:s F5:s B5:s E5:s G5:s F#5:s G5:s E5:s G5:s D5:s G5:s | C5:s E4:s F4:s G4:s A4:s D4:s E4:s F4:s G4:s G5:s E5:s C5:s B4:s G4:s F4:s D4:s |
      C4:s F4:s E4:s A4:s G4:s B4:s C5:s F5:s E5:s G5:s E5:s C5:s B4:s G4:s F4:s D4:s | C4:s F4:s E4:s A4:s G4:s B4:s C5:s F5:s E5:s G5:s E5:s C5:s B4:s G4:s F4:s D4:s |
      C4:s E4:s G4:s B4:s C5:s E5:s G5:s C6:s C5:h |
    `,
  },
  {
    slug: "mazas-op36-no1",
    title: "Étude spéciale No. 1 (Largo) from Op. 36",
    composer: "Jacques Féréol Mazas",
    genre: "etude",
    key: "G major",
    fifths: 1,
    time: [4, 4],
    bpm: 50,
    level: "Intermediate",
    source: "https://archive.org/details/violinstudiesop301maza",
    notes: `
      G3:w | B3:w | D4:h G4:h | B4:h E5:h |
      D5:h~ D5:e C#5:s D5:s E5:e B4:e | D5:h C5 r | D4:w | F#4:w |
      A4:h C5:h | F#5:h A5:h | C6:h~ C6:e B5:s A5:s D6:e C6:e | A#5:h B5 r |
      G4:w | B5:w | F#4:w | A5:w |
      G5 E5 B4 C#5 | E5:h D5 r | G3:w | Bb3:w |
      D4:h G4:h | Bb4:h Eb5:h | D5:h~ D5:e C#5:s D5:s Eb5:e Bb4:e | D5:h C5 r |
      F4:w | A4:w | C5:h Eb5:h | A5:h C6:h |
      Eb6:h~ Eb6:e D6:s C6:s F6:e Eb6:e | C#6:h D6 r | D6:w | G4:w |
      Bb5:w | E4:w | G5:h Bb3:h | E5:h G3:h |
      Bb3:h Db4:h | C4:h~ C4:e G3:e C4:e Bb3:e | A3:h. Bb3:e C4:e | Bb3:w |
      B3:h. C4:e D4:e | C4:w | C#4:h. D4:e E4:e | D4 F4 A4 D5 |
      F5:w | G#3:w | A3:h~ A3:e C#4:e E4:e A4:e | G#4:h~ G#4:e B4:e D5:e G#5:e |
      A5:h~ A5:e E5:e C#5:e A4:e | G#4:h~ G#4:e D4:e B3:e G#3:e | A3:h G4:h | F#4:h C5:h |
      B4:h F5:h | E5:h E6:h | D6:w | F#4:h~ F#4:s G4:s A4:s B4:s C5:s D5:s E5:s F#5:s |
      G5:w | G#5:w | A5:w | A#5:w |
      B5:h C6:h | C#6:h D6:h | D#6 E6 F#6 G6 | G6:w |
      D6:w | B5:w | G5 D5 B4 G4 | D4:w |
      F#4:w | G4:h F4:h | E4:h Eb4:h | D4:h F4:h |
      E4:h Eb4:h | D4:w~ | D4:h r:h |
    `,
  },
  {
    slug: "bach-badinerie",
    title: "Badinerie from Orchestral Suite No. 2",
    composer: "Johann Sebastian Bach, BWV 1067",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [2, 4],
    bpm: 88,
    pickup: 1,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      |: B5:e D6:s B5:s |
      F#5:e B5:s F#5:s D5:e F#5:s D5:s | B4:q F#4:s B4:s D5:s B4:s | C#5:s B4:s C#5:s B4:s A#4:s C#5:s E5:s C#5:s | D5:e B4:e B5:e D6:s B5:s |
      F#5:e B5:s F#5:s D5:e F#5:s D5:s | B4:q D5:e D5:e | D5:e D5:e B5:e D5:e | D5:e C#5:e F#5:e F#5:e |
      F#5:e F#5:e D6:e F#5:e | F#5:e E#5:e C#5:s F#5:s A5:s F#5:s | G#5:s F#5:s G#5:s F#5:s E#5:s G#5:s B5:s G#5:s | A5:s G#5:s A5:s G#5:s F#5:s A5:s F#5:s E#5:s |
      F#5:s B5:s F#5:s E#5:s F#5:s C#6:s F#5:s E#5:s | F#5:s D6:s F#5:s E#5:s F#5:s D6:s C#6:s B5:s | C#6:s A5:s G#5:s F#5:s A5:e G#5:e | F#5:q :|: F#5:e A5:s F#5:s |
      C#5:e F#5:s C#5:s A4:e C#5:s A4:s | F#4:q C5:e B4:e | E5:e D#5:s F#5:s A5:e G5:s F#5:s | G5:e E5:e G5:e B5:s G5:s |
      E5:e G5:s E5:s C#5:e E5:s C#5:s | A4:q~ A4:s D5:s F#5:s D5:s | E5:s D5:s E5:s D5:s C#5:s E5:s G5:s E5:s | F#5:s E5:s F#5:s E5:s D5:s F#5:s D5:s C#5:s |
      D5:s G5:s D5:s C#5:s D5:s A5:s D5:s C#5:s | D5:s B5:s D5:s C#5:s D5:s B5:s A5:s G5:s | A5:s F#5:s E5:s D5:s F#5:e E5:e | D5:q F#5:e F#5:e |
      F#5:e F#5:e D6:e F#5:e | F#5:e E5:e E5:e E5:e | E5:e E5:e C#6:e E5:e | E5:e D5:e B5:e D6:s B5:s |
      G5:q~ G5:e B5:t A5:t G5:t F#5:t | E5:q~ E5:e G5:t F#5:t E5:t D5:t | C5:s E5:s G5:s E5:s C5:s B4:s C5:s B4:s | A#4:e F#4:e G4:e F#4:e |
      B4:e A#4:s C#5:s E5:e D5:s C#5:s | D5:e B4:t C#5:t D5:t E5:t F#5:e D5:s F#5:s | B5:e F#5:e E5:s D5:s C#5:s D5:s | B4:q :|
    `,
  },
  {
    slug: "bach-suite-2-menuet",
    title: "Menuet from Orchestral Suite No. 2",
    composer: "Johann Sebastian Bach, BWV 1067",
    genre: "classical",
    key: "B minor",
    fifths: 2,
    time: [3, 4],
    bpm: 108,
    level: "Intermediate",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      |: B4:e C#5:e D5:e F#5:e B5:q | G5:h.~ | G5:q F#5:q E5:q | D5:q C#5:e D5:e B4:q |
      G5:e F#5:e E5:e A#5:e B5:e G5:e | F#5:e E5:e D5:e G#5:e A5:e F#5:e | E5:e D5:e C#5:e F#5:e D5:e B4:e | C#5:h. :|:
      F#4:e G#4:e A#4:e C#5:e F#5:q | D5:h. | A4:e B4:e C#5:e E5:e A5:q | F#5:h. |
      B4:e A4:e G4:e C#5:e D5:e B4:e | A4:e G4:e F#4:e C#5:e D5:e A4:e | G4:q F#4:q E4:q | D4:h. |
      F#5:e E5:e D#5:e B4:e A5:q | G5:h. | C#5:e D5:e E5:e A5:e G5:q | F#5:h. |
      A#4:e B4:e C#5:e E5:e D5:e B4:e | G4:e F#4:e E4:e D5:e C#5:e A#5:e | B5:q F#5:e E5:e D5:e C#5:e | B4:h. :|
    `,
  },
  {
    slug: "bach-suite-3-gavotte",
    title: "Gavotte I & II from Orchestral Suite No. 3",
    composer: "Johann Sebastian Bach, BWV 1068",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 120,
    pickup: 2,
    level: "Intermediate",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      |: A4:q A5:e F#5:e |
      G5:h A4:q G5:e E5:e | F#5:h A4:q E5:e C#5:e | D5:q C#5:e B4:e A4:e B4:e G4:q | F#4:q E4:e D4:e A4:q A5:e F#5:e |
      G5:h A4:q G5:e E5:e | F#5:h G#5:q B5:e G#5:e | A5:q G#5:e F#5:e E5:e F#5:e D5:q | C#5:q F#5:e D5:e E5:q D5:e C#5:e |
      B4:e C#5:e A4:q E4:q G#4:q | A4:h :|: E5:q E4:e G4:e |
      F#4:h D5:q F#4:e A4:e | G4:h C#5:q A#4:e C#5:e | B4:q C#5:e D5:e C#5:e B4:e G5:q | G5:q F#5:q F#4:q F#5:e D5:e |
      E5:h F#4:q E5:e C#5:e | D5:q B4:e D5:e C#5:e A#4:e B4:q | F#5:q G5:e F#5:e E5:e D5:e C#5:e D5:e | B4:h B4:q B5:e G5:e |
      A5:h B4:q A5:e F#5:e | G5:h C#5:q G5:e E5:e | F#5:q E5:e D5:e E5:e C#5:e D5:q | C#5:q B4:e A4:e A5:q A4:e C5:e |
      B4:h G5:q B4:e D5:e | C#5:q E5:e C#5:e A4:q G5:e E5:e | F#5:e E5:e D5:e E5:e A4:q C#5:q | D5:h :|: D5:e C#5:e D5:q |
      F#4:e E4:e F#4:q A4:e G4:e A4:q | D4:h D5:e E5:e F#5:e D5:e | E5:q E5:q E5:e F#5:e G5:e E5:e | F#5:q D5:q D5:e C#5:e D5:q |
      F#4:e E4:e F#4:q A4:e G4:e A4:q | D4:h F#5:e E5:e D5:e C#5:e | B4:q B4:q B4:e C#5:e D5:e B4:e | E5:q E4:q E5:e D5:e C#5:e B4:e |
      A4:q A4:q A4:e B4:e C#5:e A4:e | D5:q D4:q D5:e C#5:e D5:q | G#4:e F#4:e G#4:q B4:e A4:e B4:q | G#5:h B4:e A4:e B4:e D5:e |
      C#5:e B4:e C#5:e E5:e D#5:e C#5:e D#5:e F#5:e | B5:e A5:e G#5:e F#5:e E5:q A5:q | E5:q A5:q C#5:q B4:e C#5:e | A4:h :|: A4:e G#4:e A4:q |
      C#4:e B3:e C#4:q E4:e D4:e E4:q | A3:h G5:q F#5:q~ | F#5:q E5:h D5:q~ | D5:q C#5:q D5:e C#5:e D5:e F#5:e |
      F#5:e E5:e F#5:e B5:e B5:e G5:e A5:q | A5:h G5:e F#5:e E5:e G5:e | F#5:q B4:q C#5:q A#4:q | B4:h F#4:e E4:e F#4:e G4:e |
      A4:e G4:e A4:e B4:e C5:e B4:e C5:e D5:e | C5:e B4:e C5:e F#5:e C5:e B4:e C5:e A5:e | B4:e A4:e B4:e A5:e G5:e F#5:e E5:e D5:e | C#5:q A4:q F#5:e E5:e D5:e C#5:e |
      B4:q B4:q B4:e C#5:e D5:e B4:e | E5:e D5:e C#5:e B4:e A4:q D5:q | A4:q D5:q F#4:q E4:e F#4:e | D4:h :| A4:q A5:e F#5:e |
      G5:h A4:q G5:e E5:e | F#5:h A4:q E5:e C#5:e | D5:q C#5:e B4:e A4:e B4:e G4:q | F#4:q E4:e D4:e A4:q A5:e F#5:e |
      G5:h A4:q G5:e E5:e | F#5:h G#5:q B5:e G#5:e | A5:q G#5:e F#5:e E5:e F#5:e D5:q | C#5:q F#5:e D5:e E5:q D5:e C#5:e |
      B4:e C#5:e A4:q E4:q G#4:q | A4:h E5:q E4:e G4:e |
      F#4:h D5:q F#4:e A4:e | G4:h C#5:q A#4:e C#5:e | B4:q C#5:e D5:e C#5:e B4:e G5:q | G5:q F#5:q F#4:q F#5:e D5:e |
      E5:h F#4:q E5:e C#5:e | D5:q B4:e D5:e C#5:e A#4:e B4:q | F#5:q G5:e F#5:e E5:e D5:e C#5:e D5:e | B4:h B4:q B5:e G5:e |
      A5:h B4:q A5:e F#5:e | G5:h C#5:q G5:e E5:e | F#5:q E5:e D5:e E5:e C#5:e D5:q | C#5:q B4:e A4:e A5:q A4:e C5:e |
      B4:h G5:q B4:e D5:e | C#5:q E5:e C#5:e A4:q G5:e E5:e | F#5:e E5:e D5:e E5:e A4:q C#5:q | D5:h
    `,
  },
  {
    slug: "bach-suite-3-bourree",
    title: "Bourrée from Orchestral Suite No. 3",
    composer: "Johann Sebastian Bach, BWV 1068",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [2, 2],
    bpm: 132,
    pickup: 1,
    level: "Intermediate",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      |: F#4:e G4:e |
      A4:q D5:q A4:q G4:q | F#4:q D5:q F#4:q E4:q | D4:q F#4:e E4:e F#4:q G#4:q | A4:e G#4:e A4:e B4:e A4:e G4:e F#4:e E4:e |
      F#4:q F#5:q B4:q A4:q | G#4:q B5:q E5:q D5:q | C#5:e B4:e C#5:e D5:e C#5:e B4:e A4:e G#4:e | A4:h. :|: C#5:e D5:e |
      E5:q A5:q E5:q D5:q | C#5:q A5:q C#5:q B4:q | A4:q D5:q G5:q F#5:e E5:e | F#5:e G5:e F#5:e E5:e D5:e E5:e F#5:e D5:e |
      B4:e F#5:e G5:h F#5:q | G4:e D#5:e E5:h F#5:q | B4:e F#5:e G5:h F#5:q | E4:e D#5:e E5:h A#4:e B4:e |
      C#5:q E5:q G5:q F#5:q | F#4:q C#5:q E5:q D5:q | B5:q F#5:e E5:e D5:q C#5:q | B4:h. F#4:e G4:e |
      A4:q D5:q F#4:q E4:q | D4:q A5:q C5:q B4:q | C5:q F#5:e G5:e A5:q C5:q | B4:e A4:e G4:e A4:e B4:e D5:e C#5:e E5:e |
      D5:e C#5:e B4:e C#5:e D5:e F#5:e E5:e G5:e | F#5:e E5:e D5:e E5:e F#5:e A5:e G5:e B5:e | A5:q G#5:e A5:e B5:q D5:q | C#5:e D5:e C#5:e B4:e A4:e B4:e C#5:e A4:e |
      F#4:e C#5:e D5:h F#5:q | B5:e C#5:e D5:h C#5:e B4:e | C#5:e A4:e A5:q D5:q E5:e C#5:e | D5:h. :|
    `,
  },
  {
    slug: "bach-sonata-1-presto",
    title: "Presto from Sonata No. 1",
    composer: "Johann Sebastian Bach, Sonata No. 1 for solo violin, BWV 1001",
    genre: "classical",
    key: "G minor",
    fifths: -1,
    time: [3, 8],
    bpm: 72,
    level: "Advanced",
    source: "https://archive.org/details/bach-gesellschaft-ausgabe",
    notes: `
      |: G5:s Bb5:s G5:s D5:s G5:s D5:s | Bb4:s D5:s Bb4:s G4:s Bb4:s G4:s | D4:s G4:s D4:s Bb3:s D4:s Bb3:s | G3:s Bb3:s D4:s G4:s Bb4:s D5:s | G5:s D5:s C5:s Bb4:s A4:s G4:s |
      F#4:s D4:s F#4:s A4:s D5:s F#5:s | A5:s Eb5:s D5:s C5:s Bb4:s A4:s | G4:s D4:s G4:s Bb4:s D5:s G5:s | Bb5:s G5:s Eb5:s C5:s Eb5:s G5:s | A5:s F5:s D5:s Bb4:s D5:s F5:s | G5:s Eb5:s C5:s A4:s C5:s Eb5:s |
      D4:s G5:s F#5:s G5:s A5:s C5:s | G4:s C5:s Bb4:s C5:s D5:s F4:s | C4:s F5:s E5:s F5:s G5:s Bb4:s | F4:s Bb4:s A4:s Bb4:s C5:s Eb4:s | Bb3:s Eb5:s D5:s Eb5:s F5:s Ab4:s | Eb4:s Bb3:s Eb4:s G4:s Eb4:s G4:s |
      C5:s G4:s C5:s Eb5:s C5:s Eb5:s | F4:s C4:s F4:s A4:s F4:s A4:s | D5:s A4:s D5:s F5:s D5:s F5:s | G4:s D4:s G4:s Bb4:s G4:s Bb4:s | Eb5:s Bb4:s Eb5:s G5:s Eb5:s G5:s | A4:s F4:s A4:s C5:s A4:s C5:s |
      F5:s C5:s F5:s A5:s F5:s A5:s | Bb4:s C5:s D5:s Bb5:s A5:s Bb5:s | C5:s D5:s Eb5:s Bb5:s A5:s Bb5:s | D5:s Eb5:s F5:s Bb5:s A5:s Bb5:s | Eb5:s F5:s G5:s Bb5:s A5:s Bb5:s | A4:s C5:s Eb5:s G5:s F5:s Eb5:s |
      D5:s Bb4:s Eb5:s Bb4:s F5:s Ab4:s | G4:s A4:s Bb4:s D4:s C4:s A4:s | Bb3:s D4:s C4:s Bb3:s A3:s G3:s | A3:s G4:s F#4:s E4:s D4:s C5:s | Bb4:s A4:s G4:s F5:s E5:s D5:s | C#5:s Bb5:s A5:s G5:s F5:s E5:s |
      F5:s D5:s G5:s D5:s A5:s C5:s | Bb4:s A5:s G5:s F5:s E5:s D5:s | E5:s C5:s F5:s C5:s G5:s Bb4:s | A4:s G5:s F5:s E5:s D5:s C#5:s | D5:s Bb4:s E5:s Bb4:s F5:s A4:s | G4:s F5:s E5:s D5:s C#5:s B4:s |
      C#5:s A4:s D5:s A4:s E5:s G4:s | F4:s D5:s Bb4:s G4:s E4:s C5:s | D4:s Bb4:s G4:s E4:s C4:s A4:s | Bb3:s G4:s E4:s C#4:s A3:s F4:s | G3:s F4:s E4:s D4:s C#4:s B3:s | A3:s D4:s C#4:s E4:s D4:s F4:s |
      A3:s E4:s D4:s F4:s E4:s G4:s | A3:s F4:s E4:s G4:s F4:s A4:s | Bb3:s G4:s F#4:s A4:s G4:s Bb4:s | C#4:s Bb4:s A4:s G4:s F4:s E4:s | F4:s D4:s F4:s A4:s D5:s F5:s | A5:s D5:s A4:e C#5:e | D5:q. :|:
      D4:s A3:s D4:s F#4:s D4:s F#4:s | A4:s F#4:s A4:s D5:s A4:s D5:s | F#5:s D5:s F#5:s A5:s F#5:s A5:s | D6:s A5:s F#5:s D5:s A4:s F#4:s | D4:s E4:s F#4:s G4:s A4:s Bb4:s | C5:s Eb5:s C5:s A4:s C5:s A4:s |
      F#4:s D4:s F#4:s A4:s D5:s C5:s | Bb4:s D5:s Bb4:s G4:s D4:s Bb3:s | G3:s A3:s Bb3:s C4:s D4:s Eb4:s | F4:s Ab4:s F4:s D4:s F4:s D4:s | B3:s G3:s B3:s D4:s G4:s F4:s | Eb4:s C4:s Eb4:s G4:s C5:s D5:s |
      Eb5:s C5:s Ab4:s F4:s Ab4:s C5:s | D5:s Bb4:s G4:s Eb4:s G4:s Bb4:s | C5:s Ab4:s F4:s D4:s F4:s Ab4:s | G3:s C5:s B4:s C5:s D5:s F4:s | C4:s F5:s Eb5:s F5:s G5:s Bb4:s | F4:s Bb4:s Ab4:s Bb4:s C5:s Eb4:s |
      Bb3:s Eb5:s D5:s Eb5:s F5:s Ab4:s | Eb4:s Ab4:s G4:s Ab4:s Bb4:s Db4:s | Ab3:s C4:s F4:s Ab4:s G4:s F4:s | B3:s D4:s F4:s Ab4:s G4:s F4:s | C4:s E4:s F4:s Ab4:s G4:s F4:s | D4:s F4:s B4:s C5:s D5:s F4:s |
      Eb4:s G4:s C5:s D5:s Eb5:s C5:s | Ab5:s G5:s F5:s Eb5:s D5:s C5:s | G5:s D5:s Eb5:s C5:s G4:s B4:s | C4:s F4:s Eb4:s D4:s C4:s Bb3:s | A3:s C4:s F4:s C4:s F4:s A4:s | F4:s A4:s C5:s A4:s C5:s Eb5:s |
      C5:s Eb5:s A5:s G5:s F5:s Eb5:s | D5:s C5:s Bb4:s C5:s D5:s E5:s | F#5:s A5:s C6:s A5:s F#5:s A5:s | F#5:s C5:s F#5:s C5:s A4:s C5:s | A4:s F#4:s A4:s F#4:s D4:s C5:s | Bb4:s G4:s Bb4:s G4:s E4:s D5:s | C5:s A4:s C5:s A4:s F#4:s Eb5:s |
      D5:s Bb4:s D5:s Bb4:s G4:s F5:s | Eb5:s C5:s Eb5:s C5:s A4:s G5:s | F#5:s D5:s E5:s F#5:s G5:s A5:s | Bb5:s D5:s G5:s Bb5:s C5:s Eb5:s | A5:s F5:s D5:s Bb4:s D5:s F5:s | G5:s Bb4:s Eb5:s G5:s A4:s C5:s | F5:s D5:s Bb4:s G4:s Bb4:s D5:s |
      Eb5:s G4:s C5:s Eb5:s F4:s A4:s | D5:s Bb4:s G4:s E4:s G4:s Bb4:s | C5:s A4:s Bb4:s G4:s F#4:s A4:s | D4:s E4:s F#4:s G4:s A4:s Bb4:s | C5:s Eb5:s D5:s G5:s F#5:s Bb5:s | A5:s G5:s F#5:s E5:s D5:s C5:s | Bb4:s Eb5:s D5:s Bb4:s C5:s A4:s |
      F4:s D5:s C5:s A4:s Bb4:s G4:s | Eb4:s C5:s Bb4:s G4:s A4:s F#4:s | D4:s Bb4:s A4:s F#4:s G4:s Eb4:s | C4:s A4:s G4:s E4:s F#4:s D4:s | Bb3:s D5:s C5:s Bb4:s A4:s G4:s | Eb5:s D5:s C5:s Bb5:s A5:s G5:s |
      F#5:s G5:s A5:s D5:s Eb5:s C5:s | F4:s B4:s D5:s Ab4:s G4:s F4:s | E4:s G4:s C5:s E5:s G5:s Bb4:s | Eb4:s A4:s C5:s G4:s F4:s Eb4:s | D4:s F4:s Bb4:s D5:s F5:s Ab4:s | G4:s Eb5:s Bb4:s G4:s Eb4:s D4:s |
      C4:s Eb5:s C5:s Bb4:s A4:s G4:s | F#4:s D5:s A4:s F#4:s D4:s C4:s | Bb3:s D5:s Bb4:s A4:s G4:s F4:s | E4:s C4:s G4:s Bb3:s A3:s G4:s | F#4:s D4:s A4:s C4:s Bb3:s A4:s | G4:s Eb4:s Bb4:s D4:s C4:s Bb4:s |
      A4:s F4:s C5:s Eb4:s D4:s C5:s | Bb4:s G4:s D5:s F4:s E4:s D5:s | C5:s A4:s Eb5:s G4:s F#4:s Eb5:s | D5:s Bb4:s G5:s Bb4:s A4:s C5:s | Bb4:s G4:s F#4:s A4:s D4:s C4:s | Bb3:s G4:s F#4:s A4:s G4:s Bb4:s |
      C4:s A4:s G4:s Bb4:s A4:s C5:s | D4:s Bb4:s A4:s C5:s Bb4:s D5:s | Eb4:s C5:s B4:s D5:s C5:s Eb5:s | F#4:s Eb5:s D5:s C5:s Bb4:s A4:s | Bb4:s D5:s G5:s Bb5:s G5:s D5:s | Bb4:s G4:s D4:e F#5:e | G5:q. :|
    `,
  },
  {
    slug: "vivaldi-concerto-a-minor-op3-no8-allegro",
    part: "Solo violin 1",
    title: "Concerto in A minor for two violins, Op. 3 No. 8, 1st movement (Allegro), violin 1",
    composer: "Antonio Vivaldi, RV 522",
    genre: "classical",
    key: "A minor",
    fifths: 0,
    time: [4, 4],
    bpm: 80,
    level: "Advanced",
    source: "https://archive.org/details/lestroarmonicoop00viva_0/page/n35/mode/1up",
    notes: `
      A5:q G#5:q A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s | E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s | E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s | E5:e E4:e r:e E5:e E5:s F5:s E5:e r:e E5:e |
      E5:s F5:s E5:e r:e E5:e E5:s F5:s E5:e r:e E5:e | F5:s G5:s F5:s G5:s F5:s G5:s F5:s G5:s F5:e D5:e B4:e G4:e | E5:s F5:s E5:s F5:s E5:s F5:s E5:s F5:s E5:e C5:e A4:e F4:e | D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:e B4:e G#4:e E4:e |
      C5:e A4:e r:e E5:e E5:e D5:e G#5:e D5:e | B5:e D5:e F5:e D5:e E5:e D5:e F5:e D5:e | G#5:e D5:e B5:e D5:e E5:e D5:e B5:e D5:e | E5:e D5:e F5:e D5:e G#5:e E5:e A5:e C5:e |
      B4:e A5:e B4:e G#5:e A5:q r:e E5:e | F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e | E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e | B3:e A4:e B3:e G#4:e A4:e. B4:s C5:e. D5:s |
      E5:e A4:e A4:e E5:e F5:e F5:e F5:e E5:s D5:s | E5:e A4:e A4:e E5:e F5:e F5:e F5:e E5:s D5:s | E5:e A4:e r:e E5:e F5:s E5:s F5:e r:s D5:s G5:s F5:s | E5:s D5:s E5:e r:s C5:s F5:s E5:s D5:s C5:s D5:e r:s B4:s E5:s D5:s |
      C5:s B4:s A4:s B4:s C5:s D5:s E5:s D5:s C5:s B4:s A4:s B4:s C5:s D5:s E5:s D5:s | C5:s B4:s A4:s B4:s C5:s D5:s E5:s D5:s C5:e A4:e r:e E5:e | F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e | E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
      B3:e A4:e B3:e G#4:e A4:e. G#4:s A4:e. B4:s | C5:q. C5:e D5:e D5:e D5:e C5:s B4:s | C5:q. C5:e D5:e D5:e D5:e C5:s B4:s | C5:q r:e C5:e D5:q r:e D5:e |
      G4:q r:e C5:e F4:q r:e B4:e | E4:e. E5:s A5:s C5:s A5:s C5:s D5:s C5:s B4:s D5:s G5:s B4:s G5:s B4:s | C5:s B4:s A4:s C5:s F5:s A4:s F5:s A4:s B4:s A4:s G4:s B4:s E5:s G4:s E5:s G4:s | A4:s G4:s F4:s A4:s D5:s E5:s D5:s C5:s B4:s A4:s G4:s D5:s G5:s A5:s G5:s F5:s |
      E5:s D5:s C5:s G4:s C5:s D5:s C5:s B4:s A4:s G4:s F4:s A4:s D5:s E5:s D5:s C5:s | B4:s A4:s G4:s B4:s C5:s E4:s C5:s E4:s F4:s C5:s F4:s C5:s G4:s C5:s G4:s C5:s | A4:s C5:s A4:s C5:s E4:s C5:s E4:s C5:s F4:s C5:s F4:s C5:s G4:s C5:s G4:s C5:s | A4:s C5:s A4:s C5:s E4:s C5:s E4:s C5:s F4:s C5:s F4:s C5:s G4:s B4:s G4:s B4:s |
      C5:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s | C5:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s | G5:e C5:e r:e G5:e A5:s B5:s A5:s B5:s A5:s B5:s A5:s B5:s | A5:e F5:e D5:e B4:e G5:s A5:s G5:s A5:s G5:s A5:s G5:s A5:s |
      G5:e E5:e C5:e A4:e F5:s G5:s F5:s G5:s F5:s G5:s F5:s G5:s | F5:e D5:e B4:e G4:e E5:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s | G5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s | A5:e A4:e r:e A5:e A5:s C6:s C6:s F#5:s F#5:s A5:s A5:s D#5:s |
      D#5:s F#5:s F#5:s A4:s A4:s C5:s C5:s F#4:s F#4:s A4:s A4:s D#4:s D#4:s F#4:s F#4:s B3:s | B3:q r:e F#5:e G5:e F#5:s E5:s D#5:e. E5:s | E5:q r:e E5:e F5:e E5:s D5:s C#5:e. D5:s | D5:e D5:e D5:s E5:s D5:e r:e E5:e E5:s F5:s E5:e |
      r:e F5:e F5:s G5:s F5:e r:e G5:e G5:s A5:s G5:e | A5:q~ A5:s G5:s A5:s Bb5:s G5:q~ G5:s F5:s G5:s A5:s | F5:e E5:s D5:s C#5:e. D5:s D5:e D5:e F5:e A5:e | D6:q C#6:q D6:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
      A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s | A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s | A5:s A5:s E5:s A5:s C#5:s A5:s E5:s A5:s C#5:s A5:s E5:s A5:s C#5:s A5:s E5:s A5:s | D5:s A5:s F5:s A5:s D5:s A5:s F5:s A5:s D5:s A5:s F5:s A5:s D5:s A5:s F5:s A5:s |
      D5:s Bb5:s F5:s Bb5:s D5:s Bb5:s F5:s Bb5:s D5:s Bb5:s F5:s Bb5:s D5:s Bb5:s F5:s Bb5:s | C5:s Bb5:s E5:s Bb5:s C5:s Bb5:s E5:s Bb5:s C5:s Bb5:s E5:s Bb5:s C5:s Bb5:s E5:s Bb5:s | C5:s A5:s F5:s A5:s C5:s A5:s F5:s A5:s C5:s A5:s F5:s A5:s C5:s A5:s F5:s A5:s | Bb4:s A5:s F5:s A5:s Bb4:s A5:s F5:s A5:s Bb4:s A5:s F5:s A5:s Bb4:s A5:s F5:s A5:s |
      Bb4:s G5:s D5:s G5:s Bb4:s G5:s D5:s G5:s Bb4:s G5:s D5:s G5:s Bb4:s G5:s D5:s G5:s | C#5:e A4:e r:e E5:e E5:e D5:e G#5:e D5:e | B5:e D5:e F5:e D5:e E5:e D5:e B5:e D5:e | E5:e D5:e B5:e D5:e G#5:e E5:e A5:e C5:e |
      B4:e A5:e B4:e G#5:e A4:e. B4:s C5:e. D5:s | E5:e A4:e A4:e E5:e F5:e F5:e F5:e E5:s D5:s | E5:e A4:e A4:e E5:e F5:e F5:e F5:e E5:s D5:s | E5:s A4:s B4:s C5:s D5:s E5:s F#5:s G#5:s A5:q G#5:q |
      A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s E5:e E4:e E4:e F#4:s G#4:s | A4:e A4:s B4:s C5:e C5:s D5:s E5:e E4:e E4:e F#4:s G#4:s | A4:e A4:s B4:s C5:e C5:s D5:s E5:s B4:s B4:s E5:s E5:s B4:s B4:s E5:s | E5:s B4:s B4:s E5:s E5:s B4:s B4:s E5:s E5:s C5:s C5:s E5:s E5:s C5:s C5:s E5:s |
      E5:s C5:s C5:s E5:s E5:s C5:s C5:s E5:s F5:s C5:s C5:s F5:s F5:s C5:s C5:s F5:s | F5:s C5:s C5:s F5:s F5:s C5:s C5:s F5:s F5:s B4:s B4:s F5:s F5:s B4:s B4:s F5:s | F5:s B4:s B4:s F5:s F5:s B4:s B4:s F5:s E5:s B4:s B4:s E5:s E5:s B4:s B4:s E5:s | E5:s B4:s B4:s E5:s E5:s B4:s B4:s E5:s E5:s A4:s A4:s E5:s E5:s A4:s A4:s E5:s |
      E5:s A4:s A4:s E5:s E5:s A4:s A4:s E5:s D5:s A4:s A4:s D5:s D5:s A4:s A4:s D5:s | D5:s A4:s A4:s D5:s D5:s A4:s A4:s D5:s G#4:e E4:e r:e E5:e | E5:s F5:s E5:e r:e E5:e E5:s F5:s E5:e r:e E5:e | E5:s F5:s E5:e r:e E5:e F5:s G5:s F5:s G5:s F5:s G5:s F5:s G5:s |
      F5:e D5:e B4:e G4:e E5:s F5:s E5:s F5:s E5:s F5:s E5:s F5:s | E5:e C5:e A4:e F4:e D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s | D5:e B4:e G#4:e E4:e C5:e A4:e r:e E5:e | F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
      E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e | B3:e A4:e B3:e G#4:e A3:e A4:e A4:s B4:s A4:e | r:e B4:e B4:s C5:s B4:e r:e C5:e C5:s D5:s C5:e | r:e D5:e D5:s E5:s D5:e E5:q~ E5:s D5:s E5:s F5:s |
      D5:q~ D5:s C5:s D5:s E5:s C5:e B4:s A4:s G#4:e. A4:s | A4:q r:e E5:e F5:e Bb4:e F5:e Bb4:e | E5:e Bb4:e E5:e Bb4:e E5:e A4:e E5:e A4:e | G#4:e E4:e A4:e C4:e B3:e A4:e B3:e G#4:e |
      A4:w |
    `,
    accompaniment: [
      {
        name: "Solo violin 2",
        instrument: "violin",
        notes: `
          A5:q G#5:q A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s |
          E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s |
          E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s |
          E5:e E4:e r:e B4:e C5:s D5:s C5:e r:e C5:e |
          B4:q r:e B4:e C5:s D5:s C5:e r:e C5:e |
          D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:e F5:e D5:e B4:e |
          C5:s D5:s C5:s D5:s C5:s D5:s C5:s D5:s C5:e E5:e C5:e A4:e |
          B4:s C5:s B4:s C5:s B4:s C5:s B4:s C5:s B4:e D5:e B4:e G#4:e |
          A4:e C5:s D5:s E5:e C5:e D5:h~ |
          D5:h~ D5:h~ |
          D5:h~ D5:h~ |
          D5:h~ D5:q C5:e A5:e |
          A5:e F5:e E5:e. D5:s C5:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:e. G#4:s A4:e. B4:s |
          C5:q. C5:e D5:e D5:e D5:e C5:s B4:s |
          C5:q. C5:e D5:e D5:e D5:e C5:s B4:s |
          C5:q r:e C5:e D5:s C5:s D5:e r:e D5:e |
          G4:q r:e C5:e F4:q r:e B4:e |
          E4:q r:e B4:e E4:q r:e B4:e |
          E4:q r:e B4:e E4:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:e. B4:s C5:e. D5:s |
          E5:q. E5:e F5:e F5:e F5:e E5:s D5:s |
          E5:e A4:e A4:e E5:e F5:e F5:e F5:e E5:s D5:s |
          E5:e A4:e r:e E5:e F5:s E5:s D5:s E5:s F5:s A5:s G5:s F5:s |
          E5:s D5:s C5:s D5:s E5:s G5:s F5:s E5:s D5:s C5:s B4:s C5:s D5:s F5:s E5:s D5:s |
          C5:s B4:s A4:e r:q r:h |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
          C5:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
          G5:e C5:e r:e E5:e F5:s G5:s F5:s G5:s F5:s G5:s F5:s G5:s |
          F5:e A5:e F5:e D5:e E5:s F5:s E5:s F5:s E5:s F5:s E5:s F5:s |
          E5:e G5:e E5:e C5:e D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
          D5:e F5:e D5:e B4:e C5:q r:q |
          E5:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s E5:e E4:e r:e E5:e |
          E5:s D5:s C5:s B4:s A4:s G4:s F#4:s E4:s D#5:q r:s C6:s C6:s F#5:s |
          F#5:s A5:s A5:s D#5:s D#5:s F#5:s F#5:s A4:s A4:s C5:s C5:s F#4:s F#4:s A4:s A4:s D#4:s |
          D#4:q r:e B5:e B5:e A5:s G5:s F#5:e B5:e |
          G5:q r:e A5:e A5:e G5:s F5:s E5:e A5:e |
          F5:s A4:s D5:s A4:s D5:s A4:s D5:s A4:s C#5:s A4:s C#5:s A4:s C#5:s A4:s C#5:s A4:s |
          D5:s A4:s D5:s A4:s D5:s A4:s D5:s A4:s E5:s A4:s E5:s A4:s E5:s A4:s E5:s A4:s |
          F5:s A4:s F5:s A4:s F5:s A4:s F5:s A4:s E5:s A4:s E5:s A4:s E5:s A4:s E5:s A4:s |
          D5:s E4:s F4:s G4:s A4:s G4:s F4:s E4:s D4:e D5:e F5:e A5:e |
          D6:q C#6:q D6:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
          A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s |
          A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s |
          A5:q r:q r:h |
          r:e A5:e A5:e Bb5:s A5:s r:e F5:e F5:e G5:s F5:s |
          r:e D5:e D5:e E5:s D5:s r:e Bb4:e Bb4:e C5:s Bb4:s |
          r:e G5:e G5:e A5:s G5:s r:e E5:e E5:e F5:s E5:s |
          r:e C5:e C5:e D5:s C5:s r:e A4:e A4:e Bb4:s A4:s |
          r:e A5:e A5:e Bb5:s A5:s r:e F5:e F5:e G5:s F5:s |
          r:e D5:e D5:e E5:s D5:s r:e Bb4:e Bb4:e C5:s Bb4:s |
          A4:e C#5:s D5:s E5:e C#5:e D5:h~ |
          D5:h~ D5:h~ |
          D5:h~ D5:q C5:e A5:e |
          A5:e F5:e E5:s D5:s C5:s B4:s A4:e. G#4:s A4:e. B4:s |
          C5:q r:e C5:e D5:e D5:e D5:e C5:s B4:s |
          C5:q r:e C5:e D5:e D5:e D5:e C5:s B4:s |
          C5:s A4:s B4:s C5:s D5:s E5:s F#5:s G#5:s A5:q G#5:q |
          A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s E5:e E4:e E4:e F#4:s G#4:s |
          A4:e A4:s B4:s C5:e C5:s D5:s E5:e E4:e E4:e F#4:s G#4:s |
          A4:e A4:s B4:s C5:e C5:s D5:s E5:e B5:e B5:s C6:s B5:e |
          r:e G#5:e G#5:s A5:s G#5:e r:e E5:e E5:s F5:s E5:e |
          r:e C5:e C5:s D5:s C5:e r:e A5:e A5:s B5:s A5:e |
          r:e F5:e F5:s G5:s F5:e r:e D5:e D5:s E5:s D5:e |
          r:e B4:e B4:s C5:s B4:e r:e G5:e G5:s A5:s G5:e |
          r:e E5:e E5:s F5:s E5:e r:e C5:e C5:s D5:s C5:e |
          r:e A4:e A4:s B4:s A4:e r:e F5:e F5:s G5:s F5:e |
          r:e D5:e D5:s E5:s D5:e B4:q r:e B4:e |
          C5:s D5:s C5:e r:e C5:e B4:q r:e B4:e |
          C5:s D5:s C5:e r:e C5:e D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
          D5:e F5:e D5:e B4:e C5:s D5:s C5:s D5:s C5:s D5:s C5:s D5:s |
          C5:e E5:e C5:e A4:e B4:s C5:s B4:s C5:s B4:s C5:s B4:s C5:s |
          B4:e D5:e B4:e G#4:e A4:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:s E4:s A4:s E4:s A4:s E4:s A4:s E4:s |
          G#4:s E4:s G#4:s E4:s G#4:s E4:s G#4:s E4:s A4:s E4:s A4:s E4:s A4:s E4:s A4:s E4:s |
          B4:s E4:s B4:s E4:s B4:s E4:s B4:s E4:s C5:s E4:s C5:s E4:s C5:s E4:s C5:s E4:s |
          B4:s E4:s B4:s E4:s B4:s E4:s B4:s E4:s A4:s A3:s C4:s D4:s E4:s D4:s C4:s B3:s |
          A3:q r:e E5:e F5:e Bb4:e F5:e Bb4:e |
          E5:e Bb4:e E5:e Bb4:e E5:e A4:e E5:e A4:e |
          G#4:e E4:e A4:e C4:e B3:e A4:e B3:e G#4:e |
          A4:w |
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          A5:q G#5:q A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s |
          E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s |
          E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s |
          E5:e E5:e E5:s F5:s E5:e r:e E5:e E5:s F5:s E5:e |
          r:e E5:e E5:s F5:s E5:e r:e E5:e E5:s F5:s E5:e |
          F5:s G5:s F5:s G5:s F5:s G5:s F5:s G5:s F5:e D5:e B4:e G4:e |
          E5:s F5:s E5:s F5:s E5:s F5:s E5:s F5:s E5:e C5:e A4:e F4:e |
          D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:e B4:e G#4:e E4:e |
          C5:e A4:e r:e E5:e E5:e D5:e G#5:e D5:e |
          B5:e D5:e F5:e D5:e E5:e D5:e F5:e D5:e |
          G#5:e D5:e B5:e D5:e E5:e D5:e B5:e D5:e |
          E5:e D5:e F5:e D5:e G#5:e E5:e A5:e C5:e |
          B4:e A5:e B4:e G#5:e A5:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e C5:e D5:s C5:s D5:e r:e D5:e |
          G4:q r:e C5:e F4:q r:e B4:e |
          E4:q r:e B4:e E4:q r:e B4:e |
          E4:q r:e B4:e E4:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e C5:e D5:q r:e D5:e |
          G4:q r:e C5:e F4:q r:e B4:e |
          E4:q r:q r:h |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
          C5:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
          G5:e C5:e r:q r:h |
          A5:e F5:e D5:e B4:e G5:q r:q |
          G5:e E5:e C5:e A4:e F5:q r:q |
          F5:e D5:e B4:e G4:e E5:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s |
          G5:s F5:s E5:s D5:s C5:s B4:s A4:s G4:s A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s |
          A5:e A4:e r:e A5:e A5:s C6:s C6:s F#5:s F#5:s A5:s A5:s D#5:s |
          D#5:s F#5:s F#5:s A4:s A4:s C5:s C5:s F#4:s F#4:s A4:s A4:s D#4:s D#4:s F#4:s F#4:s B3:s |
          B3:q r:e F#5:e G5:e F#5:s E5:s D#5:e. E5:s |
          E5:q r:e E5:e F5:e E5:s D5:s C#5:e. D5:s |
          D5:q r:q r:h |
          r:w |
          r:w |
          r:h r:e D5:e F5:e A5:e |
          D6:q C#6:q D6:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
          A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s |
          A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s |
          A5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e |
          F5:e F5:e F5:e F5:e F5:e F5:e F5:e F5:e |
          F5:e F5:e F5:e F5:e F5:e F5:e F5:e F5:e |
          G5:e G5:e G5:e G5:e G5:e G5:e G5:e G5:e |
          A5:e A5:e A5:e A5:e A5:e A5:e A5:e A5:e |
          F5:e F5:e F5:e F5:e F5:e F5:e F5:e F5:e |
          D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e |
          C#5:q r:e E5:e E5:e D5:e G#5:e D5:e |
          B5:e D5:e F5:e D5:e E5:e D5:e B5:e D5:e |
          E5:e D5:e B5:e D5:e G#5:e E5:e A5:e C5:e |
          B4:e A5:e B4:e G#5:e A4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:s A4:s B4:s C5:s D5:s E5:s F#5:s G#5:s A5:q G#5:q |
          A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s E5:e E4:e E4:e F#4:s G#4:s |
          A4:e A4:s B4:s C5:e C5:s D5:s E5:e E4:e E4:e F#4:s G#4:s |
          A4:e A4:s B4:s C5:e C5:s D5:s E5:q r:q |
          E5:q r:q E5:q r:q |
          E5:q r:q F5:q r:q |
          F5:q r:q F5:q r:q |
          F5:q r:q E5:q r:q |
          E5:q r:q E5:q r:q |
          E5:q r:q D5:q r:q |
          D5:q r:q E5:e E5:e E5:s F5:s E5:e |
          r:e E5:e E5:s F5:s E5:e r:e E5:e E5:s F5:s E5:e |
          r:e E5:e E5:s F5:s E5:e F5:s G5:s F5:s G5:s F5:s G5:s F5:s G5:s |
          F5:e D5:e B4:e G4:e E5:s F5:s E5:s F5:s E5:s F5:s E5:s F5:s |
          E5:e C5:e A4:e F4:e D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
          D5:e B4:e G#4:e E4:e C5:e A4:e r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A3:q r:q |
          r:w |
          r:w |
          r:w |
          r:q r:e E5:e F5:e Bb4:e F5:e Bb4:e |
          E5:e Bb4:e E5:e Bb4:e E5:e A4:e E5:e A4:e |
          G#4:e E4:e A4:e C4:e B3:e A4:e B3:e G#4:e |
          A4:w |
        `,
      },
      {
        name: "Violin 4",
        instrument: "violin",
        notes: `
          A5:q G#5:q A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s |
          E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s |
          E5:e E4:e E4:e F#4:s G#4:s A4:e A4:s B4:s C5:e C5:s D5:s |
          E5:e B4:e B4:q r:e C5:e C5:s D5:s C5:e |
          r:e B4:e B4:q r:e C5:e C5:s D5:s C5:e |
          D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s D5:e F5:e D5:e B4:e |
          C5:s D5:s C5:s D5:s C5:s D5:s C5:s D5:s C5:e E5:e C5:e A4:e |
          B4:s C5:s B4:s C5:s B4:s C5:s B4:s C5:s B4:e D5:e B4:e G#4:e |
          A4:e C5:s D5:s E5:e C5:e D5:h~ |
          D5:h~ D5:h~ |
          D5:h~ D5:h~ |
          D5:h~ D5:q C5:e A5:e |
          A5:e F5:e E5:e. D5:s C5:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:e A3:e A3:e A3:e D4:q r:e B3:e |
          C4:q r:e A3:e B3:q r:e G#3:e |
          A3:q r:e G#3:e A3:q r:e G#3:e |
          A3:q r:e G#3:e A3:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:e A3:e A3:e A3:e D4:q r:e B3:e |
          C4:q r:e A3:e B3:q r:e G#3:e |
          A3:q r:q r:h |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
          C5:s G5:s C5:s G5:s C5:s G5:s C5:s G5:s C5:s A5:s C5:s A5:s C5:s A5:s C5:s A5:s |
          G5:e C5:e r:q r:h |
          F5:e A5:e F5:e D5:e E5:q r:q |
          E5:e G5:e E5:e C5:e D5:q r:q |
          D5:e F5:e D5:e B4:e C5:q r:q |
          E5:s D5:s C5:s B4:s A4:s G4:s F4:s E4:s E5:e E4:e r:e E5:e |
          E5:s D5:s C5:s B4:s A4:s G4:s F#4:s E4:s D#5:q r:s C6:s C6:s F#5:s |
          F#5:s A5:s A5:s D#5:s D#5:s F#5:s F#5:s A4:s A4:s C5:s C5:s F#4:s F#4:s A4:s A4:s D#4:s |
          D#4:q r:e B5:e B5:e A5:s G5:s F#5:e B5:e |
          G5:q r:e A5:e A5:e G5:s F5:s E5:e A5:e |
          F5:q r:q r:h |
          r:w |
          r:w |
          r:h r:e D5:e F5:e A5:e |
          D6:q C#6:q D6:s C6:s Bb5:s A5:s G5:s F5:s E5:s D5:s |
          A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s |
          A5:e A4:e A4:e B4:s C#5:s D5:e D5:s E5:s F5:e F5:s G5:s |
          A5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e C#5:e |
          D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e |
          D5:e D5:e D5:e D5:e D5:e D5:e D5:e D5:e |
          E5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e |
          C5:e C5:e C5:e C5:e C5:e C5:e C5:e C5:e |
          Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e |
          Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e Bb4:e |
          E4:e C#5:s D5:s E5:e C#5:e D5:h~ |
          D5:h~ D5:h~ |
          D5:h~ D5:q C5:e A5:e |
          A5:e F5:e E5:s D5:s C5:s B4:s A4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:s A4:s B4:s C5:s D5:s E5:s F#5:s G#5:s A5:q G#5:q |
          A5:s G5:s F5:s E5:s D5:s C5:s B4:s A4:s E5:e E4:e E4:e F#4:s G#4:s |
          A4:e A4:s B4:s C5:e C5:s D5:s E5:e E4:e E4:e F#4:s G#4:s |
          A4:e A4:s B4:s C5:e C5:s D5:s E5:q r:q |
          B4:q r:q C5:q r:q |
          C5:q r:q C5:q r:q |
          C5:q r:q B4:q r:q |
          B4:q r:q B4:q r:q |
          B4:q r:q A4:q r:q |
          A4:q r:q A4:q r:q |
          A4:q r:q G#4:e B4:e B4:q |
          r:e C5:e C5:s D5:s C5:e r:e B4:e B4:q |
          r:e C5:e C5:s D5:s C5:e D5:s E5:s D5:s E5:s D5:s E5:s D5:s E5:s |
          D5:e F5:e D5:e B4:e C5:s D5:s C5:s D5:s C5:s D5:s C5:s D5:s |
          C5:e E5:e C5:e A4:e B4:s C5:s B4:s C5:s B4:s C5:s B4:s C5:s |
          B4:e D5:e B4:e G#4:e A4:q r:e E5:e |
          F5:e Bb4:e F5:e Bb4:e E5:e Bb4:e E5:e Bb4:e |
          E5:e A4:e E5:e A4:e G#4:e E4:e A4:e C4:e |
          B3:e A4:e B3:e G#4:e A3:q r:q |
          r:w |
          r:w |
          r:w |
          r:q r:e E5:e F5:e Bb4:e F5:e Bb4:e |
          E5:e Bb4:e E5:e Bb4:e E5:e A4:e E5:e A4:e |
          G#4:e E4:e A4:e C4:e B3:e A4:e B3:e G#4:e |
          A4:w |
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          C5:q B4:q C5:q r:e C5:e |
          B4:e. A4:s G#4:e A4:s B4:s E4:q. E4:e |
          B4:e. A4:s G#4:e A4:s B4:s E4:q. E4:e |
          B4:e G#4:s A4:s B4:e G#4:e E4:q r:e A4:e |
          B4:e G#4:s A4:s B4:e G#4:e E4:q r:e A4:e |
          A4:h B4:h |
          G4:h A4:h |
          F#4:h G#4:h |
          E4:q r:e E4:e B4:h~ |
          B4:h~ B4:h~ |
          B4:h~ B4:h~ |
          B4:h~ B4:q E4:q |
          F4:e D4:e B3:e E4:e E4:e C5:s B4:s A4:e C5:e |
          Bb4:q D4:q A4:h |
          A4:q. F4:e B3:q E3:q |
          F3:q E3:q E3:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:e A3:e A3:e A3:e D4:q r:e B3:e |
          C4:q r:e A3:e B3:q r:e G#3:e |
          A3:q r:e G#3:e A3:q r:e G#3:e |
          A3:q r:e G#3:e A3:e C5:s B4:s A4:e C5:e |
          Bb4:q D4:q A4:h |
          A4:q. F4:e B3:q E3:q |
          F3:q E3:q E3:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:e A3:e A3:e A3:e D4:q r:e B3:e |
          C4:q r:e A3:e B3:q r:e G#3:e |
          A3:q r:q r:h |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          E4:e F4:e G4:e E4:e A3:e B3:e C4:e A3:e |
          E4:e F4:e G4:e E4:e A3:e B3:e C4:e A3:e |
          E4:e E4:s F4:s G4:e E4:e C4:q r:q |
          D4:q D4:q B3:q r:q |
          C4:q C4:q A3:q r:q |
          B3:q B3:q G3:q r:e G4:e |
          G4:q r:e G4:e C5:s B4:s A4:s G4:s F4:s E4:s D4:s C4:s |
          E4:q r:e E4:e F#4:e B4:e B3:q |
          r:e B4:e B3:q r:e B4:e B3:q |
          F#4:q r:e F#4:e B3:q B3:q |
          B3:q r:e E4:e A3:q A3:q |
          A3:q r:q r:h |
          r:w |
          r:w |
          r:h F4:q r:q |
          F4:q E4:q F4:q r:e F4:e |
          E4:e. D4:s C#4:e D4:s E4:s A3:e F4:s G4:s A4:e F4:e |
          E4:e. D4:s C#4:e D4:s E4:s A3:e F4:s G4:s A4:e F4:e |
          E4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e |
          D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e |
          Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e Bb3:e |
          C4:e C4:e C4:e C4:e C4:e C4:e C4:e C4:e |
          F4:e F4:e F4:e F4:e F4:e F4:e F4:e F4:e |
          D4:e D4:e D4:e D4:e D4:e D4:e D4:e D4:e |
          G3:e G3:e G3:e G3:e G3:e G3:e G3:e G3:e |
          A3:q r:e E4:e B4:h~ |
          B4:h~ B4:h~ |
          B4:h~ B4:q E4:q |
          F4:e D4:e B3:e E4:e C4:q r:q |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:e A4:e D4:q r:e D4:e |
          A4:q r:q C5:q B4:q |
          C5:q r:e C5:e B4:e. A4:s G#4:e A4:s B4:s |
          E4:q. E4:e B4:e. A4:s G#4:e A4:s B4:s |
          E4:q. E4:e E4:e G#4:e G#4:e G#4:e |
          G#4:e E4:e E4:e E4:e A4:e A3:e A3:e A3:e |
          A4:e A3:e A3:e A3:e A4:e A3:e A3:e A3:e |
          A4:e A3:e A3:e A3:e G4:e G3:e G3:e G3:e |
          G4:e G3:e G3:e G3:e G4:e G3:e G3:e G3:e |
          G4:e G3:e G3:e G3:e F4:e F3:e F3:e F3:e |
          F4:e F3:e F3:e F3:e F4:e F3:e F3:e F3:e |
          F4:e F3:e F3:e F3:e E4:e G#4:s A4:s B4:e G#4:e |
          E4:q r:e A4:e B4:e G#4:s A4:s B4:e G#4:e |
          E4:q r:e A4:e A4:h |
          B4:h G4:h |
          A4:h F#4:h |
          G#4:h E4:e C5:s B4:s A4:e C5:e |
          Bb4:q D4:q A4:h |
          A4:q. F4:e B3:q E3:q |
          F3:q E3:q E3:q r:q |
          r:w |
          r:w |
          r:w |
          E4:e C5:s B4:s A4:e C5:e Bb4:q D4:q |
          A4:h A4:q. F4:e |
          B3:q r:e E4:e F4:e D4:e B3:e E4:e |
          C4:w |
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          A2:q E3:q A2:q r:e A3:e |
          G#3:e. F#3:s E3:e D3:e C3:e. B2:s A2:e A3:e |
          G#3:e. F#3:s E3:e D3:e C3:e. B2:s A2:e A3:e |
          G#3:e E3:s G#3:s G#3:e E3:e A3:e A3:s B3:s C4:e A3:e |
          G#3:e E3:s G#3:s G#3:e E3:e A3:e A3:s B3:s C4:e A3:e |
          D4:q D3:q G3:q G2:q |
          C4:q C3:q F3:q F2:q |
          B3:q B2:q E3:q E2:q |
          A3:e A3:s B3:s C4:e A3:e G#3:h~ |
          G#3:h~ G#3:h~ |
          G#3:h~ G#3:h~ |
          G#3:h E3:q r:e A3:e |
          D3:q E3:q A2:e A3:s B3:s C4:e A3:e |
          D3:h C#3:h |
          C3:q. D3:e E3:e D3:e C3:e A2:e |
          D3:e B2:e E3:e E2:e A2:q r:q |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:h A2:e A3:s B3:s C4:e A3:e |
          D3:h C#3:h |
          C3:q. D3:e E3:e D3:e C3:e A2:e |
          D3:e B2:e E3:e E2:e A2:q r:q |
          r:w |
          r:w |
          r:w |
          r:w |
          A3:e A2:e r:e A3:e B3:e B2:e r:e B3:e |
          A3:e A2:e r:e A3:e G3:e G2:e r:e G3:e |
          F3:e F2:e r:e F3:e G3:e A3:e B3:e G3:e |
          C3:e D3:e E3:e C3:e F3:e E3:e F#3:e D3:e |
          G3:q C4:e C4:e D4:e D4:e E4:e E4:e |
          F4:e F4:e C4:e C4:e D4:e D4:e E4:e E4:e |
          F4:e F4:e C4:e C4:e D4:e D4:e G3:e G3:e |
          C3:e D3:e E3:e C3:e F3:e G3:e A3:e F3:e |
          C3:e D3:e E3:e C3:e F3:e G3:e A3:e F3:e |
          C3:e C3:s D3:s E3:e C3:e F3:q r:q |
          B2:q B3:q E3:q r:q |
          A2:q A3:q D3:q r:q |
          G2:q G3:q C4:s B3:s A3:s G3:s F3:s E3:s D3:s C3:s |
          C4:e C3:e r:e C4:e C4:e C3:e r:e C4:e |
          C4:s B3:s A3:s G3:s F#3:s E3:s D#3:s C#3:s B2:q r:e B3:e |
          B2:q r:e B3:e B2:q r:e B3:e |
          B2:q r:e D#3:e E3:q B3:q |
          E3:q r:e C#3:e D3:q A3:q |
          D3:q r:q r:h |
          r:w |
          r:w |
          r:h D3:q r:q |
          D3:q A3:q D3:q r:e D4:e |
          C#4:e. B3:s A3:e G3:e F3:e. E3:s D3:e D4:e |
          C#4:e. B3:s A3:e G3:e F3:e. E3:s D3:e D4:e |
          C#4:q r:q r:h |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          A2:e A3:s B3:s C#4:e A3:e G#3:h~ |
          G#3:h~ G#3:h~ |
          G#3:h E3:q r:e A3:e |
          D3:q E3:q A3:q r:q |
          r:w |
          r:w |
          A2:q r:q A2:q E3:q |
          A2:q r:e A3:e G#3:e. F#3:s E3:e D3:e |
          C3:e. B2:s A2:e A3:e G#3:e. F#3:s E3:e D3:e |
          C3:e. B2:s A2:e A3:e G#3:q r:q |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:w |
          r:h E3:e E3:s F#3:s G#3:e E3:e |
          A3:e A3:s B3:s C4:e A3:e G#3:e E3:s F#3:s G#3:e E3:e |
          A3:e A3:s B3:s C4:e A3:e D4:q D3:q |
          G3:q G2:q C4:q C3:q |
          F3:q F2:q B3:q B2:q |
          E3:q E2:q A2:e A3:s B3:s C4:e A3:e |
          D3:h C#3:h |
          C3:q. D3:e E3:e D3:e C3:e A2:e |
          D3:e B2:e E3:e E2:e A2:q r:q |
          r:w |
          r:w |
          r:w |
          A2:e A3:s B3:s C4:e A3:e D3:h |
          C#3:h C3:q. D3:e |
          E3:e D3:e C3:e A2:e D3:e B2:e E3:e E2:e |
          A2:w |
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-d-major-op3-no9-allegro",
    part: "Violin 1",
    title: "Concerto in D major, Op. 3 No. 9, 1st movement (Allegro)",
    composer: "Antonio Vivaldi, RV 230",
    genre: "classical",
    key: "D major",
    fifths: 2,
    time: [4, 4],
    bpm: 80,
    pickup: 0.25,
    level: "Advanced",
    source: "https://archive.org/details/lestroarmonicoop00viva_0/page/n39/mode/1up",
    notes: `
      F#5:s | F#5:q. r:s F#5:s F#5:e A5:s G5:s A5:e A5:e | D5:q. r:s D5:s D5:e F#5:s E5:s F#5:e F#5:e | B4:q. r:s B4:s B4:e D5:s C#5:s D5:e D5:e |
      C#5:q r:e A5:e E5:s D5:s E5:s G5:s F#5:s E5:s F#5:s A5:s | G5:s F#5:s G5:s A5:s G5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s F#5:s A5:s G5:s F#5:s | E5:e A4:e r:e A5:e F#5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:e A5:s G5:s A5:e A5:e |
      E5:e A5:s G5:s A5:e A5:e F#5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s | A4:e D5:e A4:e C#5:e D5:e F#5:s E5:s D5:e E5:e | F#5:s G5:s F#5:s E5:s D5:e E5:e F#5:e G5:e A5:e G5:s F#5:s | E5:e A4:e r:s A5:s G5:s A5:s F#5:s G5:s E5:s F#5:s D5:s G5:s F#5:s G5:s |
      E5:s F#5:s D5:s E5:s C#5:s F#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s B4:s E5:s D5:s E5:s | C#5:s D5:s B4:s C#5:s A4:s E5:s D5:s E5:s F#5:s G#5:s E5:s F#5:s G#5:s A5:s F#5:s G#5:s | A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s B5:s | A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s B5:s A5:s G#5:s A5:s B5:s G#5:s A5:s B5:s G#5:s |
      A5:q r:s A5:s G5:s F#5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:e A4:e r:s E5:s F#5:s E5:s D5:s C#5:s B4:s C#5:s D5:s E5:s D5:s E5:s | D5:s C#5:s B4:s C#5:s D5:s E5:s D5:s E5:s D5:s C#5:s B4:s C#5:s D5:s F#5:s E5:s D5:s |
      C#5:s D5:s C#5:s B4:s A4:s A5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s A5:s G5:s A5:s | G5:s F#5:s E5:s F#5:s G5:s B5:s A5:s G5:s F#5:s E5:s D5:s E5:s F#5:s G5:s F#5:s G5:s | F#5:s E5:s D5:s E5:s F#5:s A5:s G5:s F#5:s E5:s D5:s C#5:s D5:s E5:s F#5:s E5:s F#5:s | E5:s D5:s C#5:s D5:s E5:s G5:s F#5:s E5:s D5:s F#5:s E5:s F#5:s C#5:s F#5:s E5:s F#5:s |
      D5:s F#5:s E5:s F#5:s C#5:s F#5:s E5:s F#5:s D5:e B4:e F#5:e F#5:e | F#5:e G5:s F#5:s E5:e E5:e E5:e F#5:s E5:s D5:e D5:e | D5:s F#5:s E5:s D5:s C#5:q B4:q F#5:e F#5:e | F#5:s A5:s G5:s F#5:s E5:e E5:e E5:s G5:s F#5:s E5:s D5:e B5:s A5:s |
      G5:s F#5:s E5:s D5:s C#5:e. B4:s B4:s F#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s | B4:s B4:s C#5:s D5:s B4:s B4:s C#5:s D#5:s E5:s G5:s F#5:s G5:s E5:s F#5:s D5:s E5:s | C#5:s C#5:s D5:s E5:s C#5:s C#5:s D5:s E5:s F#5:s A5:s G5:s A5:s F#5:s G5:s E5:s F#5:s | D5:s D5:s E5:s F#5:s D5:s D5:s E5:s F#5:s G5:s A5:s B5:s A5:s G5:s A5:s F#5:s G5:s |
      E5:s F#5:s G5:s F#5:s E5:s F#5:s D5:s E5:s C#5:s D5:s E5:s D5:s C#5:s D5:s B4:s C#5:s | A4:q r:s A5:s G5:s F#5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:e A4:e A5:e A5:e A5:e G5:s F#5:s G5:e G5:e |
      G5:e F#5:s E5:s F#5:e F#5:e F#5:e E5:s D5:s E5:e E5:e | E5:e D5:s C#5:s D5:e D5:e D5:q C#5:q | D5:e A5:s G5:s A5:e A5:e E5:e A5:s G5:s A5:e A5:e | F#5:e A5:s G5:s A5:e A5:e E5:e A5:s G5:s A5:e A5:e |
      F#5:s G5:s F#5:s E5:s D5:e F#5:e E5:s D5:s E5:s G5:s F#5:s E5:s F#5:s A5:s | G5:s F#5:s G5:s A5:s G5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s F#5:s A5:s G5:s F#5:s | E5:s D5:s C#5:s E5:s F#5:s E5:s D5:s F#5:s E5:s D5:s C#5:s E5:s F#5:s E5:s D5:s F#5:s | E5:s D5:s C#5:s E5:s D5:s C#5:s B4:s D5:s C#5:s B4:s A4:s C#5:s D5:s C#5:s B4:s D5:s |
      C#5:s B4:s A4:s C#5:s D5:s C#5:s B4:s D5:s E5:s D5:s C#5:s E5:s F#5:s E5:s D5:s F#5:s | G5:s F#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s A5:s G5:s A5:s B5:s A5:s G5:s A5:s B5:s | A5:s G5:s A5:s B5:s A5:s G5:s A5:s B5:s A5:s G5:s A5:s B5:s A5:s G5:s A5:s B5:s | A5:e G5:s F#5:s E5:s D5:s C#5:s B4:s C#5:e A4:e F#5:e F#5:e |
      E5:e E5:s D5:s E5:e E5:e D5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s | A4:e D5:e A4:e C#5:e D5:h |
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          D5:s | D5:q. r:s D5:s D5:q C#5:q | B4:q. r:s D5:s D5:q D5:q | D5:q. r:s D5:s B4:q A4:q | A4:q r:e C#5:e C#5:q A4:q | B4:q C#5:q D5:s C#5:s D5:s E5:s D5:s F#5:s E5:s D5:s | C#5:q r:e C#5:e D5:q r:q | C#5:q r:q D5:q r:q | C#5:q r:q D5:q r:e E5:e | C#5:e A4:e E4:e A4:e F#4:q r:q | r:w | r:w | r:w | r:w | r:w | r:w | E5:q r:s F#5:s E5:s D5:s C#5:s B4:s A4:s C#5:s D5:s E5:s D5:s E5:s | C#5:s B4:s A4:s C#5:s D5:s E5:s D5:s E5:s C#5:s B4:s A4:s C#5:s D5:s E5:s D5:s E5:s | C#5:q r:s C#5:s D5:s C#5:s B4:s A4:s G#4:s A4:s B4:s C#5:s B4:s C#5:s | B4:s A4:s G#4:s A4:s B4:s C#5:s B4:s C#5:s B4:s A4:s G#4:s A4:s B4:s D5:s C#5:s B4:s | A4:q r:q r:h | r:w | r:w | r:w | r:h r:q D5:e D5:e | D5:e E5:s D5:s C#5:e C#5:e C#5:e D5:s C#5:s B4:e B4:e | B4:q A#4:q B4:q r:q | r:w | r:w | r:w | r:w | r:w | r:w | E5:q r:s F#5:s E5:s D5:s C#5:s B4:s A4:s C#5:s D5:s E5:s D5:s E5:s | C#5:s B4:s A4:s C#5:s D5:s E5:s D5:s E5:s C#5:s B4:s A4:s C#5:s D5:s E5:s D5:s E5:s | C#5:q r:e C#5:e B4:q. B4:e | A4:q. A4:e G4:q. G4:e | F#4:q. F#4:e E4:q. E4:e | F#4:q r:q C#5:q r:q | D5:q r:q C#5:q r:q | D5:q r:e D5:e C#5:q A4:q | B4:q C#5:q D5:s C#5:s D5:s E5:s D5:s F#5:s E5:s D5:s | C#5:q r:q r:h | r:w | r:w | r:w | r:w | r:h r:q D5:e D5:e | D5:e C#5:s B4:s C#5:e C#5:e D5:q r:q | C#5:q r:q D5:q r:q | C#5:q r:q D5:q r:e E5:e | C#5:e A4:e E4:e A4:e F#4:h |
        `,
      },
      {
        name: "Violin 3",
        instrument: "violin",
        notes: `
          F#5:s | F#5:q. r:s F#5:s F#5:e A5:s G5:s A5:e A5:e | D5:q. r:s D5:s D5:e F#5:s E5:s F#5:e F#5:e | B4:q. r:s B4:s B4:e D5:s C#5:s D5:e D5:e | C#5:q r:e A5:e E5:s D5:s E5:s G5:s F#5:s E5:s F#5:s A5:s | G5:s F#5:s G5:s A5:s G5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s F#5:s A5:s G5:s F#5:s | E5:e A4:e r:e A5:e F#5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s | A4:e D5:e A4:e C#5:e D5:q r:q | r:w | r:w | r:w | r:w | r:w | r:w | A5:q r:s A5:s G5:s F#5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:e A4:e r:s E5:s F#5:s E5:s D5:s C#5:s B4:s C#5:s D5:s E5:s D5:s E5:s | D5:s C#5:s B4:s C#5:s D5:s E5:s D5:s E5:s D5:s C#5:s B4:s C#5:s D5:s F#5:s E5:s D5:s | C#5:s D5:s C#5:s B4:s A4:q r:h | r:w | r:w | r:w | r:h r:q F#5:e F#5:e | F#5:e G5:s F#5:s E5:e E5:e E5:e F#5:s E5:s D5:e D5:e | D5:s F#5:s E5:s D5:s C#5:q B4:q r:q | r:w | r:w | r:w | r:w | r:w | r:w | A5:q r:s A5:s G5:s F#5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s E5:s D5:s C#5:s E5:s F#5:s G5:s F#5:s G5:s | E5:e A4:e A5:e A5:e A5:e G5:s F#5:s G5:e G5:e | G5:e F#5:s E5:s F#5:e F#5:e F#5:e E5:s D5:s E5:e E5:e | E5:e D5:s C#5:s D5:e D5:e D5:q C#5:q | D5:q r:q E5:q r:q | F#5:q r:q E5:q r:q | F#5:q r:e F#5:e E5:s D5:s E5:s G5:s F#5:s E5:s F#5:s A5:s | G5:s F#5:s G5:s A5:s G5:s B5:s A5:s G5:s F#5:s E5:s F#5:s G5:s F#5:s A5:s G5:s F#5:s | E5:q r:q r:h | r:w | r:w | r:w | r:w | r:h r:q F#5:e F#5:e | E5:e E5:s D5:s E5:e E5:e D5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:e A5:s G5:s A5:e A5:e | E5:e A5:s G5:s A5:e A5:e F#5:s A5:s G5:s F#5:s E5:s D5:s C#5:s B4:s | A4:e D5:e A4:e C#5:e D5:h |
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          A4:s | A4:q. r:s A4:s A4:q C#5:q | F#4:q. r:s F#4:s F#4:q A4:q | D4:q. r:s D4:s D4:q F#4:q | E4:q r:q A4:q F#4:q | D4:e G4:e E4:e A4:e A4:q. A4:e | A4:q r:e A4:e A4:q r:q | A4:q r:q A4:q r:q | A4:q r:q A4:q B4:q | E4:e F#4:e E4:q D4:q r:q | r:w | r:w | r:w | r:w | r:w | r:w | C#5:q r:q A4:e A4:e A4:e A4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:e C#4:s D4:s E4:e E4:e G#4:e G#4:e G#4:e G#4:e | G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e G#4:e | E4:q r:q r:h | r:w | r:w | r:w | r:h r:q F#4:e F#4:e | E4:q. F#4:e F#4:q. F#4:e | G4:e E4:e F#4:q F#4:q r:q | r:w | r:w | r:w | r:w | r:w | r:w | C#5:q r:q A4:e A4:e A4:e A4:e | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | A4:q r:e E4:e F#4:q E4:q~ | E4:q D4:h D4:q~ | D4:q B3:h A3:q | A3:q r:q A3:q r:q | A3:q r:q A3:q r:q | A3:q r:e A4:e A4:q F#4:q | D4:e G4:e E4:e A4:e A4:q. A4:e | A4:q r:q r:h | r:w | r:w | r:w | r:w | r:h r:q A4:e A4:e | A4:e A4:e A4:e A4:e A4:q r:q | A4:q r:q A4:q r:q | A4:q r:q A4:q B4:q | E4:e F#4:e E4:q D4:h |
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          D4:s | D4:q. r:s D4:s D4:q A3:q | B3:q. r:s B3:s B3:q F#3:q | G3:q. r:s G3:s G3:q D3:q | A3:q r:q C#3:q D3:q | G2:q A2:q D3:q. D3:e | A2:e A2:s B2:s C#3:e A2:e D3:q r:q | A3:q r:q D3:q r:q | A3:q r:q D3:q G3:q | A3:e F#3:s G3:s A3:e A2:e D3:q r:e A2:e | D3:q r:e C#3:e D3:e E3:e F#3:e D3:e | A3:e B3:e C#4:e A3:e D4:q B3:q | C#4:q A3:q B3:q G#3:q | A3:q r:e A3:e D3:q E3:q | A3:q G#3:q F#3:q E3:q | D3:q C#3:q D3:q E3:q | A2:s A3:s B3:s C#4:s D4:e D3:e A3:e A3:e D3:e D3:e | A3:e A3:e D3:e D3:e A3:e A3:e D3:e D3:e | A3:e A2:s B2:s C#3:e A2:e E3:e E3:e E3:e E3:e | E3:e E3:e E3:e E3:e E3:e E3:e E3:e E3:e | A3:e B3:e C#4:e D4:e E4:e C#4:e E4:e C#4:e | E4:e C#4:e E4:e C#4:e D4:e B3:e D4:e B3:e | D4:e B3:e D4:e B3:e C#4:e A#3:e C#4:e A#3:e | C#4:e A#3:e C#4:e A#3:e B3:e B2:e A#2:e A#3:e | B3:e B2:e A#2:e A#3:e B3:e B2:s C#3:s D3:e B2:e | C#3:q. A#2:e B2:e C#3:e D3:e B2:e | E3:e C#3:e F#3:e F#2:e B2:q D3:q | G3:q C#3:q F#3:q B2:e D3:e | E3:q F#3:q B2:q r:q | B2:e B3:e A3:e A2:e G2:q r:q | A2:e A3:e A3:e A2:e D3:q r:q | B2:e B3:e B3:e B2:e E3:q. D3:e | C#3:q. B2:e A2:q r:q | A2:s A3:s B3:s C#4:s D4:e D3:e A3:e A3:e D3:e D3:e | A3:e A3:e D3:e D3:e A3:e A3:e D3:e D3:e | A3:q r:e A2:e D3:q E3:q | C#3:q D3:q B2:q C#3:q | A2:q B2:q G2:q A2:q | D3:q r:q A2:q r:q | D3:q r:q A2:q r:q | D3:q r:e D3:e A2:q D3:q | G2:q A2:q D3:q. D3:e | A2:w~ | A2:w~ | A2:w~ | A2:w~ | A2:w~ | A2:h~ A2:q D3:e D3:e | A3:e A3:e A2:e A2:e D3:q r:q | A3:q r:q D3:q r:q | A3:q r:q D3:q G3:q | A3:e F#3:s G3:s A3:e A2:e D3:h |
        `,
      },
    ],
  },
  {
    slug: "vivaldi-concerto-e-major-op3-no12-allegro",
    part: "Violin 1",
    title: "Concerto in E major, Op. 3 No. 12, 1st movement (Allegro)",
    composer: "Antonio Vivaldi, RV 265",
    genre: "classical",
    key: "E major",
    fifths: 4,
    time: [4, 4],
    bpm: 80,
    level: "Advanced",
    source: "https://archive.org/details/lestroarmonicoop00viva_0/page/n49/mode/1up",
    notes: `
      E5:q r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e A5:s G#5:s F#5:e E5:e | D#5:e B4:e r:s B4:s D#5:s E5:s F#5:e F#5:e F#5:e F#5:e |
      D#5:e B4:e r:s B4:s D#5:s E5:s F#5:e F#5:e F#5:e F#5:e | D#5:e B4:e r:s B4:s D#5:s F#5:s B5:s B4:s D#5:s F#5:s B5:s B4:s D#5:s F#5:s | B5:e A#5:s G#5:s F#5:e E5:e D#5:e B5:e F#4:e A#5:e | B4:q r:s B4:s D#5:s F#5:s B5:e B5:e B5:e B5:e |
      B5:e A5:s G#5:s A5:s B4:s D#5:s F#5:s A5:e A5:e A5:e A5:e | A5:e G#5:s F#5:s G#5:s B4:s E5:s F#5:s G#5:e G#5:e G#5:e G#5:e | G#5:e F#5:s E5:s F#5:s B4:s D#5:s E5:s F#5:e F#5:e F#5:e F#5:e | F#5:e E5:s D#5:s E5:s B4:s C#5:s D#5:s E5:e F#5:s G#5:s F#5:e E5:e |
      D#5:s B4:s D#5:s B4:s D#5:s B4:s D#5:s B4:s F#5:s B4:s D#5:s B4:s D#5:s B4:s D#5:s B4:s | A5:s B4:s D#5:s B4:s D#5:s B4:s D#5:s B4:s F#5:s B4:s D#5:s B4:s D#5:s B4:s D#5:s B4:s | G#5:e F#5:s E5:s A5:e G#5:s F#5:s B5:e D#5:e E5:e G#4:e | A4:e E5:e B3:e D#5:e E5:q r:s E5:s G#5:s A5:s |
      B5:e B5:e B5:e B5:e G#5:e E5:e r:s E5:s G#5:s A5:s | B5:e B5:e B5:e B5:e G#5:e E5:e r:s B5:s C#6:s B5:s | E6:s B5:s C#6:s B5:s E6:s B5:s C#6:s B5:s E6:s B5:s C#6:s B5:s E6:s D#6:s C#6:s B5:s | C#6:q r:s F#5:s G#5:s F#5:s B5:s F#5:s G#5:s F#5:s B5:s F#5:s G#5:s F#5:s |
      B5:s F#5:s G#5:s F#5:s B5:s A5:s G#5:s F#5:s G#5:q r:s B4:s C#5:s B4:s | E5:s B4:s C#5:s B4:s E5:s B4:s C#5:s B4:s E5:s B4:s C#5:s B4:s E5:s D#5:s C#5:s B4:s | C#5:q r:s C#5:s D#5:s C#5:s F#5:s C#5:s D#5:s C#5:s F#5:s C#5:s D#5:s C#5:s | F#5:s C#5:s D#5:s C#5:s F#5:s E5:s D#5:s C#5:s D#5:q r:s D#5:s E5:s D#5:s |
      G#5:s D#5:s E5:s D#5:s G#5:s D#5:s E5:s D#5:s G#5:s D#5:s E5:s D#5:s G#5:s F#5:s E5:s D#5:s | E5:s C#5:s B#4:s C#5:s E5:s C#5:s B#4:s C#5:s G#4:s C#5:s B#4:s C#5:s E5:s C#5:s B#4:s C#5:s | A4:s C#5:s B#4:s C#5:s E5:s C#5:s B#4:s C#5:s G#4:s C#5:s B#4:s C#5:s E5:s C#5:s B#4:s C#5:s | F#4:s C#5:s B#4:s C#5:s E5:s C#5:s B#4:s C#5:s D5:s C#5:s D5:s F#5:s F#5:s G#5:s A5:s F#5:s |
      D5:s C#5:s D5:s F#5:s F#5:s G#5:s A5:s F#5:s D5:s C#5:s D5:s F#5:s F#5:s G#5:s A5:s F#5:s | D5:s C#5:s D5:s D5:s D5:s C#5:s B#4:s C#5:s B#4:s C#5:s D#5:s C#5:s B#4:s A#4:s G#4:s F#4:s | E4:e C#5:e G#4:e B#4:e C#5:q r:s C#5:s E5:s F#5:s | G#5:e G#5:e G#5:e G#5:e E5:e C#5:e r:s C#5:s E5:s F#5:s |
      G#5:e G#5:e G#5:e G#5:e E5:e C#5:e r:q | E5:q r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e A5:s G#5:s F#5:e E5:e |
      D#5:e B4:e r:s B4:s D#5:s E5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s | F#5:s E5:s D#5:s C#5:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s | F#5:s E5:s D#5:s C#5:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s | F#5:e B4:e r:s D#5:s E5:s F#5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s |
      G#5:s F#5:s E5:s D#5:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s | G#5:s F#5:s E5:s D#5:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s | G#5:e C#5:e r:s E5:s F#5:s G#5:s A5:e D#5:e D#5:s F#5:s G#5:s A5:s | B5:e E5:e E5:e B5:e C#6:e A5:e D#6:e B5:e |
      E6:e E5:e r:s E5:s G#5:s E5:s A5:s A4:s C#5:s A4:s E5:s E4:s G#4:s E4:s | A4:s A3:s C#4:s A3:s E4:s G#4:s F#4:s E4:s A4:s C#5:s B4:s A4:s E5:s G#5:s F#5:s E5:s | A5:s C#5:s E4:s C#5:s A5:s G5:s F#5:s E5:s F#5:s A4:s D4:s A4:s F#5:s E5:s D5:s C#5:s | B4:s A4:s G#4:s B4:s E5:s D5:s C#5:s B4:s C#5:s E4:s A3:s E4:s C#5:s B4:s A4:s G#4:s |
      F#4:s D#4:s B3:s D#4:s A4:s C#5:s B4:s A4:s G#4:s F#4:s E4:s B4:s E5:s B4:s C#5:s D5:s | E5:s A#4:s F#4:s A#4:s E5:s G#5:s F#5:s E5:s D#5:s C#5:s B4:s D#5:s F#5:s A5:s B5:s A5:s | D#5:s A5:s C#5:s A5:s B4:s A5:s C#5:s A5:s D#5:s A5:s C#5:s A5:s B4:s A5:s C#5:s A5:s | D#5:s A5:s C#5:s A5:s B4:s A5:s C#5:s A5:s D#5:s A5:s C#5:s A5:s D#5:s A5:s B4:s A5:s |
      E4:s E5:s D#5:s E5:s B4:s E5:s A4:s E5:s G#4:s E5:s F#4:s E5:s E4:s E5:s F#4:s E5:s | G#4:s E5:s F#4:s E5:s E4:s E5:s F#4:s E5:s G#4:s E5:s F#4:s E5:s E4:s E5:s F#4:s E5:s | G#4:s E5:s F#4:s E5:s G#4:s E5:s E4:s E5:s A4:s A5:s G#5:s A5:s E5:s A5:s D5:s A5:s | C#5:s A5:s B4:s A5:s A4:s A5:s B4:s A5:s C#5:s A5:s B4:s A5:s A4:s A5:s B4:s A5:s |
      C#5:s A5:s B4:s A5:s A4:s A5:s B4:s A5:s C#5:s A5:s B4:s A5:s C#5:s A5:s A4:s A5:s | F#5:e E5:e F#5:e E5:e F#5:e E5:e F#5:e E5:e | D5:s A4:s D5:s F#5:s A5:s A4:s D5:s F#5:s A5:s A4:s D5:s F#5:s A5:s F#5:s G5:s E5:s | D#5:s B5:s C#5:s B5:s B4:s B5:s C#5:s B5:s B5:e B5:e B5:e B5:e |
      B5:e B5:e B5:e B5:e B5:e B5:e B5:e B5:e | G#5:e F#5:e G#5:e A5:e G#5:e F#5:e G#5:e A5:e | G5:e F#5:e G5:e A5:e G5:e F#5:e G5:e E5:e | E5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e |
      E5:e E5:e E5:e E5:e E5:e E5:e E5:e E5:e | D#5:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s A#5:s B5:s D#5:s C#5:s D#5:s B5:s D#5:s C#5:s D#5:s | B5:s C#5:s B4:s C#5:s B5:s C#5:s B4:s C#5:s A#5:s C#5:s B4:s C#5:s A#5:s C#5:s B4:s C#5:s | B4:s B5:s A#5:s G#5:s F#5:s E5:s D#5:s C#5:s B4:q r:s B4:s D#5:s E5:s |
      F#5:e F#5:e F#5:e F#5:e D#5:e B4:e r:s B4:s D#5:s E5:s | F#5:e F#5:e F#5:e F#5:e D#5:e B4:e r:q | E5:q r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e |
      G#5:e E5:e r:s E5:s G#5:s A5:s B5:e A5:s G#5:s F#5:e E5:e | D#5:e B4:e r:s B4:s D#5:s F#5:s B5:s A5:s B5:e r:s B5:s C#6:s B5:s | E6:e A5:s G#5:s A5:s B4:s D#5:s F#5:s A5:s G#5:s A5:e r:s A5:s B5:s A5:s | D#6:e G#5:s F#5:s G#5:s B4:s E5:s F#5:s G#5:s F#5:s G#5:e r:s G#5:s A5:s G#5:s |
      C#6:e F#5:s E5:s F#5:s B4:s D#5:s E5:s F#5:s E5:s F#5:e r:s F#5:s G#5:s F#5:s | B5:e E5:s D#5:s E5:s B4:s C#5:s D#5:s E5:e F#5:s G#5:s F#5:e E5:e | D#5:s C#5:s B4:s A4:s B4:s D#5:s C#5:s D#5:s E5:s C#5:s B4:s A4:s B4:s E5:s D#5:s E5:s | F#5:s C#5:s B4:s A4:s B4:s F#5:s E5:s F#5:s G#5:s C#5:s B4:s A4:s B4:s G#5:s F#5:s G#5:s |
      A5:s C#5:s B4:s A4:s B4:s A5:s G#5:s A5:s B5:s C#5:s B4:s A4:s B4:s B5:s A5:s G#5:s | A5:s F#5:s E5:s F#5:s G#5:s E5:s D#5:s E5:s F#5:s D#5:s C#5:s D#5:s E5:s C#5:s B4:s C#5:s | D#5:s B4:s A4:s B4:s C#5:s A4:s G#4:s A4:s B4:s G#4:s F#4:s G#4:s A4:s F#4:s E4:s F#4:s | G#4:s E4:s G#4:s B4:s E5:q r:s G#4:s B4:s E5:s G#5:q |
      r:s B4:s E5:s G#5:s B5:q r:s E5:s G#5:s B5:s E6:q | r:s E5:s G#5:s B5:s E6:s E5:s G#5:s B5:s E6:s E5:s G#5:s B5:s E6:s E5:s G#5:s B5:s | E6:s E5:s G#5:s B5:s E6:s E5:s G#5:s B5:s D#6:e B5:e r:s B4:s D#5:s E5:s | F#5:e F#5:e F#5:e F#5:e D#5:e B4:e r:s B4:s D#5:s F#5:s |
      A5:e A5:e A5:e A5:e D#5:e B4:e r:s B4:s D#5:s F#5:s | G#5:e F#5:s E5:s A5:e G#5:s F#5:s B5:e D#5:e E5:e G#4:e | A4:e E5:e B3:e D#5:e E5:h |
    `,
    accompaniment: [
      {
        name: "Violin 2",
        instrument: "violin",
        notes: `
          E5:q r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e A5:s G#5:s F#5:e E5:e | D#5:e B4:e r:s B4:s D#5:s E5:s F#5:e F#5:e F#5:e F#5:e |
          D#5:e B4:e r:s B4:s D#5:s E5:s F#5:e F#5:e F#5:e F#5:e | D#5:e B4:e r:s B4:s D#5:s F#5:s B5:s B4:s D#5:s F#5:s B5:s B4:s D#5:s F#5:s | B5:e A#5:s G#5:s F#5:e E5:e D#5:e B5:e F#4:e A#5:e | B4:q r:q r:h |
          r:w | r:w | r:w | r:w |
          r:w | r:w | G#5:e F#5:s E5:s A5:e G#5:s F#5:s B5:e D#5:e E5:e G#4:e | A4:e E5:e B3:e D#5:e E5:q r:s E5:s G#5:s A5:s |
          B5:e B5:e B5:e B5:e G#5:e E5:e r:s E5:s G#5:s A5:s | B5:e B5:e B5:e B5:e G#5:e E5:e r:q | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h C#5:q r:s C#5:s E5:s F#5:s | G#5:e G#5:e G#5:e G#5:e E5:e C#5:e r:s C#5:s E5:s F#5:s |
          G#5:e G#5:e G#5:e G#5:e E5:e C#5:e r:q | E5:q r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e A5:s G#5:s F#5:e E5:e |
          D#5:e B4:e r:s B4:s D#5:s E5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s | F#5:s E5:s D#5:s C#5:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s | F#5:s E5:s D#5:s C#5:s B4:s C#5:s D#5:s E5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s F#5:s G#5:s | F#5:e B4:e r:s D#5:s E5:s F#5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s |
          G#5:s F#5:s E5:s D#5:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s | G#5:s F#5:s E5:s D#5:s C#5:s D#5:s E5:s F#5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s G#5:s A5:s | G#5:e C#5:e r:s E5:s F#5:s G#5:s A5:e D#5:e D#5:s F#5:s G#5:s A5:s | B5:e E5:e E5:e B5:e C#6:e A5:e D#6:e B5:e |
          E6:e E5:e r:q r:h | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:h B4:q r:s B4:s D#5:s E5:s |
          F#5:e F#5:e F#5:e F#5:e D#5:e B4:e r:s B4:s D#5:s E5:s | F#5:e F#5:e F#5:e F#5:e D#5:e B4:e r:q | E5:q r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e | G#5:e E5:e r:s E5:s G#5:s A5:s B5:e B5:e B5:e B5:e |
          G#5:e E5:e r:s E5:s G#5:s A5:s B5:e A5:s G#5:s F#5:e E5:e | D#5:e B4:e r:q r:h | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h r:q r:s B4:s D#5:s E5:s | F#5:e F#5:e F#5:e F#5:e D#5:e B4:e r:s B4:s D#5:s F#5:s |
          A5:e A5:e A5:e A5:e D#5:e B4:e r:s B4:s D#5:s F#5:s | G#5:e F#5:s E5:s A5:e G#5:s F#5:s B5:e D#5:e E5:e G#4:e | A4:e E5:e B3:e D#5:e E5:h
        `,
      },
      {
        name: "Viola",
        instrument: "cello",
        clef: "alto",
        notes: `
          G#4:e A4:e B4:e G#4:e F#4:e E4:e F#4:e D#4:e | B3:e A4:e B4:e G#4:e F#4:e E4:e F#4:e D#4:e | B3:e A4:e B4:e G#4:e F#4:e G#4:e C#5:e A#4:e | F#4:e E4:e F#4:e B4:e C#5:e B4:e C#5:e A#4:e |
          F#4:e E4:e F#4:e B4:e C#5:e B4:e C#5:e A#4:e | F#4:e E4:e F#4:e D#4:e F#4:e E4:e F#4:e D#4:e | F#4:e E4:e F#4:e C#5:e F#4:e F#4:s G#4:s C#4:e C#4:e | D#4:q r:q r:h |
          r:w | r:w | r:w | r:w |
          r:w | r:w | B4:e A4:s G#4:s C#5:e B4:s A4:s D#5:s C#5:s B4:s A4:s G#4:e G#4:e | C#4:e G#4:e F#4:e B4:e G#4:e A4:e B4:e G#4:e |
          F#4:e E4:e F#4:e D#4:e B3:e A4:e B4:e G#4:e | F#4:e E4:e F#4:e D#4:e B3:q r:q | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h E4:e F#4:e G#4:e E4:e | D#5:e C#5:e D#5:e B#4:e G#4:e F#4:e G#4:e E4:e |
          D#5:e C#5:e D#5:e B#4:e G#4:e F#4:e G#4:e C#5:e | B4:e A4:e B4:e G#4:e F#4:e E4:e F#4:e D#4:e | B3:e A4:e B4:e G#4:e F#4:e E4:e F#4:e D#4:e | B3:e A4:e B4:e G#4:e F#4:e G#4:e C#5:e A#4:e |
          F#4:e E4:e F#4:e D#4:e C#4:e B3:e C#4:e A#3:e | D#4:e E4:e F#4:e D#4:e C#4:e B3:e C#4:e A#3:e | D#4:e E4:e F#4:e D#4:e C#4:e B3:e C#4:e A#3:e | D#4:e E4:e F#4:e E4:e D#4:e C#4:e D#4:e B#3:e |
          E4:e F#4:e G#4:e E4:e D#4:e C#4:e D#4:e B#3:e | E4:e F#4:e G#4:e E4:e D#4:e C#4:e D#4:e B#3:e | E4:e F#4:e G#4:e E4:e D#4:e C#4:e D#4:e B3:e | E4:e A4:e B4:e G#4:e E4:e E4:e F#4:e F#4:e |
          B4:q r:q r:h | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:h D#4:e E4:e F#4:e D#4:e |
          C#5:e B4:e C#5:e A#4:e F#4:e E4:e F#4:e D#4:e | C#5:e B4:e C#5:e A#4:e F#4:e E4:e D#4:e C#4:e | B3:e A4:e B4:e G#4:e F#4:e E4:e F#4:e D#4:e | B3:e A4:e B4:e G#4:e F#4:e E4:e F#4:e D#4:e |
          B3:e A4:e B4:e G#4:e F#4:e G#4:e C#5:e A#4:e | F#4:q r:q r:h | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:w | r:w |
          r:w | r:w | r:h D#4:e E4:e F#4:e D#4:e | C#5:e B4:e C#5:e A#4:e F#4:e E4:e F#4:e D#4:e |
          F#4:e E4:e F#4:e D#4:e F#4:e E4:e F#4:e B4:e | B4:e A4:s G#4:s C#5:e B4:s A4:s D#5:s C#5:s B4:s A4:s G#4:e E4:e | C#4:e G#4:e F#4:e B4:e G#4:h
        `,
      },
      {
        name: "Cello",
        instrument: "cello",
        notes: `
          E3:e F#3:e G#3:e E3:e D#3:e C#3:e D#3:e B2:e | E3:e F#3:e G#3:e E3:e D#3:e C#3:e D#3:e B2:e | E3:e F#3:e G#3:e E3:e D#3:e E3:e A3:e F#3:e | B3:e C#4:e D#4:e B3:e A#3:e G#3:e A#3:e F#3:e |
          B3:e C#4:e D#4:e B3:e A#3:e G#3:e A#3:e F#3:e | B3:e C#4:e D#4:e B3:e B2:e C#3:e D#3:e B2:e | B3:e C#4:e D#4:e A#3:e B3:e D#3:s E3:s F#3:e F#2:e | B3:e C#4:e B3:e A3:e G#3:e F#3:e G#3:e E3:e |
          C#3:q r:q F#3:e E3:e F#3:e D#3:e | B2:q r:q E3:e D#3:e E3:e C#3:e | A2:q r:q D#3:e C#3:e D#3:e B2:e | G#2:q r:q C#3:e B2:e A#2:e F#2:e |
          B2:q r:q B2:q r:q | B2:q r:q B2:q r:q | E3:q F#3:q G#3:e B3:e C#4:e E3:e | F#3:e G#3:s A3:s B3:e B2:e E3:e F#3:e G#3:e E3:e |
          D#3:e C#3:e D#3:e B2:e E3:e F#3:e G#3:e E3:e | D#3:e C#3:e D#3:e B2:e E3:e F#3:e G#3:e A3:e | G#3:q r:e E4:e G#3:q r:e E4:e | A3:e G#3:e F#3:e E3:e D#3:q r:e B3:e |
          D#3:q r:e B3:e E3:e F#3:e G#3:e A3:e | G#3:q r:e E4:e G#3:q r:e E4:e | A2:e B2:e C#3:e B2:e A#2:q r:e F#3:e | A#2:q r:e F#3:e B2:e C#3:e D#3:e C#3:e |
          B#2:q r:e G#3:e B#2:q r:e G#3:e | C#3:q r:q E3:q r:q | F#3:q r:q E3:q r:q | D#3:q C#3:q F#3:q r:q |
          F#3:q r:q F#3:q r:q | F#3:q r:e F#3:e G#3:e F#3:e G#3:e B#2:e | C#3:e E3:s F#3:s G#3:e G#2:e C#4:e D#4:e E4:e C#4:e | B#3:e A#3:e B#3:e G#3:e C#4:e D#4:e E4:e C#4:e |
          B#3:e A#3:e B#3:e G#3:e C#4:e D#4:e E4:e A3:e | G#3:e F#3:e G#3:e E3:e D#3:e C#3:e D#3:e B2:e | E3:e F#3:e G#3:e E3:e D#3:e C#3:e D#3:e B2:e | E3:e F#3:e G#3:e E3:e D#3:e E3:e A3:e F#3:e |
          B3:e C#4:e D#4:e B3:e A#3:e G#3:e A#3:e F#3:e | B3:e C#4:e D#4:e B3:e A#3:e G#3:e A#3:e F#3:e | B3:e C#4:e D#4:e B3:e A#3:e G#3:e A#3:e F#3:e | B3:e C#4:e D#4:e C#4:e B#3:e A#3:e B#3:e G#3:e |
          C#4:e D#4:e E4:e C#4:e B#3:e A#3:e B#3:e G#3:e | C#4:e D#4:e E4:e C#4:e B#3:e A#3:e B#3:e G#3:e | C#4:e D#4:e E4:e C#4:e F#3:e E3:e F#3:e D#3:e | G#3:e F#3:e G#3:e E3:e A3:e C#4:e B3:e A3:e |
          G#3:e F#3:e E3:e D3:e C#3:q r:q | C#3:q r:q C#3:q r:q | C#3:q r:q D3:q r:q | G#2:q r:q A2:q r:q |
          D#3:q r:q E3:q r:q | A#2:q r:q B2:q r:q | B2:q r:q B2:q r:q | B2:q r:q B2:q r:q |
          E3:e B3:e G#3:e F#3:e E3:q r:q | E3:q r:q E3:q r:q | E3:q r:q A2:e E4:e C#4:e B3:e | A3:q r:q A2:q r:q |
          A2:q r:q A2:q r:q | D3:q r:q D3:q r:q | D3:q r:q D3:q r:q | B2:q r:q B2:q r:q |
          B2:q r:q B2:q r:q | E3:q r:q E3:q r:q | E3:q r:q E3:q r:q | F#3:q r:q F#3:q r:q |
          F#3:q r:q F#3:q r:q | B3:e A3:e G#3:e F#3:s E3:s D#3:e C#3:e D#3:e B2:e | E3:e D#3:e E3:e C#3:e F#3:e E3:e F#3:e F#2:e | B2:q r:q B3:e C#4:e D#4:e B3:e |
          A#3:e G#3:e A#3:e F#3:e B3:e C#4:e D#4:e B3:e | A#3:e G#3:e A#3:e F#3:e B3:e C#4:e B3:e A3:e | G#3:e F#3:e G#3:e E3:e D#3:e C#3:e D#3:e B2:e | E3:e F#3:e G#3:e E3:e D#3:e C#3:e D#3:e B2:e |
          E3:e F#3:e G#3:e E3:e D#3:e E3:e A3:e F#3:e | B3:e C#4:e B3:e A3:e G#3:e F#3:e G#3:e E3:e | C#3:q r:q F#3:e E3:e F#3:e D#3:e | B2:q r:q E3:e D#3:e E3:e C#3:e |
          A2:q r:q D#3:e C#3:e D#3:e B2:e | G#2:q r:q C#3:e B2:e A#2:e F#2:e | B2:q r:q C#3:q r:q | D#3:q r:q E3:q r:q |
          F#3:q r:q G#3:q r:q | F#3:e B3:e E3:e A3:e D#3:e G#3:e C#3:e F#3:e | B2:e E3:e A2:e D#3:e G#2:e C#3:e F#2:e B2:e | E3:q r:e r:s E4:s E3:q r:e r:s E4:s |
          E3:q r:e r:s E4:s E3:q r:e r:s E4:s | E3:q r:e r:s E4:s E3:q r:e r:s E4:s | E3:q r:e r:s E4:s B3:e C#4:e D#4:e B3:e | A#3:e G#3:e A#3:e F#3:e B3:e C#4:e D#4:e B3:e |
          B2:e C#3:e D#3:e B2:e B3:e C#4:e D#4:e B3:e | E3:q F#3:q G#3:e B3:e C#4:e E3:e | F#3:e G#3:s A3:s B3:e B2:e E2:h
        `,
      },
    ],
  },
];

/** Every page the player can show: the tunes plus the generated scales. */
export const allTunes: Tune[] = [...tunes, ...scales];

export function getTune(slug: string): Tune | undefined {
  return allTunes.find((t) => t.slug === slug);
}
