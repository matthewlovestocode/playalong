import { parseNotes, type Mark, type ParsedNote } from "./musicxml";
import type { InstrumentName } from "./samples";
import type { Tune } from "./tunes";

/**
 * A tune's notes in playing order, for the library's preview button: written
 * out at build time as /previews/<slug>.json, so the library page stays small.
 * Positions and lengths are in whole notes; a note is [pos, dur, midi].
 */
export type Preview = {
  bpm: number;
  /** Length of the piece, repeats played, rests included. */
  length: number;
  /** Your part first, then each accompanying part. */
  parts: { name: string; instrument: InstrumentName; notes: [number, number, number][] }[];
};

const DIVISIONS_PER_WHOLE = 96;
const SEMITONES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function tunePreview(tune: Tune): Preview {
  const parts = [
    { name: tune.part ?? "Violin", instrument: "violin" as InstrumentName, notes: tune.notes },
    ...(tune.accompaniment ?? []),
  ];
  const played = parts.map((part) => playOut(unroll(parseNotes(part.notes))));
  return {
    bpm: tune.bpm,
    length: Math.max(...played.map((p) => p.length)),
    parts: parts.map((part, index) => ({
      name: part.name,
      instrument: part.instrument,
      notes: played[index].notes,
    })),
  };
}

/**
 * Plays the repeats: each "|: … :|" section twice, skipping the first ending
 * the second time through. ":|:" ends one repeated section and starts the next.
 */
function unroll(items: (ParsedNote | Mark)[]): ParsedNote[] {
  const out: ParsedNote[] = [];
  const repeated = new Set<number>();
  let start = 0;
  let secondTime = false;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (typeof item !== "string") {
      out.push(item);
      continue;
    }
    if (item === "|:") {
      start = i + 1;
      secondTime = false;
    } else if (item === "[1" && secondTime) {
      // Jump to the second ending.
      const second = items.indexOf("[2", i);
      if (second > i) i = second;
    } else if (item === ":|" || item === ":|:") {
      if (!repeated.has(i)) {
        repeated.add(i);
        i = start - 1;
        secondTime = true;
      } else {
        secondTime = false;
        if (item === ":|:") start = i + 1;
      }
    }
  }
  return out;
}

/** Turns notes into [pos, dur, midi], joining tied notes and dropping rests. */
function playOut(notes: ParsedNote[]) {
  const out: [number, number, number][] = [];
  let pos = 0;
  let tied: [number, number, number] | null = null;
  for (const note of notes) {
    const dur = note.divisions / DIVISIONS_PER_WHOLE;
    if (note.step) {
      const midi = 12 * (note.octave + 1) + SEMITONES[note.step] + note.alter;
      if (tied && note.tieStop && tied[2] === midi) tied[1] = round(tied[1] + dur);
      else {
        tied = [round(pos), round(dur), midi];
        out.push(tied);
      }
      if (!note.tieStart) tied = null;
    } else tied = null;
    pos += dur;
  }
  return { notes: out, length: round(pos) };
}

function round(value: number) {
  return Math.round(value * 1e6) / 1e6;
}
