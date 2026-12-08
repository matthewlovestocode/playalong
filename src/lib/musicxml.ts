import type { InstrumentName } from "./samples";
import type { Clef, Tune } from "./tunes";

/** Divisions per quarter note used in the generated MusicXML. */
const DIVISIONS = 24;

const DURATIONS: Record<string, { divisions: number; type: string }> = {
  w: { divisions: 96, type: "whole" },
  h: { divisions: 48, type: "half" },
  q: { divisions: 24, type: "quarter" },
  e: { divisions: 12, type: "eighth" },
  s: { divisions: 6, type: "16th" },
  t: { divisions: 3, type: "32nd" },
};

export type ParsedNote = {
  step: string | null; // null = rest
  alter: number;
  octave: number;
  divisions: number;
  type: string;
  dotted: boolean;
  triplet: boolean;
  /** First or last note of a group of three triplet notes. */
  tuplet: "start" | "stop" | null;
  /** Tied to the following note. */
  tieStart: boolean;
  /** Tied from the previous note. */
  tieStop: boolean;
};

/** Bar lines, repeat signs and first/second endings. */
export type Mark = "|" | "|:" | ":|" | ":|:" | "[1" | "[2";
const MARKS = new Set<string>(["|", "|:", ":|", ":|:", "[1", "[2"]);

type Measure = {
  notes: ParsedNote[];
  /** Second half of a bar that a repeat sign splits in two. */
  continuation: boolean;
  repeatStart: boolean;
  repeatEnd: boolean;
  endingStart: 0 | 1 | 2;
  endingStop: 0 | 1 | 2;
};

const TOKEN = /^(?:([A-G])(##|bb|#|b)?(\d)|r)(?::([whqest])(3)?(\.)?)?(~)?$/;

export function parseNotes(source: string): (ParsedNote | Mark)[] {
  const items = source
    .split(/\s+/)
    .filter(Boolean)
    .map((token): ParsedNote | Mark => {
      if (MARKS.has(token)) return token as Mark;
      const match = TOKEN.exec(token);
      if (!match) throw new Error(`Cannot parse note "${token}"`);
      const [, step, accidental, octave, letter = "q", triplet, dot, tie] =
        match;
      const base = DURATIONS[letter];
      let divisions = base.divisions;
      if (triplet) divisions = (divisions * 2) / 3;
      if (dot) divisions *= 1.5;
      return {
        step: step ?? null,
        alter: accidental
          ? (accidental[0] === "#" ? 1 : -1) * accidental.length
          : 0,
        octave: octave ? Number(octave) : 0,
        divisions,
        type: base.type,
        dotted: Boolean(dot),
        triplet: Boolean(triplet),
        tuplet: null,
        tieStart: Boolean(tie) && Boolean(step),
        tieStop: false,
      };
    });
  let previous: ParsedNote | null = null;
  let inTriplet = 0;
  for (const item of items) {
    if (typeof item === "string") continue;
    if (previous?.tieStart) item.tieStop = true;
    previous = item;
    // Bracket triplets in groups of three.
    if (!item.triplet) {
      inTriplet = 0;
      continue;
    }
    inTriplet++;
    if (inTriplet === 1) item.tuplet = "start";
    if (inTriplet === 3) {
      item.tuplet = "stop";
      inTriplet = 0;
    }
  }
  return items;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function noteXml(note: ParsedNote): string {
  const pitch = note.step
    ? `<pitch><step>${note.step}</step>${
        note.alter ? `<alter>${note.alter}</alter>` : ""
      }<octave>${note.octave}</octave></pitch>`
    : "<rest/>";
  const ties =
    (note.tieStop ? `<tie type="stop"/>` : "") +
    (note.tieStart ? `<tie type="start"/>` : "");
  const tied =
    (note.tieStop ? `<tied type="stop"/>` : "") +
    (note.tieStart ? `<tied type="start"/>` : "") +
    (note.tuplet ? `<tuplet type="${note.tuplet}" bracket="no"/>` : "");
  return `<note>${pitch}<duration>${note.divisions}</duration>${ties}<voice>1</voice><type>${
    note.type
  }</type>${note.dotted ? "<dot/>" : ""}${
    note.triplet
      ? "<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>"
      : ""
  }${tied ? `<notations>${tied}</notations>` : ""}</note>`;
}

const CLEFS: Record<Clef, string> = {
  treble: "<clef><sign>G</sign><line>2</line></clef>",
  alto: "<clef><sign>C</sign><line>3</line></clef>",
  bass: "<clef><sign>F</sign><line>4</line></clef>",
};

const DEFAULT_CLEF: Record<InstrumentName, Clef> = { violin: "treble", cello: "bass" };

/**
 * Turns a built-in tune into MusicXML: one staff for the part you play,
 * and one below it for each accompanying part. `rights` is a copyright or
 * licence notice to carry in the file.
 */
export function tuneToMusicXml(tune: Tune, rights?: string): string {
  const parts = [
    { name: tune.part ?? "Violin", instrument: "violin" as const, notes: tune.notes, clef: undefined },
    ...(tune.accompaniment ?? []),
  ];
  const measures = parts.map((part, index) =>
    splitMeasures(tune, part.notes, index === 0 ? "" : ` (${part.name})`),
  );
  for (const [index, list] of measures.entries()) {
    if (list.length !== measures[0].length) {
      throw new Error(
        `"${tune.title}": the ${parts[index].name} part has ${list.length} measures, but the tune has ${measures[0].length}`,
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <work><work-title>${escapeXml(tune.title)}</work-title></work>
  ${
    tune.composer || rights
      ? `<identification>${
          tune.composer ? `<creator type="composer">${escapeXml(tune.composer)}</creator>` : ""
        }${rights ? `<rights>${escapeXml(rights)}</rights>` : ""}</identification>`
      : ""
  }
  <part-list>
    ${parts
      .map(
        (part, index) =>
          `<score-part id="P${index + 1}"><part-name>${escapeXml(part.name)}</part-name></score-part>`,
      )
      .join("\n    ")}
  </part-list>
  ${parts
    .map(
      (part, index) => `<part id="P${index + 1}">
    ${partBody(tune, measures[index], CLEFS[part.clef ?? DEFAULT_CLEF[part.instrument]], index === 0)}
  </part>`,
    )
    .join("\n  ")}
</score-partwise>
`;
}

/** Splits one part's notes into measures, checking the bar lines. */
function splitMeasures(tune: Tune, notes: string, label: string): Measure[] {
  const [beats, beatType] = tune.time;
  const measureLength = beats * ((DIVISIONS * 4) / beatType);
  const pickupLength = (tune.pickup ?? 0) * DIVISIONS;

  // Split the flat note list into measures.
  const newMeasure = (): Measure => ({
    notes: [],
    continuation: false,
    repeatStart: false,
    repeatEnd: false,
    endingStart: 0,
    endingStop: 0,
  });
  const measures: Measure[] = [newMeasure()];
  let room = pickupLength || measureLength;
  /** A repeat sign fell mid-bar, so the next note opens a continuation. */
  let split = false;
  let pendingRepeatStart = false;
  let pendingEnding: 0 | 1 | 2 = 0;
  let openEnding: 0 | 1 | 2 = 0;
  const fail = (message: string): never => {
    throw new Error(`"${tune.title}"${label}, measure ${measures.length}: ${message}`);
  };

  for (const item of parseNotes(notes)) {
    const current = measures[measures.length - 1];
    const empty = current.notes.length === 0;
    const partial = !empty && room > 1e-9;

    if (typeof item === "string") {
      if (item === "|") {
        // A plain bar line must sit exactly where a measure ends.
        if (partial && !split) fail("is too short");
      } else if (item === "[1" || item === "[2") {
        if (partial && !split) fail("an ending must start on a bar line");
        pendingEnding = item === "[1" ? 1 : 2;
        // A first ending may stop short (the pickup completes it), so the
        // ending that follows always opens a fresh measure.
        if (split) {
          split = false;
          room = 0;
        }
      } else {
        if (item !== "|:") {
          if (empty) fail("a repeat cannot end before any notes");
          current.repeatEnd = true;
          if (openEnding === 1) current.endingStop = 1;
          openEnding = 0;
        }
        if (item !== ":|") {
          if (empty) current.repeatStart = true;
          else pendingRepeatStart = true;
        }
        // Repeat signs may fall mid-bar, e.g. before the pickup to a strain.
        if (partial) split = true;
      }
      continue;
    }

    let measure = current;
    if (room <= 1e-9 || split) {
      measure = newMeasure();
      measure.continuation = split;
      measures.push(measure);
      if (!split) room = measureLength;
      split = false;
    }
    if (measure.notes.length === 0) {
      if (pendingRepeatStart) measure.repeatStart = true;
      pendingRepeatStart = false;
      if (openEnding === 2) openEnding = 0;
      if (pendingEnding) {
        measure.endingStart = pendingEnding;
        // A second ending is bracketed over a single measure.
        if (pendingEnding === 2) measure.endingStop = 2;
        openEnding = pendingEnding;
        pendingEnding = 0;
      }
    }
    if (item.divisions > room + 1e-9) fail("a note crosses the bar line");
    measure.notes.push(item);
    room -= item.divisions;
  }

  return measures;
}

/** One part's measures as MusicXML; the first part carries the tempo. */
function partBody(tune: Tune, measures: Measure[], clef: string, first: boolean) {
  const [beats, beatType] = tune.time;
  const pickupLength = (tune.pickup ?? 0) * DIVISIONS;
  const tempo = first
    ? `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${tune.bpm}</per-minute></metronome></direction-type><sound tempo="${tune.bpm}"/></direction>`
    : "";
  let number = pickupLength > 0 ? -1 : 0;
  let continuations = 0;
  return measures
    .map((measure, index) => {
      const implicit =
        measure.continuation || (index === 0 && pickupLength > 0);
      const label = measure.continuation
        ? `X${++continuations}`
        : String(++number);
      const attributes =
        index === 0
          ? `<attributes><divisions>${DIVISIONS}</divisions><key><fifths>${tune.fifths}</fifths></key><time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time>${clef}</attributes>${tempo}`
          : "";
      const left =
        measure.repeatStart || measure.endingStart
          ? `<barline location="left">${
              measure.repeatStart ? "<bar-style>heavy-light</bar-style>" : ""
            }${
              measure.endingStart
                ? `<ending number="${measure.endingStart}" type="start"/>`
                : ""
            }${measure.repeatStart ? `<repeat direction="forward"/>` : ""}</barline>`
          : "";
      const last = index === measures.length - 1;
      const right =
        measure.repeatEnd || measure.endingStop || last
          ? `<barline location="right">${
              measure.repeatEnd || last
                ? "<bar-style>light-heavy</bar-style>"
                : ""
            }${
              measure.endingStop
                ? `<ending number="${measure.endingStop}" type="${
                    measure.endingStop === 1 ? "stop" : "discontinue"
                  }"/>`
                : ""
            }${measure.repeatEnd ? `<repeat direction="backward"/>` : ""}</barline>`
          : "";
      return `<measure number="${label}"${implicit ? ' implicit="yes"' : ""}>${attributes}${left}${measure.notes
        .map(noteXml)
        .join("")}${right}</measure>`;
    })
    .join("\n    ");
}
