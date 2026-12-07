import type { NoteEvent } from "./score";

/**
 * Judges a performance note by note, from pitch readings taken while the
 * score plays. Each reading is placed at a score position, and every note
 * is judged once playback has moved past it.
 *
 * Only pitch is judged. Rhythm is not: a note counts as right if the right
 * pitch sounds for most of its length, give or take a slightly early or
 * late start.
 */

export type Verdict = "right" | "sharp" | "flat" | "wrong" | "missed";

export type NoteResult = {
  verdict: Verdict;
  /** For right, sharp and flat: the average error, in cents. */
  cents: number;
  /** For wrong: the MIDI note that was heard instead. */
  heard: number | null;
};

/** A moment in the score to play: one note, or a chord's notes together. */
export type Target = { pos: number; dur: number; midis: number[]; notes: NoteEvent[] };

/** Further off than this, in cents, a right note counts as out of tune. */
export const TOLERANCE_CENTS = 25;
/** Skip this fraction of a note's start, where the previous note may linger. */
const ATTACK = 0.3;
/** And this fraction of its end, where the next one may already begin. */
const RELEASE = 0.1;
/** A note heard for less than this fraction of its length was missed. */
const MIN_VOICED = 0.4;
/** A jump forward of more than this many whole notes is a seek. */
const SEEK_JUMP = 0.5;

/** Groups notes that start together, so a chord is judged as one moment. */
export function targetsFrom(notes: NoteEvent[]): Target[] {
  const targets: Target[] = [];
  for (const note of notes) {
    const last = targets.at(-1);
    if (last && Math.abs(last.pos - note.pos) < 1e-6) {
      last.midis.push(note.midi);
      last.notes.push(note);
      last.dur = Math.max(last.dur, note.dur);
    } else {
      targets.push({ pos: note.pos, dur: note.dur, midis: [note.midi], notes: [note] });
    }
  }
  return targets;
}

export class PracticeScorer {
  /** Called when a note has been judged. */
  onResult: (index: number, result: NoteResult) => void = () => {};

  private next = 0;
  private lastPos: number | null = null;
  /** Readings inside the current note's window, as MIDI numbers (or null). */
  private readings: (number | null)[] = [];

  private targets: Target[];

  constructor(targets: Target[]) {
    this.targets = targets;
  }

  /**
   * Adds a pitch reading (a fractional MIDI number, or null for no clear
   * note) taken at score position `pos`.
   */
  add(pos: number, midi: number | null) {
    const { targets } = this;
    if (this.lastPos === null) {
      this.seek(pos);
    } else if (pos < this.lastPos - 1e-6 || pos - this.lastPos > SEEK_JUMP) {
      // A loop back to the start, or a jump: judge what was finished first.
      this.finish();
      this.seek(pos);
    }
    this.lastPos = pos;

    // Judge every note playback has now moved past.
    while (this.next < targets.length) {
      const target = targets[this.next];
      if (pos < target.pos + target.dur) break;
      this.report(this.next, target);
      this.readings = [];
      this.next++;
    }

    const target = targets[this.next];
    if (!target) return;
    const from = target.pos + target.dur * ATTACK;
    const to = target.pos + target.dur * (1 - RELEASE);
    if (pos >= from && pos <= to) this.readings.push(midi);
  }

  /**
   * Judges the note in progress if more than half of it has gone by, as
   * when playback stops at the end. A pause earlier in a note leaves it
   * alone, so it carries on when playback resumes.
   */
  finish() {
    const target = this.targets[this.next];
    if (!target || this.lastPos === null) return;
    if (this.lastPos >= target.pos + target.dur / 2) {
      this.report(this.next, target);
      this.readings = [];
      this.next++;
    }
  }

  private report(index: number, target: Target) {
    const result = judge(target, this.readings);
    if (result) this.onResult(index, result);
  }

  private seek(pos: number) {
    this.readings = [];
    // Start at the first note that hasn't begun yet, or that has only just
    // begun, so a note half-played before the jump isn't judged.
    let index = 0;
    while (
      index < this.targets.length &&
      this.targets[index].pos + this.targets[index].dur * ATTACK < pos
    ) {
      index++;
    }
    this.next = index;
  }
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Judges one note from the readings taken while it should have sounded, or
 * returns null if there were none (the page was too busy to listen), rather
 * than blaming the player.
 */
export function judge(
  target: Target,
  readings: (number | null)[],
): NoteResult | null {
  if (readings.length === 0) return null;
  const voiced = readings.filter((r): r is number => r !== null);
  if (voiced.length < readings.length * MIN_VOICED) {
    return { verdict: "missed", cents: 0, heard: null };
  }

  // Error of each reading from the nearest note of the target, in semitones.
  const errors = voiced.map((r) => {
    let best = Infinity;
    for (const m of target.midis) if (Math.abs(r - m) < Math.abs(best)) best = r - m;
    return best;
  });
  const onPitch = errors.filter((e) => Math.abs(e) < 0.5);
  if (onPitch.length < voiced.length / 2) {
    return { verdict: "wrong", cents: 0, heard: Math.round(median(voiced)) };
  }

  const cents = Math.round(median(onPitch) * 100);
  const verdict =
    Math.abs(cents) <= TOLERANCE_CENTS ? "right" : cents > 0 ? "sharp" : "flat";
  return { verdict, cents, heard: null };
}
