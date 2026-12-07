import type { NoteEvent } from "./score";

/**
 * Judges a performance note by note, from microphone readings taken while
 * the score plays. Each reading is placed at a score position, and every
 * note is judged once playback has moved past it, on two counts:
 *
 * - Pitch: is the right note sounding for most of its length, and in tune?
 * - Rhythm: did it start on time? A note starts where the pitch changes to
 *   it, or, for a repeated note, where the sound swells again on the new
 *   bow stroke.
 */

export type PitchVerdict = "right" | "sharp" | "flat" | "wrong" | "missed";
export type Timing = "on" | "early" | "late";
/** What a note is marked as on the score. */
export type Verdict = PitchVerdict | "early" | "late";

export type NoteResult = {
  pitch: PitchVerdict;
  /** For right, sharp and flat: the average error, in cents. */
  cents: number;
  /** For wrong: the MIDI note that was heard instead. */
  heard: number | null;
  /** Null when the start of the note couldn't be found (e.g. a slur). */
  timing: Timing | null;
  /** How far from its proper time the note started, in milliseconds. */
  offsetMs: number | null;
  /** How far off the start could be and still count as on time, in ms. */
  toleranceMs: number | null;
};

/** One look at the microphone. */
export type Reading = {
  /** Where in the score it was taken, in whole notes. */
  pos: number;
  /** When, on the audio clock, in seconds. */
  time: number;
  /** Pitch as a fractional MIDI number, or null for no clear note. */
  midi: number | null;
  /** Loudness (RMS). */
  rms: number;
  /** Seconds per whole note at the tempo then. */
  secondsPerWhole: number;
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
/** Look this far either side of a note's proper start for its real one. */
const SEARCH_SECONDS = 0.25;
/** A repeated note starts where the sound grows by this factor. */
const SWELL = 1.5;
/** Readings further apart than this aren't neighbours (a dropped frame). */
const MAX_GAP_SECONDS = 0.1;
/** Starts closer together than this are one start (its attack). */
const MIN_START_GAP = 0.08;
/** Readings kept for finding note starts. */
const HISTORY = 400;

/** The verdict to mark a note with, judging rhythm or not. */
export function verdictOf(result: NoteResult, rhythm: boolean): Verdict {
  if (result.pitch !== "right") return result.pitch;
  if (rhythm && result.timing && result.timing !== "on") return result.timing;
  return "right";
}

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
  private history: Reading[] = [];
  private targets: Target[];

  constructor(targets: Target[]) {
    this.targets = targets;
  }

  add(reading: Reading) {
    const { targets } = this;
    const { pos } = reading;
    if (this.lastPos === null) {
      this.seek(pos);
    } else if (pos < this.lastPos - 1e-6 || pos - this.lastPos > SEEK_JUMP) {
      // A loop back to the start, or a jump: judge what was finished first.
      this.finish();
      this.seek(pos);
    }
    this.lastPos = pos;
    this.history.push(reading);
    if (this.history.length > HISTORY) this.history.shift();

    // Judge every note playback has now moved past.
    while (this.next < targets.length) {
      const target = targets[this.next];
      if (pos < target.pos + target.dur) break;
      this.report(this.next);
      this.next++;
    }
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
      this.report(this.next);
      this.next++;
    }
  }

  private report(index: number) {
    const result = judge(
      this.targets[index],
      this.targets[index - 1] ?? null,
      this.history,
    );
    if (result) this.onResult(index, result);
  }

  private seek(pos: number) {
    this.history = [];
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

/** Error of `midi` from the nearest note of the target, in semitones. */
function errorFrom(target: Target, midi: number) {
  let best = Infinity;
  for (const m of target.midis) if (Math.abs(midi - m) < Math.abs(best)) best = midi - m;
  return best;
}

function onPitch(target: Target, reading: Reading | undefined) {
  return reading?.midi != null && Math.abs(errorFrom(target, reading.midi)) < 0.5;
}

/**
 * Judges one note from the readings around it, or returns null if there
 * were none while it should have sounded (the page was too busy to listen),
 * rather than blaming the player.
 */
export function judge(
  target: Target,
  previous: Target | null,
  history: Reading[],
): NoteResult | null {
  const from = target.pos + target.dur * ATTACK;
  const to = target.pos + target.dur * (1 - RELEASE);
  const during = history.filter((r) => r.pos >= from && r.pos <= to);
  if (during.length === 0) return null;

  const voiced = during
    .map((r) => r.midi)
    .filter((m): m is number => m !== null);
  if (voiced.length < during.length * MIN_VOICED) {
    return {
      pitch: "missed",
      cents: 0,
      heard: null,
      timing: null,
      offsetMs: null,
      toleranceMs: null,
    };
  }
  const errors = voiced.map((m) => errorFrom(target, m));
  const close = errors.filter((e) => Math.abs(e) < 0.5);
  if (close.length < voiced.length / 2) {
    return {
      pitch: "wrong",
      cents: 0,
      heard: Math.round(median(voiced)),
      timing: null,
      offsetMs: null,
      toleranceMs: null,
    };
  }

  const cents = Math.round(median(close) * 100);
  const pitch: PitchVerdict =
    Math.abs(cents) <= TOLERANCE_CENTS ? "right" : cents > 0 ? "sharp" : "flat";
  return { pitch, cents, heard: null, ...findStart(target, previous, history) };
}

/** Finds when the note really started, and how that compares with the score. */
function findStart(
  target: Target,
  previous: Target | null,
  history: Reading[],
): Pick<NoteResult, "timing" | "offsetMs" | "toleranceMs"> {
  // When the note should have started, worked out from the reading nearest
  // to that point in the score.
  let nearest: Reading | undefined;
  for (const r of history) {
    if (!nearest || Math.abs(r.pos - target.pos) < Math.abs(nearest.pos - target.pos)) {
      nearest = r;
    }
  }
  if (!nearest) return { timing: null, offsetMs: null, toleranceMs: null };
  const spw = nearest.secondsPerWhole;
  const expected = nearest.time + (target.pos - nearest.pos) * spw;

  // Search up to halfway into the notes either side.
  const durSeconds = target.dur * spw;
  // Allow 15% of the note's length, but at least 50 ms and at most 90.
  const toleranceMs = Math.round(Math.max(50, Math.min(90, durSeconds * 150)));
  const before = Math.min(
    SEARCH_SECONDS,
    previous ? (previous.dur * spw) / 2 : SEARCH_SECONDS,
  );
  const after = Math.min(SEARCH_SECONDS, durSeconds / 2);

  let best: number | null = null;
  let lastStart = -Infinity;
  for (let i = 1; i < history.length; i++) {
    const r = history[i];
    if (r.time < expected - before || r.time > expected + after) continue;
    if (!onPitch(target, r)) continue;
    const prev = history[i - 1];
    const neighbour = r.time - prev.time <= MAX_GAP_SECONDS;
    let starts = !neighbour || !onPitch(target, prev);
    if (!starts) {
      // Same pitch as before: a new bow stroke shows as a swell in volume.
      const quietest = Math.min(
        ...history.slice(Math.max(0, i - 3), i).map((h) => h.rms),
      );
      starts = r.rms > quietest * SWELL && r.rms > prev.rms;
    }
    if (!starts) continue;
    // The sound keeps growing for a few readings after a note begins; only
    // the first of them is its start.
    const fresh = r.time - lastStart > MIN_START_GAP;
    lastStart = r.time;
    if (fresh && (best === null || Math.abs(r.time - expected) < Math.abs(best - expected))) {
      best = r.time;
    }
  }
  if (best === null) return { timing: null, offsetMs: null, toleranceMs };

  const offsetMs = Math.round((best - expected) * 1000);
  const timing: Timing =
    Math.abs(offsetMs) <= toleranceMs ? "on" : offsetMs < 0 ? "early" : "late";
  return { timing, offsetMs, toleranceMs };
}
